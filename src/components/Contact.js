import React from 'react';
import { CONTACT } from '../data';

const getHref = (c) => {
  if (c.label === 'Email') return `mailto:${c.link || c.val}`;
  if (c.label === 'Location') return c.link || `https://www.google.com/maps/search/${encodeURIComponent(c.val)}`;
  return c.link;
};

export default function Contact() {
  return (
    <section id="contact">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '80px 24px' }}>
        <div style={{ fontFamily: "'Fira Code', monospace", color: 'var(--code-light)', fontSize: 13, marginBottom: 8, letterSpacing: 1 }}></div>
        <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--title)', marginBottom: 16, position: 'relative', display: 'inline-block' }}>
          Contact
          <span style={{ position: 'absolute', bottom: -10, left: 0, width: 60, height: 3, background: 'linear-gradient(90deg,#2563eb,#7c3aed)', borderRadius: 2, display: 'block' }} />
        </div>
        <p style={{ color: 'var(--muted)', marginBottom: 32, fontSize: 15, marginTop: 24 }}>
          I'm open to internships,Jobs, collaborations, and exciting projects. Feel free to reach out!
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
          {CONTACT.map((c) => {
            if (c.placeholder) {
              return (
                <div key={c.label} style={{ border: '1.5px dashed var(--border)', borderRadius: 12, padding: 20, display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(37,99,235,0.04)' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, border: '1.5px dashed rgba(37,99,235,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, background: 'rgba(37,99,235,0.04)' }}>
                    {c.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 2 }}>{c.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--text)', fontFamily: "'Fira Code', monospace" }}>— to be added —</div>
                  </div>
                </div>
              );
            }

            const href = getHref(c);
            const isLink = Boolean(href);
            const cardStyle = {
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 12,
              padding: 20,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              transition: 'all .25s',
              cursor: isLink ? 'pointer' : 'default',
              textDecoration: 'none',
              color: 'inherit',
            };

            const cardContent = (
              <>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'linear-gradient(135deg,#1e3a6e,#3730a3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
                  {c.icon}
                </div>
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text)', fontWeight: 500 }}>{c.label}</div>
                </div>
              </>
            );

            const wrapperProps = {
              key: c.label,
              style: cardStyle,
              onMouseEnter: (e) => {
                e.currentTarget.style.borderColor = 'var(--link)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              },
              onMouseLeave: (e) => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
              },
            };

            if (!isLink) {
              return <div {...wrapperProps}>{cardContent}</div>;
            }

            return (
              <a
                {...wrapperProps}
                href={href}
                target={c.label === 'Email' ? '_self' : '_blank'}
                rel={c.label === 'Email' ? undefined : 'noreferrer'}
              >
                {cardContent}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
