import React from 'react';
import Navbar from './Navbar';
// Footer is now integrated into Contact.jsx to avoid duplication and match the new design

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-white dark:bg-black text-gray-900 dark:text-white transition-colors duration-300 overflow-x-hidden">
            <Navbar />
            {/* Removed pt-20 to allow pages (like Hero) to control their own top spacing/background */}
            <main className="flex-grow">
                {children}
            </main>
        </div>
    );
};

export default Layout;
