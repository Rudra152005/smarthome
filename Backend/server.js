const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const dotenv = require('dotenv');
const cors = require('cors');

// Internal Imports
const connectDB = require('./config/db');
const deviceRoutes = require('./routes/deviceRoutes');
const sensorRoutes = require('./routes/sensorRoutes');
const automationRoutes = require('./routes/automationRoutes');
const socketHandler = require('./sockets/socketHandler');
const { startSimulation } = require('./utils/simulator');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express App
const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: '*', // In production, replace with actual frontend URL
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/devices', deviceRoutes);
app.use('/api/sensors', sensorRoutes);
app.use('/api/automation', automationRoutes);

// Base route for health check
app.get('/', (req, res) => {
  res.send('Smart Home API is running...');
});

// Setup Socket.IO Logic
socketHandler(io);

// Start Sensor Simulation
startSimulation(io);

// Start Server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
