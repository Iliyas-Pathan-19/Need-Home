import React from 'react';
import { useParams } from 'react-router-dom';

const Payment = () => {
    const { propertyId } = useParams();
    return (
        <div className="container-custom py-10">
            <h2 className="section-title">Payment</h2>
            <p className="section-subtitle">Pay rent for property ID: {propertyId}</p>
        </div>
    );
};

export default Payment;
