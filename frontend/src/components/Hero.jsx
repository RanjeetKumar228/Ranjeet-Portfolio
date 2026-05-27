import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal, Code2, Cpu, Database } from 'lucide-react';
import { HeroBackground } from './Backgrounds3D';

const Hero = () => {
  const [mouseCoord, setMouseCoord] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX - innerWidth / 2) / 25;
    const y = (clientY - innerHeight / 2) / 25;
    setMouseCoord({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="pt-24 pb-8 min-h-[80vh] flex items-center justify-center relative overflow-hidden"
    >
      <HeroBackground />
      {/* 3D Mouse Parallax Floating Tech Shapes */}
      <motion.div
        style={{
          x: mouseCoord.x * -1.2,
          y: mouseCoord.y * -1.2,
          rotateX: mouseCoord.y * 0.4,
          rotateY: mouseCoord.x * -0.4
        }}
        className="absolute top-[20%] right-[12%] w-56 h-56 rounded-3xl border border-primary/20 bg-card/10 backdrop-blur-md hidden xl:flex items-center justify-center perspective-1000 pointer-events-none opacity-40 shadow-[0_0_30px_rgba(52,211,153,0.05)] transition-all duration-300 transform-style-3d"
      >
        <div className="w-36 h-36 rounded-full border border-accent/20 border-dashed animate-spin flex items-center justify-center transform-style-3d">
          <motion.div
            animate={{ rotateY: 360, rotateX: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary/30 to-accent/40 border border-primary/30 flex items-center justify-center transform-style-3d"
          >
            <Cpu className="text-primary w-8 h-8" />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        style={{
          x: mouseCoord.x * 1.5,
          y: mouseCoord.y * 1.5,
          rotateX: mouseCoord.y * -0.3,
          rotateY: mouseCoord.x * 0.3
        }}
        className="absolute bottom-[20%] left-[8%] w-44 h-44 rounded-full border border-accent/15 bg-card/5 backdrop-blur-md hidden xl:flex items-center justify-center perspective-1000 pointer-events-none opacity-30 shadow-[0_0_30px_rgba(163,230,53,0.05)] transition-all duration-300 transform-style-3d"
      >
        <div className="w-24 h-24 rounded-full border border-primary/10 animate-bounce flex items-center justify-center transform-style-3d" style={{ animationDuration: '4s' }}>
          <Database className="text-accent w-6 h-6" />
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Main Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left space-y-6"
          >
            {/* Cybersecurity style status badge */}
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-wider uppercase font-display">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
              [ STATUS: READY_TO_CONTRIBUTE ]
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-none font-display flex flex-wrap pb-2 select-none">
              {Array.from("I'm Ranjeet Kumar").map((char, index) => {
                const isName = index >= 4; // Indices for "Ranjeet Kumar"
                return (
                  <motion.span
                    key={index}
                    className={`inline-block cursor-default origin-center ${isName
                      ? 'gradient-text glow-text font-extrabold'
                      : 'text-white font-bold'
                      }`}
                    initial={{ y: 25, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.1 + index * 0.03,
                      type: "spring",
                      stiffness: 220,
                      damping: 11
                    }}
                    whileHover={{
                      y: -8,
                      scale: 1.15,
                      textShadow: isName ? "0 0 25px rgba(52, 211, 153, 0.7)" : "0 0 20px rgba(255, 255, 255, 0.5)",
                      transition: { duration: 0.1, type: "spring", stiffness: 450 }
                    }}
                  >
                    {char === " " ? "\u00A0" : char}
                  </motion.span>
                );
              })}
            </h1>

            <div className="h-10">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="flex items-center gap-2 font-display text-lg sm:text-2xl text-slate-300 font-medium"
              >
                <span>Specialized in</span>
                <span className="text-primary border-b border-primary/30 pb-0.5 font-bold glow-text">Java, Spring Boot & ReactJs</span>
              </motion.div>
            </div>

            <p className="max-w-xl text-base sm:text-lg text-slate-400 leading-relaxed font-sans">
              Enthusiastic and focused Information Technology Developer well-versed in Java Core and OOP concepts.
              Seeking to contribute to impactful projects using Spring Boot, React, and MongoDB.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-bold font-display text-slate-900 bg-primary rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(52,211,153,0.4)]"
              >
                View Projects
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/resume.pdf"
                download="Ranjeet_Kumar_Resume.pdf"
                className="group relative inline-flex items-center justify-center px-8 py-4 text-sm sm:text-base font-bold font-display text-white glass-card border border-white/10 rounded-2xl transition-all duration-300 hover:bg-white/5 hover:border-primary/30 hover:scale-[1.02]"
              >
                Resume Download
                <Download className="ml-2 w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Interactive Mock Terminal (3D feel) Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="lg:col-span-5 hidden lg:block perspective-1000"
          >
            <div className="w-full glass-card border border-primary/20 shadow-[0_20px_50px_rgba(2,6,4,0.7),0_0_40px_rgba(52,211,153,0.03),inset_0_1px_1px_rgba(255,255,255,0.03)] overflow-hidden transition-transform duration-500 hover:rotate-1 hover:scale-[1.01] hover:border-primary/45">
              {/* Terminal Title Bar */}
              <div className="bg-slate-900/80 border-b border-primary/10 px-5 py-3 flex items-center justify-between">
                <div className="flex gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                  <span className="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                </div>
                <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-primary" /> developer-terminal.sh
                </div>
                <div className="w-10"></div>
              </div>

              {/* Terminal Content */}
              <div className="p-6 font-mono text-xs sm:text-sm text-slate-300 space-y-4 bg-slate-950/40">
                <div className="flex items-center gap-2">
                  <span className="text-accent">&gt;</span>
                  <span className="text-slate-500">npx run-developer-profile</span>
                </div>

                <div className="text-slate-400 space-y-1 pl-4 border-l border-primary/20">
                  <p><span className="text-primary">const</span> developer = &#123;</p>
                  <p className="pl-4">name: <span className="text-accent">"Ranjeet Kumar"</span>,</p>
                  <p className="pl-4">role: <span className="text-accent">"Java Core & Web Developer"</span>,</p>
                  <p className="pl-4">skills: [</p>
                  <p className="pl-8"><span className="text-accent">"Java"</span>, <span className="text-accent">"Spring Boot"</span>,</p>
                  <p className="pl-8"><span className="text-accent">"React"</span>, <span className="text-accent">"MongoDB"</span></p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">status: <span className="text-[#a3e635]">"Active"</span></p>
                  <p>&#125;;</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-accent">&gt;</span>
                  <span className="text-slate-300">developer.loadCoreStack()</span>
                </div>

                <div className="text-[#34d399] pl-4">
                  <p>✓ Thread safety loaded.</p>
                  <p>✓ OOP architecture established.</p>
                  <p>✓ Database buffers connected.</p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-accent">&gt;</span>
                  <span className="text-slate-300 animate-pulse">_</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
