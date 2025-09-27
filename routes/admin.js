const express = require('express');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const Service = require('../models/Service');
const Customer = require('../models/Customer');
const router = express.Router();

// Auth Middleware
const requireAuth = (req, res, next) => {
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Login Page
router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// Login Process
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });
    
    if (admin && await bcrypt.compare(password, admin.password)) {
      req.session.admin = admin;
      res.redirect('/dashboard');
    } else {
      res.render('login', { error: 'Invalid credentials' });
    }
  } catch (error) {
    res.render('login', { error: 'Login failed' });
  }
});

// Dashboard
router.get(['/', '/dashboard'], requireAuth, async (req, res) => {
  try {
    const totalServices = await Service.countDocuments();
    const totalCustomers = await Customer.countDocuments();
    const activeServices = await Service.countDocuments({ isActive: true });
    
    res.render('dashboard', {
      admin: req.session.admin,
      stats: {
        totalServices,
        totalCustomers, 
        activeServices,
        revenue: 15000 // Mock data for now
      }
    });
  } catch (error) {
    res.render('dashboard', { admin: req.session.admin, stats: {} });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

// Setup First Admin (run once)
router.get('/setup', async (req, res) => {
  try {
    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      await Admin.create({
        username: 'admin',
        email: 'admin@quantumbay.com',
        password: 'admin123',
        role: 'super_admin'
      });
      res.json({ message: 'First admin created: admin@quantumbay.com / admin123' });
    } else {
      res.json({ message: 'Admin already exists' });
    }
  } catch (error) {
    res.json({ error: error.message });
  }
});

module.exports = router;