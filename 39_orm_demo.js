// ORM demo (Sequelize)
const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize('sqlite::memory:');
const User = sequelize.define('User', { name: DataTypes.STRING });
sequelize.sync().then(() => User.create({ name: 'Bob' }));