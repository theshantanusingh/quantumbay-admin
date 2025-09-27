const mongoose = require('mongoose');

/**
 * Log schema for tracking admin actions and system events
 */
const logSchema = new mongoose.Schema({
  admin: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
  },
  action: {
    type: String,
    required: true,
    enum: ['create', 'update', 'delete', 'login', 'logout', 'view']
  },
  resource: {
    type: String,
    required: true,
    enum: ['admin', 'customer', 'service', 'order', 'report', 'setting']
  },
  resourceId: {
    type: mongoose.Schema.Types.ObjectId,
    required: false
  },
  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  ipAddress: String,
  userAgent: String
}, { timestamps: true });

// Index for efficient querying
logSchema.index({ admin: 1, createdAt: -1 });
logSchema.index({ action: 1, resource: 1 });

module.exports = mongoose.model('Log', logSchema);