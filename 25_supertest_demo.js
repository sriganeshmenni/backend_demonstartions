// Supertest demo
const request = require('supertest');
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello'));
request(app).get('/').expect(200);