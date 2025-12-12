// Child process demo
const { exec } = require('child_process');
exec('dir', (err, stdout) => console.log(stdout));