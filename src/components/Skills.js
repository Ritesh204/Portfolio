import React, { useState } from 'react';
import { SKILLS } from '../data';

export default function Skills() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section id="skills">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ fontFamily: "'Fira Code', monospace", color: 'var(--code-light)', fontSize: 13, marginBottom: 8, letterSpacing: 1 }}></div>
        <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--title)', marginBottom: 48, position: 'relative', display: 'inline-block' }}>
          Skills
          <span style={{ position: 'absolute', bottom: -10, left: 0, width: 60, height: 3, background: 'linear-gradient(90deg,#2563eb,var(--secondary))', borderRadius: 2, display: 'block' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 12 }}>
          {SKILLS.map((s, idx) => (
            <div
              key={s.name}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--soft-border)',
                borderRadius: 10,
                padding: '14px 12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                transition: 'all .25s',
                cursor: 'default',
                animation: `skillFloat 3s ease-in-out infinite`,
                animationDelay: `${idx * 0.1}s`,
              }}
              onMouseEnter={(e) => {
                setHoveredSkill(s.name);
                e.currentTarget.style.borderColor = '#2563eb';
                e.currentTarget.style.background = 'rgba(37,99,235,0.08)';
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(37,99,235,0.4)';
              }}
              onMouseLeave={(e) => {
                setHoveredSkill(null);
                e.currentTarget.style.borderColor = 'rgba(37,99,235,0.25)';
                e.currentTarget.style.background = 'rgba(15,23,42,0.8)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ fontSize: 22, animation: hoveredSkill === s.name ? 'bounce 0.6s ease-in-out' : 'none' }}>{s.icon}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center', fontWeight: 500 }}>{s.name}</div>
              <div style={{ width: '100%', height: 3, background: 'rgba(37,99,235,0.15)', borderRadius: 2 }}>
                <div style={{ height: '100%', borderRadius: 2, background: 'linear-gradient(90deg,#2563eb,var(--secondary))', width: s.pct + '%', transition: 'width 0.5s ease' }} />
              </div>
            </div>
          ))}

          {/* Future skill placeholders */}
          {[1, 2].map((i) => (
              <div key={'ph-skill-' + i} style={{ border: '1.5px dashed var(--soft-border)', borderRadius: 10, padding: '14px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, background: 'var(--soft-bg)', animation: `skillFloat 3s ease-in-out infinite`, animationDelay: `${(SKILLS.length + i) * 0.1}s` }}>
              <div style={{ fontSize: 22, opacity: .2 }}>+</div>
              <div style={{ fontSize: 11, color: 'var(--placeholder-text)', fontFamily: "'Fira Code', monospace" }}>coming soon</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
