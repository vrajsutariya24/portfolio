const router = require('express').Router();
const Task = require('../models/Task');
const cache = require('../config/cache');
const { bus } = require('../events/bus');
const validateId = require('../middleware/validateId');
const { validateTask } = require('../middleware/validate');
const asyncHandler = require('../utils/asyncHandler');

const listKey = (uid) => `tasks:${uid}`;
const oneKey = (uid, id) => `task:${uid}:${id}`;
const invalidate = (uid, id) => cache.del(listKey(uid), id ? oneKey(uid, id) : []);

// GET /tasks  - cache-aside with per-user key
router.get('/', asyncHandler(async (req, res) => {
  const key = listKey(req.user.id);
  const cached = cache.get(key);
  if (cached) { res.set('X-Cache', 'HIT'); return res.status(200).json(cached); }
  const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 }).lean();
  cache.set(key, tasks);
  res.set('X-Cache', 'MISS');
  res.status(200).json(tasks);
}));

// GET /tasks/:id
router.get('/:id', validateId, asyncHandler(async (req, res) => {
  const key = oneKey(req.user.id, req.params.id);
  const cached = cache.get(key);
  if (cached) { res.set('X-Cache', 'HIT'); return res.status(200).json(cached); }
  const task = await Task.findOne({ _id: req.params.id, user: req.user.id }).lean();
  if (!task) return res.status(404).json({ error: 'Task not found' });
  cache.set(key, task);
  res.set('X-Cache', 'MISS');
  res.status(200).json(task);
}));

// POST /tasks
router.post('/', validateTask, asyncHandler(async (req, res) => {
  const { title, description, priority, completed } = req.body;
  const task = await Task.create({ title, description, priority, completed, user: req.user.id });
  invalidate(req.user.id);
  bus.emit('task.created', task); // handled asynchronously, response is not blocked
  res.status(201).json(task);
}));

// PUT /tasks/:id
router.put('/:id', validateId, validateTask, asyncHandler(async (req, res) => {
  const { title, description, priority, completed } = req.body;
  const update = Object.fromEntries(Object.entries({ title, description, priority, completed }).filter(([, v]) => v !== undefined));
  const task = await Task.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, update, { new: true, runValidators: true });
  if (!task) return res.status(404).json({ error: 'Task not found' });
  invalidate(req.user.id, req.params.id);
  bus.emit('task.updated', task);
  res.status(200).json(task);
}));

// DELETE /tasks/:id
router.delete('/:id', validateId, asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  if (!task) return res.status(404).json({ error: 'Task not found' });
  invalidate(req.user.id, req.params.id);
  bus.emit('task.deleted', task);
  res.status(200).json({ message: 'Task deleted', id: req.params.id });
}));

module.exports = router;
