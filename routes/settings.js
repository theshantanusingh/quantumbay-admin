const express = require('express');
const router = express.Router();

// Auth middleware for settings
const requireAuth = (req, res, next) => {
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Role check for settings (super admin only)
const requireSuperAdmin = (req, res, next) => {
  if (req.session.admin && req.session.admin.role === 'super_admin') {
    next();
  } else {
    res.redirect('/dashboard');
  }
};

// Settings Page
router.get('/', requireAuth, requireSuperAdmin, (req, res) => {
  res.render('settings', { admin: req.session.admin });
});

module.exports = router;