// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Components and Pages
import Navbar from './components/common/Navbar';
import ProtectedRoute from './components/common/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import EmployeeListPage from './pages/EmployeeListPage';
import AddEmployeePage from './pages/AddEmployeePage';
import ViewEmployeePage from './pages/ViewEmployeePage';
import UpdateEmployeePage from './pages/UpdateEmployeePage'; // We'll create this logic soon

// The App component wrapped in AuthProvider
const AppRoutes = () => {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
};

// Main application content (inside AuthProvider for context access)
const AppContent = () => {
    return (
        <>
            <Navbar />
            <div className="container mt-4">
                <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    
                    {/* Protected Routes */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/employees" element={<EmployeeListPage />} />
                        <Route path="/employees/add" element={<AddEmployeePage />} />
                        <Route path="/employees/:id/view" element={<ViewEmployeePage />} />
                        <Route path="/employees/:id/edit" element={<UpdateEmployeePage />} /> 
                    </Route>

                    {/* Default redirect to login or employee list */}
                    <Route path="/" element={<Navigate to="/employees" replace />} />
                    <Route path="*" element={<h2>404 Not Found</h2>} />
                </Routes>
            </div>
        </>
    );
};

export default AppRoutes;