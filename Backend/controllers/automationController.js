const Automation = require('../models/Automation');

// Get all rules
const getRules = async (req, res) => {
  try {
    const rules = await Automation.find({});
    res.json(rules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create a rule
const createRule = async (req, res) => {
  try {
    const { condition, action, enabled } = req.body;
    const rule = new Automation({ condition, action, enabled });
    const createdRule = await rule.save();
    res.status(201).json(createdRule);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a rule
const updateRule = async (req, res) => {
  try {
    const { condition, action, enabled } = req.body;
    const rule = await Automation.findById(req.params.id);

    if (rule) {
      if (condition !== undefined) rule.condition = condition;
      if (action !== undefined) rule.action = action;
      if (enabled !== undefined) rule.enabled = enabled;
      
      const updatedRule = await rule.save();
      res.json(updatedRule);
    } else {
      res.status(404).json({ message: 'Rule not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a rule
const deleteRule = async (req, res) => {
  try {
    const rule = await Automation.findByIdAndDelete(req.params.id);
    if (rule) {
      res.json({ message: 'Rule removed' });
    } else {
      res.status(404).json({ message: 'Rule not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRules,
  createRule,
  updateRule,
  deleteRule,
};
