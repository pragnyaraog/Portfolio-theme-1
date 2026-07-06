import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { useTilt } from '../hooks/useTilt';
import { Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: 'EduCampus',
    description:
      'A MERN-based college portal serving students, faculty, and administrators. Led a 4-member team, built 10+ responsive components, and integrated REST APIs to streamline academic information access.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'REST APIs'],
    github: 'https://github.com/pragnyaraog',
    live: null,
    year: '2025',
  },
  {
    title: 'AcadVault',
    description:
      'PHP-MySQL student record management system tracking internships, projects, and seminars for 100+ students. Features role-based authentication and automated PDF certificate verification.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/pragnyaraog',
    live: null,
    year: '2024',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(6);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(58,58,58,0.35)';
        e.currentTarget.style.boxShadow = 'none';
        onMouseLeave();
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(184,115,51,0.45)';
        e.currentTarget.style.boxShadow = '0 0 40px rgba(184,115,51,0.12)';
      }}
      style={{
        background: 'rgba(245,241,232,0.05)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(58,58,58,0.35)',
        borderRadius: '22px',
        padding: '1.75rem 1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        transition: 'transform 0.18s ease, border-color 0.25s, box-shadow 0.25s',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        cursor: 'default',
        height: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{
          color: 'var(--teal)',
          fontFamily: "'Space Mono', monospace",
          fontSize: '1rem',
          fontWeight: 700,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          opacity: 0.9,
          minWidth: '52px',
        }}>
          {String(index + 1).padStart(2, '0')}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <span style={{ color: 'rgba(136,146,176,0.85)', fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
            Project
          </span>
          <h3 style={{ color: 'var(--white)', fontWeight: 700, fontSize: '1.15rem', letterSpacing: '-0.02em', margin: 0 }}>
            {project.title}
          </h3>
        </div>
      </div>

      <p style={{ color: 'var(--slate)', fontSize: '0.95rem', lineHeight: 1.85 }}>
        {project.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {project.tech.map(t => (
          <span key={t} style={{
            padding: '0.32rem 0.75rem',
            borderRadius: '999px',
            background: 'rgba(112,130,56,0.08)',
            border: '1px solid rgba(112,130,56,0.12)',
            color: 'var(--teal)',
            fontSize: '0.72rem',
            fontFamily: "'Space Mono', monospace",
            letterSpacing: '0.02em',
          }}>
            {t}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between" style={{ gap: '1rem' }}>
        <span style={{ color: 'var(--teal)', fontFamily: "'Space Mono', monospace", fontSize: '0.82rem', opacity: 0.85 }}>
          {project.year}
        </span>

        <div className="flex items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--slate)', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--slate)')}
            >
              <Github size={18} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank" rel="noopener noreferrer"
              style={{ color: 'var(--slate)', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--slate)')}
            >
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, inView } = useInView();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollProjects = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -320 : 320,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="projects"
      style={{ padding: '6rem 2rem', maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}
    >
      <div ref={ref} className={inView ? 'fade-in-up' : ''} style={{ opacity: inView ? undefined : 0 }}>
        <div className="section-heading-wrap">
          <h2 className="section-heading">Things I've Built</h2>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginBottom: '1rem' }}>
          <button
            type="button"
            aria-label="Scroll projects left"
            onClick={() => scrollProjects('left')}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              border: '1px solid rgba(184,115,51,0.25)',
              background: 'rgba(112,130,56,0.08)',
              color: 'var(--copper)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Scroll projects right"
            onClick={() => scrollProjects('right')}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              border: '1px solid rgba(184,115,51,0.25)',
              background: 'rgba(112,130,56,0.08)',
              color: 'var(--copper)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <style>{'.projects-scroll::-webkit-scrollbar{display:none;}'}</style>
        <div
          ref={scrollRef}
          className="projects-scroll"
          style={{
            display: 'flex',
            gap: '1.5rem',
            overflowX: 'auto',
            paddingBottom: '0.75rem',
            scrollBehavior: 'smooth',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            scrollSnapType: 'x mandatory',
          }}
        >
          {projects.map((p, index) => (
            <div key={p.title} style={{ flex: '0 0 100%', maxWidth: '100%', scrollSnapAlign: 'start' }}>
              <ProjectCard project={p} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
