import db from '../db/db.js';

export  const createTag = (req, res) => {
    const {name} = req.body;
    
    if (!name) {
        return res.status(400).json({message: 'Tag name is required'});
    }

    try {
        const newTag = db.prepare('INSERT INTO tags (name) VALUES (?)')
        const result = newTag.run(name);
        res.status(201).json({id: result.lastInsertRowid, name});
    }catch (error) {
        console.error('Error creating tag:', error);
        res.status(500).json({message: 'Tag may already exist or an error occurred'});
    }
};

export const getAllTags = (req, res) => {
    const tags = db.prepare('SELECT * FROM tags').all();
    res.json(tags);
};
export const updateTag = (req,res) => {
    const {name} = req.body;
    const {id} = req.params;
    if (!name) {
        return res.status(400).json({message: 'Tag name is required'});
    }
    try {
        const updateTag = db.prepare('UPDATE tags SET name = ? WHERE id = ? ');
        const result = updateTag.run(name,id);
        if (result.changes === 0) {
            return res.status(404).json({message: 'Tag not found'});
        }
        res.json({message: "tag updated successfully"})
    }catch (err){
        console.log(err.message);
        res.status(503).json({message: 'An error occurred while updating the tag'});
    }
} 
export const deleteTag = (req, res) => {
    const {id} = req.params;
    
    try {
        const deleteTag = db.prepare('DELETE FROM tags WHERE id = ?');
        const result = deleteTag.run(id);
        
        if (result.changes === 0) {
            return res.status(404).json({message: 'Tag not found'});
        }
        
        res.json({message: 'Tag deleted successfully'});
    } catch (error) {
        console.error('Error deleting tag:', error);
        res.status(500).json({message: 'An error occurred while deleting the tag'});
    }
};
