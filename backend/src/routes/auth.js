const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const User = require('../models/User');
const auth = require('../middleware/auth');
const { validateAuth } = require('../middleware/validate');
const asyncHandler = require('../utils/asyncHandler');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: process.env.NODE_ENV === 'test' ? 1000 : 50,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many attempts, try again later' },
});

const sign = (user) => jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });

router.post('/register', limiter, validateAuth, asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (await User.findOne({ email })) return res.status(409).json({ error: 'Email already registered' });
  const user = await User.create({ email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ id: user._id, email: user.email });
}));

router.post('/login', limiter, validateAuth, asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  const ok = user && (await bcrypt.compare(password, user.password));
  if (!ok) return res.status(401).json({ error: 'Invalid email or password' });
  res.json({ token: sign(user), expiresIn: '1h', user: { id: user._id, email: user.email } });
}));

router.get('/me', auth, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
}));

module.exports = router;
