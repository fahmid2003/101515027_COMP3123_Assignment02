// src/pages/EmployeeListPage.js
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';
import { FaPlus, FaSearch } from 'react-icons/fa';
import EmployeeTable from '../components/employee/EmployeeTable'; // <-- UPDATED IMPORT

const EmployeeListPage = () => {
    const [employees, setEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchType, setSearchType] = useState('department');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { API_URL } = useAuth(); // To construct absolute image paths

    const fetchEmployees = useCallback(async (query = '') => {
        setLoading(true);
        setError(null);
        try {
            let endpoint = '/emp/employees';
            if (query) {
                // If query is provided, use the search endpoint
                endpoint = `/emp/employees/search?${searchType}=${query}`;
            }

            const response = await api.get(endpoint);
            setEmployees(response.data);
        } catch (err) {
            // Handle 401 Unauthorized errors and automatically log out the user
            if (err.response && err.response.status === 401) {
                // Assuming useAuth has a logout function to clear the token
                // logout(); 
                // navigate('/login'); // If navigation were available here
                setError('Session expired or Unauthorized. Please log in again.');
            } else {
                 setError(err.response?.data?.message || 'Failed to fetch employees.');
            }
           
            setEmployees([]);
        } finally {
            setLoading(false);
        }
    }, [searchType]);

    useEffect(() => {
        // Initial fetch and refetch when the component mounts
        fetchEmployees();
    }, [fetchEmployees]); 

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        fetchEmployees(searchTerm);
    };

    const handleDelete = async (id) => {
        if (!window.confirm(`Are you sure you want to delete employee ID: ${id}?`)) {
            return;
        }

        try {
            // DELETE /api/v1/emp/employees?eid=xxx (uses query parameter)
            await api.delete(`/emp/employees?eid=${id}`);
            alert('Employee deleted successfully.');
            // Refetch list after successful deletion
            fetchEmployees(searchTerm);
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to delete employee.');
        }
    };

    if (loading) return <div className="text-center">Loading...</div>;
    if (error && !employees.length) return <div className="alert alert-danger">{error}</div>;

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Employee Directory</h2>
                <Link to="/employees/add" className="btn btn-success">
                    <FaPlus className="me-2" /> Add New Employee
                </Link>
            </div>

            {/* Search Functionality */}
            <form onSubmit={handleSearchSubmit} className="input-group mb-3">
                <select 
                    className="form-select" 
                    value={searchType}
                    onChange={(e) => setSearchType(e.target.value)}
                    style={{maxWidth: '150px'}}
                >
                    <option value="department">Department</option>
                    <option value="position">Position</option>
                </select>
                <input
                    type="text"
                    className="form-control"
                    placeholder={`Search by ${searchType}...`}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn btn-outline-secondary" type="submit">
                    <FaSearch /> Search
                </button>
                <button 
                    className="btn btn-outline-secondary" 
                    type="button" 
                    onClick={() => { setSearchTerm(''); fetchEmployees(''); }}
                >
                    Clear Search
                </button>
            </form>

            {/* EmployeeTable Component */}
            <EmployeeTable 
                employees={employees} 
                handleDelete={handleDelete} 
                API_URL={API_URL} 
            />
        </div>
    );
};

export default EmployeeListPage;