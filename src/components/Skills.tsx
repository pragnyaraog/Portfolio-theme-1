import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { Code2, Globe, Database, Layers, BookOpen, Wrench } from 'lucide-react';
import SkillNode from './SkillNode';
import javaLogo from '../assets/logos/java.svg';
import pythonLogo from '../assets/logos/python.svg';
import cLogo from '../assets/logos/c.svg';
import sqlLogo from '../assets/logos/sql.svg';
import html5Logo from '../assets/logos/html5.svg';
import css3Logo from '../assets/logos/css3.svg';
import javascriptLogo from '../assets/logos/javascript.svg';
import reactLogo from '../assets/logos/react.svg';
import nodeLogo from '../assets/logos/node.svg';
import expressLogo from '../assets/logos/express.svg';
import phpLogo from '../assets/logos/php.svg';
import mongodbLogo from '../assets/logos/mongodb.svg';
import mysqlLogo from '../assets/logos/mysql.svg';
import gitLogo from '../assets/logos/git.svg';
import githubLogo from '../assets/logos/github.svg';
import vscodeLogo from '../assets/logos/vscode.svg';
import postmanLogo from '../assets/logos/postman.svg';
import tailwindLogo from '../assets/logos/tailwind.svg';
import figmaLogo from '../assets/logos/figma.svg';
import restApiLogo from '../assets/logos/restapi.svg';
import tableauLogo from '../assets/logos/tableau.svg';
import powerBiLogo from '../assets/logos/powerbi.svg';
import genericLogo from '../assets/logos/generic.svg';

const skillCategories = [
  { icon: Code2, title: 'Programming Languages', skills: ['Java', 'Python', 'C', 'SQL'] },
  { icon: BookOpen, title: 'Software Engineering', skills: ['Data Structures & Algorithms', 'Object-Oriented Programming (OOP)', 'DBMS', 'Operating Systems', 'Computer Networks', 'REST APIs'] },
  { icon: Globe, title: 'Frontend', skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Tailwind CSS'] },
  { icon: Layers, title: 'Backend', skills: ['Node.js', 'Express.js', 'PHP'] },
  { icon: Database, title: 'Databases', skills: ['MongoDB', 'MySQL'] },
  { icon: Wrench, title: 'UI/UX', skills: ['Figma', 'Responsive Design', 'Wireframing', 'Prototyping'] },
  { icon: Wrench, title: 'Data Visualization', skills: ['Tableau', 'Power BI'] },
  { icon: Wrench, title: 'Tools & Platforms', skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel', 'Netlify'] },
];

const skillLogos: Record<string, string> = {
  Java: javaLogo,
  Python: pythonLogo,
  C: cLogo,
  SQL: sqlLogo,
  HTML5: html5Logo,
  CSS3: css3Logo,
  'JavaScript (ES6+)': javascriptLogo,
  'React.js': reactLogo,
  'Node.js': nodeLogo,
  'Express.js': expressLogo,
  PHP: phpLogo,
  MongoDB: mongodbLogo,
  MySQL: mysqlLogo,
  'Data Structures & Algorithms': genericLogo,
  'Object-Oriented Programming (OOP)': genericLogo,
  DBMS: genericLogo,
  'Operating Systems': genericLogo,
  'Computer Networks': genericLogo,
  'REST APIs': restApiLogo,
  'Tailwind CSS': tailwindLogo,
  Figma: figmaLogo,
  'Responsive Design': genericLogo,
  Wireframing: genericLogo,
  Prototyping: genericLogo,
  Tableau: tableauLogo,
  'Power BI': powerBiLogo,
  Git: gitLogo,
  'GitHub': githubLogo,
  'VS Code': vscodeLogo,
  Postman: postmanLogo,
  Vercel: genericLogo,
  Netlify: genericLogo,
};

function SkillCard({
  category,
  isOpen,
}: {
  category: typeof skillCategories[0];
  isOpen: boolean;
}) {

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      {isOpen && (
        <div style={{ display: 'grid', gap: '0.75rem', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {category.skills.map((skill, index) => {
            const percent = Math.max(75, 95 - index * 4);
            const status = index < 2 ? 'ADVANCED' : index < 5 ? 'INTERMEDIATE' : 'BEGINNER';
            const statusLabel = status === 'ADVANCED' ? 'ADVANCED' : status === 'INTERMEDIATE' ? 'INTERMEDIATE' : 'BEGINNER';

            return (
              <SkillNode
                key={skill}
                id={`NODE_${String(index + 1).padStart(3, '0')}`}
                title={skill}
                icon={<img src={skillLogos[skill] ?? genericLogo} alt="" className="h-4 w-4 object-contain" />}
                percentage={percent}
                status={statusLabel as 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT'}
                category={category.title}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useInView();
  const [activeCategory, setActiveCategory] = useState<string | null>(skillCategories[0].title);

  return (
    <section id="skills" style={{ padding: '6rem 2rem', maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
      <div ref={ref} className={inView ? 'fade-in-up' : ''} style={{ opacity: inView ? undefined : 0 }}>
        <div className="section-heading-wrap">
          <h2 className="section-heading">What I Work With</h2>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {skillCategories.map(c => (
              <button
                key={c.title}
                type="button"
                onClick={() => setActiveCategory(c.title)}
                aria-pressed={activeCategory === c.title}
                style={{
                  border: '1px solid rgba(58,58,58,0.45)',
                  background: activeCategory === c.title ? 'rgba(112,130,56,0.12)' : 'rgba(245,241,232,0.05)',
                  color: activeCategory === c.title ? 'var(--white)' : 'var(--slate)',
                  padding: '0.7rem 0.9rem',
                  borderRadius: '0.25rem',
                  cursor: 'pointer',
                  fontSize: '0.7rem',
                  fontFamily: '"Space Mono", monospace',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  transition: 'all 0.3s ease',
                  textAlign: 'left',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--white)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)';
                  e.currentTarget.style.background = 'rgba(8,8,8,0.96)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = activeCategory === c.title ? 'var(--white)' : 'var(--slate)';
                  e.currentTarget.style.borderColor = 'rgba(58,58,58,0.45)';
                  e.currentTarget.style.background = activeCategory === c.title ? 'rgba(112,130,56,0.12)' : 'rgba(245,241,232,0.05)';
                }}
              >
                {c.title}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activeCategory ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ color: 'var(--slate)', fontSize: '0.72rem', fontFamily: '"Space Mono", monospace', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                    {skillCategories.find(c => c.title === activeCategory)?.skills.length} nodes
                  </span>
                  <h3 style={{ color: 'var(--white)', fontSize: '1rem', fontWeight: 600, textAlign: 'right' }}>
                    {activeCategory}
                  </h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  {skillCategories
                    .filter(c => activeCategory === c.title)
                    .map(c => (
                      <SkillCard
                        key={c.title}
                        category={c}
                        isOpen={true}
                      />
                    ))}
                </div>
              </>
            ) : (
              <div style={{ color: 'var(--slate)', fontSize: '0.9rem' }}>
                Select a category to view its nodes.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
