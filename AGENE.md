## Todo Implemention with server action
- All data fetching and insert and update happen by server action in next js

## List Page
- Fetch the todo list from server
- Using search params implement filters by completed, pending and search 
- search fields (search, status)
- status: completed , incomplete

## Insert payload
- At Header allow to add todo
- open dialog box and load form
- Insert using server action

## Update payload
- Allow to edit and update using server action

## delete 
- Allow using server action



```
const mongoose = require('mongoose');

const TodoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a todo title'],
      trim: true,
      maxlength: [100, 'Title cannot be more than 100 characters'],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot be more than 500 characters'],
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Todo', TodoSchema);


```

## Technlogy
- nextjs, app routes
- daisy ui
- tawlind css
- react use form
- axios

## base url
https://be-next-js-server-demo.onrender.com/

## end point
- /api/todos
- routes
```
const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// @desc    Get all todos
// @route   GET /api/todos
router.get('/', async (req, res) => {
  try {
    const { search, status } = req.query;
    let query = {};

    if (search && search.trim()) {
      query.title = { $regex: search.trim(), $options: 'i' };
    }

    if (status === 'completed') {
      query.completed = true;
    } else if (status === 'incomplete') {
      query.completed = false;
    }

    const todos = await Todo.find(query).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: 'Server Error fetching todos', message: err.message });
  }
});

// @desc    Create a todo
// @route   POST /api/todos
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const newTodo = new Todo({
      title: title.trim(),
      description: description ? description.trim() : undefined,
    });
    const savedTodo = await newTodo.save();
    res.status(201).json(savedTodo);
  } catch (err) {
    res.status(500).json({ error: 'Server Error creating todo', message: err.message });
  }
});

// @desc    Update a todo (e.g. toggle completed or change title)
// @route   PUT /api/todos/:id
router.put('/:id', async (req, res) => {
  try {
    const { title, completed, description } = req.body;
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    if (title !== undefined) todo.title = title.trim();
    if (completed !== undefined) todo.completed = completed;
    if (description !== undefined) todo.description = description.trim();

    const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } catch (err) {
    res.status(500).json({ error: 'Server Error updating todo', message: err.message });
  }
});

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }

    await todo.deleteOne();
    res.json({ success: true, message: 'Todo deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server Error deleting todo', message: err.message });
  }
});

module.exports = router;


```
