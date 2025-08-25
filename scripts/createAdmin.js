require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../src/models/user.model');

const createAdmin = async () => {
  try {
    // Connect to database
    const mongoURI = process.env.MONGODB_URI;
    if (!mongoURI) {
      console.error('MONGODB_URI is not defined in environment variables');
      process.exit(1);
    }

    await mongoose.connect(mongoURI);
    console.log('Database connected successfully');

  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }

  try {
    // Admin account details
    const adminData = {
      username: 'admin',
      email: 'admin@chatbot.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'Admin',
      tokenFanpage: '',
      tokenMessage: '',
      scenario: ''
    };

    // Check if admin already exists
    const existingAdmin = await User.findOne({ 
      $or: [{ email: adminData.email }, { username: adminData.username }] 
    });

    if (existingAdmin) {
      console.log('Admin account already exists');
      console.log('Username:', existingAdmin.username);
      console.log('Email:', existingAdmin.email);
      console.log('Role:', existingAdmin.role);
      process.exit(0);
    }

    // Hash password
    const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
    const hashedPassword = await bcrypt.hash(adminData.password, saltRounds);

    // Create admin user
    const admin = await User.create({
      ...adminData,
      password: hashedPassword
    });

    console.log('Admin account created successfully!');
    console.log('Admin Details:');
    console.log('Username:', admin.username);
    console.log('Email:', admin.email);
    console.log('Role:', admin.role);
    console.log('Password:', adminData.password);
    console.log('\nPlease change the password after first login!');

  } catch (error) {
    console.error('Error creating admin:', error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

// Run the script
console.log('Starting admin creation script...\n');
createAdmin();
