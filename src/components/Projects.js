import React from 'react';
import { PROJECTS } from '../data';

function PlaceholderCard({ label, hint }) {
  return (
    <div style={{ border: '1.5px dashed var(--soft-border)', borderRadius: 14, padding: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: 220, gap: 10, background: 'var(--soft-bg)' }}>
      <div style={{ fontSize: 28, opacity: .3 }}>+</div>
      <div style={{ background: 'var(--card-hover)', color: 'var(--link)', border: '1px solid var(--soft-border)', borderRadius: 20, padding: '4px 14px', fontSize: 11, fontFamily: "'Fira Code', monospace", letterSpacing: .5 }}>{label}</div>
      <div style={{ fontSize: 12, color: 'var(--placeholder-text)', maxWidth: 180, lineHeight: 1.5 }}>{hint}</div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ fontFamily: "'Fira Code', monospace", color: 'var(--code-light)', fontSize: 13, marginBottom: 8, letterSpacing: 1 }}></div>
        <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--title)', marginBottom: 48, position: 'relative', display: 'inline-block' }}>
          Projects
          <span style={{ position: 'absolute', bottom: -10, left: 0, width: 60, height: 3, background: 'linear-gradient(90deg,#2563eb,var(--secondary))', borderRadius: 2, display: 'block' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
          {PROJECTS.map((p) => (
            <div
              key={p.title}
              style={{ background: 'var(--card)', border: '1px solid var(--soft-border)', borderRadius: 14, padding: 28, transition: 'all .25s', position: 'relative', overflow: 'hidden' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--link)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--soft-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{p.icon}</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--title)', marginBottom: 10 }}>{p.title}</div>
              <div style={{ fontSize: 13, color: 'var(--secondary)', marginBottom: 10, fontWeight: 500 }}>{p.sub}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, marginBottom: 16 }}>{p.desc}</div>
              <div>{p.tags.map((t) => (
                <span key={t} style={{ display: 'inline-block', background: 'rgba(37,99,235,0.15)', color: 'var(--code-light)', border: '1px solid rgba(37,99,235,0.3)', borderRadius: 6, padding: '3px 10px', fontSize: 11, margin: '4px 4px 4px 0' }}>{t}</span>
              ))}</div>
            </div>
          ))}

          {/* Future project placeholders */}
          {/* <PlaceholderCard label="Project 3 — coming soon" hint="Reserved for your next project" /> */}
          <PlaceholderCard label="Project 4 — coming soon" hint="Reserved for your next project" />
        </div>
      </div>
    </section>
  );
}
