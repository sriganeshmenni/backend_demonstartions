// Mongoose CRUD demo
const mongoose = require('mongoose');
const User = require('./13_mongoose_model');
mongoose.connect('mongodb://localhost:27017/testdb');
User.create({ name: 'Alice' }).then(console.log);