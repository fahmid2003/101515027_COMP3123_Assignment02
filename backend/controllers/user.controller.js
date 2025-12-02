// controllers/user.controller.js
const User = require('../models/user.model');
const jwt = require('jsonwebtoken');

// Helper function to generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Token expires in 30 days
    });
};

// @desc    Register a new user
// @route   POST /api/v1/user/signup
// @status  201
exports.signup = async (req, res) => {
    const { username, email, password } = req.body;

    // Simple validation (can be replaced by express-validator)
    if (!username || !email || !password) {
        return res.status(400).json({ status: false, message: 'Please enter all fields' });
    }

    try {
        // Check if user already exists
        const userExists = await User.findOne({ $or: [{ email }, { username }] });
        if (userExists) {
            return res.status(400).json({ status: false, message: 'User already exists' });
        }

        // Create new user (password hashing is handled in the model pre-save hook)
        const user = await User.create({ username, email, password });

        // Respond with 201 Created
        return res.status(201).json({
            message: 'User created successfully.',
            user_id: user._id,
        });

    } catch (error) {
        console.error('Signup Error:', error);
        return res.status(500).json({ status: false, message: 'Server error during signup.' });
    }
};

// @desc    Authenticate user & get token
// @route   POST /api/v1/user/login
// @status  200
exports.login = async (req, res) => {
    const { login_id, password } = req.body; // login_id can be email or username

    try {
        // Find user by username OR email
        const user = await User.findOne({
            $or: [{ email: login_id }, { username: login_id }]
        });

        if (user && (await user.matchPassword(password))) {
            // Login successful
            return res.status(200).json({
                message: 'Login successful.',
                jwt_token: generateToken(user._id),
            });
        } else {
            // Unauthorized
            return res.status(401).json({ status: false, message: 'Invalid Username and password' });
        }
    } catch (error) {
        console.error('Login Error:', error);
        return res.status(500).json({ status: false, message: 'Server error during login.' });
    }
};