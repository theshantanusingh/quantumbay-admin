const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['domain', 'vps', 'cloud', 'hosting', 'security'], required: true },
  description: String,
  pricing: {
    monthly: Number,
    yearly: Number
  },
  specifications: {
    cpu: Number,
    ram: Number,
    storage: Number,
    bandwidth: Number,
    tld: String, // for domains
    backup: Boolean,
    ssl: Boolean
  },
  features: [String], // Array of feature descriptions
  category: {
    type: String,
    enum: ['hosting', 'domain', 'cloud', 'security', 'email'],
    required: true
  },
  isActive: { type: Boolean, default: true },
  isPopular: { type: Boolean, default: false },
  sortOrder: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);