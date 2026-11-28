const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const logger = require('./middleware/logger');
const requireJson = require('./middleware/requireJson');
const auth = require('./middleware/auth');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const cache = require('./config/cache');
const { getActivity } = require('./events/bus');

const app = express();

app.use(helmet());
app.use(cors({ origin: (process.env.CLIENT_URL || 'http://localhost:5173').split(','), credentials: true }));
app.use(logger);
app.use(express.json({ limit: '100kb' }));
app.use(requireJson);

app.get('/health', (req, res) => res.status(200).json({ status: 'ok', uptime: process.uptime() }));
app.get('/', (req, res) => res.json({ name: 'Task Manager API', docs: '/health' }));

app.use('/api/auth', require('./routes/auth'));
app.use('/tasks', auth, require('./routes/tasks'));
app.use('/api/tasks', auth, require('./routes/tasks')); // alias
app.use('/api/ai', auth, require('./routes/ai'));
app.get('/api/activity', auth, (req, res) => res.json(getActivity(req.user.id)));
app.get('/api/debug/cache-stats', auth, (req, res) => res.json(cache.stats()));

app.use(notFound);
app.use(errorHandler); // must be last

module.exports = app;
