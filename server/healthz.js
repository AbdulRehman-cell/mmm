// Optional helper module — mount this route in server/index.js if not already present.
// Example usage in server/index.js:
//
//   const healthz = require('./healthz');
//   app.use(healthz);
//
module.exports = (app) => {
  app.get('/healthz', (req, res) => {
    res.status(200).json({ status: 'ok', uptime: process.uptime() });
  });
};