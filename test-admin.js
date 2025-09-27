const mongoose = require('mongoose');
const Admin = require('./models/Admin');
require('dotenv').config();

const testAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const admin = await Admin.findOne({ email: 'admin@quantumbay.com' });
    if (admin) {
      console.log('Admin found:', {
        email: admin.email,
        username: admin.username,
        role: admin.role,
        passwordLength: admin.password.length,
        passwordStartsWith: admin.password.substring(0, 10) + '...'
      });
    } else {
      console.log('No admin found, creating one...');
      const newAdmin = await Admin.create({
        username: 'admin',
        email: 'admin@quantumbay.com',
        password: 'admin123',
        role: 'super_admin'
      });
      console.log('Admin created:', {
        email: newAdmin.email,
        passwordLength: newAdmin.password.length
      });
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

testAdmin();