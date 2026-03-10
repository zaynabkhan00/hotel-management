import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/website/Navbar';
import Footer from '../components/website/Footer';

const PublicLayout = () => {
    const location = useLocation();
    const isAuthPage = location.pathname.toLowerCase() === '/login' || location.pathname.toLowerCase() === '/register';

    return (
        <div className="min-h-screen flex flex-col font-sans">
            {!isAuthPage && <Navbar />}
            <main className="flex-grow">
                <Outlet />
            </main>
            {!isAuthPage && <Footer />}
        </div>
    );
};

export default PublicLayout;
