// File system demo
const fs = require('fs');
fs.writeFileSync('demo.txt', 'Hello');
console.log(fs.readFileSync('demo.txt', 'utf8'));