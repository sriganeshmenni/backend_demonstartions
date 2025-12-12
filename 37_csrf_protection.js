// CSRF protection demo
const express = require('express');
const csrf = require('csurf');
const app = express();
app.use(csrf());
app.get('/', (req, res) => res.send('CSRF token: ' + req.csrfToken()));
app.listen(3000);