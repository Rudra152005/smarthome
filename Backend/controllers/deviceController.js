const Device = require('../models/Device');

// Get all devices
const getDevices = async (req, res) => {
  try {
    const devices = await Device.find({});
    res.json(devices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a new device
const createDevice = async (req, res) => {
  try {
    const { name, type, status, value } = req.body;
    const device = new Device({ name, type, status, value });
    const createdDevice = await device.save();
    res.status(201).json(createdDevice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a device
const updateDevice = async (req, res) => {
  try {
    const { status, value } = req.body;
    const device = await Device.findById(req.params.id);

    if (device) {
      if (status !== undefined) device.status = status;
      if (value !== undefined) device.value = value;
      
      const updatedDevice = await device.save();
      res.json(updatedDevice);
    } else {
      res.status(404).json({ message: 'Device not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a device
const deleteDevice = async (req, res) => {
  try {
    const device = await Device.findByIdAndDelete(req.params.id);
    if (device) {
      res.json({ message: 'Device removed' });
    } else {
      res.status(404).json({ message: 'Device not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDevices,
  createDevice,
  updateDevice,
  deleteDevice,
};
