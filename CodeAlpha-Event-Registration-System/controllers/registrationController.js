const Registration = require("../models/Registration");

// Register User
exports.registerUser = async (req, res) => {
  try {
    const registration = await Registration.create(req.body);
    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Registrations
exports.getRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find().populate("event");
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};