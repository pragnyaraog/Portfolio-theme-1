import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          backgroundColor: scrolled ? 'rgba(0,0,0,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
          padding: scrolled ? '0.75rem 2rem' : '1.25rem 2rem',
          transition: 'all 0.3s',
        }}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <a href="#" style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--teal)', textDecoration: 'none', letterSpacing: '0.05em' }}>
            PG.
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                style={{ color: 'var(--slate)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--slate)')}
              >
                {link.label}
              </button>
            ))}
            <a href="mailto:pragnyarao8@gmail.com" className="btn-outline" style={{ padding: '0.5rem 1.25rem' }}>
              Hire Me
            </a>
          </div>

          <button
            className="md:hidden"
            style={{ color: 'var(--teal)', background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 40,
        background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(20px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? 'all' : 'none',
        transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'all 0.3s',
      }} className="md:hidden">
        <div className="flex flex-col items-center gap-8">
          {navLinks.map(link => (
            <button key={link.label} onClick={() => handleNavClick(link.href)}
              style={{ color: 'var(--white)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.4rem', fontWeight: 600 }}>
              {link.label}
            </button>
          ))}
          <a href="mailto:pragnyarao8@gmail.com" className="btn-outline mt-4">Contact Me</a>
        </div>
      </div>
    </>
  );
}
