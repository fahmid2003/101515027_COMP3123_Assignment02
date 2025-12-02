// src/components/forms/EmployeeForm.js (Skeleton)
import React, { useState, useEffect } from 'react';
import { FaSave, FaTimes } from 'react-icons/fa';

const EmployeeForm = ({ initialData = {}, onSubmit, isEditing }) => {
    const [formData, setFormData] = useState({
        first_name: initialData.first_name || '',
        last_name: initialData.last_name || '',
        email: initialData.email || '',
        position: initialData.position || '',
        salary: initialData.salary || '',
        date_of_joining: initialData.date_of_joining ? new Date(initialData.date_of_joining).toISOString().substring(0, 10) : '',
        department: initialData.department || '',
    });
    const [profilePicture, setProfilePicture] = useState(null);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setProfilePicture(e.target.files[0]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError(null);
        
        // --- 1. Form Data Compilation ---
        const data = new FormData();
        
        // Append all text fields
        Object.keys(formData).forEach(key => {
            // Only include non-empty fields when editing, or all fields when adding
            if (formData[key] || !isEditing) {
                data.append(key, formData[key]);
            }
        });

        // Append file if selected
        if (profilePicture) {
            // 'profile_picture' must match the field name in multer setup on the backend
            data.append('profile_picture', profilePicture); 
        }

        // --- 2. Validation (Client-Side) ---
        if (!isEditing && (!formData.first_name || !formData.email || !formData.salary)) {
            setError("Please fill required fields.");
            return;
        }

        // --- 3. Call Parent Submit Function ---
        onSubmit(data);
    };

    return (
        <form onSubmit={handleSubmit} className="card p-4">
            {error && <div className="alert alert-danger">{error}</div>}
            
            <div className="row">
                {/* First Name */}
                <div className="col-md-6 mb-3">
                    <label className="form-label">First Name *</label>
                    <input type="text" className="form-control" name="first_name" value={formData.first_name} onChange={handleChange} required={!isEditing} />
                </div>
                {/* Last Name */}
                <div className="col-md-6 mb-3">
                    <label className="form-label">Last Name *</label>
                    <input type="text" className="form-control" name="last_name" value={formData.last_name} onChange={handleChange} required={!isEditing} />
                </div>
                {/* Email */}
                <div className="col-md-6 mb-3">
                    <label className="form-label">Email *</label>
                    <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} required={!isEditing} />
                </div>
                {/* Position */}
                <div className="col-md-6 mb-3">
                    <label className="form-label">Position *</label>
                    <input type="text" className="form-control" name="position" value={formData.position} onChange={handleChange} required={!isEditing} />
                </div>
                {/* Salary */}
                <div className="col-md-6 mb-3">
                    <label className="form-label">Salary *</label>
                    <input type="number" className="form-control" name="salary" value={formData.salary} onChange={handleChange} required={!isEditing} />
                </div>
                {/* Date of Joining */}
                <div className="col-md-6 mb-3">
                    <label className="form-label">Date of Joining *</label>
                    <input type="date" className="form-control" name="date_of_joining" value={formData.date_of_joining} onChange={handleChange} required={!isEditing} />
                </div>
                {/* Department */}
                <div className="col-md-6 mb-3">
                    <label className="form-label">Department *</label>
                    <input type="text" className="form-control" name="department" value={formData.department} onChange={handleChange} required={!isEditing} />
                </div>
                {/* Profile Picture Upload */}
                <div className="col-md-6 mb-3">
                    <label className="form-label">Profile Picture {isEditing ? '(New File Optional)' : '*'}</label>
                    <input type="file" className="form-control" name="profile_picture" onChange={handleFileChange} accept="image/*" />
                </div>
            </div>

            <div className="d-flex justify-content-end mt-4">
                <button type="submit" className="btn btn-primary me-2">
                    <FaSave className="me-2" /> {isEditing ? 'Update Employee' : 'Add Employee'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => window.history.back()}>
                    <FaTimes className="me-2" /> Cancel
                </button>
            </div>
        </form>
    );
};

export default EmployeeForm;