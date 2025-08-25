const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// Create a new task (admin only)
router.post('/', async (req, res) => {
    const { description, assignedTo } = req.body;
    const task = new Task({ description, assignedTo });
    await task.save();
    res.json(task);
});

// Get tasks for a user
router.get('/:userId', async (req, res) => {
    const tasks = await Task.find({ assignedTo: req.params.userId });
    res.json(tasks);
});

// Update task status
router.put('/:taskId', async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.taskId, { status: req.body.status }, { new: true });
    res.json(task);
});

module.exports = router;
