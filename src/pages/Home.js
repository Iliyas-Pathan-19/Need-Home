import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <section className="hero-section">
            <div className="container-custom text-center py-24">
                <h1 className="section-title text-5xl">Find Your Next Home in India</h1>
                <p className="section-subtitle">Search rentals and PGs near you. Simple. Fast. Trusted.</p>
                <div className="flex items-center justify-center gap-4">
                    <Link to="/properties" className="btn-primary">Browse Properties</Link>
                    <Link to="/map" className="btn-secondary">Search on Map</Link>
                </div>
            </div>
        </section>
    );
};

export default Home;
