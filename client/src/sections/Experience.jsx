import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
    {
        company: "Elevate",
        role: "Software Engineer 1",
        duration: "07/2024 – 08/2025",
        location: "Gurugram",
        description: "Built scalable and performant frontends for platforms and tools using javascript and react.js, adhering to clean architecture principles.",
        achievements: [
            "Engineered end-to-end payment checkout UI from design to deployment, incorporating rigorous error handling, retry logic and edge case validations to achieve high transaction reliability.",
            "Implemented infinite scrolling in a react.js using Intersection Observer and paginated API calls to dynamically load tasks as the user scrolls.",
            "Built and maintained scalable RESTful APIs in Node.js (Express / NestJS) for core platform services, enforcing clean architecture and separation of concerns."
        ]
    },
    {
        company: "Elevate",
        role: "Software Engineer Internship",
        duration: "01/2024 – 07/2024",
        location: "Gurugram",
        description: "Contributed to frontend and backend development during a 6-month intensive internship, preparing for a full-time transition.",
        achievements: [
            "Developed and integrated UI components for internal tools, improving developer productivity.",
            "Collaborated with the engineering team to optimize existing database queries and API response times.",
            "Shadowed senior engineers on architectural design decisions for new feature rollouts."
        ]
    },
    {
        company: "Microsoft",
        role: "Software Engage Mentee",
        duration: "05/2022 – 07/2022",
        location: "Remote",
        description: "Selected for Microsoft Engage 2022, ranking in the top 2% of over 25,000 applicants.",
        achievements: [
            "Developed a movie recommendation system based on content with 92% accuracy using Python, Pandas, Numpy and scikit-learn.",
            "Collaborated with Microsoft mentors to implement industry-standard software development lifecycles and agile methodologies.",
            "Participated in rigorous technical sessions and reviews, significantly improving proficiency in systems architecture and problem-solving."
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="pt-20 pb-10 bg-white dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-6">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto mb-20 text-center"
                >
                    <h2 className="text-5xl md:text-7xl font-black mb-10 text-black dark:text-white tracking-tighter italic uppercase leading-none">
                        WORK EXPERIENCE
                    </h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-tight italic">
                        A summary of my professional journey and the impact I've made at various organizations.
                    </p>
                </motion.div>

                {/* Experience Timeline/Cards */}
                <div className="max-w-5xl mx-auto relative border-l border-black/5 dark:border-white/5 ml-4 md:ml-auto">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className={`${index === experiences.length - 1 ? 'mb-0' : 'mb-20'} relative pl-12`}
                        >
                            {/* Dot on the timeline - Glowing effect */}
                            <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 bg-black dark:bg-white rounded-full z-10 shadow-[0_0_15px_-2px_rgba(255,255,255,0.5)] dark:shadow-[0_0_20px_2px_rgba(255,255,255,0.3)]" />

                            <div className="glass p-12 rounded-[40px] hover:bg-white dark:hover:bg-zinc-900 transition-all duration-500 group border border-white/5 shadow-sm hover:shadow-2xl">
                                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
                                    <div>
                                        <h3 className="text-3xl font-black text-black dark:text-white mb-2 tracking-tight">
                                            {exp.role}
                                        </h3>
                                        <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400 font-bold uppercase text-xs tracking-widest">
                                            <Briefcase size={14} strokeWidth={3} />
                                            <span>{exp.company}</span>
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-3 text-right">
                                        <span className="inline-block px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/5 text-gray-500 dark:text-gray-400 text-xs font-black tracking-wider uppercase">
                                            {exp.duration}
                                        </span>
                                        <div className="flex items-center justify-end gap-2 text-gray-400 dark:text-gray-500 text-xs font-bold uppercase tracking-widest">
                                            <MapPin size={12} strokeWidth={3} />
                                            <span>{exp.location}</span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-xl text-gray-400 dark:text-gray-500 leading-relaxed mb-10 font-light italic tracking-wide">
                                    {exp.description}
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
                                    {exp.achievements.map((achievement, i) => (
                                        <div key={i} className="flex items-start gap-4 text-gray-600 dark:text-gray-300 text-base font-light leading-relaxed group/item">
                                            <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-black/20 dark:bg-white/20 group-hover/item:bg-black dark:group-hover/item:white transition-colors shrink-0" />
                                            <p>{achievement}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Experience;
