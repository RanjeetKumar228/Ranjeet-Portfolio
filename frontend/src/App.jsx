import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import MiniGame from './components/MiniGame';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-background overflow-x-hidden selection:bg-primary/30 selection:text-white">
        {/* Futuristic Background System */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          {/* Cybernetic grid lines */}
          <div className="absolute inset-0 cyber-grid opacity-75"></div>
          
          {/* Multi-layered moving glowing blobs */}
          <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] animate-pulse-slow"></div>
          <div className="absolute top-[40%] right-[-5%] w-[450px] h-[450px] bg-accent/5 rounded-full blur-[130px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-[-10%] left-[15%] w-[550px] h-[550px] bg-secondary/8 rounded-full blur-[160px] animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
          
          {/* Subtle overlay vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50"></div>
        </div>

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={
                <>
                  <Hero />
                  <About />
                  <Skills />
                  <Projects />
                  <Contact />
                </>
              } />
            </Routes>
          </main>
          <MiniGame />
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
