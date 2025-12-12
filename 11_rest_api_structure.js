// REST API structure example
const express = require('express');
const app = express();
app.use(express.json());
app.get('/items', (req, res) => res.json([]));
app.post('/items', (req, res) => res.json(req.body));
app.listen(3000);