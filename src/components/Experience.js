import React from 'react';
import { EXPERIENCE, CERTIFICATIONS } from '../data';

export default function Experience() {
  return (
    <section id="experience">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ fontFamily: "'Fira Code', monospace", color: 'var(--code-light)', fontSize: 13, marginBottom: 8, letterSpacing: 1 }}></div>
        <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--title)', marginBottom: 48, position: 'relative', display: 'inline-block' }}>
          Experience
          <span style={{ position: 'absolute', bottom: -10, left: 0, width: 60, height: 3, background: 'linear-gradient(90deg,#2563eb,var(--secondary))', borderRadius: 2, display: 'block' }} />
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative', paddingLeft: 32 }}>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg,#2563eb,var(--secondary))' }} />

          {EXPERIENCE.map((e, i) => (
            <div key={i} style={{ position: 'relative', marginBottom: 40, paddingLeft: 20 }}>
              <div style={{ position: 'absolute', left: -37, top: 4, width: 12, height: 12, borderRadius: '50%', background: e.color, border: '2px solid var(--code-light)', boxShadow: `0 0 10px ${e.color}80` }} />
              <div style={{ fontFamily: "'Fira Code', monospace", color: 'var(--code-light)', fontSize: 12, marginBottom: 6 }}>{e.date}</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--title)', marginBottom: 4 }}>{e.title}</div>
              <div style={{ fontSize: 13, color: 'var(--secondary)', marginBottom: 8 }}>{e.org}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{e.desc}</div>
            </div>
          ))}

          {/* Future experience placeholder */}
          <div style={{ position: 'relative', marginBottom: 20, paddingLeft: 20 }}>
            <div style={{ position: 'absolute', left: -37, top: 4, width: 12, height: 12, borderRadius: '50%', border: '2px dashed var(--soft-border)', background: 'var(--soft-bg)' }} />
            <div style={{ border: '1.5px dashed var(--soft-border)', borderRadius: 10, padding: '16px 20px', background: 'var(--soft-bg)', display: 'inline-block', minWidth: 260 }}>
              <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: 'var(--placeholder-text)', marginBottom: 4 }}>// future role</div>
              <div style={{ fontSize: 13, color: 'var(--placeholder-text)' }}>Your next experience will appear here</div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div style={{ marginTop: 48 }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--title)', marginBottom: 20 }}>Certifications</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
            {CERTIFICATIONS.map((c) => (
              <div
                key={c.title}
                style={{ background: 'var(--card)', border: '1px solid var(--soft-border)', borderRadius: 12, padding: 18, transition: 'all .25s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--secondary)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--soft-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--title)', marginBottom: 4 }}>{c.title}</div>
                <div style={{ fontSize: 12, color: 'var(--purple-text)', marginBottom: 4 }}>{c.org}</div>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: "'Fira Code', monospace" }}>{c.date}</div>
              </div>
            ))}

            {/* Future cert placeholder */}
            <div style={{ border: '1.5px dashed var(--soft-border)', borderRadius: 12, padding: 18, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, background: 'var(--soft-bg)', textAlign: 'center' }}>
              <div style={{ fontSize: 22, opacity: .25 }}>📜</div>
              <div style={{ fontFamily: "'Fira Code', monospace", fontSize: 11, color: 'var(--placeholder-text)' }}>// future cert</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
