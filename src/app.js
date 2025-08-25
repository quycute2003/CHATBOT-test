const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./config/database");
const errorHandler = require("./middleware/errorHandler");

// Import routes
const userRoutes = require("./routes/user.routes");
const productRoutes = require("./routes/product.routes");
const chatRoutes = require("./routes/chat.routes");

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Connect to database (non-blocking)
connectDB().catch(err => {
  console.warn('Database connection failed, continuing without database:', err.message);
});

// CORS configuration
app.use(cors());

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection check middleware (more lenient for Vercel)
app.use((req, res, next) => {
  const mongoose = require('mongoose');
  
  // Skip database check for health and root endpoints
  if (req.path === '/health' || req.path === '/') {
    return next();
  }
  
  // Only check database for API routes
  if (req.path.startsWith('/users') || req.path.startsWith('/products') || req.path.startsWith('/chat')) {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        error: "Database connection not available",
        details: `Connection state: ${mongoose.connection.readyState}`
      });
    }
  }
  
  next();
});

// API Routes
app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/chat", chatRoutes);

// Default route
app.get("/", (req, res) => {
  const mongoose = require('mongoose');
  res.json({ 
    message: "Chatbot API is running",
    version: "1.0.0",
    environment: NODE_ENV,
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
    databaseState: mongoose.connection.readyState,
    timestamp: new Date().toISOString(),
    endpoints: {
      users: "/users",
      products: "/products", 
      chat: "/chat",
      health: "/health"
    }
  });
});

// Health check
app.get("/health", (req, res) => {
  const mongoose = require('mongoose');
  res.json({ 
    status: "OK", 
    message: "Server is running",
    environment: NODE_ENV,
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
    databaseState: mongoose.connection.readyState,
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({
    success: false,
    error: `Route ${req.originalUrl} not found`
  });
});

// Error handling
app.use(errorHandler);

// Start server only if not in Vercel environment
if (NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} in ${NODE_ENV} mode`);
  });
}

module.exports = app;