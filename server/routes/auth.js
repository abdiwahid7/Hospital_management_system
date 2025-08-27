const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Patient = require('../models/Patient');
const auth = require('../middleware/auth');

const router = express.Router();

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// @route   POST /api/auth/register
// @desc    Register user
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { email, password, fullName, role, phone, address } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create user
    const user = new User({
      email,
      password,
      fullName,
      role: role || 'patient',
      phone,
      address
    });

    await user.save();

    // If role is patient, create patient record
    if (user.role === 'patient') {
      const patient = new Patient({
        userId: user._id
      });
      await patient.save();
    }

    // Generate token
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.json({
      success: true,
      token,
      user
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    res.json({ success: true, user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/auth/create-demo-accounts
// @desc    Create demo accounts for testing
// @access  Public (remove in production)
router.post('/create-demo-accounts', async (req, res) => {
  try {
    const demoUsers = [
      { email: 'admin@hospital.com', password: 'admin123', fullName: 'Admin User', role: 'admin' },
      { email: 'doctor@hospital.com', password: 'doctor123', fullName: 'Dr. Smith', role: 'doctor', specialization: 'Cardiology' },
      { email: 'nurse@hospital.com', password: 'nurse123', fullName: 'Nurse Johnson', role: 'nurse' },
      { email: 'patient@hospital.com', password: 'patient123', fullName: 'John Patient', role: 'patient' },
      { email: 'reception@hospital.com', password: 'reception123', fullName: 'Reception Staff', role: 'reception' },
      { email: 'cashier@hospital.com', password: 'cashier123', fullName: 'Cashier Staff', role: 'cashier' },
      { email: 'chemist@hospital.com', password: 'chemist123', fullName: 'Pharmacist', role: 'chemist' }
    ];

    const results = [];

    for (const userData of demoUsers) {
      try {
        // Check if user already exists
        const existingUser = await User.findOne({ email: userData.email });
        if (existingUser) {
          results.push({ email: userData.email, status: 'already exists' });
          continue;
        }

        // Create user
        const user = new User(userData);
        await user.save();

        // Create patient record if role is patient
        if (user.role === 'patient') {
          const patient = new Patient({
            userId: user._id,
            dateOfBirth: new Date('1990-01-01'),
            gender: 'male',
            bloodGroup: 'O+'
          });
          await patient.save();
        }

        results.push({ email: userData.email, status: 'created' });
      } catch (error) {
        results.push({ email: userData.email, status: 'error', error: error.message });
      }
    }

    res.json({
      success: true,
      message: 'Demo accounts creation completed',
      results
    });
  } catch (error) {
    console.error('Demo accounts creation error:', error);
    res.status(500).json({ message: 'Server error creating demo accounts' });
  }
});

module.exports = router;