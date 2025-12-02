// src/pages/UpdateEmployeePage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/forms/EmployeeForm';
import api from '../api/axiosConfig';

const UpdateEmployeePage = () => {
    const { id } = useParams(); // Get employee ID from URL /employees/:id/edit
    const navigate = useNavigate();
    const [initialData, setInitialData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // --- Step 1: Fetch Existing Data ---
    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                // GET /api/v1/emp/employees/:eid
                const response = await api.get(`/emp/employees/${id}`);
                setInitialData(response.data);
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || 'Failed to fetch employee data for update.');
                setLoading(false);
            }
        };

        fetchEmployee();
    }, [id]);

    // --- Step 2: Handle Form Submission (PUT Request) ---
    const handleFormSubmit = async (formData) => {
        try {
            // PUT /api/v1/emp/employees/:eid
            await api.put(`/emp/employees/${id}`, formData, {
                 headers: {
                    // Axios handles Content-Type for FormData, but explicitly using it as a check
                    'Content-Type': 'multipart/form-data', 
                },
            });

            alert('Employee updated successfully!');
            navigate('/employees');
        } catch (err) {
            const message = err.response?.data?.message || 'Error updating employee.';
            alert(message);
            console.error(err.response || err);
        }
    };

    if (loading) return <div className="text-center">Loading employee data...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;
    
    return (
        <div>
            <h2 className="mb-4">Update Employee: {initialData.first_name} {initialData.last_name}</h2>
            <EmployeeForm 
                initialData={initialData} 
                onSubmit={handleFormSubmit} 
                isEditing={true} 
            />
        </div>
    );
};

export default UpdateEmployeePage;