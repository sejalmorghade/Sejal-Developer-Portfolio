import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { X } from 'lucide-react';
import { useLenis } from './hooks/useLenis';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useLenis();

  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);

  useEffect(() => {
    if (!resumeNoticeOpen) return undefined;
    const timer = setTimeout(() => setResumeNoticeOpen(false), 6000);
    return () => clearTimeout(timer);
  }, [resumeNoticeOpen]);

  const handleResumeClick = () => setResumeNoticeOpen(true);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <Navbar onResumeClick={handleResumeClick} />

      {resumeNoticeOpen && (
        <div className="navbar__notice" role="status" aria-live="polite">
          <span>
            Resume file not yet attached. Place your PDF at{' '}
            <code>public/resume.pdf</code> and set <code>resumeUrl</code> in{' '}
            <code>src/data/portfolioData.js</code>.
          </span>
          <button
            type="button"
            className="navbar__notice-close"
            aria-label="Dismiss resume notice"
            onClick={() => setResumeNoticeOpen(false)}
          >
            <X size={16} strokeWidth={1.6} />
          </button>
        </div>
      )}

      <main>
        <Hero onResumeClick={handleResumeClick} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact onResumeClick={handleResumeClick} />
      </main>

      <Footer />
    </MotionConfig>
  );
}
