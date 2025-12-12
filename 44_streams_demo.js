// Streams demo
const fs = require('fs');
const stream = fs.createReadStream('file.txt');
stream.on('data', console.log);