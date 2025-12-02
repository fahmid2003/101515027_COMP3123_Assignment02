// src/pages/ViewEmployeePage.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { FaCalendarAlt, FaDollarSign, FaEnvelope, FaTag, FaUserCircle } from 'react-icons/fa';

const ViewEmployeePage = () => {
    const { id } = useParams(); // Get employee ID from URL /employees/:id/view
    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { API_URL } = useAuth(); // For image paths

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                // GET /api/v1/emp/employees/:eid
                const response = await api.get(`/emp/employees/${id}`);
                setEmployee(response.data);
                setLoading(false);
            } catch (err) {
                setError(err.response?.data?.message || 'Employee not found or server error.');
                setLoading(false);
            }
        };

        fetchEmployee();
    }, [id]);

    if (loading) return <div className="text-center">Loading employee details...</div>;
    if (error) return <div className="alert alert-danger">{error}</div>;
    if (!employee) return <div className="alert alert-warning">Employee data not available.</div>;

    const joiningDate = new Date(employee.date_of_joining).toLocaleDateString();

    return (
        <div className="row justify-content-center">
            <div className="col-md-8">
                <h2 className="mb-4">Employee Details: {employee.first_name} {employee.last_name}</h2>
                <div className="card shadow-sm p-4">
                    <div className="text-center mb-4">
                        {employee.profile_picture ? (
                            <img 
                                src={`${API_URL}${employee.profile_picture}`} 
                                alt={`${employee.first_name}'s profile`} 
                                className="img-thumbnail"
                                style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%' }}
                            />
                        ) : (
                            <FaUserCircle size={150} className="text-secondary" />
                        )}
                        <h3 className="mt-3">{employee.first_name} {employee.last_name}</h3>
                    </div>

                    <div className="list-group list-group-flush">
                        <div className="list-group-item">
                            <FaEnvelope className="me-2 text-primary" /> <strong>Email:</strong> {employee.email}
                        </div>
                        <div className="list-group-item">
                            <FaTag className="me-2 text-success" /> <strong>Position:</strong> {employee.position}
                        </div>
                        <div className="list-group-item">
                            <FaTag className="me-2 text-success" /> <strong>Department:</strong> {employee.department}
                        </div>
                        <div className="list-group-item">
                            <FaDollarSign className="me-2 text-warning" /> <strong>Salary:</strong> ${employee.salary.toLocaleString()}
                        </div>
                        <div className="list-group-item">
                            <FaCalendarAlt className="me-2 text-info" /> <strong>Joined:</strong> {joiningDate}
                        </div>
                        <div className="list-group-item">
                            <strong>Employee ID:</strong> {employee.employee_id}
                        </div>
                    </div>

                    <div className="d-grid gap-2 d-md-flex justify-content-md-end mt-4">
                        <Link to={`/employees/${employee.employee_id}/edit`} className="btn btn-warning">
                            Edit Details
                        </Link>
                        <Link to="/employees" className="btn btn-secondary">
                            Back to List
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ViewEmployeePage;