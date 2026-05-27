import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Code2, Cpu } from 'lucide-react';
import { ProjectsBackground } from './Backgrounds3D';

const projects = [
  {
    title: "Real-Time Chat Application",
    desc: "Full-stack real-time chat application with stateful WebSocket channels enabling instant bi-directional messaging across multi-user rooms.",
    tech: ["Spring Boot", "React", "WebSocket", "REST APIs", "OOP"],
    live: "#",
    github: "https://github.com/RanjeetKumar228/Chat-App",
    status: "Completed"
  },
  {
    title: "Employee Management System",
    desc: "Desktop application with Java Swing UI and JDBC for persistent data storage. Implemented optimized CRUD operations with a normalized MySQL database.",
    tech: ["Java", "Java Swing", "JDBC", "MySQL"],
    live: "#",
    github: "https://github.com/RanjeetKumar228/Employee-Management-System",
    status: "Completed"
  },
  {
    title: "Electricity Billing System",
    desc: "Data-driven billing system tracking customer profiles, consumption processing, automated bills, and transactional payments.",
    tech: ["Java Swing", "JDBC", "MySQL", "Exception Handling"],
    live: "#",
    github: "https://github.com/RanjeetKumar228",
    status: "Completed"
  },
  {
    title: "Journal Application",
    desc: "Secure RESTful Journal Application built using Spring Boot and MongoDB with JWT Authentication, Role-Based Authorization, Redis caching, and Apache Kafka for event-driven communication.",
    tech: [
      "Java",
      "Spring Boot",
      "MongoDB",
      "Spring Security",
      "JWT",
      "Redis",
      "Kafka"
    ],
    live: "#",
    github: "https://github.com/RanjeetKumar228/Journal-Application/tree/master/journalApp",
    status: "Completed"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-14 relative overflow-hidden">
      <ProjectsBackground />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Futuristic Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider font-display mb-3">
            Portfolio
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display">
            Featured <span className="gradient-text glow-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent to-primary mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="glass-card glass-card-hover group relative overflow-hidden"
            >
              {/* Subtle hover grid overlay */}
              <div className="absolute inset-0 cyber-grid opacity-0 group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none z-0"></div>

              <div className="relative z-10 p-8 flex flex-col h-full">
                {/* Header status bar */}
                <div className="flex justify-between items-center mb-6">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Cpu className="text-primary w-4 h-4" />
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-primary border border-primary/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(52,211,153,0.8)] animate-pulse"></span>
                    {project.status}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 font-display group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-slate-400 mb-6 flex-grow text-sm leading-relaxed font-sans">{project.desc}</p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-primary/5 rounded-lg text-xs font-semibold font-display text-primary border border-primary/10 tracking-wide"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="flex gap-6 border-t border-primary/10 pt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center text-xs font-bold font-display text-slate-400 hover:text-white transition-colors gap-2 group/link"
                  >
                    <Code2 className="w-4 h-4 text-primary group-hover/link:rotate-12 transition-transform" /> GitHub
                  </a>
                  {project.live !== "#" && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center text-xs font-bold font-display text-primary hover:text-white transition-colors gap-2"
                    >
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  )}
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
