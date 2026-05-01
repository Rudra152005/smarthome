const Sensor = require('../models/Sensor');
const { evaluateRules } = require('../services/automationService');

/**
 * Starts generating and saving fake sensor data every 5 seconds
 * @param {Object} io - Socket.io instance
 */
const startSimulation = (io) => {
  setInterval(async () => {
    try {
      // Generate random sensor values
      const newSensorData = {
        temperature: (Math.random() * (35 - 15) + 15).toFixed(1), // 15 to 35 C
        humidity: (Math.random() * (80 - 30) + 30).toFixed(1),    // 30 to 80 %
        motion: Math.random() > 0.8,                              // 20% chance of motion
      };

      // Save to database
      const sensorRecord = new Sensor(newSensorData);
      const savedData = await sensorRecord.save();

      // Emit via Socket.IO
      io.emit('sensorUpdate', savedData);

      // Evaluate automation rules based on new data
      await evaluateRules(savedData, io);

    } catch (error) {
      console.error('Simulation error:', error);
    }
  }, 5000); // Every 5 seconds
};

module.exports = {
  startSimulation,
};
