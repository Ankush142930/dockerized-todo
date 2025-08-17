const express = require('express');
const Todo = require('../models/todo');

const router = new express.Router();

//API ENDPOINTS
//1.) Get all todos
router.get('/', async (req, res) => {
  try {
    const todos = await Todo.find();
    return res.status(200).json(todos);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to fetch todos' });
  }
});

//2.) Create new todo
router.post('/', async (req, res) => {
  try {
    if (!req.body.text) {
      return res.status(400).json({ error: 'Todo text is required' });
    }

    const todo = new Todo({
      text: req.body.text,
    });

    await todo.save();
    return res.status(201).json(todo);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to create todo' });
  }
});

//3.)Toggle todo
router.patch('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    todo.completed = !todo.completed;
    await todo.save();

    return res.status(200).json(todo);
  } catch (error) {
    return res.status(500).json({ error: 'Failed to update the todo' });
  }
});

//4.) Delete todo
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    return res.status(200).json({ message: 'Todo deleted successfully!!!' });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to delete the todo' });
  }
});

module.exports = router;
