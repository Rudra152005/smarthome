const express = require('express');
const router = express.Router();
const {
  getLatestSensorData,
  getSensorHistory,
} = require('../controllers/sensorController');

router.route('/latest').get(getLatestSensorData);
router.route('/history').get(getSensorHistory);

module.exports = router;
