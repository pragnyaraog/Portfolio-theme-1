import { useEffect, useRef } from 'react';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const moveCursor = (event: MouseEvent) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    };

    const updateHoverState = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const active = Boolean(target.closest('a, button, input, textarea, select, [role="button"]'));
      cursor.classList.toggle('cursor-hover', active);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', updateHoverState);
    window.addEventListener('mouseout', updateHoverState);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', updateHoverState);
      window.removeEventListener('mouseout', updateHoverState);
    };
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--bg)', minHeight: '100vh', position: 'relative' }}>
      {/* 3D animated background */}
      <Background />

      <Navbar />

      {/* Left sidebar */}
      <div className="hidden lg:flex flex-col items-center gap-5 fixed bottom-0 left-8 z-30">
        {[
          {
            href: 'https://github.com/pragnyaraog', label: 'GitHub',
            svg: <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>,
          },
          {
            href: 'https://linkedin.com/in/gujjula-pragnya-12081128a', label: 'LinkedIn',
            svg: <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
          },
          {
            href: 'mailto:pragnyarao8@gmail.com', label: 'Email',
            svg: <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>,
          },
        ].map(item => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={item.label}
            style={{ color: 'rgba(245,241,232,0.65)', transition: 'all 0.25s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--copper)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,241,232,0.65)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
          >
            {item.svg}
          </a>
        ))}
        <div style={{ width: '1px', height: '90px', background: 'linear-gradient(to bottom, rgba(136,146,176,0.4), transparent)' }} />
      </div>

      {/* Right sidebar email */}
      <div className="hidden lg:flex flex-col items-center gap-5 fixed bottom-0 right-8 z-30">
        <a
          href="mailto:pragnyarao8@gmail.com"
          style={{
            color: 'rgba(245,241,232,0.65)', fontFamily: 'monospace', fontSize: '0.72rem',
            letterSpacing: '0.12em', writingMode: 'vertical-rl', textDecoration: 'none', transition: 'all 0.25s',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--copper)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(245,241,232,0.65)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
        >
          pragnyarao8@gmail.com
        </a>
        <div style={{ width: '1px', height: '90px', background: 'linear-gradient(to bottom, rgba(136,146,176,0.4), transparent)' }} />
      </div>

      {/* Content */}
      <main style={{ paddingLeft: 'clamp(0px, 5vw, 80px)', paddingRight: 'clamp(0px, 5vw, 80px)', position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Achievements />
        <Certifications />
        <Contact />
      </main>

      <Footer />
      <div ref={cursorRef} className="custom-cursor" />
    </div>
  );
}
