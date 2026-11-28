exports.notFound = (req, res) => {
  res.status(404).json({ error: 'Route not found', path: req.originalUrl });
};

// Global error handler - MUST be the last middleware
// eslint-disable-next-line no-unused-vars
exports.errorHandler = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ error: 'Validation failed', details });
  }
  if (err.name === 'CastError') return res.status(400).json({ error: 'Invalid id format' });
  if (err.code === 11000) return res.status(409).json({ error: 'Duplicate value', fields: Object.keys(err.keyValue || {}) });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Malformed JSON body' });

  if (process.env.NODE_ENV !== 'test') console.error(err.stack);
  // Never leak stack traces to the client
  res.status(err.status || 500).json({ error: 'Something went wrong' });
};
