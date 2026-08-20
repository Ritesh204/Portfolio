import React, { useState, useEffect } from 'react';
import { ROLES } from '../data';
import profilePicture from './Professional Attire.jpeg';

function TypeWriter() {
  const [text, setText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const role = ROLES[roleIdx];
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (charIdx < role.length) { setText(role.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }
        else { setTimeout(() => setDeleting(true), 1400); }
      } else {
        if (charIdx > 0) { setText(role.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }
        else { setDeleting(false); setRoleIdx(i => (i + 1) % ROLES.length); }
      }
    }, deleting ? 40 : 70);
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <span style={{ color: 'var(--code-light)' }}>
      {text}
      <span style={{ color: 'var(--secondary)', animation: 'blink 1s step-end infinite' }}>|</span>
    </span>
  );
}

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: 'radial-gradient(ellipse at 20% 50%, rgba(37,99,235,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(124,58,237,0.08) 0%, transparent 50%)',
      }}
    >
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', width: '100%' }}>
        <div style={{ animation: 'fadeInUp .8s ease both' }}>
          <div style={{ fontFamily: "'Fira Code', monospace", color: 'var(--code-light)', fontSize: 16, marginBottom: 16 }}>
            👋 Hello, I'm
          </div>
          <div style={{ fontSize: 56, fontWeight: 700, color: 'var(--title)', lineHeight: 1.1, marginBottom: 12 }}>
            Ritesh{' '}
            <span style={{ background: 'linear-gradient(135deg,#2563eb,var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Yadav
            </span>
          </div>
          <div style={{ fontSize: 20, color: 'var(--muted)', marginBottom: 24, minHeight: 28 }}>
            <TypeWriter />
          </div>
          <div style={{ fontSize: 16, color: 'var(--muted)', lineHeight: 1.7, marginBottom: 36 }}>
            AI & Data Science undergraduate at University of Mumbai, passionate about building intelligent systems, data-driven insights, and full-stack web applications.
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button
              onClick={() => scrollTo('projects')}
              style={{ background: 'linear-gradient(135deg,#2563eb,#7c3aed)', color: '#fff', padding: '12px 28px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 500, transition: 'all .2s' }}
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo('contact')}
              style={{ background: 'transparent', color: 'var(--code-light)', padding: '12px 28px', borderRadius: 8, border: '1px solid rgba(37,99,235,0.5)', cursor: 'pointer', fontSize: 14, fontWeight: 500, transition: 'all .2s' }}
            >
              Contact Me
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ width: 260, height: 260, borderRadius: '50%', background: 'linear-gradient(135deg,#2563eb22,var(--secondary)22)', border: '2px solid rgba(37,99,235,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', animation: 'pulse 3s ease-in-out infinite' }}>
            <img
              src={profilePicture}
              alt="Ritesh Yadav"
              style={{ width: 220, height: 220, borderRadius: '50%', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ position: 'absolute', top: 10, right: -20, background: 'var(--card)', border: '1px solid var(--soft-border)', borderRadius: 10, padding: '8px 12px', fontSize: 12, color: 'var(--success)', whiteSpace: 'nowrap' }}>
              ✓ Data Analyst
            </div>
            <div style={{ position: 'absolute', bottom: 20, left: -30, background: 'var(--card)', border: '1px solid var(--soft-border)', borderRadius: 10, padding: '8px 12px', fontSize: 12, color: 'var(--purple-text)', whiteSpace: 'nowrap' }}>
              ⚡ ML Engineer
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
