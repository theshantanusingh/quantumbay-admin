const express = require('express');
const Order = require('../models/Order');
const Customer = require('../models/Customer');
const Service = require('../models/Service');
const router = express.Router();

// Auth middleware for orders
const requireAuth = (req, res, next) => {
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Role check for orders
const requireOrderRole = (req, res, next) => {
  if (req.session.admin && (req.session.admin.role === 'super_admin' || req.session.admin.role === 'service_manager')) {
    next();
  } else {
    res.redirect('/dashboard');
  }
};

// Orders List
router.get('/', requireAuth, requireOrderRole, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email')
      .populate('service', 'name type')
      .sort({ createdAt: -1 });
    
    const customers = await Customer.find();
    const services = await Service.find({ isActive: true });
    
    res.render('orders', { 
      admin: req.session.admin, 
      orders,
      customers,
      services
    });
  } catch (error) {
    res.render('orders', { admin: req.session.admin, orders: [], customers: [], services: [] });
  }
});

// Add Order
router.post('/add', requireAuth, requireOrderRole, async (req, res) => {
  try {
    const { customer, service, billingCycle, amount, notes } = req.body;
    
    // Calculate next billing date
    const nextBilling = new Date();
    if (billingCycle === 'monthly') {
      nextBilling.setMonth(nextBilling.getMonth() + 1);
    } else {
      nextBilling.setFullYear(nextBilling.getFullYear() + 1);
    }
    
    await Order.create({
      customer,
      service,
      billingCycle,
      amount,
      nextBilling,
      notes,
      status: 'active'
    });
    
    res.redirect('/orders');
  } catch (error) {
    res.redirect('/orders');
  }
});

// Update Order Status
router.put('/update/:id', requireAuth, requireOrderRole, async (req, res) => {
  try {
    const { status } = req.body;
    await Order.findByIdAndUpdate(req.params.id, { status });
    res.redirect('/orders');
  } catch (error) {
    res.redirect('/orders');
  }
});

module.exports = router;