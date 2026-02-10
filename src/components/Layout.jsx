import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            <Navbar />
            <main className="flex-grow">
                <Outlet />
            </main>
            <footer className="bg-slate-900 text-slate-400 py-8 mt-auto">
                <div className="container mx-auto px-4 text-center">
                    <p>© {new Date().getFullYear()} JobPrepHub. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
