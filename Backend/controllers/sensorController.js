const Sensor = require('../models/Sensor');

// Get latest sensor data
const getLatestSensorData = async (req, res) => {
  try {
    // Get the most recent sensor reading
    const sensorData = await Sensor.findOne().sort({ createdAt: -1 });
    if (sensorData) {
      res.json(sensorData);
    } else {
      res.status(404).json({ message: 'No sensor data found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get sensor history (e.g., last 50 readings)
const getSensorHistory = async (req, res) => {
  try {
    const history = await Sensor.find().sort({ createdAt: -1 }).limit(50);
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getLatestSensorData,
  getSensorHistory,
};
