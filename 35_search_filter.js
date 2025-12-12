// Search and filter demo
const express = require('express');
const app = express();
app.get('/search', (req, res) => {
  const q = req.query.q;
  res.json({ query: q });
});
app.listen(3000);