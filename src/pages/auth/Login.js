import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmit = async (e) => {
        e.preventDefault();
        // Temporary local login
        await login('demo-token', { id: '1', name: 'Demo User', role: 'tenant', email });
        navigate('/');
    };

    return (
        <div className="container-custom py-10">
            <h2 className="section-title">Login</h2>
            <form onSubmit={onSubmit} className="max-w-md mx-auto card p-6">
                <label className="form-label">Email</label>
                <input className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                <label className="form-label mt-4">Password</label>
                <input className="input-field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" />
                <button className="btn-primary mt-6" type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;
