const express = require('express');
const router = express.Router();

// Temporary route to test
router.get('/', (req, res) => {
  res.send('Admin routes working!');
});

module.exports = router;
