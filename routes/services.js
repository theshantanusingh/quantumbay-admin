const express = require('express');
const router = express.Router();

// Temporary route to test
router.get('/', (req, res) => {
  res.send('Services routes working!');
});

module.exports = router;