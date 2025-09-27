const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
require('dotenv').config();

const debugLogin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const admin = await Admin.findOne({ email: 'admin@quantumbay.com' });

    if (!admin) {
      console.log('❌ Admin user not found!');
      console.log('Creating admin user...');

      const hashedPassword = await bcrypt.hash('admin123', 10);
      const newAdmin = await Admin.create({
        username: 'admin',
        email: 'admin@quantumbay.com',
        password: hashedPassword,
        role: 'super_admin'
      });

      console.log('✅ Admin created successfully!');
      console.log('Email: admin@quantumbay.com');
      console.log('Password: admin123');
      console.log('Hashed password length:', hashedPassword.length);
    } else {
      console.log('✅ Admin user found:');
      console.log('- Email:', admin.email);
      console.log('- Username:', admin.username);
      console.log('- Role:', admin.role);
      console.log('- Password length:', admin.password.length);
      console.log('- Password starts with:', admin.password.substring(0, 10) + '...');

      // Test password comparison
      const isValid = await bcrypt.compare('admin123', admin.password);
      console.log('- Password "admin123" matches:', isValid);

      if (!isValid) {
        console.log('❌ Password does not match! Resetting...');
        const hashedPassword = await bcrypt.hash('admin123', 10);
        admin.password = hashedPassword;
        await admin.save();
        console.log('✅ Password reset successfully!');
      }
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
};

debugLogin();