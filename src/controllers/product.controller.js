const Product = require("../models/product.model");
const User = require("../models/user.model");

// Create product (Customer only)
const createProduct = async (req, res, next) => {
  try {
    // Check if user is Customer
    if (req.user.role !== "Customer") {
      return res.status(403).json({
        success: false,
        error: "Only customers can create products",
      });
    }

    const { name, price, coupon, description, link } = req.body;

    // Validate required fields
    if (!name || !price) {
      return res.status(400).json({
        success: false,
        error: "Name and price are required",
      });
    }

    // Create product
    const product = await Product.create({
      name,
      price,
      coupon,
      description,
      link,
      byUserName: req.user.username,
    });

    // Add product to user's list
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $addToSet: { products: product._id } },
      { new: true }
    ).populate("products");

    res.status(201).json({
      success: true,
      data: {
        product,
        user: {
          _id: user._id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          tokenFanpage: user.tokenFanpage,
          tokenMessage: user.tokenMessage,
          scenario: user.scenario,
          products: user.products,
        },
      },
      message: "Product created and added to your list successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Get all products (Public)
const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.find();

    res.json({
      success: true,
      count: products.length,
      data: {
        products,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get my products (Customer only)
const getMyProducts = async (req, res, next) => {
  try {
    const products = await Product.find({ byUserName: req.user.username });

    res.json({
      success: true,
      count: products.length,
      data: {
        products,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single product by ID (Public)
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    res.json({
      success: true,
      data: {
        product,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update product (Customer only)
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    // Check if user owns the product
    if (product.byUserName !== req.user.username) {
      return res.status(403).json({
        success: false,
        error: "You can only update your own products",
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: {
        product: updatedProduct,
      },
      message: "Product updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Delete product (Customer only)
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    // Check if user owns the product
    if (product.byUserName !== req.user.username) {
      return res.status(403).json({
        success: false,
        error: "You can only delete your own products",
      });
    }

    // Remove product from user's list
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { products: product._id },
    });

    // Delete the product
    await Product.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getMyProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
