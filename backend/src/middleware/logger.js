module.exports = (req, res, next) => {
  if (process.env.NODE_ENV !== 'test') {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  }
  next();
};
