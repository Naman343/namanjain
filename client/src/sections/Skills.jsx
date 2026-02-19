import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            skills: ["C", "C++", "JavaScript", "TypeScript", "Python", "SQL"]
        },
        {
            title: "Frontend Technologies",
            skills: ["Tailwind CSS", "React.js", "Redux", "Next.js"]
        },
        {
            title: "Backend Technologies",
            skills: ["Node.js", "Express.js"]
        },
        {
            title: "Databases",
            skills: ["MongoDB", "MySQL", "PostgreSQL"]
        },
        {
            title: "Tools & Platforms",
            skills: ["Git", "Postman", "Docker", "AWS", "Vercel"]
        },
        {
            title: "Concepts",
            skills: ["Agile Methodologies"]
        }
    ];

    return (
        <section id="skills" className="py-20 bg-gray-50 dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto mb-20 text-center"
                >
                    <h2 className="text-5xl md:text-7xl font-black mb-10 text-black dark:text-white tracking-tighter italic leading-none uppercase">
                        TECHNICAL SKILLS
                    </h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-tight italic">
                        A comprehensive overview of my technical expertise.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-[32px] hover:bg-white dark:hover:bg-zinc-900 transition-all duration-500 group border border-white/5"
                        >
                            <h3 className="text-xl font-black text-black dark:text-white mb-6 tracking-wider uppercase flex items-center gap-3">
                                <span className="w-2 h-2 bg-black dark:bg-white rounded-full"></span>
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {category.skills.map((skill) => (
                                    <motion.span
                                        key={skill}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        className="px-6 py-2.5 text-sm font-bold rounded-full bg-black/5 dark:bg-white/5 text-gray-500 dark:text-gray-400 border border-black/5 dark:border-white/5 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
