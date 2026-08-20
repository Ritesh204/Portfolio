import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';

const DIVIDER = () => (
  <hr style={{ border: 'none', borderTop: '1px solid rgba(37,99,235,.12)', margin: 0 }} />
);

const FOOTER = () => (
  <footer style={{ textAlign: 'center', padding: '32px 24px', color: 'var(--muted)', fontSize: 13, fontFamily: "'Fira Code', monospace", background: 'var(--surface-strong)', borderTop: '1px solid var(--border)' }}>
    <p>Designed & Built by <span style={{ color: 'var(--link)' }}>Ritesh Yadav</span> • 2025</p>
    <p style={{ marginTop: 6, fontSize: 12, color: 'var(--muted)' }}>AI & Data Science • Full Stack Developer</p>
  </footer>
);

const NAV_SECTIONS = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];

export default function App() {
  const [active, setActive] = useState('home');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.4 }
    );
    NAV_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', color: 'var(--text)' }}>
      <Navbar active={active} theme={theme} onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))} />
      <div style={{ background: 'var(--surface-strong)', borderBottom: '1px solid var(--border)', padding: '16px 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24, fontSize: 14 }}>
        </div>
      </div>
      <Hero />
      <DIVIDER />
      <About />
      <DIVIDER />
      <Skills />
      <DIVIDER />
      <Projects />
      <DIVIDER />
      <Experience />
      <DIVIDER />
      <Education />
      <DIVIDER />
      <Contact />
      <FOOTER />
    </div>
  );
}
