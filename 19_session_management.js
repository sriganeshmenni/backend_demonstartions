// Session management demo
const express = require('express');
const session = require('express-session');
const app = express();
app.use(session({ secret: 'mysecret', resave: false, saveUninitialized: true }));
app.get('/', (req, res) => res.send('Session demo'));
app.listen(3000);