const mongoose = require('mongoose');

const automationSchema = new mongoose.Schema({
  condition: {
    type: String,
    required: true,
    // Example: "temperature > 30"
  },
  action: {
    type: String,
    required: true,
    // Example: "turn_on_ac"
  },
  enabled: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Automation', automationSchema);
