// routes/user.route.js
const express = require('express');
const { signup, login } = require('../controllers/user.controller');
const router = express.Router();

// Public routes for user management
router.post('/signup', signup);
router.post('/login', login);

module.exports = router;