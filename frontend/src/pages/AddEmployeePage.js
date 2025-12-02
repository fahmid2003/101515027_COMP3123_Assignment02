// src/pages/AddEmployeePage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/forms/EmployeeForm';
import api from '../api/axiosConfig';

const AddEmployeePage = () => {
    const navigate = useNavigate();

    const handleFormSubmit = async (formData) => {
        try {
            // Note: Axios automatically sets Content-Type to multipart/form-data 
            // when the data is a FormData object.
            const response = await api.post('/emp/employees', formData, {
                headers: {
                    // This line is often redundant but included for clarity/debugging
                    'Content-Type': 'multipart/form-data', 
                },
            });

            alert('Employee created successfully! ID: ' + response.data.employee_id);
            navigate('/employees');
        } catch (err) {
            const message = err.response?.data?.message || 'Error creating employee. Check console.';
            alert(message);
            console.error(err.response || err);
        }
    };

    return (
        <div>
            <h2 className="mb-4">Add New Employee</h2>
            <EmployeeForm onSubmit={handleFormSubmit} isEditing={false} />
        </div>
    );
};

export default AddEmployeePage;