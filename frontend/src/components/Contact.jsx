import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Send, Phone, CheckCircle2 } from 'lucide-react';
import { ContactBackground } from './Backgrounds3D';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:8080/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        
        setTimeout(() => {
          setIsSubmitted(false);
        }, 5000);
      } else {
        console.error('Failed to send message');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <section id="contact" className="py-14 relative overflow-hidden">
      <ContactBackground />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Futuristic Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider font-display mb-3">
            Get In Touch
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display">
            Contact <span className="gradient-text glow-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Informational Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-3xl font-bold text-white font-display leading-tight">
              Let's build something <span className="text-primary glow-text">amazing</span> together!
            </h3>
            <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
              Whether you have a question about my experience, want to discuss a project, 
              or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="flex flex-col space-y-5">
              {[
                { 
                  icon: <Mail className="w-5 h-5 text-primary" />, 
                  href: "mailto:ranjeet228k@gmail.com", 
                  label: "ranjeet228k@gmail.com",
                  border: "border-primary/20 bg-primary/5"
                },
                { 
                  icon: <Phone className="w-5 h-5 text-accent" />, 
                  href: "tel:+918284856956", 
                  label: "+91 8284856956",
                  border: "border-accent/20 bg-accent/5"
                },
                { 
                  icon: <MapPin className="w-5 h-5 text-primary" />, 
                  label: "India",
                  border: "border-primary/20 bg-primary/5"
                }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-4 text-slate-300 group">
                  <div className={`w-12 h-12 rounded-2xl border ${item.border} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300`}>
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a href={item.href} className="hover:text-primary transition-colors font-display font-medium text-sm sm:text-base">
                      {item.label}
                    </a>
                  ) : (
                    <span className="font-display font-medium text-sm sm:text-base">{item.label}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative w-full max-w-md lg:max-w-lg mx-auto lg:ml-auto"
          >
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 z-25 flex flex-col items-center justify-center glass-card bg-slate-950/90 border border-primary/20 p-6 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                  >
                    <CheckCircle2 className="w-16 h-16 text-primary mb-4 mx-auto glow-text-accent" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2 font-display">Message Dispatched!</h3>
                  <p className="text-slate-400 font-sans text-xs">Your contact payload has been sent successfully. I will get back to you soon.</p>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="glass-card p-6 space-y-4 relative z-10 border border-primary/10 shadow-[0_20px_50px_rgba(2,6,4,0.6)]">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-display mb-1.5">Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-950/65 border border-primary/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-primary/80 focus:shadow-[0_0_15px_rgba(52,211,153,0.15)] focus:ring-0 transition-all font-sans text-sm" 
                  placeholder="Your Name" 
                />
              </div>
              
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-display mb-1.5">Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-950/65 border border-primary/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-primary/80 focus:shadow-[0_0_15px_rgba(52,211,153,0.15)] focus:ring-0 transition-all font-sans text-sm" 
                  placeholder="your@email.com" 
                />
              </div>
              
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 font-display mb-1.5">Message</label>
                <textarea 
                  rows="3" 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-950/65 border border-primary/10 rounded-xl px-4 py-2.5 text-white placeholder-slate-600 focus:outline-none focus:border-primary/80 focus:shadow-[0_0_15px_rgba(52,211,153,0.15)] focus:ring-0 transition-all font-sans text-sm resize-none" 
                  placeholder="Hello Ranjeet..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-primary text-slate-950 font-bold font-display py-3 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(52,211,153,0.4)]"
              >
                <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" /> 
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
