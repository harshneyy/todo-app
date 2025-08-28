// server/routes/todos.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Import the middleware

const Todo = require('../models/Todo');

// @route   GET api/todos
// @desc    Get all of a user's todos
// We add 'auth' as a second argument to protect the route
router.get('/', auth, async (req, res) => {
    // Find todos only for the logged-in user
    const todos = await Todo.find({ user: req.user.id }).sort({ date: -1 });
    res.json(todos);
});

// @route   POST api/todos
// @desc    Create a new todo
router.post('/', auth, async (req, res) => {
    const newTodo = new Todo({
        task: req.body.task,
        user: req.user.id // Link the todo to the user
    });
    const todo = await newTodo.save();
    res.json(todo);
});

// @route   PUT api/todos/:id
// @desc    Update a todo
router.put('/:id', auth, async (req, res) => {
    let todo = await Todo.findById(req.params.id);
    if (todo.user.toString() !== req.user.id) { // Check if todo belongs to the user
        return res.status(401).json({ msg: 'Not authorized' });
    }
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
});

// @route   DELETE api/todos/:id
// @desc    Delete a todo
router.delete('/:id', auth, async (req, res) => {
    let todo = await Todo.findById(req.params.id);
    if (todo.user.toString() !== req.user.id) { // Check if todo belongs to the user
        return res.status(401).json({ msg: 'Not authorized' });
    }
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ success: true });
});

module.exports = router;