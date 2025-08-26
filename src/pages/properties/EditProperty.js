import React from 'react';
import { useParams } from 'react-router-dom';

const EditProperty = () => {
    const { id } = useParams();
    return (
        <div className="container-custom py-10">
            <h2 className="section-title">Edit Property</h2>
            <p className="section-subtitle">Editing property ID: {id}</p>
        </div>
    );
};

export default EditProperty;
