import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import ThemeToggle from '../ThemeToggle';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('Home');

    const navLinks = [
        { name: 'Home', href: '#home', id: 'home' },
        { name: 'About', href: '#about', id: 'about' },
        { name: 'Experience', href: '#experience', id: 'experience' },
        { name: 'Projects', href: '#projects', id: 'projects' },
        { name: 'Skills', href: '#skills', id: 'skills' },
        { name: 'Contact', href: '#contact', id: 'contact' },
    ];

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px', // Trigger when section is in the top portion of viewport
            threshold: 0
        };

        const handleIntersect = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    const link = navLinks.find(l => l.id === sectionId);
                    if (link) {
                        setActiveLink(link.name);
                        // Update URL hash without jumping
                        const newHash = sectionId === 'home' ? '#' : `#${sectionId}`;
                        if (window.location.hash !== newHash) {
                            window.history.replaceState(null, null, newHash);
                        }
                    }
                }
            });
        };

        const observer = new IntersectionObserver(handleIntersect, observerOptions);

        navLinks.forEach((link) => {
            const element = document.getElementById(link.id);
            if (element) {
                observer.observe(element);
            }
        });

        // Special case for top of page
        const handleScroll = () => {
            if (window.scrollY < 100) {
                setActiveLink('Home');
                if (window.location.hash !== '' && window.location.hash !== '#') {
                    window.history.replaceState(null, null, window.location.pathname);
                }
            }
        };
        window.addEventListener('scroll', handleScroll);

        return () => {
            observer.disconnect();
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed w-full z-50 top-6 pointer-events-none"
        >
            <div className="container mx-auto px-6 flex justify-between items-center pointer-events-auto">

                {/* Brand Name - Wrapped in Glass Pill for readability */}
                <a href="#" className="glass px-5 py-2.5 rounded-full text-xl md:text-2xl font-bold text-gray-900 dark:text-white tracking-tighter hover:opacity-80 transition-opacity">
                    Naman Chhoria
                </a>

                {/* Desktop Menu - Floating Pill */}
                {/* 
                    CORRECTION: Removed dark:border-gray-800 and shadow-xl for Dark Mode.
                    Now uses 'dark:border-transparent dark:shadow-none bg-white dark:bg-black'.
                    In dark mode, it will be a pure black strip with no visible edges against the black body.
                */}
                {/* Desktop Menu - Floating Pill */}
                <div className="hidden md:flex items-center glass rounded-full px-2 py-2 shadow-2xl shadow-black/5 dark:shadow-white/5 border border-black/5 dark:border-white/10">
                    <div className="flex space-x-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => setActiveLink(link.name)}
                                className={`px-6 py-2.5 rounded-full text-xs font-black tracking-widest uppercase transition-all duration-700 ${activeLink === link.name
                                    ? 'bg-black text-white dark:bg-white dark:text-black shadow-xl scale-105'
                                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                                    }`}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-4">
                    <div className="hidden md:block glass p-2 rounded-full">
                        <ThemeToggle />
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <div className="glass p-2 rounded-full flex items-center gap-2">
                            <ThemeToggle />
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="p-1 rounded-full text-gray-900 dark:text-white"
                            >
                                {isOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        className="absolute top-20 right-6 left-6 md:hidden bg-white/95 dark:bg-black/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100 dark:border-transparent overflow-hidden pointer-events-auto"
                    >
                        <div className="flex flex-col p-4 space-y-2">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => {
                                        setActiveLink(link.name);
                                        setIsOpen(false);
                                    }}
                                    className={`px-4 py-3 rounded-2xl font-semibold transition-all ${activeLink === link.name
                                        ? 'bg-gray-100 dark:bg-zinc-900 text-gray-900 dark:text-white'
                                        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-900/50'
                                        }`}
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
