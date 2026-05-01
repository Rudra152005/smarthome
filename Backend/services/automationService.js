const Automation = require('../models/Automation');
const Device = require('../models/Device');

/**
 * Evaluates automation rules based on incoming sensor data
 * @param {Object} sensorData - The latest sensor reading { temperature, humidity, motion }
 * @param {Object} io - Socket.io instance to emit device updates
 */
const evaluateRules = async (sensorData, io) => {
  try {
    const rules = await Automation.find({ enabled: true });

    for (const rule of rules) {
      // Condition example: "temperature > 30"
      // Action example: "turn_on_ac"
      
      const { condition, action } = rule;
      let conditionMet = false;

      // Parse condition safely
      // A simple parser for conditions like "temperature > 30", "motion == true"
      const match = condition.match(/([a-zA-Z]+)\s*(>|<|>=|<=|==|===)\s*([\w.]+)/);
      
      if (match) {
        const field = match[1];
        const operator = match[2];
        let value = match[3];

        if (value === 'true') value = true;
        else if (value === 'false') value = false;
        else if (!isNaN(value)) value = Number(value);

        const sensorValue = sensorData[field];

        switch (operator) {
          case '>': conditionMet = sensorValue > value; break;
          case '<': conditionMet = sensorValue < value; break;
          case '>=': conditionMet = sensorValue >= value; break;
          case '<=': conditionMet = sensorValue <= value; break;
          case '==': 
          case '===': conditionMet = sensorValue === value; break;
        }
      }

      if (conditionMet) {
        await executeAction(action, io);
      }
    }
  } catch (error) {
    console.error('Error evaluating automation rules:', error);
  }
};

/**
 * Executes the corresponding action for a met condition
 * @param {String} actionString - The action to perform (e.g., "turn_on_ac")
 * @param {Object} io - Socket.io instance
 */
const executeAction = async (actionString, io) => {
  try {
    // Basic mapping of action strings to device updates
    // In a real app, this would be more dynamic (e.g., matching action to device ID)
    
    let deviceType;
    let targetStatus;

    if (actionString === 'turn_on_ac') {
      deviceType = 'ac';
      targetStatus = true;
    } else if (actionString === 'turn_off_ac') {
      deviceType = 'ac';
      targetStatus = false;
    } else if (actionString === 'turn_on_light') {
      deviceType = 'light';
      targetStatus = true;
    } else if (actionString === 'turn_off_light') {
      deviceType = 'light';
      targetStatus = false;
    } else {
      return; // Unknown action
    }

    // Find a device of the target type that isn't already in the target status
    const devices = await Device.find({ type: deviceType, status: !targetStatus });

    for (const device of devices) {
      device.status = targetStatus;
      await device.save();
      console.log(`Automation Triggered: ${device.name} turned ${targetStatus ? 'ON' : 'OFF'}`);
      
      // Emit the update via Socket.IO
      if (io) {
        io.emit('deviceUpdate', device);
      }
    }
  } catch (error) {
    console.error('Error executing automation action:', error);
  }
};

module.exports = {
  evaluateRules,
};
