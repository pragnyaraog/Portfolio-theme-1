import { useRef } from 'react';
import { useInView } from '../hooks/useInView';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Certification = {
  name: string;
  issuer: string;
  year: string;
  description: string;
  skills: string[];
  color: string;
  logo: string;
};

const certifications: Certification[] = [
  {
    name: 'Cisco Networking Academy',
    issuer: 'Cisco',
    year: '2025',
    description: 'Completed Networking Essentials with hands-on labs in routing, switching, and packet analysis to strengthen my IT foundation.',
    skills: ['Networking', 'TCP/IP', 'Subnetting'],
    color: '#1BA0DC',
    logo: 'CN',
  },
  {
    name: 'Agentforce Specialist',
    issuer: 'Salesforce',
    year: '2025',
    description: 'Built no-code AI agent workflows and integrated automation across sales and support use cases to improve student productivity.',
    skills: ['Salesforce', 'Automation', 'AI'],
    color: '#00A1E0',
    logo: 'SF',
  },
  {
    name: 'Google Cloud Foundations',
    issuer: 'Google',
    year: '2024',
    description: 'Learned GCP core services, infrastructure design, and deployment best practices to support real cloud-based projects.',
    skills: ['Cloud', 'GCP', 'Infrastructure'],
    color: '#4285F4',
    logo: 'GC',
  },
  {
    name: 'State-Level Sports Champion',
    issuer: 'Athletics',
    year: '2024',
    description: 'Earned multiple university and state awards for teamwork, leadership, and competitive performance in sports.',
    skills: ['Leadership', 'Teamwork', 'Resilience'],
    color: '#F59E0B',
    logo: 'SP',
  },
];

function CertCard({ cert }: { cert: Certification }) {
  return (
    <div
      className="glass"
      style={{
        minWidth: '320px',
        maxWidth: '360px',
        height: '100%',
        padding: '1.8rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '1.25rem',
        borderRadius: '24px',
        boxShadow: '0 24px 60px rgba(0,0,0,0.16)',
        border: '1px solid rgba(58,58,58,0.4)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
        <div style={{ minWidth: 0 }}>
          <p style={{ color: 'var(--slate)', fontSize: '0.7rem', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.65rem' }}>
            {cert.issuer}
          </p>
          <h3 style={{ margin: 0, fontSize: '1.15rem', lineHeight: 1.35, fontWeight: 700 }}>
            {cert.name}
          </h3>
        </div>

        <div style={{
          minWidth: '48px', minHeight: '48px', borderRadius: '18px',
          background: cert.color, display: 'grid', placeItems: 'center',
          color: '#fff', fontWeight: 700, fontSize: '0.95rem',
        }}>
          {cert.logo}
        </div>
      </div>

      <p style={{ color: 'var(--light-slate)', fontSize: '0.95rem', lineHeight: 1.75, margin: 0 }}>
        {cert.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
        {cert.skills.map(skill => (
          <span key={skill} style={{
            padding: '0.35rem 0.8rem', borderRadius: '999px',
            background: 'rgba(112,130,56,0.08)', color: 'var(--teal)',
            fontSize: '0.78rem', fontFamily: 'monospace',
          }}>
            {skill}
          </span>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{
          color: 'var(--teal)', fontFamily: 'monospace', fontSize: '0.82rem',
          letterSpacing: '0.08em', textTransform: 'uppercase',
        }}>
          {cert.year}
        </span>
      </div>
    </div>
  );
}

export default function Certifications() {
  const { ref, inView } = useInView();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollCertifications = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
  };

  return (
    <section id="certifications" style={{ padding: '6rem 2rem', maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <style>{`.cert-scroll { scrollbar-width: none; -ms-overflow-style: none; }
      .cert-scroll::-webkit-scrollbar { display: none; }
      `}</style>

      <div ref={ref} className={inView ? 'fade-in-up' : ''} style={{ opacity: inView ? undefined : 0 }}>
        <div className="section-heading-wrap">
          <h2 className="section-heading">Certifications</h2>
          <p style={{ marginTop: '1rem', color: 'var(--slate)', maxWidth: '620px', lineHeight: 1.8 }}>
            Real student achievements built around practical skills, certifications, and competitive performance.
          </p>
        </div>

        <div style={{ position: 'relative', width: '100%', marginTop: '1rem' }}>
          <button
            type="button"
            aria-label="Scroll certifications left"
            onClick={() => scrollCertifications('left')}
            style={{
              position: 'absolute',
              left: 0,
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              border: '1px solid rgba(112,130,56,0.25)',
              background: 'rgba(245,241,232,0.05)',
              color: 'var(--teal)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 2,
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Scroll certifications right"
            onClick={() => scrollCertifications('right')}
            style={{
              position: 'absolute',
              right: 0,
              top: '50%',
              transform: 'translate(50%, -50%)',
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              border: '1px solid rgba(112,130,56,0.25)',
              background: 'rgba(245,241,232,0.05)',
              color: 'var(--teal)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 2,
            }}
          >
            <ChevronRight size={18} />
          </button>

          <div
            ref={scrollRef}
            className="cert-scroll"
            style={{
              display: 'flex',
              gap: '1.5rem',
              overflowX: 'auto',
              paddingTop: '1rem',
              paddingBottom: '0.5rem',
              scrollBehavior: 'smooth',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              width: '100%',
              scrollSnapType: 'x mandatory',
            }}
          >
            {certifications.map(cert => (
              <div key={cert.name} style={{ flex: '0 0 360px', height: '360px', scrollSnapAlign: 'start', display: 'flex' }}>
                <CertCard cert={cert} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
