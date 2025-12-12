// 09_error_handling.js
// Comprehensive Express error handling demonstration
// This file covers error simulation, custom error classes, error middleware, and practical usage.

const express = require('express');
const app = express();

// Custom error class
class AppError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status || 500;
  }
}

// Middleware for logging requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Home route
app.get('/', (req, res) => {
  res.send('Error Handling Demo Home');
});

// Route that throws a generic error
app.get('/error', (req, res, next) => {
  next(new Error('Generic error occurred!'));
});

// Route that throws a custom error
app.get('/custom-error', (req, res, next) => {
  next(new AppError('Custom error occurred!', 400));
});

// Route that simulates a not found error
app.get('/not-found', (req, res, next) => {
  next(new AppError('Resource not found', 404));
});

// Route that simulates a validation error
app.get('/validation-error', (req, res, next) => {
  next(new AppError('Validation failed', 422));
});

// Async error simulation
app.get('/async-error', async (req, res, next) => {
  try {
    await Promise.reject(new AppError('Async error!', 500));
  } catch (err) {
    next(err);
  }
});

// 404 handler (for unmatched routes)
app.use((req, res, next) => {
  next(new AppError('Route not found', 404));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(err.status || 500).json({ error: err.message });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Error handling server running on port ${PORT}`);
});