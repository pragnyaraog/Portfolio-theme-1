import { useInView } from '../hooks/useInView';
import { GraduationCap } from 'lucide-react';

const education = [
  {
    institution: 'Kakatiya Institute of Technology and Science',
    location: 'Warangal, Telangana',
    degree: 'B.Tech – Computer Science & Engineering',
    period: '2023 – 2027',
    score: 'CGPA: 9.2 / 10',
    detail: 'Consistently among top students in the department.',
    active: true,
  },
  {
    institution: 'Kakatiya Junior College',
    location: 'Huzurabad, Telangana',
    degree: 'Intermediate (MPC)',
    period: '2021 – 2023',
    score: 'Score: 981 / 1000',
    detail: 'Mathematics, Physics and Chemistry.',
    active: false,
  },
  {
    institution: 'SPR School of Excellence',
    location: 'Hanamkonda, Telangana',
    degree: 'Secondary School Certificate (SSC)',
    period: '2020 – 2021',
    score: 'GPA: 10.0 / 10',
    detail: 'Perfect GPA — school topper.',
    active: false,
  },
];

export default function Education() {
  const { ref, inView } = useInView();

  return (
    <section id="education" style={{ padding: '6rem 2rem', maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <div ref={ref} className={inView ? 'fade-in-up' : ''} style={{ opacity: inView ? undefined : 0 }}>
        <div className="section-heading-wrap">
          <h2 className="section-heading">Learning Path</h2>
        </div>

        <div className="flex items-center gap-3 mb-8" style={{ color: 'var(--white)', fontWeight: 600, fontSize: '1rem' }}>
          <GraduationCap size={18} style={{ color: 'var(--teal)' }} />
          Academic History
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div style={{
            position: 'absolute', left: '10px', top: '12px', bottom: '12px', width: '2px',
            background: 'linear-gradient(to bottom, var(--teal) 0%, rgba(112,130,56,0.1) 100%)',
          }} />

          <div className="space-y-5 pl-10">
            {education.map((edu, i) => (
              <div key={i} style={{ position: 'relative' }}>
                {/* Dot */}
                <div style={{
                  position: 'absolute', left: '-38px', top: '22px',
                  width: '20px', height: '20px', borderRadius: '50%',
                  backgroundColor: edu.active ? 'var(--teal)' : 'var(--bg)',
                  border: `2px solid ${edu.active ? 'var(--teal)' : 'rgba(58,58,58,0.35)'}`,
                  boxShadow: edu.active ? '0 0 0 4px rgba(112,130,56,0.15), 0 0 16px rgba(112,130,56,0.4)' : 'none',
                  zIndex: 1,
                }} />

                <div
                  className="glass"
                  style={{ padding: '1.5rem', borderRadius: '16px', transition: 'all 0.3s' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'perspective(800px) rotateX(-2deg) translateY(-4px)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(112,130,56,0.3)';
                    (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 40px rgba(0,0,0,0.4)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.transform = 'none';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(58,58,58,0.35)';
                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 style={{ color: 'var(--white)', fontWeight: 700, fontSize: '1rem', marginBottom: '0.2rem' }}>
                        {edu.institution}
                      </h3>
                      <p style={{ color: 'var(--slate)', fontSize: '0.85rem' }}>{edu.degree}</p>
                      <p style={{ color: 'var(--slate)', fontSize: '0.8rem', marginTop: '0.3rem' }}>
                        {edu.detail} &nbsp;&middot;&nbsp;
                        <span style={{ fontFamily: 'monospace' }}>{edu.location}</span>
                      </p>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <span style={{
                        display: 'block', padding: '0.2rem 0.65rem',
                        background: edu.active ? 'rgba(112,130,56,0.1)' : 'rgba(245,241,232,0.06)',
                        color: edu.active ? 'var(--teal)' : 'var(--slate)',
                        borderRadius: '9999px', fontSize: '0.78rem',
                        fontFamily: 'monospace', fontWeight: 700, marginBottom: '0.35rem',
                        border: `1px solid ${edu.active ? 'rgba(112,130,56,0.25)' : 'rgba(245,241,232,0.15)'}`,
                      }}>
                        {edu.score}
                      </span>
                      <span style={{ color: 'var(--slate)', fontFamily: 'monospace', fontSize: '0.75rem' }}>
                        {edu.period}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
