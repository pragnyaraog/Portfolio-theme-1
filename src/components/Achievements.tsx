import { useInView } from '../hooks/useInView';
import { useTilt } from '../hooks/useTilt';
import { Trophy, Code, Star, Users } from 'lucide-react';

const achievements = [
  { icon: Trophy, title: 'National Basketball Tournament', description: 'Selected to represent the institution at the National Basketball Tournament — balancing athletic excellence with academic achievement.', highlight: 'National Level', color: '#f59e0b' },
  { icon: Code,   title: '300+ LeetCode Problems',         description: 'Solved 300+ Data Structures and Algorithms problems on LeetCode, building strong foundations in problem solving and computational thinking.', highlight: '300+ Solved',   color: '#B87333' },
  { icon: Star,   title: 'CGPA 9.2 / 10',                  description: 'Maintained a CGPA of 9.2/10 throughout the B.Tech program — consistently ranking among the top students in the department.',           highlight: 'Top Performer', color: '#a78bfa' },
  { icon: Users,  title: 'Technical Event Organizer',       description: 'Organized and coordinated a technical event involving 30+ participants, demonstrating leadership and event management capabilities.',        highlight: '30+ Participants', color: '#34d399' },
];

function AchievementCard({ item }: { item: typeof achievements[0] }) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(7);
  const Icon = item.icon;

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={() => onMouseLeave()}
      style={{
        background: 'rgba(245,241,232,0.05)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(58,58,58,0.35)',
        borderRadius: '18px',
        padding: '1.5rem',
        transition: 'transform 0.15s ease, box-shadow 0.2s',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Corner glow */}
      <div style={{
        position: 'absolute', top: '-50px', right: '-50px',
        width: '140px', height: '140px', borderRadius: '50%',
        background: `radial-gradient(circle, ${item.color}12 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <div style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
        <div style={{
          width: '50px', height: '50px', borderRadius: '14px',
          background: `${item.color}15`, border: `1px solid ${item.color}40`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, transform: 'translateZ(10px)',
          boxShadow: `0 4px 20px ${item.color}20`,
        }}>
          <Icon size={21} style={{ color: item.color }} />
        </div>

        <div>
          <span style={{
            display: 'inline-block', padding: '0.15rem 0.55rem',
            background: `${item.color}15`, color: item.color,
            borderRadius: '4px', fontSize: '0.68rem', fontFamily: 'monospace',
            marginBottom: '0.4rem', fontWeight: 700, letterSpacing: '0.05em',
            border: `1px solid ${item.color}28`,
          }}>
            {item.highlight}
          </span>
          <h3 style={{ color: 'var(--white)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.4rem' }}>
            {item.title}
          </h3>
          <p style={{ color: 'var(--slate)', fontSize: '0.85rem', lineHeight: 1.7 }}>
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Achievements() {
  const { ref, inView } = useInView();

  return (
    <section id="achievements" style={{ padding: '6rem 2rem', maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <div ref={ref} className={inView ? 'fade-in-up' : ''} style={{ opacity: inView ? undefined : 0 }}>
        <div className="section-heading-wrap">
          <h2 className="section-heading">Achievements That Define Me</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-5">
          {achievements.map(item => <AchievementCard key={item.title} item={item} />)}
        </div>
      </div>
    </section>
  );
}
