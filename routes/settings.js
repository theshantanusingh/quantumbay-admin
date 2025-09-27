const express = require('express');
const router = express.Router();

// Auth Middleware
const requireAuth = (req, res, next) => {
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Settings Page
router.get('/', requireAuth, (req, res) => {
  res.render('settings', { admin: req.session.admin });
});

module.exports = router;