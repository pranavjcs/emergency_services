const dotenv = require('dotenv');
dotenv.config();

const windowMs = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10);
const max = parseInt(process.env.RATE_LIMIT_MAX || '120', 10);

// Simple in-memory store
const ipStore = new Map();

module.exports = function rateLimiter() {
  return (req, res, next) => {
    try {
      const ip = req.ip || req.connection.remoteAddress || 'unknown';
      const now = Date.now();
      const entry = ipStore.get(ip) || {count: 0, start: now};
      if (now - entry.start > windowMs) {
        // reset
        entry.count = 1;
        entry.start = now;
      } else {
        entry.count += 1;
      }
      ipStore.set(ip, entry);
      res.setHeader('X-RateLimit-Limit', max);
      res.setHeader('X-RateLimit-Remaining', Math.max(0, max - entry.count));
      if (entry.count > max) {
        res.status(429).json({error: 'Too many requests'});
        return;
      }
      next();
    } catch (err) {
      next();
    }
  };
};
