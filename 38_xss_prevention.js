// XSS prevention demo
const express = require('express');
const xss = require('xss-clean');
const app = express();
app.use(xss());
app.get('/', (req, res) => res.send('XSS prevention'));
app.listen(3000);