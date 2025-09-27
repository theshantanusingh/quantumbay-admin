const express = require('express');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const Service = require('../models/Service');
const Customer = require('../models/Customer');
const { authenticateToken, requireRole, generateToken } = require('../middleware/auth');
const router = express.Router();

// Login Page
router.get('/login', (req, res) => {
  res.render('login', { error: null });
});

// Login Process
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.render('login', { error: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, admin.password);

    if (isValidPassword) {
      req.session.admin = {
        _id: admin._id,
        username: admin.username,
        email: admin.email,
        role: admin.role
      };
      req.session.save((err) => {
        if (err) {
          console.error('Session save error:', err);
          return res.render('login', { error: 'Login failed' });
        }
        res.redirect('/dashboard');
      });
    } else {
      res.render('login', { error: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.render('login', { error: 'Login failed' });
  }
});

// Dashboard
router.get(['/', '/dashboard'], (req, res, next) => {
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/login');
  }
}, async (req, res) => {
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
  req.session.destroy((err) => {
    if (err) {
      console.error('Session destruction error:', err);
    }
    res.redirect('/login');
  });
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

// Setup function for creating first admin
const setup = async () => {
  try {
    const mongoose = require('mongoose');
    const bcrypt = require('bcryptjs');
    require('dotenv').config();

    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const adminCount = await Admin.countDocuments();
    if (adminCount === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await Admin.create({
        username: 'admin',
        email: 'admin@quantumbay.com',
        password: hashedPassword,
        role: 'super_admin'
      });
      console.log('First admin created: admin@quantumbay.com / admin123');
      console.log('Hashed password length:', hashedPassword.length);
    } else {
      console.log('Admin already exists');
      const admin = await Admin.findOne({ email: 'admin@quantumbay.com' });
      if (admin) {
        console.log('Existing admin password length:', admin.password.length);
        console.log('Password starts with:', admin.password.substring(0, 10));
      }
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

module.exports = router;
module.exports.setup = setup;