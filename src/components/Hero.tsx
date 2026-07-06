import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

const titles = [
  'Full Stack Developer',
  'Software Engineer',
  'Team Lead',
  'Problem Solver',
  'CSE Student',
  'Java Developer'
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const current = titles[titleIndex];
    if (!deleting && charIndex < current.length) {
      const t = setTimeout(() => { setDisplayed(current.slice(0, charIndex + 1)); setCharIndex(c => c + 1); }, 80);
      return () => clearTimeout(t);
    }
    if (!deleting && charIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), 2000);
      return () => clearTimeout(t);
    }
    if (deleting && charIndex > 0) {
      const t = setTimeout(() => { setDisplayed(current.slice(0, charIndex - 1)); setCharIndex(c => c - 1); }, 45);
      return () => clearTimeout(t);
    }
    if (deleting && charIndex === 0) {
      setDeleting(false);
      setTitleIndex(i => (i + 1) % titles.length);
    }
  }, [charIndex, deleting, titleIndex]);

  const socialLinks = [
    { href: 'https://github.com/pragnyaraog',                       icon: Github,   label: 'GitHub' },
    { href: 'https://linkedin.com/in/gujjula-pragnya-12081128a',    icon: Linkedin, label: 'LinkedIn' },
    { href: 'mailto:pragnyarao8@gmail.com',                         icon: Mail,     label: 'Email' },
  ];

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        justifyContent: 'center', padding: '0 2rem',
        maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1,
      }}
    >
      <div className="fade-in-up delay-1" style={{ color: 'var(--teal)', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', marginBottom: '1.25rem', letterSpacing: '0.08em' }}>
        Hey there, I'm
      </div>

      <h1 className="fade-in-up delay-2" style={{
        fontSize: 'clamp(2.8rem, 9vw, 5.5rem)', fontWeight: 800,
        color: 'var(--white)', lineHeight: 1.05, marginBottom: '0.5rem',
        letterSpacing: '-0.02em',
      }}>
        Pragnya Gujjula.
      </h1>

      <h2 className="fade-in-up delay-3" style={{
        fontSize: 'clamp(1.4rem, 4.5vw, 2.8rem)', fontWeight: 700,
        color: 'var(--slate)', lineHeight: 1.2, marginBottom: '1.75rem', minHeight: '3.5rem',
      }}>
        {displayed}
        <span style={{
          display: 'inline-block', width: '3px', height: '0.9em',
          backgroundColor: 'var(--teal)', marginLeft: '4px',
          verticalAlign: 'middle', animation: 'blink 1s step-end infinite',
        }} />
      </h2>

      <p className="fade-in-up delay-4" style={{
        maxWidth: '520px', color: 'var(--slate)', fontSize: '1rem', lineHeight: 1.8, marginBottom: '2.5rem',
      }}>
        Passionate about engineering software that is scalable, efficient, and impactful. I enjoy
        tackling challenging problems, building robust systems, and continuously improving my skills
        to create technology that makes a difference.
      </p>

      <div className="fade-in-up delay-5 flex flex-wrap gap-4" style={{ marginBottom: '3rem' }}>
        <a href="#projects" className="btn-outline">See My Work</a>
        <a href="#contact" className="btn-outline">Get In Touch</a>
      </div>

      <div className="fade-in-up delay-6 flex gap-6">
        {socialLinks.map(({ href, icon: Icon, label }) => (
          <a key={label} href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noopener noreferrer" aria-label={label}
            style={{ color: 'var(--slate)', transition: 'all 0.25s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--teal)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--slate)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
          >
            <Icon size={21} />
          </a>
        ))}
      </div>

      <div style={{
        position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
        color: 'rgba(112,130,56,0.4)', animation: 'float 2s ease-in-out infinite',
      }} className="hidden md:block">
        <ArrowDown size={20} />
      </div>
    </section>
  );
}
