const express = require("express");
const router = express.Router();

const {
  registerUser,
  getRegistrations,
} = require("../controllers/registrationController");

router.post("/", registerUser);
router.get("/", getRegistrations);

module.exports = router;