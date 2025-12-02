// middleware/auth.js
const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET;
const User = require('../models/user.model');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get token from header (Bearer <token>)
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user ID (without password) to the request
            req.user = await User.findById(decoded.id).select('-password');
            
            if (!req.user) {
                 return res.status(401).json({ status: false, message: 'Not authorized, user not found' });
            }

            next();
        } catch (error) {
            console.error(error);
            return res.status(401).json({ status: false, message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ status: false, message: 'Not authorized, no token' });
    }
};

module.exports = { protect };