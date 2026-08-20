import React from 'react';
import { EDUCATION } from '../data';

export default function Education() {
  return (
    <section id="education">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ fontFamily: "'Fira Code', monospace", color: 'var(--code-light)', fontSize: 13, marginBottom: 8, letterSpacing: 1 }}></div>
        <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--title)', marginBottom: 48, position: 'relative', display: 'inline-block' }}>
          Education
          <span style={{ position: 'absolute', bottom: -10, left: 0, width: 60, height: 3, background: 'linear-gradient(90deg,#2563eb,var(--secondary))', borderRadius: 2, display: 'block' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
          {EDUCATION.map((e, i) => (
            <div
              key={i}
              style={{ background: 'var(--card)', border: '1px solid var(--soft-border)', borderRadius: 14, padding: 24, transition: 'all .25s' }}
              onMouseEnter={el => { el.currentTarget.style.borderColor = 'var(--link)'; el.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={el => { el.currentTarget.style.borderColor = 'var(--soft-border)'; el.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'linear-gradient(135deg,#2563eb22,var(--secondary)22)', border: '1px solid rgba(37,99,235,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, marginBottom: 14 }}>
                {e.icon}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--title)', marginBottom: 4 }}>{e.degree}</div>
              <div style={{ fontSize: 12, color: 'var(--code-light)', marginBottom: 6 }}>{e.inst}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: "'Fira Code', monospace" }}>{e.year}</div>
              {e.score && <div style={{ fontSize: 12, color: 'var(--success)', fontWeight: 600, marginTop: 8 }}>{e.score}</div>}

              {e.sems && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                  {e.sems.map(([s, g]) => (
                    <span key={s} style={{ background: 'rgba(52,211,153,.08)', border: '1px solid rgba(52,211,153,.2)', color: 'var(--success)', borderRadius: 6, padding: '3px 8px', fontSize: 11, fontFamily: "'Fira Code', monospace" }}>
                      {s}: {g}
                    </span>
                  ))}
                  {/* Placeholder for future sems */}
                  <span style={{ background: 'rgba(52,211,153,.03)', border: '1px dashed rgba(52,211,153,.15)', color: 'var(--success)', borderRadius: 6, padding: '3px 8px', fontSize: 11, fontFamily: "'Fira Code', monospace", opacity: .6 }}>
                    Sem VI: —
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
