import React from 'react';

const Footer = () => {
  return (
    <footer className="relative mt-24 py-12 overflow-hidden">
      {/* 3D Background Text */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] dark:opacity-[0.1] pointer-events-none select-none overflow-hidden z-0">
        <span
          className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-blue-500"
          style={{
            transform: "perspective(1000px) rotateX(20deg) rotateY(-15deg) rotateZ(5deg)",
            textShadow: "1px 1px 0 rgba(16, 185, 129, 0.5), 2px 2px 0 rgba(16, 185, 129, 0.4), 3px 3px 0 rgba(16, 185, 129, 0.3), 4px 4px 0 rgba(16, 185, 129, 0.2), 5px 5px 15px rgba(0,0,0,0.5)"
          }}
        >
          Ranjeet kumar
        </span>
      </div>
      {/* High-tech divider */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <p className="font-sans text-sm text-slate-500">
          © {new Date().getFullYear()} Ranjeet Kumar. All rights reserved.
        </p>

        <div className="flex space-x-4 font-display text-sm font-semibold">
          <a
            href="https://www.linkedin.com/in/ranjeet-kumar-36659b241/"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl border border-primary/10 bg-primary/5 text-slate-300 hover:text-primary hover:border-primary/30 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.01)]"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/RanjeetKumar228"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl border border-primary/10 bg-primary/5 text-slate-300 hover:text-primary hover:border-primary/30 transition-all shadow-[inset_0_1px_1px_rgba(255,255,255,0.01)]"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
