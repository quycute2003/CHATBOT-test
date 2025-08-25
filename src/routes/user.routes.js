const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  register,
  login,
  getMe,
  updateProfile,
  createAdmin,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById,
} = require("../controllers/user.controller");

const router = express.Router();

// Authentication routes
router.post("/login", login);
router.post("/register", protect, authorize("Admin"), register);

// User profile routes
router.get("/me", protect, getMe);
router.put("/me", protect, updateProfile);

// Admin routes
router.post("/admin", createAdmin);
router.get("/", protect, authorize("Admin"), getAllUsers);
router.get("/:id", protect, authorize("Admin"), getUserById);
router.put("/:id", protect, authorize("Admin"), updateUserById);
router.delete("/:id", protect, authorize("Admin"), deleteUserById);

module.exports = router;
