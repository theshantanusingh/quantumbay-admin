const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  company: String,
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  status: { type: String, enum: ['active', 'suspended', 'inactive'], default: 'active' },
  totalSpent: { type: Number, default: 0 },
  lastOrderDate: Date,
  notes: String
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);