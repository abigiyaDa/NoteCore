import db from '../db/db.js';

export function getNotes(req, res) {
    const userId = req.userId;
    try {
        const getNotes = db.prepare('SELECT * FROM notes WHERE user_id = ?');
        const notes = getNotes.all(userId);
        res.json(notes);
    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}

export function createNote(req, res) {
    const userId = req.userId;
    const {title, content} = req.body;
    if (!title || !content) {
        return res.status(400).json({error: 'Title and content are required'});
    }
    try {
        const insertNote = db.prepare('INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)');
        const result = insertNote.run(userId, title, content);
        res.json({id: result.lastInsertRowid, title, content});
    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}
export function getNoteById(req, res) {
    const userId = req.userId;
    const noteId = req.params.id;
    try {
        const getNote = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?');
        const note = getNote.get(noteId, userId);
        if (!note) {
            return res.status(404).json({message: 'Note not found'});
        }
        res.json(note);
    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}

export function updateNote(req, res) {
    const userId = req.userId;
    const noteId = req.params.id;
    const {title, content} = req.body;
    if (!title || !content) {
        return res.status(400).json({error: 'Title and content are required'});
    }
    try {
        const updateNote = db.prepare('UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?');
        const result = updateNote.run(title, content, noteId, userId);
        if (result.changes === 0) {
            return res.status(404).json({message: 'Note not found'});
        }
        res.json({id: noteId, title, content});
    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}

export function deleteNote(req, res) {
    const userId = req.userId;
    const noteId = req.params.id;
    try {
        const deleteNote = db.prepare('DELETE FROM notes WHERE id = ? AND user_id = ?');
        const result = deleteNote.run(noteId, userId);
        if (result.changes === 0) {
            return res.status(404).json({message: 'Note not found'});
        }
        res.json({message: 'Note deleted successfully'});
    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}

// add tag to note
export function addTagToNote(req, res) {
    const userId = req.userId;
    const noteId = req.params.id;
    const {tagId} = req.body;
    if (!tagId) {
        return res.status(400).json({error: 'Tag ID is required'});
    }
    try {
        // Check if the note exists and belongs to the user
        const getNote = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?');
        const note = getNote.get(noteId, userId);
        if (!note) {
            return res.status(404).json({message: 'Note not found'});
        }
        // Check if the tag exists
        const getTag = db.prepare('SELECT * FROM tags WHERE id = ?');
        const tag = getTag.get(tagId);
        if (!tag) {
            return res.status(404).json({message: 'Tag not found'});
        }
        // Add the tag to the note
        const insertNoteTag = db.prepare('INSERT INTO note_tags (note_id, tag_id) VALUES (?, ?)');
        insertNoteTag.run(noteId, tagId);
        res.json({message: 'Tag added to note successfully'});
    }catch(err){
        // UNIQUE constraint failed
        if (err.code === 'SQLITE_CONSTRAINT_PRIMARYKEY') {
        return res.status(409).json({ message: 'Tag already assigned to this note' });
        }
        console.error('Error adding tag to note:', err.message);
        res.status(500).json({ message: 'An error occurred while adding the tag' });
    }
}

// get tags for notes 
export function getTagsForNote(req, res) {
    const userId = req.userId;
    const noteId = req.params.id;
    try {
        // Check if the note exists and belongs to the user
        const getNote = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?');
        const note = getNote.get(noteId, userId);
        if (!note) {
            return res.status(404).json({message: 'Note not found'});
        }
        // Get tags for the note
        const getTags = db.prepare(`
            SELECT t.id, t.name 
            FROM tags t
            JOIN note_tags nt ON t.id = nt.tag_id
            WHERE nt.note_id = ?
        `);
        const tags = getTags.all(noteId);
        res.json(tags);
    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}
// remove tag from note
export function removeTagFromNote(req, res) {
    const userId = req.userId;
    const noteId = req.params.id;
    const tagId = req.params.tagId;
    try {
        // Check if the note exists and belongs to the user
        const getNote = db.prepare('SELECT * FROM notes WHERE id = ? AND user_id = ?');
        const note = getNote.get(noteId, userId);
        if (!note) {
            return res.status(404).json({message: 'Note not found'});
        }
        // Remove the tag from the note
        const deleteNoteTag = db.prepare('DELETE FROM note_tags WHERE note_id = ? AND tag_id = ?');
        const result = deleteNoteTag.run(noteId, tagId);
        if (result.changes === 0) {
            return res.status(404).json({message: 'Tag not associated with the note'});
        }
        res.json({message: 'Tag removed from note successfully'});
    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}
// search notes 
export const searchNotes = (req, res) => { 
    const userId = req.userId;
    const {query} = req.query; // q- query parameter for search
    if (!query) {
        return res.status(400).json({error: 'Search query is required'});
    }
    try {
        const searchNotes = db.prepare('SELECT * FROM notes WHERE user_id = ? AND (title LIKE ? OR content LIKE ?)');
        const notes = searchNotes.all(userId, `%${query}%`, `%${query}%`);
        res.json(notes);
    }catch(err){
        console.log(err.message);
        res.sendStatus(503); 
    }
}