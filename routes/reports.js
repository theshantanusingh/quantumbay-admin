const express = require('express');
const Order = require('../models/Order');
const Customer = require('../models/Customer');
const Service = require('../models/Service');
const router = express.Router();

// Auth Middleware
const requireAuth = (req, res, next) => {
  if (req.session.admin) {
    next();
  } else {
    res.redirect('/login');
  }
};

// Reports Dashboard
router.get('/', requireAuth, async (req, res) => {
  try {
    // Get current month data
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    const monthlyRevenue = await Order.aggregate([
      {
        $match: {
          createdAt: { $gte: firstDayOfMonth },
          status: 'active'
        }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' }
        }
      }
    ]);
    
    const recentOrders = await Order.find()
      .populate('customer', 'name email')
      .populate('service', 'name type')
      .sort({ createdAt: -1 })
      .limit(10);
    
    const serviceStats = await Order.aggregate([
      {
        $match: { status: 'active' }
      },
      {
        $lookup: {
          from: 'services',
          localField: 'service',
          foreignField: '_id',
          as: 'serviceData'
        }
      },
      {
        $unwind: '$serviceData'
      },
      {
        $group: {
          _id: '$serviceData.type',
          count: { $sum: 1 },
          revenue: { $sum: '$amount' }
        }
      }
    ]);
    
    res.render('reports', {
      admin: req.session.admin,
      monthlyRevenue: monthlyRevenue[0]?.total || 0,
      recentOrders,
      serviceStats
    });
  } catch (error) {
    res.render('reports', {
      admin: req.session.admin,
      monthlyRevenue: 0,
      recentOrders: [],
      serviceStats: []
    });
  }
});

module.exports = router;
