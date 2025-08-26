import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="m-0">© {new Date().getFullYear()} Need Home. All rights reserved.</p>
                <div className="flex items-center gap-4 text-gray-300">
                    <a href="/privacy-policy">Privacy Policy</a>
                    <a href="/terms-of-service">Terms</a>
                    <a href="/contact">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
