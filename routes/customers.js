const express = require('express');
const Customer = require('../models/Customer');
const router = express.Router();

// Auth middleware for customers
const requireAuth = (req, res, next) => {
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Role check for customers
const requireCustomerRole = (req, res, next) => {
  if (req.session.admin && (req.session.admin.role === 'super_admin' || req.session.admin.role === 'service_manager')) {
    next();
  } else {
    res.redirect('/dashboard');
  }
};

// Customers List
router.get('/', requireAuth, requireCustomerRole, async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.render('customers', { 
      admin: req.session.admin, 
      customers,
      editCustomer: null
    });
  } catch (error) {
    res.render('customers', { admin: req.session.admin, customers: [], editCustomer: null });
  }
});

// Add Customer
router.post('/add', requireAuth, requireCustomerRole, async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    await Customer.create({ name, email, phone });
    res.redirect('/customers');
  } catch (error) {
    res.redirect('/customers');
  }
});

// Edit Customer
router.get('/edit/:id', requireAuth, requireCustomerRole, async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 });
    const editCustomer = await Customer.findById(req.params.id);
    res.render('customers', { 
      admin: req.session.admin, 
      customers,
      editCustomer 
    });
  } catch (error) {
    res.redirect('/customers');
  }
});

// Update Customer
router.put('/update/:id', requireAuth, requireCustomerRole, async (req, res) => {
  try {
    const { name, email, phone, status } = req.body;
    await Customer.findByIdAndUpdate(req.params.id, { name, email, phone, status });
    res.redirect('/customers');
  } catch (error) {
    res.redirect('/customers');
  }
});

// Delete Customer
router.delete('/delete/:id', requireAuth, requireCustomerRole, async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.redirect('/customers');
  } catch (error) {
    res.redirect('/customers');
  }
});

module.exports = router;