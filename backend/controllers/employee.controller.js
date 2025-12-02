// controllers/employee.controller.js
const Employee = require('../models/employee.model');
const fs = require('fs');
const path = require('path');

// Helper to remove old profile picture file if it exists
const removeOldPicture = (filePath) => {
    if (filePath && fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
    }
};

// @desc    Get all employees
// @route   GET /api/v1/emp/employees
// @status  200
exports.listAllEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({});
        // Map to return desired payload format (using virtuals in model)
        const payload = employees.map(emp => emp.toJSON());
        return res.status(200).json(payload);
    } catch (error) {
        return res.status(500).json({ status: false, message: 'Error fetching employees' });
    }
};

// @desc    Create a new employee
// @route   POST /api/v1/emp/employees
// @status  201
exports.createEmployee = async (req, res) => {
    // Multer places file info in req.file and text fields in req.body
    const { first_name, last_name, email, position, salary, date_of_joining, department } = req.body;
    const profile_picture = req.file ? `/uploads/${req.file.filename}` : null;

    try {
        // Check for existing employee with the same email
        if (await Employee.findOne({ email })) {
            // Remove uploaded file if email already exists
            if (req.file) removeOldPicture(req.file.path);
            return res.status(400).json({ status: false, message: 'Employee with this email already exists' });
        }

        const newEmployee = await Employee.create({
            first_name, last_name, email, position, salary, date_of_joining, department, profile_picture
        });

        return res.status(201).json({
            message: 'Employee created successfully.',
            employee_id: newEmployee._id,
        });

    } catch (error) {
        // Remove uploaded file on any validation/database error
        if (req.file) removeOldPicture(req.file.path);
        
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ status: false, message: messages.join(', ') });
        }

        console.error('Create Employee Error:', error);
        return res.status(500).json({ status: false, message: 'Server error creating employee' });
    }
};

// @desc    Get a single employee by ID
// @route   GET /api/v1/emp/employees/:eid
// @status  200
exports.getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.eid);

        if (!employee) {
            return res.status(404).json({ status: false, message: 'Employee not found' });
        }

        // Return employee details (using virtuals in model)
        return res.status(200).json(employee.toJSON());

    } catch (error) {
        // Handle invalid Mongo ID format
        if (error.kind === 'ObjectId') {
             return res.status(400).json({ status: false, message: 'Invalid employee ID format' });
        }
        return res.status(500).json({ status: false, message: 'Error fetching employee' });
    }
};

// @desc    Update an employee by ID
// @route   PUT /api/v1/emp/employees/:eid
// @status  200
exports.updateEmployee = async (req, res) => {
    try {
        let updateData = req.body;
        const employeeId = req.params.eid;

        const employee = await Employee.findById(employeeId);
        if (!employee) {
            // Remove uploaded file if employee is not found
            if (req.file) removeOldPicture(req.file.path);
            return res.status(404).json({ status: false, message: 'Employee not found' });
        }

        // Check if a new file was uploaded
        if (req.file) {
            // Construct the absolute path of the old picture file
            const oldPicPath = employee.profile_picture ? path.join(__dirname, '..', employee.profile_picture) : null;
            
            // Remove the old profile picture file
            removeOldPicture(oldPicPath);

            // Add the new file path to update data
            updateData.profile_picture = `/uploads/${req.file.filename}`;
        }
        
        // Ensure email update doesn't conflict with another employee
        if (updateData.email && updateData.email !== employee.email) {
            const emailExists = await Employee.findOne({ email: updateData.email });
            if (emailExists) {
                 if (req.file) removeOldPicture(req.file.path);
                 return res.status(400).json({ status: false, message: 'Email already in use by another employee' });
            }
        }


        // Update the employee (setting { new: true } returns the updated document)
        const updatedEmployee = await Employee.findByIdAndUpdate(employeeId, updateData, { new: true, runValidators: true });
        
        if (!updatedEmployee) {
             return res.status(404).json({ status: false, message: 'Employee not found' });
        }

        return res.status(200).json({ message: 'Employee details updated successfully.' });

    } catch (error) {
        // Remove uploaded file on any error
        if (req.file) removeOldPicture(req.file.path);

        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ status: false, message: messages.join(', ') });
        }
        if (error.kind === 'ObjectId') {
             return res.status(400).json({ status: false, message: 'Invalid employee ID format' });
        }
        console.error('Update Employee Error:', error);
        return res.status(500).json({ status: false, message: 'Server error updating employee' });
    }
};

// @desc    Delete an employee by ID
// @route   DELETE /api/v1/emp/employees?eid=xxx
// @status  204
exports.deleteEmployee = async (req, res) => {
    const employeeId = req.query.eid;

    if (!employeeId) {
        return res.status(400).json({ status: false, message: 'Employee ID (eid) query parameter is required' });
    }

    try {
        const employee = await Employee.findById(employeeId);

        if (!employee) {
            // Even if not found, we return 204 as the result (non-existence) is achieved
            return res.status(204).send();
        }

        // 1. Remove the physical profile picture file
        const oldPicPath = employee.profile_picture ? path.join(__dirname, '..', employee.profile_picture) : null;
        removeOldPicture(oldPicPath);

        // 2. Remove the employee record from the database
        await Employee.findByIdAndDelete(employeeId);

        // Respond with 204 No Content
        return res.status(204).send();

    } catch (error) {
        // Handle invalid Mongo ID format
        if (error.kind === 'ObjectId') {
             return res.status(400).json({ status: false, message: 'Invalid employee ID format' });
        }
        return res.status(500).json({ status: false, message: 'Error deleting employee' });
    }
};


// @desc    Search employees by department or position
// @route   GET /api/v1/emp/employees/search?department=IT&position=Manager
// @status  200
exports.searchEmployees = async (req, res) => {
    const { department, position } = req.query;
    
    // Build the query object
    let query = {};
    if (department) {
        // Case-insensitive search
        query.department = { $regex: department, $options: 'i' };
    }
    if (position) {
        // Case-insensitive search
        query.position = { $regex: position, $options: 'i' };
    }

    // If neither is provided, return an empty array or all employees (depending on requirement)
    if (Object.keys(query).length === 0) {
         return res.status(400).json({ status: false, message: 'Please provide a department or position to search' });
    }
    
    try {
        const employees = await Employee.find(query);
        const payload = employees.map(emp => emp.toJSON());
        
        return res.status(200).json(payload);
    } catch (error) {
        return res.status(500).json({ status: false, message: 'Error during employee search' });
    }
};