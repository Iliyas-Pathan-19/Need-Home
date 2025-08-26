import React from 'react';
import { useAuth } from '../../contexts/AuthContext';

const Profile = () => {
    const { user } = useAuth();
    return (
        <div className="container-custom py-10">
            <h2 className="section-title">My Profile</h2>
            <div className="card p-6 max-w-xl mx-auto">
                <p><strong>Name:</strong> {user?.name}</p>
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Role:</strong> {user?.role}</p>
            </div>
        </div>
    );
};

export default Profile;
