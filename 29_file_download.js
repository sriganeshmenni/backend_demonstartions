// File download demo
const express = require('express');
const app = express();
app.get('/download', (req, res) => {
  res.download('path/to/file.txt');
});
app.listen(3000);