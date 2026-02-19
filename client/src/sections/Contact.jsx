import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin } from 'lucide-react';
import profileImg from '../assets/profile.png';

const Contact = () => {
    // No state needed as form is removed

    return (
        <section id="contact" className="py-20 bg-gray-50 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto mb-20 text-center"
                >
                    <h2 className="text-5xl md:text-7xl font-black mb-10 text-black dark:text-white tracking-tighter italic leading-none">
                        GET IN TOUCH
                    </h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-tight italic">
                        Have a vision you'd like to bring to life? <br /> Let's craft something exceptional together.
                    </p>
                </motion.div>

                {/* Content Container */}
                <div className="max-w-4xl mx-auto space-y-10">

                    {/* Chat UI Section */}
                    <div className="space-y-6">
                        {/* Visitor Message */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex justify-end"
                        >
                            <div className="bg-gray-200 dark:bg-gray-800 px-5 py-3 rounded-3xl rounded-tr-sm text-gray-800 dark:text-gray-200 text-lg md:text-xl max-w-[80%] shadow-sm">
                                Hey, how can I get in touch with you?
                            </div>
                        </motion.div>

                        {/* User Response */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8, duration: 0.5 }}
                            viewport={{ once: true }}
                            className="flex items-end justify-start gap-4"
                        >
                            {/* Avatar */}
                            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white dark:border-gray-800 shrink-0">
                                <img src={profileImg} alt="Profile" className="w-full h-full object-cover" />
                            </div>

                            {/* Message Bubble */}
                            <div className="bg-white px-5 py-3 rounded-3xl rounded-tl-sm text-gray-900 text-lg md:text-xl shadow-md max-w-[80%] flex flex-col gap-2">
                                <p>
                                    Hey! You can email me at <a href="mailto:namanchhoria@gmail.com" className="font-semibold underline text-blue-600 hover:text-blue-800">namanchhoria@gmail.com</a>
                                </p>
                                <div className="text-sm text-gray-500 mt-1 space-y-1">
                                    <p>📍 Gurugram, Haryana, India</p>
                                    <p>📱 +91 8529747571</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>


                </div>

                {/* Social Links (Footer Style) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mt-20 border-t border-gray-200 dark:border-gray-800 pt-6"
                >
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                            © Copyright 2025 Naman Chhoria
                        </p>

                        <div className="flex items-center gap-6">
                            {[
                                { icon: Linkedin, href: "https://www.linkedin.com/in/naman-chhoria343/" },
                                { icon: Github, href: "https://github.com/Naman343" },
                                { icon: Mail, href: "mailto:namanchhoria@gmail.com" },
                            ].map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                                >
                                    <social.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Contact;
