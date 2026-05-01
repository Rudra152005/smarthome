const Device = require('../models/Device');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log(`New client connected: ${socket.id}`);

    // Listen for toggleDevice events from clients
    socket.on('toggleDevice', async (data) => {
      try {
        const { id, status } = data;
        const device = await Device.findById(id);
        
        if (device) {
          device.status = status;
          const updatedDevice = await device.save();
          
          // Emit deviceUpdate to ALL connected clients (including the sender)
          io.emit('deviceUpdate', updatedDevice);
          console.log(`Device toggled: ${updatedDevice.name} to ${status ? 'ON' : 'OFF'}`);
        }
      } catch (error) {
        console.error('Error toggling device:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
};
