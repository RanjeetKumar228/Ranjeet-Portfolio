import React from 'react';
import { motion } from 'framer-motion';
import { Server, GraduationCap, Briefcase, CheckCircle2 } from 'lucide-react';
import { AboutBackground } from './Backgrounds3D';

const About = () => {
  return (
    <section id="about" className="py-14 relative overflow-hidden">
      <AboutBackground />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Futuristic Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider font-display mb-3">
            Profile Info
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display">
            About <span className="gradient-text glow-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline / Experience & Education Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Professional Experience Panel */}
            <div className="glass-card glass-card-hover p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
              
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 font-display">
                <Briefcase className="text-primary w-6 h-6" /> Professional Experience
              </h3>
              
              <div className="relative pl-6 border-l border-primary/20">
                {/* Timeline node */}
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                
                <div className="mb-2 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                  <h4 className="text-lg font-bold text-slate-200 font-display">Java and Web Developer Intern</h4>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 max-w-max">
                    Completed
                  </span>
                </div>
                <p className="text-primary/90 text-sm font-medium mb-4">Solitaire Infosys Inc. | Mohali, India</p>
                <ul className="text-slate-400 space-y-2.5 text-sm font-sans list-none">
                  {[
                    "Engineered web and desktop applications using Java (Spring Boot) and PHP.",
                    "Deployed responsive layouts via Bootstrap and optimized data exchanges with AJAX.",
                    "Applied strict OOP guidelines and structural Exception Handling."
                  ].map((desc, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-primary mt-1 flex-shrink-0">▪</span>
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Education Panel */}
            <div className="glass-card glass-card-hover p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full blur-2xl group-hover:bg-accent/10 transition-colors"></div>
              
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3 font-display">
                <GraduationCap className="text-accent w-6 h-6" /> Education
              </h3>
              
              <div className="space-y-6 relative pl-6 border-l border-accent/20">
                {/* Timeline Node 1 */}
                <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_rgba(163,230,53,0.8)]"></div>
                <div>
                  <h4 className="text-lg font-bold text-slate-200 font-display">B.Tech in Information Technology</h4>
                  <p className="text-accent text-sm font-medium mb-1">Gulzar Group of Institutes | 2022 – 2026</p>
                  <p className="text-slate-400 text-sm">Coursework: Advanced Java, DBMS, Software Engineering, OOPS (CGPA: 7.24/10.0)</p>
                </div>
                
                {/* Timeline Node 2 */}
                <div className="absolute -left-1.5 top-[110px] sm:top-[90px] w-3 h-3 rounded-full bg-accent/60"></div>
                <div className="pt-2">
                  <h4 className="text-lg font-bold text-slate-200 font-display">Class 12th (PSEB)</h4>
                  <p className="text-accent/80 text-sm font-medium">GOVT. Senior Secondary School | 2021 – 2022</p>
                </div>
                
                {/* Timeline Node 3 */}
                <div className="absolute -left-1.5 top-[190px] sm:top-[155px] w-3 h-3 rounded-full bg-accent/60"></div>
                <div className="pt-2">
                  <h4 className="text-lg font-bold text-slate-200 font-display">Class 10th (PSEB)</h4>
                  <p className="text-accent/80 text-sm font-medium">BCM Senior Secondary School | 2019 – 2020</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Competencies Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 h-full"
          >
            <div className="glass-card glass-card-hover p-8 h-full relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
              
              <h3 className="text-2xl font-bold text-white mb-6 font-display flex items-center gap-3">
                <Server className="text-primary w-6 h-6" /> Core Competencies
              </h3>
              
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base mb-8 font-sans">
                I am seeking an opportunity to contribute to impactful projects, apply technical expertise, 
                and enhance skills in a forward-thinking organization through continuous learning and collaboration.
              </p>
              
              <div className="space-y-4">
                {[
                  "Object-Oriented Programming (OOP)",
                  "Data Structures & Algorithms (DSA)",
                  "Database Management Systems (DBMS)",
                  "Problem Solving & Team Collaboration",
                  "Technical Communication & Adaptability"
                ].map((item, index) => (
                  <motion.div 
                    key={index} 
                    whileHover={{ x: 4 }}
                    className="flex items-center text-slate-300 gap-3.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 shadow-[0_0_10px_rgba(52,211,153,0.2)]" />
                    <span className="font-display font-medium text-sm sm:text-base">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
