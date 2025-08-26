import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Register = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('tenant');

    const onSubmit = async (e) => {
        e.preventDefault();
        await login('demo-token', { id: '1', name, role, email });
        navigate('/');
    };

    return (
        <div className="container-custom py-10">
            <h2 className="section-title">Create your Need Home account</h2>
            <form onSubmit={onSubmit} className="max-w-md mx-auto card p-6">
                <label className="form-label">Name</label>
                <input className="input-field" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
                <label className="form-label mt-4">Email</label>
                <input className="input-field" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                <label className="form-label mt-4">Password</label>
                <input className="input-field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••" />
                <label className="form-label mt-4">Role</label>
                <select className="input-field" value={role} onChange={(e) => setRole(e.target.value)}>
                    <option value="tenant">Tenant</option>
                    <option value="owner">Owner</option>
                </select>
                <button className="btn-primary mt-6" type="submit">Sign Up</button>
            </form>
        </div>
    );
};

export default Register;
