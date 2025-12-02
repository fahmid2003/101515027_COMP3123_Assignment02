// src/components/employee/EmployeeTable.js
import React from 'react';
import { Link } from 'react-router-dom';
import { FaEdit, FaTrash, FaEye, FaUserCircle } from 'react-icons/fa';

const EmployeeTable = ({ employees, handleDelete, API_URL }) => {
    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Picture</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Position</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.length > 0 ? (
                        employees.map((emp) => (
                            <tr key={emp.employee_id}>
                                <td>
                                    {/* Display Profile Picture if available */}
                                    {emp.profile_picture ? (
                                        <img 
                                            // The image path must be constructed using the base API URL
                                            src={`${API_URL}${emp.profile_picture}`} 
                                            alt={`${emp.first_name}`} 
                                            style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '50%' }}
                                        />
                                    ) : (
                                        <FaUserCircle size={40} className="text-secondary" />
                                    )}
                                </td>
                                <td>{emp.first_name} {emp.last_name}</td>
                                <td>{emp.email}</td>
                                <td>{emp.position}</td>
                                <td>{emp.department}</td>
                                <td>${emp.salary.toLocaleString()}</td>
                                <td>
                                    {/* Action Buttons */}
                                    <Link to={`/employees/${emp.employee_id}/view`} className="btn btn-info btn-sm me-2">
                                        <FaEye /> View
                                    </Link>
                                    <Link to={`/employees/${emp.employee_id}/edit`} className="btn btn-warning btn-sm me-2">
                                        <FaEdit /> Edit
                                    </Link>
                                    <button 
                                        className="btn btn-danger btn-sm" 
                                        onClick={() => handleDelete(emp.employee_id)}
                                    >
                                        <FaTrash /> Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="7" className="text-center">No employees found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeTable;