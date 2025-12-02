// src/pages/LoginPage.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axiosConfig';

const LoginPage = () => {
    const [loginId, setLoginId] = useState(''); // Can be username or email
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { login, isAuthenticated } = useAuth();

    // Redirect if already logged in
    if (isAuthenticated) {
        return navigate('/employees');
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            const response = await api.post('/user/login', {
                login_id: loginId, // Backend accepts login_id for username OR email
                password,
            });

            if (response.data && response.data.jwt_token) {
                login(response.data.jwt_token);
                navigate('/employees');
            }
        } catch (err) {
            const message = err.response?.data?.message || 'Login failed. Please check credentials.';
            setError(message);
        }
    };

    return (
        <div className="row justify-content-center">
            <div className="col-md-6">
                <h2 className="text-center">Employee Management Login</h2>
                <form onSubmit={handleSubmit} className="card p-4">
                    <div className="mb-3">
                        <label className="form-label">Username or Email</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={loginId} 
                            onChange={(e) => setLoginId(e.target.value)} 
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input 
                            type="password" 
                            className="form-control" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required
                        />
                    </div>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <button type="submit" className="btn btn-primary">Login</button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;