import express from 'express';
import {getNotes, createNote, getNoteById, updateNote, deleteNote, addTagToNote, getTagsForNote, removeTagFromNote, searchNotes} from '../controllers/noteController.js';

const router = express.Router();

router.get('/', getNotes);
router.post('/', createNote);
router.get('/search', searchNotes);
router.get('/:id', getNoteById);
router.put('/:id', updateNote);
router.delete('/:id', deleteNote);
router.post('/:id/tags', addTagToNote);
router.get('/:id/tags', getTagsForNote); // search for tags associated with a note
router.delete('/:id/tags/:tagId', removeTagFromNote);

export default router;