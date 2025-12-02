// routes/employee.route.js
const express = require('express');
const { 
    listAllEmployees, 
    createEmployee, 
    getEmployeeById, 
    updateEmployee, 
    deleteEmployee,
    searchEmployees
} = require('../controllers/employee.controller');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload'); // Multer middleware
const router = express.Router();

// --- Employee Search (Should be before /employees/:eid) ---
// @GET /api/v1/emp/employees/search
router.route('/employees/search').get(protect, searchEmployees);


// --- Standard Employee CRUD ---
// @GET /api/v1/emp/employees
// @POST /api/v1/emp/employees (with file upload middleware)
router.route('/employees')
    .get(protect, listAllEmployees)
    // The 'upload' middleware handles the file and extracts text fields to req.body
    .post(protect, upload, createEmployee); 

// @GET /api/v1/emp/employees/:eid
// @PUT /api/v1/emp/employees/:eid (with file upload middleware)
router.route('/employees/:eid')
    .get(protect, getEmployeeById)
    .put(protect, upload, updateEmployee); 

// @DELETE /api/v1/emp/employees?eid=xxx (uses query parameter)
router.delete('/employees', protect, deleteEmployee);


module.exports = router;