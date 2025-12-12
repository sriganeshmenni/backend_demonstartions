// Pagination demo
const express = require('express');
const app = express();
app.get('/items', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  res.json({ page, limit });
});
app.listen(3000);