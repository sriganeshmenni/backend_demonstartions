// 08_middleware_demo.js
// Comprehensive Express middleware demonstration
// This file covers custom middleware, built-in middleware, error handling, and practical usage.

const express = require('express');
const app = express();

// Custom logger middleware
function logger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
}
app.use(logger);

// Middleware for parsing JSON bodies
app.use(express.json());

// Middleware for request timing
function requestTimer(req, res, next) {
  req.startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - req.startTime;
    console.log(`Request to ${req.url} took ${duration}ms`);
  });
  next();
}
app.use(requestTimer);

// Middleware for adding a custom header
function customHeader(req, res, next) {
  res.setHeader('X-Custom-Header', 'MiddlewareDemo');
  next();
}
app.use(customHeader);

// Dummy authentication middleware
function authMiddleware(req, res, next) {
  if (req.headers['x-auth'] === 'secret') {
    next();
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
}

// Home route
app.get('/', (req, res) => {
  res.send('Express Middleware Demo Home');
});

// Public route
app.get('/public', (req, res) => {
  res.send('This is a public route.');
});

// Protected route
app.get('/protected', authMiddleware, (req, res) => {
  res.send('This is a protected route!');
});

// Route-specific middleware example
function routeSpecificLogger(req, res, next) {
  console.log('Route-specific logger triggered');
  next();
}
app.get('/special', routeSpecificLogger, (req, res) => {
  res.send('Special route with its own middleware.');
});

// Error simulation route
app.get('/error', (req, res, next) => {
  next(new Error('Simulated error!'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Middleware server running on port ${PORT}`);
});