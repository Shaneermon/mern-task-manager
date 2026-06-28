const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// @route   GET /api/tasks
// @desc    Get all tasks (with optional filters)
router.get('/', async (req, res, next) => {
  try {
    const { status, priority, category, search, completed } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (completed !== undefined) filter.completed = completed === 'true';
    if (search) filter.title = { $regex: search, $options: 'i' };

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/tasks/stats
// @desc    Get task statistics
router.get('/stats', async (req, res, next) => {
  try {
    const total = await Task.countDocuments();
    const completed = await Task.countDocuments({ completed: true });
    const highPriority = await Task.countDocuments({ priority: 'high', completed: false });
    const overdue = await Task.countDocuments({
      dueDate: { $lt: new Date() },
      completed: false,
    });

    res.json({
      success: true,
      data: { total, completed, highPriority, overdue },
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/tasks/:id
// @desc    Get single task
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/tasks
// @desc    Create a new task
router.post('/', async (req, res, next) => {
  try {
    const { title, description, priority, category, status, dueDate } = req.body;

    const task = await Task.create({
      title,
      description,
      priority,
      category,
      status,
      dueDate: dueDate || null,
    });

    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update a task
router.put('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// @route   PATCH /api/tasks/:id/toggle
// @desc    Toggle task completion
router.patch('/:id/toggle', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    task.completed = !task.completed;
    task.status = task.completed ? 'completed' : 'pending';
    await task.save();

    res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
router.delete('/:id', async (req, res, next) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }
    res.json({ success: true, message: 'Task deleted' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
