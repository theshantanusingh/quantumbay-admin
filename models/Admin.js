const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

/**
 * Admin user schema for system administrators
 * @typedef {Object} Admin
 * @property {string} username - Unique username for the admin
 * @property {string} email - Unique email address
 * @property {string} password - Hashed password
 * @property {string} role - Admin role (super_admin, service_manager, financial_admin)
 * @property {Date} createdAt - Creation timestamp
 * @property {Date} updatedAt - Last update timestamp
 */
const adminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['super_admin', 'service_manager', 'financial_admin'], 
    default: 'service_manager' 
  }
}, { timestamps: true });

/**
 * Pre-save middleware to hash password before saving
 * @param {Function} next - Next middleware function
 */
adminSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model('Admin', adminSchema);