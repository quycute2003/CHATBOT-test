const express = require("express");
const { protect } = require("../middleware/auth");
const { sendMessage } = require("../controllers/chat.controller");

const router = express.Router();

// Chat routes
router.post("/send", protect, sendMessage);

module.exports = router;
