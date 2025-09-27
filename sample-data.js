const mongoose = require('mongoose');
require('dotenv').config();

const Service = require('./models/Service');
const Customer = require('./models/Customer');
const Order = require('./models/Order');

const createSampleData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Sample Services
    const services = await Service.insertMany([
      {
        name: '.com Domain',
        type: 'domain',
        description: 'Standard .com domain registration',
        pricing: { monthly: 1.25, yearly: 15 },
        specifications: { tld: '.com' }
      },
      {
        name: 'Basic VPS',
        type: 'vps',
        description: '2 CPU cores, 4GB RAM, 50GB SSD',
        pricing: { monthly: 25, yearly: 300 },
        specifications: { cpu: 2, ram: 4, storage: 50 }
      },
      {
        name: 'Cloud Standard',
        type: 'cloud',
        description: 'Scalable cloud instance',
        pricing: { monthly: 50, yearly: 600 },
        specifications: { cpu: 4, ram: 8, storage: 100 }
      }
    ]);

    // Sample Customers
    const customers = await Customer.insertMany([
      {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        status: 'active',
        totalSpent: 540
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '0987654321',
        status: 'active',
        totalSpent: 300
      }
    ]);

    // Sample Orders
    await Order.insertMany([
      {
        customer: customers[0]._id,
        service: services[0]._id,
        billingCycle: 'yearly',
        amount: 15,
        status: 'active',
        nextBilling: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
      },
      {
        customer: customers[1]._id,
        service: services[1]._id,
        billingCycle: 'monthly',
        amount: 25,
        status: 'active',
        nextBilling: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
      }
    ]);

    console.log('Sample data created successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

createSampleData();