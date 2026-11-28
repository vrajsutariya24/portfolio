// Rejects POST/PUT requests that do not send Content-Type: application/json
module.exports = (req, res, next) => {
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    const type = req.headers['content-type'] || '';
    if (!type.includes('application/json')) {
      return res.status(415).json({ error: 'Content-Type must be application/json' });
    }
  }
  next();
};
