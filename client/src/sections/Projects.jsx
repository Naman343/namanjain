import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import nasixLogo from '../assets/nasix_logo.png';

const Projects = () => {
    const projects = [
        {
            title: "Nasix.co",
            description: "A full-featured online store with cart functionality, payment gateway integration, and user authentication.",
            tags: ["React", "Express", "Node.js", "MongoDB", "Redux", "AWS EC2"],
            image: nasixLogo,
            demoLink: "https://nasix.co/",
            codeLink: "#"
        },
        {
            title: "SaarthiAI",
            description: "An AI-powered career coaching platform providing personalized Resume Analysis, AI Interview Prep, and Career Roadmaps. Served over 500+ users.",
            tags: ["Next.js", "React", "Prisma", "Tailwind CSS", "Radix UI", "PostgreSQL"],
            image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
            demoLink: "#",
            codeLink: "#"
        },
        {
            title: "NewsApp.ai - AI News Voice Assistant",
            description: "An AI-powered news application that uses voice commands for navigation, category filtering, and searching latest news headlines.",
            tags: ["React", "Alan AI", "Voice Control", "API"],
            image: "https://images.unsplash.com/photo-1585241936939-be4099591252?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
            demoLink: "https://news-application-alan-ai.netlify.app/",
            codeLink: "https://github.com/nitinpal2001/NewsApp.ai"
        }
    ];

    return (
        <section id="projects" className="pt-20 pb-20 bg-white dark:bg-black transition-colors duration-300">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto mb-20 text-center"
                >
                    <h2 className="text-5xl md:text-7xl font-black mb-10 text-black dark:text-white tracking-tighter italic leading-none uppercase">
                        FEATURED PROJECTS
                    </h2>
                    <p className="text-xl text-gray-500 dark:text-gray-400 font-medium max-w-2xl mx-auto leading-tight italic">
                        A selection of my recent work and personal projects.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className="group glass rounded-[40px] overflow-hidden hover:shadow-2xl transition-all duration-500 hover:bg-white dark:hover:bg-zinc-900 border border-white/5"
                        >
                            <div className="relative h-72 overflow-hidden m-4 rounded-[28px]">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-[0.16, 1, 0.3, 1]"
                                />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-6 backdrop-blur-sm">
                                    <a href={project.demoLink} className="p-4 bg-white rounded-full text-black hover:scale-110 transition-all duration-300 shadow-xl" title="Live Preview">
                                        <ExternalLink size={24} strokeWidth={2.5} />
                                    </a>
                                    <a href={project.codeLink} className="p-4 bg-white rounded-full text-black hover:scale-110 transition-all duration-300 shadow-xl" title="Source Code">
                                        <Github size={24} strokeWidth={2.5} />
                                    </a>
                                </div>
                            </div>

                            <div className="p-10">
                                <h3 className="text-3xl font-black mb-4 text-black dark:text-white tracking-tight leading-tight">
                                    {project.title}
                                </h3>
                                <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed font-medium opacity-80">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2.5">
                                    {project.tags.map(tag => (
                                        <span key={tag} className="px-5 py-1.5 text-[10px] font-black tracking-[0.1em] uppercase rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-gray-500 dark:text-gray-400 transition-colors group-hover:bg-black group-hover:text-white dark:group-hover:bg-white dark:group-hover:text-black">
                                            {tag}
                                        </span>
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

export default Projects;
