import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => (
    <div className="container-custom py-20 text-center">
        <h2 className="section-title">Page Not Found</h2>
        <p className="section-subtitle">The page you are looking for does not exist.</p>
        <Link to="/" className="btn-primary">Go Home</Link>
    </div>
);

export default NotFound;
