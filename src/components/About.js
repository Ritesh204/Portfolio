import React from 'react';

const STATS = [
  { label: 'CGPA (Best)', val: '9.57', icon: '🏆' },
  { label: 'Current Sem', val: 'Sem VII', icon: '📚' },
  { label: 'Batch', val: '2023–27', icon: '🎓' },
  { label: 'Internships', val: '1+', icon: '💼' },
  { label: 'Certifications', val: '6+', icon: '📜' },
  { label: 'Projects', val: '2+', icon: '🚀' },
];

export default function About() {
  return (
    <section id="about">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ fontFamily: "'Fira Code', monospace", color: 'var(--code-light)', fontSize: 13, marginBottom: 8, letterSpacing: 1 }}></div>
        <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--title)', marginBottom: 48, position: 'relative', display: 'inline-block' }}>
          About Me
          <span style={{ position: 'absolute', bottom: -10, left: 0, width: 60, height: 3, background: 'linear-gradient(90deg,#2563eb,var(--secondary))', borderRadius: 2, display: 'block' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          <div>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: 20, fontSize: 15 }}>
              I'm a B.Tech student specializing in{' '}
              <span style={{ color: 'var(--code-light)', fontWeight: 500 }}>Artificial Intelligence & Data Science</span>{' '}
              at the University of Mumbai (2023–2027), consistently maintaining a strong academic record.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: 20, fontSize: 15 }}>
              I have hands-on experience in data analysis, machine learning, and full-stack web development. I enjoy transforming raw data into actionable insights and building user-friendly web applications.
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.8, fontSize: 15 }}>
              As a working member of{' '}
              <span style={{ color: 'var(--purple-text)', fontWeight: 500 }}>Siksha — Rotaract Club of TCET</span>, I'm responsible for maintaining the club's digital presence and developing leadership skills.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {STATS.map((s) => (
              <div key={s.label} style={{ background: 'var(--card)', border: '1px solid var(--soft-border)', borderRadius: 12, padding: 18, textAlign: 'center' }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{s.icon}</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--title)', marginBottom: 2 }}>{s.val}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
