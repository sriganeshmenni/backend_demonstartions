// 05_api_creation.js
// Comprehensive API creation demonstration with Express
// This file covers setup, multiple endpoints, validation, error handling, and practical usage.

const express = require('express');
const app = express();
app.use(express.json());

// In-memory data store
const items = [];

// Middleware for logging requests
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// GET all items
app.get('/items', (req, res) => {
  res.json(items);
});

// GET item by ID
app.get('/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ error: 'Item not found' });
  }
});

// POST create new item
app.post('/items', (req, res) => {
  const { name, value } = req.body;
  if (!name || !value) {
    return res.status(400).json({ error: 'Name and value are required' });
  }
  const newItem = { id: items.length + 1, name, value };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT update item
app.put('/items/:id', (req, res) => {
  const item = items.find(i => i.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const { name, value } = req.body;
  if (name) item.name = name;
  if (value) item.value = value;
  res.json(item);
});

// DELETE item
app.delete('/items/:id', (req, res) => {
  const index = items.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  const deleted = items.splice(index, 1);
  res.json(deleted[0]);
});

// Example: Search endpoint
app.get('/search', (req, res) => {
  const q = req.query.q;
  if (!q) return res.json([]);
  const results = items.filter(i => i.name.includes(q));
  res.json(results);
});

// Example: Pagination endpoint
app.get('/items/page/:page', (req, res) => {
  const page = parseInt(req.params.page) || 1;
  const limit = 5;
  const start = (page - 1) * limit;
  const pagedItems = items.slice(start, start + limit);
  res.json({ page, items: pagedItems });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});