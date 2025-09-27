const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const Admin = require('./models/Admin');
const Service = require('./models/Service');
const Customer = require('./models/Customer');
const Order = require('./models/Order');
const Log = require('./models/Log');
const Notification = require('./models/Notification');

// Generate random data helpers
const getRandomElement = (array) => array[Math.floor(Math.random() * array.length)];
const getRandomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomDate = (daysBack = 365) => {
  const date = new Date();
  date.setDate(date.getDate() - getRandomNumber(0, daysBack));
  return date;
};

const createSampleData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Admin.deleteMany({}),
      Service.deleteMany({}),
      Customer.deleteMany({}),
      Order.deleteMany({}),
      Log.deleteMany({}),
      Notification.deleteMany({})
    ]);

    console.log('Cleared existing data');

    // Sample Admins (hash passwords manually since insertMany bypasses pre-save hooks)
    const hashedPassword = await bcrypt.hash('admin123', 10);

    const admins = await Admin.insertMany([
      {
        username: 'superadmin',
        email: 'superadmin@quantumbay.com',
        password: hashedPassword,
        role: 'super_admin'
      },
      {
        username: 'service_manager',
        email: 'services@quantumbay.com',
        password: hashedPassword,
        role: 'service_manager'
      },
      {
        username: 'finance_admin',
        email: 'finance@quantumbay.com',
        password: hashedPassword,
        role: 'financial_admin'
      }
    ]);

    // Sample Services (50 services)
    const serviceTemplates = [
      { name: '.com Domain', type: 'domain', pricing: { monthly: 1.25, yearly: 15 }, specs: { tld: '.com' } },
      { name: '.org Domain', type: 'domain', pricing: { monthly: 1.50, yearly: 18 }, specs: { tld: '.org' } },
      { name: '.net Domain', type: 'domain', pricing: { monthly: 1.75, yearly: 21 }, specs: { tld: '.net' } },
      { name: 'Basic VPS', type: 'vps', pricing: { monthly: 25, yearly: 300 }, specs: { cpu: 2, ram: 4, storage: 50 } },
      { name: 'Standard VPS', type: 'vps', pricing: { monthly: 45, yearly: 540 }, specs: { cpu: 4, ram: 8, storage: 100 } },
      { name: 'Premium VPS', type: 'vps', pricing: { monthly: 75, yearly: 900 }, specs: { cpu: 8, ram: 16, storage: 200 } },
      { name: 'Cloud Starter', type: 'cloud', pricing: { monthly: 35, yearly: 420 }, specs: { cpu: 2, ram: 4, storage: 50 } },
      { name: 'Cloud Standard', type: 'cloud', pricing: { monthly: 65, yearly: 780 }, specs: { cpu: 4, ram: 8, storage: 100 } },
      { name: 'Cloud Professional', type: 'cloud', pricing: { monthly: 120, yearly: 1440 }, specs: { cpu: 8, ram: 16, storage: 250 } },
      { name: 'Shared Hosting Basic', type: 'hosting', pricing: { monthly: 5, yearly: 60 }, specs: { storage: 10 } },
      { name: 'Shared Hosting Pro', type: 'hosting', pricing: { monthly: 15, yearly: 180 }, specs: { storage: 50 } },
      { name: 'SSL Certificate Basic', type: 'security', pricing: { monthly: 10, yearly: 120 }, specs: {} },
      { name: 'SSL Certificate Wildcard', type: 'security', pricing: { monthly: 50, yearly: 600 }, specs: {} }
    ];

    const services = [];
    for (let i = 0; i < 50; i++) {
      const template = getRandomElement(serviceTemplates);
      services.push({
        name: `${template.name} ${i + 1}`,
        type: template.type,
        category: template.type === 'domain' ? 'domain' : template.type === 'vps' || template.type === 'cloud' ? 'cloud' : template.type,
        description: `Professional ${template.name.toLowerCase()} service with excellent support`,
        pricing: template.pricing,
        specifications: template.specs,
        features: ['24/7 Support', '99.9% Uptime', 'Free Migration', 'Backup Included'],
        isActive: Math.random() > 0.1, // 90% active
        isPopular: Math.random() > 0.8 // 20% popular
      });
    }
    const insertedServices = await Service.insertMany(services);

    // Sample Customers (100 customers)
    const customerNames = [
      'John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Brown', 'Charlie Wilson', 'Diana Davis', 'Edward Miller',
      'Fiona Garcia', 'George Martinez', 'Helen Lopez', 'Ian Gonzalez', 'Julia Anderson', 'Kevin Thomas',
      'Laura Jackson', 'Michael White', 'Nancy Harris', 'Oliver Clark', 'Paula Lewis', 'Quincy Robinson',
      'Rachel Walker', 'Steven Hall', 'Tina Allen', 'Ulysses Young', 'Victoria King', 'William Wright',
      'Xena Hill', 'Yosef Adams', 'Zoe Baker', 'Aaron Nelson', 'Bella Carter'
    ];

    const companies = [
      'TechCorp', 'WebSolutions', 'DigitalAgency', 'EcommercePro', 'StartupInc', 'ConsultingGroup',
      'MarketingHub', 'DesignStudio', 'SoftwareLabs', 'CloudServices', 'DataSystems', 'InnovateTech'
    ];

    const customers = [];
    for (let i = 0; i < 100; i++) {
      const name = getRandomElement(customerNames) + ' ' + (i + 1);
      customers.push({
        name,
        email: `customer${i + 1}@example.com`,
        phone: `+1${getRandomNumber(200, 999)}${getRandomNumber(1000000, 9999999)}`,
        company: Math.random() > 0.3 ? getRandomElement(companies) : undefined,
        address: {
          street: `${getRandomNumber(100, 9999)} Main St`,
          city: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'][getRandomNumber(0, 4)],
          state: ['NY', 'CA', 'IL', 'TX', 'AZ'][getRandomNumber(0, 4)],
          zipCode: getRandomNumber(10000, 99999).toString(),
          country: 'USA'
        },
        status: getRandomElement(['active', 'active', 'active', 'suspended', 'inactive']),
        totalSpent: getRandomNumber(0, 5000),
        lastOrderDate: getRandomDate(180),
        notes: Math.random() > 0.7 ? 'VIP customer with special requirements' : undefined
      });
    }
    const insertedCustomers = await Customer.insertMany(customers);

    // Sample Orders (200 orders)
    const orders = [];
    for (let i = 0; i < 200; i++) {
      const customer = getRandomElement(insertedCustomers);
      const service = getRandomElement(insertedServices);
      const billingCycle = getRandomElement(['monthly', 'yearly']);
      const amount = billingCycle === 'monthly' ? service.pricing.monthly : service.pricing.yearly;
      const status = getRandomElement(['active', 'active', 'active', 'pending', 'suspended', 'cancelled']);

      orders.push({
        customer: customer._id,
        service: service._id,
        billingCycle,
        amount,
        status,
        paymentMethod: getRandomElement(['credit_card', 'paypal', 'bank_transfer']),
        paymentStatus: status === 'active' ? 'paid' : getRandomElement(['paid', 'pending', 'failed']),
        nextBilling: status === 'active' ? new Date(Date.now() + (billingCycle === 'monthly' ? 30 : 365) * 24 * 60 * 60 * 1000) : undefined,
        lastPaymentDate: getRandomDate(90),
        notes: Math.random() > 0.8 ? 'Special discount applied' : undefined,
        discount: Math.random() > 0.9 ? getRandomNumber(5, 20) : 0
      });
    }
    const insertedOrders = await Order.insertMany(orders);

    // Sample Logs (50 logs)
    const actions = ['create', 'update', 'delete', 'login', 'logout', 'view'];
    const resources = ['admin', 'customer', 'service', 'order', 'report', 'setting'];

    const logs = [];
    for (let i = 0; i < 50; i++) {
      logs.push({
        admin: getRandomElement(admins)._id,
        action: getRandomElement(actions),
        resource: getRandomElement(resources),
        resourceId: getRandomElement([...insertedCustomers, ...insertedServices, ...insertedOrders])._id,
        details: { ip: `192.168.1.${getRandomNumber(1, 255)}`, userAgent: 'Mozilla/5.0...' },
        ipAddress: `192.168.1.${getRandomNumber(1, 255)}`,
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      });
    }
    await Log.insertMany(logs);

    // Sample Notifications (20 notifications)
    const notifications = [];
    for (let i = 0; i < 20; i++) {
      notifications.push({
        title: `System Alert ${i + 1}`,
        message: `This is a sample notification message ${i + 1} for testing purposes.`,
        type: getRandomElement(['info', 'warning', 'error', 'success']),
        priority: getRandomElement(['low', 'medium', 'high']),
        recipients: Math.random() > 0.5 ? [getRandomElement(admins)._id] : undefined,
        isGlobal: Math.random() > 0.7,
        expiresAt: Math.random() > 0.8 ? new Date(Date.now() + getRandomNumber(1, 30) * 24 * 60 * 60 * 1000) : undefined,
        actionUrl: Math.random() > 0.6 ? '/dashboard' : undefined
      });
    }
    await Notification.insertMany(notifications);

    console.log('Sample data created successfully!');
    console.log(`Created: ${admins.length} admins, ${insertedServices.length} services, ${insertedCustomers.length} customers, ${insertedOrders.length} orders`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

createSampleData();