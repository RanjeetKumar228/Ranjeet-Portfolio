import React from 'react';
import { motion } from 'framer-motion';
import { SkillsBackground } from './Backgrounds3D';

const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "Java", level: 96 },
      { name: "JavaScript", level: 90 },
      { name: "PHP", level: 92 },
      { name: "C++", level: 90 },
      { name: "SQL", level: 91 }
    ]
  },
  {
    category: "Backend & Databases",
    skills: [
      { name: "Spring Boot", level: 95 },
      { name: "REST APIs", level: 90 },
      { name: "JDBC & Servlets", level: 93 },
      { name: "MySQL", level: 90 },
      { name: "MongoDB", level: 92 }
    ]
  },
  {
    category: "Frontend & Tools",
    skills: [
      { name: "React", level: 90 },
      { name: "HTML5/CSS3", level: 98 },
      { name: "Bootstrap", level: 97 },
      { name: "Git/GitHub", level: 94 },
      { name: "Docker", level: 95 }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="py-14 relative overflow-hidden">
      <SkillsBackground />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Futuristic Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider font-display mb-3">
            Core Arsenal
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display">
            Technical <span className="gradient-text glow-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-secondary to-accent mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, catIdx) => (
            <div key={catIdx} className="glass-card glass-card-hover p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full blur-2xl group-hover:bg-primary/10 transition-colors"></div>
              
              {/* Category Header */}
              <h3 className="text-xl font-bold text-white mb-8 text-center border-b border-primary/10 pb-4 font-display flex items-center justify-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
                {category.category}
              </h3>
              
              <div className="space-y-7">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="group/skill"
                  >
                    <div className="flex justify-between mb-2 font-display text-sm font-semibold">
                      <span className="text-slate-300 group-hover/skill:text-primary transition-colors">{skill.name}</span>
                      <span className="text-primary/80 font-mono text-xs">{skill.level}%</span>
                    </div>
                    
                    {/* Futuristic Progress Tracker */}
                    <div className="w-full bg-slate-950/60 border border-white/5 rounded-full h-2.5 p-0.5 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-primary/80 via-primary to-accent relative"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
                      >
                        {/* Interactive End Glow capsule */}
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,1),0_0_12px_rgba(52,211,153,0.8)]"></span>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
