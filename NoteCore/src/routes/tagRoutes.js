import express from 'express';
import {createTag, getAllTags, updateTag, deleteTag} from '../controllers/tagController.js';

const routes = express.Router();

routes.post('/', createTag);
routes.get('/', getAllTags);
routes.put('/:id', updateTag);
routes.delete('/:id', deleteTag);

export default routes;