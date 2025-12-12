// Socket.io demo
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const app = express();
const server = http.createServer(app);
const io = socketIo(server);
io.on('connection', (socket) => {
  socket.emit('message', 'Hello from server');
});
server.listen(3000);