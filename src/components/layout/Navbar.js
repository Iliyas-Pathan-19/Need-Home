import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();

    return (
        <header className="navbar">
            <div className="container-custom flex items-center justify-between py-3">
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl font-extrabold">🏠 Need Home</span>
                </Link>
                <nav className="flex items-center gap-4">
                    <Link to="/properties" className="hover:underline">Properties</Link>
                    <Link to="/map" className="hover:underline">Map</Link>
                    {isAuthenticated ? (
                        <>
                            <Link to="/dashboard" className="hover:underline">Dashboard</Link>
                            <button onClick={logout} className="btn-secondary">Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn-secondary">Login</Link>
                            <Link to="/register" className="btn-primary">Sign Up</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
