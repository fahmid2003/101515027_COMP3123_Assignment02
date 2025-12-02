// models/employee.model.js
const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: [true, 'First Name is required'],
        trim: true,
    },
    last_name: {
        type: String,
        required: [true, 'Last Name is required'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/.+@.+\..+/, 'Please fill a valid email address']
    },
    position: {
        type: String,
        required: [true, 'Position is required'],
    },
    salary: {
        type: Number,
        required: [true, 'Salary is required'],
        min: [0, 'Salary cannot be negative']
    },
    date_of_joining: {
        type: Date,
        required: [true, 'Date of Joining is required'],
    },
    department: {
        type: String,
        required: [true, 'Department is required'],
    },
    // New field for profile picture file path
    profile_picture: {
        type: String,
        default: null
    },
    created_at: {
        type: Date,
        default: Date.now,
    },
    updated_at: {
        type: Date,
        default: Date.now,
    }
});

employeeSchema.pre('save', function(next) {
    this.updated_at = Date.now();
    next();
});

// Virtual property to represent the employee ID as requested in the assignment payload
employeeSchema.virtual('employee_id').get(function() {
    return this._id.toHexString();
});

// Ensure virtuals are included when converting to JSON
employeeSchema.set('toJSON', { virtuals: true });
employeeSchema.set('toObject', { virtuals: true });


module.exports = mongoose.model('Employee', employeeSchema);