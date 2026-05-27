import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import rkLogo from '../assets/rk_logo.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle Light/Dark Mode
  useEffect(() => {
    if (isLightMode) {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, [isLightMode]);

  // Handle Scroll state for dynamic Navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <nav 
      className={`fixed w-full z-50 top-0 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#home" className="flex-shrink-0 flex items-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={rkLogo}
            alt="Ranjeet Kumar Logo"
            className="h-9 md:h-11 w-9 md:w-11 object-cover rounded-full border border-primary/20 shadow-[0_0_10px_rgba(52,211,153,0.3)] hover:opacity-80 hover:scale-105 transition-all"
          />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Floating Pill Menu */}
          <div className="flex items-center space-x-1 glass-card px-3 py-1.5 rounded-full border border-white/5 shadow-sm">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="font-sans text-sm font-medium text-slate-300 hover:text-primary px-4 py-1.5 rounded-full transition-colors relative group"
              >
                {item}
                <span className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full"></span>
              </a>
            ))}
          </div>

          {/* Theme Toggle Button */}
          <button
            onClick={() => setIsLightMode(!isLightMode)}
            className="text-slate-300 hover:text-primary bg-white/5 border border-white/10 p-2.5 rounded-full transition-all hover:bg-white/10 hover:scale-105 flex items-center justify-center"
            aria-label="Toggle Theme"
          >
            {isLightMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Navigation Controls */}
        <div className="md:hidden flex items-center space-x-3">
          <button
            onClick={() => setIsLightMode(!isLightMode)}
            className="text-slate-300 bg-white/5 border border-white/10 p-2 rounded-full flex items-center justify-center"
          >
            {isLightMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-slate-300 hover:text-primary p-1 focus:outline-none"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full bg-slate-950/95 backdrop-blur-xl border-b border-white/5 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col px-6 py-4 space-y-1">
              {navLinks.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-slate-300 hover:text-primary hover:bg-white/5 font-sans font-medium text-lg px-4 py-3 rounded-xl transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
