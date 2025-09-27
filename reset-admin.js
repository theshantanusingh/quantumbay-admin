const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
require('dotenv').config();

const resetAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const hashedPassword = await bcrypt.hash('admin123', 10);

    await Admin.findOneAndUpdate(
      { email: 'admin@quantumbay.com' },
      {
        username: 'admin',
        email: 'admin@quantumbay.com',
        password: hashedPassword,
        role: 'super_admin'
      },
      { upsert: true, new: true }
    );

    console.log('Admin password reset successfully');
    console.log('Login credentials: admin@quantumbay.com / admin123');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

resetAdmin();