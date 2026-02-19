import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('theme');
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    });

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    return (
        <div
            onClick={toggleTheme}
            className={`w-16 h-8 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 cursor-pointer transition-colors duration-300 relative`}
        >
            <motion.div
                layout
                transition={{ type: "spring", stiffness: 700, damping: 30 }}
                className={`w-6 h-6 rounded-full shadow-md transform ${theme === 'dark' ? 'translate-x-8 bg-gray-900' : 'translate-x-0 bg-white'} flex items-center justify-center`}
            >
                {theme === 'dark' ? (
                    <Moon size={14} className="text-yellow-400" />
                ) : (
                    <Sun size={14} className="text-yellow-500" />
                )}
            </motion.div>

            {/* Background Icons */}
            <div className="absolute left-2 text-yellow-500 opacity-50"><Sun size={12} /></div>
            <div className="absolute right-2 text-yellow-400 opacity-50"><Moon size={12} /></div>
        </div>
    );
};

export default ThemeToggle;
