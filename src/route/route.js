import express from 'express';
import { createTask, deleteTask, editTask, getAllTasks, getTaskById } from '../controllers/user.controllers.js';

const router = express.Router();

router.get('/get-tasks/:id', getTaskById);
router.post('/create-task', createTask);
router.post('/edit-task/:id', editTask);
router.delete('/delete-task/:id', deleteTask);
router.get('/get-tasks', getAllTasks);

export default router;