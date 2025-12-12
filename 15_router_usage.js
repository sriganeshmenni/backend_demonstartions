// Express Router usage
const express = require('express');
const router = express.Router();
router.get('/', (req, res) => res.send('Router demo'));
module.exports = router;