const express = require('express');
const Service = require('../models/Service');
const router = express.Router();

// Auth middleware for services
const requireAuth = (req, res, next) => {
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Role check for services
const requireServiceRole = (req, res, next) => {
  if (req.session.admin && (req.session.admin.role === 'super_admin' || req.session.admin.role === 'service_manager')) {
    next();
  } else {
    res.redirect('/dashboard');
  }
};

// Services List
router.get('/', requireAuth, requireServiceRole, async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.render('services', {
      admin: req.session.admin,
      services,
      editService: null
    });
  } catch (error) {
    res.render('services', { admin: req.session.admin, services: [], editService: null });
  }
});

// Add Service
router.post('/add', requireAuth, requireServiceRole, async (req, res) => {
  try {
    const { name, type, description, monthlyPrice, yearlyPrice, cpu, ram, storage, tld } = req.body;

    await Service.create({
      name,
      type,
      description,
      pricing: {
        monthly: monthlyPrice,
        yearly: yearlyPrice
      },
      specifications: {
        cpu: cpu || null,
        ram: ram || null,
        storage: storage || null,
        tld: tld || null
      }
    });

    res.redirect('/services');
  } catch (error) {
    res.redirect('/services');
  }
});

// Edit Service
router.get('/edit/:id', requireAuth, requireServiceRole, async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    const editService = await Service.findById(req.params.id);
    res.render('services', {
      admin: req.session.admin,
      services,
      editService
    });
  } catch (error) {
    res.redirect('/services');
  }
});

// Update Service
router.put('/update/:id', requireAuth, requireServiceRole, async (req, res) => {
  try {
    const { name, type, description, monthlyPrice, yearlyPrice, cpu, ram, storage, tld } = req.body;

    await Service.findByIdAndUpdate(req.params.id, {
      name,
      type,
      description,
      pricing: {
        monthly: monthlyPrice,
        yearly: yearlyPrice
      },
      specifications: {
        cpu: cpu || null,
        ram: ram || null,
        storage: storage || null,
        tld: tld || null
      }
    });

    res.redirect('/services');
  } catch (error) {
    res.redirect('/services');
  }
});

// Delete Service
router.delete('/delete/:id', requireAuth, requireServiceRole, async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.redirect('/services');
  } catch (error) {
    res.redirect('/services');
  }
});

module.exports = router;