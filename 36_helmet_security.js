// Helmet security demo
const express = require('express');
const helmet = require('helmet');
const app = express();
app.use(helmet());
app.get('/', (req, res) => res.send('Helmet enabled'));
app.listen(3000);