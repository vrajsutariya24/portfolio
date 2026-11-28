// Server-side input validation (runs before the controller / database)
const isEmail = (v) => typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

exports.validateTask = (req, res, next) => {
  const { title, description, priority, completed } = req.body || {};
  const errors = [];
  const isCreate = req.method === 'POST';

  if (isCreate && (typeof title !== 'string' || !title.trim())) errors.push('title is required');
  if (!isCreate && title !== undefined && (typeof title !== 'string' || !title.trim())) errors.push('title cannot be empty');
  if (title && title.length > 120) errors.push('title must be at most 120 characters');
  if (description !== undefined && typeof description !== 'string') errors.push('description must be a string');
  if (priority !== undefined && !['low', 'medium', 'high'].includes(priority)) errors.push('priority must be low, medium or high');
  if (completed !== undefined && typeof completed !== 'boolean') errors.push('completed must be a boolean');

  if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors });
  next();
};

exports.validateAuth = (req, res, next) => {
  const { email, password } = req.body || {};
  const errors = [];
  if (!isEmail(email)) errors.push('a valid email is required');
  if (typeof password !== 'string' || password.length < 6) errors.push('password must be at least 6 characters');
  if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors });
  req.body.email = email.trim().toLowerCase();
  next();
};
