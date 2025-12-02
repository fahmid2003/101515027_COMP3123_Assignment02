// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import Routes
const userRoutes = require('./routes/user.route');
const employeeRoutes = require('./routes/employee.route');

const app = express();
const PORT = process.env.PORT || 8080;

// --- Middleware Setup ---
// Enable CORS for all origins (important for React frontend communication)
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Serve static files (like employee profile pictures)
app.use('/uploads', express.static(process.env.UPLOAD_PATH));

// Connect to Database
connectDB();

// --- API Routes ---
// User routes: /api/v1/user
app.use('/api/v1/user', userRoutes);

// Employee routes: /api/v1/emp
app.use('/api/v1/emp', employeeRoutes);

// --- Error Handling (simple) ---
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ status: false, message: 'Something broke!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Access the backend at http://localhost:${PORT}`);
});