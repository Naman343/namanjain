import React from 'react';
import { motion } from 'framer-motion';
import { Code, Server, Smartphone, Globe } from 'lucide-react';
import profileImg from '../assets/profile.png';

const About = () => {
    return (
        <section id="about" className="py-20 bg-gray-50 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-6">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="max-w-5xl mx-auto mb-20"
                >
                    <h2 className="text-5xl md:text-7xl font-black mb-20 text-center text-black dark:text-white tracking-tighter italic uppercase leading-none">
                        ABOUT ME
                    </h2>

                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <div className="w-48 h-48 md:w-72 md:h-72 relative shrink-0 mx-auto md:mx-0">
                            <img
                                src={profileImg}
                                alt="Naman Chhoria"
                                className="w-full h-full object-cover rounded-full shadow-2xl relative z-10"
                            />
                        </div>
                        <div className="flex-1 text-center md:text-left">
                            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed font-light">
                                I am a dedicated developer with a passion for creating digital solutions that solve real-world problems. With expertise in the MERN stack, I bridge the gap between design and technology.
                            </p>
                            <p className="mt-6 text-lg text-gray-400 dark:text-gray-500 font-light italic">
                                My focus is on building scalable, efficient, and user-friendly applications that deliver real value.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        {
                            icon: Code,
                            title: "Frontend Engineering",
                            desc: "Building sophisticated user interfaces with React, leveraging advanced animation libraries and modern styling paradigms."
                        },
                        {
                            icon: Server,
                            title: "Backend Architecture",
                            desc: "Developing scalable, secure, and performant server-side systems using Node.js, NestJS, and relational/NoSQL databases."
                        },
                        {
                            icon: Smartphone,
                            title: "Native Mobile Apps",
                            desc: "Creating high-performance, cross-platform mobile experiences that feel native and maintain pixel-perfection."
                        },
                        {
                            icon: Globe,
                            title: "Web Standards",
                            desc: "Optimizing for performance, accessibility, and SEO to ensure high-quality digital products for every user."
                        },
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-[32px] shadow-sm hover:shadow-2xl hover:bg-white dark:hover:bg-zinc-900 transition-all duration-500 group"
                        >
                            <div className="w-16 h-16 bg-black dark:bg-white rounded-2xl flex items-center justify-center mb-8 text-white dark:text-black group-hover:scale-110 transition-transform duration-500">
                                <item.icon size={32} strokeWidth={1} />
                            </div>
                            <h3 className="text-2xl font-black text-black dark:text-white mb-4 tracking-tight">
                                {item.title}
                            </h3>
                            <p className="text-base text-gray-500 dark:text-gray-400 font-light leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default About;
