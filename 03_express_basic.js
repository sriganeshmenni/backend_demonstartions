// 03_express_basic.js
// Comprehensive Express server demonstration
// This file covers setup, routes, middleware, error handling, and practical usage.

const express = require('express');
const app = express();

// Middleware for logging requests
app.use((req, res, next) => {
	console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
	next();
});

// Middleware for parsing JSON bodies
app.use(express.json());

// In-memory data store
const users = [
	{ id: 1, name: 'Alice', age: 25 },
	{ id: 2, name: 'Bob', age: 30 },
	{ id: 3, name: 'Charlie', age: 22 },
];

// Home route
app.get('/', (req, res) => {
	res.send('Welcome to the Express Basic Demo!');
});

// Get all users
app.get('/users', (req, res) => {
	res.json(users);
});

// Get user by ID
app.get('/users/:id', (req, res) => {
	const user = users.find(u => u.id === parseInt(req.params.id));
	if (user) {
		res.json(user);
	} else {
		res.status(404).json({ error: 'User not found' });
	}
});

// Add a new user
app.post('/users', (req, res) => {
	const { name, age } = req.body;
	if (!name || !age) {
		return res.status(400).json({ error: 'Name and age are required' });
	}
	const newUser = { id: users.length + 1, name, age };
	users.push(newUser);
	res.status(201).json(newUser);
});

// Update a user
app.put('/users/:id', (req, res) => {
	const user = users.find(u => u.id === parseInt(req.params.id));
	if (!user) {
		return res.status(404).json({ error: 'User not found' });
	}
	const { name, age } = req.body;
	if (name) user.name = name;
	if (age) user.age = age;
	res.json(user);
});

// Delete a user
app.delete('/users/:id', (req, res) => {
	const index = users.findIndex(u => u.id === parseInt(req.params.id));
	if (index === -1) {
		return res.status(404).json({ error: 'User not found' });
	}
	const deleted = users.splice(index, 1);
	res.json(deleted[0]);
});

// Custom middleware for route protection (dummy example)
function authMiddleware(req, res, next) {
	if (req.headers['x-auth'] === 'secret') {
		next();
	} else {
		res.status(401).json({ error: 'Unauthorized' });
	}
}

// Protected route example
app.get('/protected', authMiddleware, (req, res) => {
	res.send('This is a protected route!');
});

// Error handling middleware
app.use((err, req, res, next) => {
	console.error('Error:', err.message);
	res.status(500).json({ error: 'Internal Server Error' });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
	console.log(`Express server running on port ${PORT}`);
});