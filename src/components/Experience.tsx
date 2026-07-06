import { useInView } from '../hooks/useInView';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    role: 'Full Stack Developer Intern',
    company: 'KITSW Startup',
    location: 'Warangal, Telangana',
    period: 'May 2025 – Jun 2025',
    bullets: [
      'Developed and integrated 5+ frontend and backend modules using React.js, Node.js, and MongoDB, reducing page response time by approximately 30%.',
      'Served as Team Lead for a 4-member development team, designing and optimizing REST APIs supporting 200+ concurrent requests.',
      'Reduced deployment and debugging issues by 25% through comprehensive testing, code reviews, and Git/GitHub workflows.',
    ],
    tech: ['React.js', 'Node.js', 'MongoDB', 'REST APIs', 'Git'],
  },
];

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" style={{ padding: '6rem 2rem', maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <div ref={ref} className={inView ? 'fade-in-up' : ''} style={{ opacity: inView ? undefined : 0 }}>
        <div className="section-heading-wrap">
          <h2 className="section-heading">Professional Experience</h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="glass"
              style={{ padding: '2rem', borderRadius: '20px', transition: 'all 0.3s' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(112,130,56,0.35)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 40px rgba(112,130,56,0.08)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(58,58,58,0.4)';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <h3 style={{ color: 'var(--white)', fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.3rem' }}>
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2" style={{ color: 'var(--teal)', fontWeight: 600, fontSize: '0.95rem' }}>
                    <Briefcase size={14} />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1" style={{ color: 'var(--slate)', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                  <div className="flex items-center gap-1"><Calendar size={12} /><span>{exp.period}</span></div>
                  <div className="flex items-center gap-1"><MapPin size={12} /><span>{exp.location}</span></div>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3" style={{ color: 'var(--slate)', lineHeight: 1.7 }}>
                    <span style={{ color: 'var(--teal)', flexShrink: 0, marginTop: '0.15rem' }}>&#9658;</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.tech.map(t => (
                  <span key={t} style={{
                    padding: '0.25rem 0.75rem', borderRadius: '9999px',
                    background: 'rgba(112,130,56,0.08)', color: 'var(--teal)',
                    fontSize: '0.75rem', fontFamily: 'monospace',
                    border: '1px solid rgba(112,130,56,0.2)',
                  }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
