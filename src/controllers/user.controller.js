const User = require("../models/user.model");

// Register user (Admin only)
const register = async (req, res, next) => {
  try {
    const {
      username,
      email,
      password,
      firstName,
      lastName,
      role = "Customer", // Default to Customer role
      tokenFanpage,
      tokenMessage,
      scenario,
      products,
    } = req.body;

    // Validate required fields
    if (!username || !email || !password || !firstName || !lastName) {
      return res.status(400).json({
        success: false,
        error:
          "Username, email, password, firstName, and lastName are required",
      });
    }

    // Validate role - only allow Customer role for registration
    if (role && role !== "Customer") {
      return res.status(400).json({
        success: false,
        error: "Only Customer role can be created through registration",
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: "User already exists",
      });
    }

    // Create user (always Customer role)
    const user = await User.create({
      username,
      email,
      password,
      firstName,
      lastName,
      role: "Customer", // Force Customer role
      tokenFanpage: tokenFanpage || "",
      tokenMessage: tokenMessage || "",
      scenario: scenario || "",
      products: products || [],
    });

    res.status(201).json({
      success: true,
      data: {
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
      message: "Customer account created successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Login user
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: "Please provide email and password",
      });
    }

    // Find user and populate products
    const user = await User.findOne({ email })
      .select("+password")
      .populate("products");
    if (!user) {
      return res.status(400).json({
        success: false,
        error: "Invalid credentials",
      });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        error: "Invalid credentials",
      });
    }

    const token = user.generateToken();

    res.json({
      success: true,
      data: {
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
        token,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get current user
const getMe = async (req, res, next) => {
  try {
    // Populate products for the current user
    const user = await User.findById(req.user._id).populate("products");

    res.json({
      success: true,
      data: {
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
    });
  } catch (error) {
    next(error);
  }
};

// Update user profile
const updateProfile = async (req, res, next) => {
  try {
    const { firstName, lastName, tokenFanpage, tokenMessage, scenario } =
      req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        firstName,
        lastName,
        tokenFanpage,
        tokenMessage,
        scenario,
      },
      { new: true, runValidators: true }
    ).populate("products");

    res.json({
      success: true,
      data: {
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
    });
  } catch (error) {
    next(error);
  }
};

// Create admin user (Public - for initial setup)
const createAdmin = async (req, res, next) => {
  try {
    const {
      username,
      email,
      password,
      firstName,
      lastName,
      tokenFanpage,
      tokenMessage,
      scenario,
      products,
    } = req.body;

    // Validate required fields
    if (!username || !email || !password || !firstName || !lastName) {
      return res.status(400).json({
        success: false,
        error:
          "Username, email, password, firstName, and lastName are required",
      });
    }

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: "User already exists",
      });
    }

    // Create admin user
    const admin = await User.create({
      username,
      email,
      password,
      firstName,
      lastName,
      role: "Admin", // Force Admin role
      tokenFanpage: tokenFanpage || "",
      tokenMessage: tokenMessage || "",
      scenario: scenario || "",
      products: products || [],
    });

    res.status(201).json({
      success: true,
      data: {
        user: {
          _id: admin._id,
          username: admin.username,
          email: admin.email,
          firstName: admin.firstName,
          lastName: admin.lastName,
          role: admin.role,
          tokenFanpage: admin.tokenFanpage,
          tokenMessage: admin.tokenMessage,
          scenario: admin.scenario,
          products: admin.products,
        },
      },
      message: "Admin account created successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Get all users (Admin only)
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password").populate("products");

    res.json({
      success: true,
      count: users.length,
      data: {
        users,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get user by ID (Admin only)
const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select("-password")
      .populate("products");

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    res.json({
      success: true,
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Update user by ID (Admin only)
const updateUserById = async (req, res, next) => {
  try {
    const { firstName, lastName, role, tokenFanpage, tokenMessage, scenario } =
      req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        firstName,
        lastName,
        role,
        tokenFanpage,
        tokenMessage,
        scenario,
      },
      { new: true, runValidators: true }
    )
      .select("-password")
      .populate("products");

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    res.json({
      success: true,
      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Delete user by ID (Admin only)
const deleteUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found",
      });
    }

    // Import Product model
    const Product = require("../models/product.model");

    // Delete all products created by this user
    const deletedProducts = await Product.deleteMany({ byUserName: user.username });

    // Delete the user
    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      data: {
        deletedUser: {
          _id: user._id,
          username: user.username,
          email: user.email,
        },
        deletedProductsCount: deletedProducts.deletedCount,
      },
      message: `User and ${deletedProducts.deletedCount} related products deleted successfully`,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  createAdmin,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById,
};
