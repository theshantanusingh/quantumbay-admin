const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['domain', 'vps', 'cloud'], required: true },
  description: String,
  pricing: {
    monthly: Number,
    yearly: Number
  },
  specifications: {
    cpu: Number,
    ram: Number,
    storage: Number,
    tld: String // for domains
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);