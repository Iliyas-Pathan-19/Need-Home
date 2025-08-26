import React from 'react';
import { useParams } from 'react-router-dom';

const PropertyDetail = () => {
    const { id } = useParams();
    return (
        <div className="container-custom py-10">
            <h2 className="section-title">Property Detail</h2>
            <p className="section-subtitle">Property ID: {id}</p>
        </div>
    );
};

export default PropertyDetail;
