export default function Footer() {
  return (
    <footer style={{ padding: '2rem', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.06)', position: 'relative', zIndex: 1 }}>
      <p style={{ color: 'rgba(136,146,176,0.5)', fontFamily: 'monospace', fontSize: '0.78rem' }}>
        Designed & Built by{' '}
        <a href="https://github.com/pragnyaraog" target="_blank" rel="noopener noreferrer"
          style={{ color: 'var(--teal)', textDecoration: 'none', opacity: 0.9 }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.6')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '0.9')}>
          Pragnya Gujjula
        </a>
      </p>
    </footer>
  );
}
