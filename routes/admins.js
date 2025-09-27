const express = require('express');
const Admin = require('../models/Admin');
const router = express.Router();

// Auth Middleware + Super Admin Check
const requireSuperAdmin = (req, res, next) => {
  if (req.session.admin && req.session.admin.role === 'super_admin') {
    next();
  } else {
    res.redirect('/dashboard');
  }
};

// Admin List
router.get('/', requireSuperAdmin, async (req, res) => {
  try {
    const admins = await Admin.find().select('-password').sort({ createdAt: -1 });
    res.render('admins', { 
      admin: req.session.admin, 
      admins,
      editAdmin: null
    });
  } catch (error) {
    res.render('admins', { admin: req.session.admin, admins: [], editAdmin: null });
  }
});

// Add Admin
router.post('/add', requireSuperAdmin, async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    await Admin.create({ username, email, password, role });
    res.redirect('/admins');
  } catch (error) {
    res.redirect('/admins');
  }
});

// Edit Admin
router.get('/edit/:id', requireSuperAdmin, async (req, res) => {
  try {
    const admins = await Admin.find().select('-password').sort({ createdAt: -1 });
    const editAdmin = await Admin.findById(req.params.id).select('-password');
    res.render('admins', { 
      admin: req.session.admin, 
      admins,
      editAdmin 
    });
  } catch (error) {
    res.redirect('/admins');
  }
});

// Update Admin
router.put('/update/:id', requireSuperAdmin, async (req, res) => {
  try {
    const { username, email, role } = req.body;
    await Admin.findByIdAndUpdate(req.params.id, { username, email, role });
    res.redirect('/admins');
  } catch (error) {
    res.redirect('/admins');
  }
});

// Delete Admin
router.delete('/delete/:id', requireSuperAdmin, async (req, res) => {
  try {
    // Don't allow deleting yourself
    if (req.params.id !== req.session.admin._id.toString()) {
      await Admin.findByIdAndDelete(req.params.id);
    }
    res.redirect('/admins');
  } catch (error) {
    res.redirect('/admins');
  }
});

module.exports = router;