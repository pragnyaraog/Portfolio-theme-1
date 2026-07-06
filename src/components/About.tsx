import { useInView } from '../hooks/useInView';

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" style={{ padding: '6rem 2rem', maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <div ref={ref} className={inView ? 'fade-in-up' : ''} style={{ opacity: inView ? undefined : 0 }}>
        <div className="section-heading-wrap">
          <h2 className="section-heading">Who I Am</h2>
          
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-3 space-y-4" style={{ color: 'var(--slate)', lineHeight: 1.8 }}>
            <p>
              Hi! I'm <span style={{ color: 'var(--teal)' }}>Pragnya Gujjula</span>, building software where engineering discipline meets innovation. My work lies at the crossroads of scalable architectures, modern technologies, and problem solving—transforming complex ideas into reliable, high-performance software through thoughtful design and precise implementation.
            </p>
            <p>
              I don't just write code—I engineer solutions with intention. From architecting backend systems to developing end-to-end applications, I value clean architecture, technical excellence, and software built for performance, maintainability, and long-term impact. Every challenge is an opportunity to innovate, elevate my craftsmanship, and build technology that matters.
            </p>

            <div className="about-stats-grid">
              <div className="about-stat">
                <span className="about-stat-value">5+</span>
                <span className="about-stat-label">Years of experience</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-value">20+</span>
                <span className="about-stat-label">Projects delivered</span>
              </div>
              <div className="about-stat">
                <span className="about-stat-value">10+</span>
                <span className="about-stat-label">Companies partnered with</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex justify-center">
            <div className="relative" style={{ width: '260px', height: '260px', flexShrink: 0 }}>
              <div
                className="glass"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  position: 'relative',
                  boxShadow: '0 0 40px rgba(112,130,56,0.08)',
                }}
              >
                <img
                  src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Developer workspace"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7) saturate(0.8)' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.5) 100%)' }} />
              </div>
              {/* Corner accent */}
              <div style={{
                position: 'absolute', top: '12px', left: '12px', right: '-12px', bottom: '-12px',
                border: '1px solid rgba(112,130,56,0.25)', borderRadius: '16px', zIndex: -1,
              }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
