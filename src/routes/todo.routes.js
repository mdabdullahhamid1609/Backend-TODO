import { Router } from 'express';
import { protect } from '../middleware/auth.middleware.js';
import {
  createTodo,
  getTodos,
  getTodo,
  updateTodo,
  deleteTodo,
} from '../controllers/todo.controller.js';

const router = Router();

// Protect all routes after this middleware
router.use(protect);

router.route('/')
  .get(getTodos)
  .post(createTodo);

router.route('/:id')
  .get(getTodo)
  .patch(updateTodo)
  .delete(deleteTodo);

export default router;