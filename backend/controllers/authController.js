// exports.signup = async (req, res) => {
//   try {
//     const { name, email, password, phone, address } = req.body || {};

//     if (!name || !email || !password) {
//       return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
//     }

//     // Temporary stub for testing
//     return res.json({
//       success: true,
//       message: 'Signup successful!',
//       token: 'sample-token',
//       user: { name, email, phone, address }
//     });
//   } catch (err) {
//     console.error('authController.signup error:', err);
//     return res.status(500).json({ success: false, message: 'Server error' });
//   }
// };

// exports.signin = async (req, res) => {
//   try {
//     const { email, password } = req.body || {};
//     if (!email || !password) {
//       return res.status(400).json({ success: false, message: 'Email and password are required.' });
//     }

//     return res.json({
//       success: true,
//       message: 'Signin successful!',
//       token: 'sample-token',
//       user: { name: 'Test User', email }
//     });
//   } catch (err) {
//     console.error('authController.signin error:', err);
//     return res.status(500).json({ success: false, message: 'Server error' });
//   }
// };

// exports.getProfile = async (req, res) => {
//   return res.json({
//     success: true,
//     user: { id: '1', name: 'Stub User', email: 'stub@example.com' }
//   });
// };





// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const User = require('../models/User');

// exports.signup = async (req, res) => {
//   try {
//     const { name, email, password, phone, address, role } = req.body;

//     // 1️⃣ Validate
//     if (!name || !email || !password || !phone || !address?.city) {
//       return res.status(400).json({
//         success: false,
//         message: 'Please fill all required fields (name, email, password, phone, city).',
//       });
//     }

//     // 2️⃣ Check existing user
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({
//         success: false,
//         message: 'User already exists with this email.',
//       });
//     }

//     // 3️⃣ Create user (password auto-hashed via pre-save hook)
//     const user = await User.create({
//       name,
//       email,
//       password,
//       phone,
//       address,
//       role: role || 'user',
//     });

//     // 4️⃣ Generate JWT token
//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || 'default_secret',
//       { expiresIn: '7d' }
//     );

//     res.status(201).json({
//       success: true,
//       message: 'Signup successful!',
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         address: user.address,
//         role: user.role,
//       },
//     });
//   } catch (err) {
//     console.error('authController.signup error:', err);
//     res.status(500).json({
//       success: false,
//       message: err.message || 'Server error',
//     });
//   }
// };

// exports.signin = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // 1️⃣ Validate
//     if (!email || !password) {
//       return res.status(400).json({
//         success: false,
//         message: 'Email and password are required.',
//       });
//     }

//     // 2️⃣ Find user
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid email or password.',
//       });
//     }

//     // 3️⃣ Compare password
//     const isMatch = await user.comparePassword(password);
//     if (!isMatch) {
//       return res.status(400).json({
//         success: false,
//         message: 'Invalid email or password.',
//       });
//     }

//     // 4️⃣ Create JWT
//     const token = jwt.sign(
//       { id: user._id, email: user.email },
//       process.env.JWT_SECRET || 'default_secret',
//       { expiresIn: '7d' }
//     );

//     res.json({
//       success: true,
//       message: 'Signin successful!',
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//         address: user.address,
//         role: user.role,
//       },
//     });
//   } catch (err) {
//     console.error('authController.signin error:', err);
//     res.status(500).json({
//       success: false,
//       message: err.message || 'Server error',
//     });
//   }
// };

// exports.getProfile = async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).select('-password');
//     if (!user) {
//       return res.status(404).json({ success: false, message: 'User not found' });
//     }

//     res.json({ success: true, user });
//   } catch (err) {
//     console.error('authController.getProfile error:', err);
//     res.status(500).json({
//       success: false,
//       message: err.message || 'Server error',
//     });
//   }
// };






const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// 🟢 Register User
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, city, role = "user" } = req.body;

    console.log("📝 Registration attempt:", { name, email, phone, city });

    // ✅ Validate all fields
    if (!name || !email || !password || !phone || !city) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // ✅ Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: "Please enter a valid email" });
    }

    // ✅ Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "User already exists with this email" });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // ✅ Create user
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      phone: phone.trim(),
      address: { city: city.trim() },
      role: role || "user",
    });

    // ✅ Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { 
      expiresIn: process.env.JWT_EXPIRE 
    });

    // ✅ Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role,
        phone: user.phone,
        city: user.address.city
      },
    });

  } catch (error) {
    console.error("❌ Registration error:", error);
    
    if (error.code === 11000) {
      return res.status(409).json({ 
        success: false, 
        message: "User already exists with this email" 
      });
    }
    
    res.status(500).json({ 
      success: false, 
      message: "Server error during registration" 
    });
  }
};

// 🟢 Login User
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("🔐 Login attempt:", { email });

    if (!email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: "Email and password are required" 
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: "Invalid email or password" 
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ 
        success: false, 
        message: "Invalid email or password" 
      });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { 
      expiresIn: process.env.JWT_EXPIRE 
    });

    // ✅ Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: { 
        id: user._id, 
        name: user.name, 
        email: user.email, 
        role: user.role,
        phone: user.phone,
        city: user.address.city
      },
    });

  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Server error during login" 
    });
  }
};