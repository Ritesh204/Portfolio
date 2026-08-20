import React from 'react';

const NAV_ITEMS = ['home', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];

const styles = {
  nav: {
    position: 'sticky', top: 0, zIndex: 100,
    background: 'var(--nav-bg)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid var(--border)',
    padding: '14px 0',
  },
  inner: {
    maxWidth: 1100, margin: '0 auto', padding: '0 24px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  },
  logo: {
    fontFamily: "'Fira Code', monospace", color: 'var(--link)', fontSize: 18, fontWeight: 500,
  },
  links: { display: 'flex', gap: 6 },
  toggleButton: {
    border: '1px solid rgba(255,255,255,0.16)',
    borderRadius: 8,
    background: 'rgba(255,255,255,0.08)',
    color: 'var(--text)',
    fontSize: 12,
    padding: '8px 12px',
    cursor: 'pointer',
    transition: 'all .2s',
  },
};

export default function Navbar({ active, theme, onToggleTheme }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={styles.links}>
            {NAV_ITEMS.map((s) => (
              <a
                key={s}
                onClick={() => scrollTo(s)}
                style={{
                  color: active === s ? 'var(--link)' : 'var(--muted)',
                  fontSize: 13,
                  padding: '6px 12px',
                  borderRadius: 6,
                  cursor: 'pointer',
                  transition: 'all .2s',
                  textDecoration: 'none',
                  border: `1px solid ${active === s ? 'rgba(37,99,235,0.3)' : 'transparent'}`,
                  background: active === s ? 'var(--card-hover)' : 'transparent',
                }}
              >
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            ))}
          </div>
          <button type="button" style={styles.toggleButton} onClick={onToggleTheme}>
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </nav>
  );
}
