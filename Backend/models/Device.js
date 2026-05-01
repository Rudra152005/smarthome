const mongoose = require('mongoose');

const deviceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: {
    type: String, // e.g., 'light', 'ac', 'fan', 'door'
    required: true,
  },
  status: {
    type: Boolean, // true for ON, false for OFF
    default: false,
  },
  value: {
    type: Number, // Optional: e.g., temperature for AC or speed for Fan
    default: null,
  },
}, { timestamps: true });

module.exports = mongoose.model('Device', deviceSchema);
