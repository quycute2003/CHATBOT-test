const express = require("express");
const { protect, authorize } = require("../middleware/auth");
const {
  createProduct,
  getMyProducts,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} = require("../controllers/product.controller");

const router = express.Router();

// Product routes
router.post("/", protect, createProduct);
router.get("/my", protect, getMyProducts);
router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.put("/:id", protect, updateProduct);
router.delete("/:id", protect, deleteProduct);

module.exports = router;