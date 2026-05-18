import express from 'express'
import {
  createTodo,
  getAllTodos,
  getTodoById,
  updateTodo,
  deleteTodo
} from '../controllers/todoController.js'

const router = express.Router()

// POST - Create a new todo
router.post('/', createTodo)

// GET - Get all todos
router.get('/', getAllTodos)

// GET - Get todo by id
router.get('/:id', getTodoById)

// PUT - Update todo
router.put('/:id', updateTodo)

// DELETE - Delete todo
router.delete('/:id', deleteTodo)

export default router