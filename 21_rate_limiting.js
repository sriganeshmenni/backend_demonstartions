// Rate limiting demo
const express = require('express');
const rateLimit = require('express-rate-limit');
const app = express();
app.use(rateLimit({ windowMs: 60000, max: 5 }));
app.get('/', (req, res) => res.send('Rate limited'));
app.listen(3000);