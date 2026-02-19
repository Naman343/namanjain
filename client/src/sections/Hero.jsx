import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16 bg-white dark:bg-black transition-colors duration-700">
            {/* Background Elements - Subtle and Modern */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div className="absolute top-[10%] left-[5%] w-[600px] h-[600px] bg-blue-100/30 dark:bg-blue-900/10 rounded-full filter blur-[120px] animate-blob transition-all duration-700"></div>
                <div className="absolute bottom-[10%] right-[5%] w-[600px] h-[600px] bg-purple-100/20 dark:bg-purple-900/10 rounded-full filter blur-[120px] animate-blob animation-delay-4000 transition-all duration-700"></div>
            </div>

            <div className="container mx-auto px-6 text-center z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >

                    <h1 className="text-7xl md:text-[120px] font-black mb-10 tracking-tighter text-black dark:text-white leading-[0.85] italic uppercase">
                        <span className="block opacity-80 dark:opacity-60 translate-x-[-0.05em]">NAMAN</span>
                        <span className="block translate-x-[0.05em] text-gradient">CHHORIA</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 mb-16 max-w-xl mx-auto leading-tight font-medium tracking-tight">
                        Crafting state-of-the-art digital experiences <br className="hidden md:block" /> with a focus on high-fidelity design.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <motion.a
                            href="#experience"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 rounded-full bg-black dark:bg-white text-white dark:text-black font-extrabold text-sm uppercase tracking-widest flex items-center gap-3 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] dark:hover:shadow-[0_20px_40px_-15px_rgba(255,255,255,0.2)] transition-all duration-300"
                        >
                            Explore Work <ArrowRight size={18} strokeWidth={3} />
                        </motion.a>
                        <motion.a
                            href="https://drive.google.com/file/d/157XwwUVjYDdhEXRCzVUO1SxQgMs0xgox/view?usp=drive_link"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50 text-black dark:text-white font-extrabold text-sm uppercase tracking-widest flex items-center gap-3 backdrop-blur-md hover:border-black dark:hover:border-white transition-all duration-300"
                        >
                            The Resume <Download size={18} strokeWidth={3} />
                        </motion.a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
