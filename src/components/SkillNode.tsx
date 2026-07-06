import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type SkillStatus = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';

interface SkillNodeProps {
  id: string;
  title: string;
  icon: ReactNode;
  percentage: number;
  status: SkillStatus;
  category: string;
}

export default function SkillNode({ id, title, icon, percentage, category }: SkillNodeProps) {
  const safePercentage = Math.min(100, Math.max(0, percentage));

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6, scale: 1.01, rotateX: 2, rotateY: -2 }}
      className="group relative overflow-hidden rounded-2xl border border-[rgba(58,58,58,0.35)] bg-[rgba(245,241,232,0.05)] p-5 shadow-[0_0_0_1px_rgba(245,241,232,0.08)] backdrop-blur-sm sm:p-6"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl border border-[rgba(112,130,56,0.2)]"
      />

      <div className="relative space-y-5">
        <header className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 220, damping: 16 }}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(112,130,56,0.2)] bg-[rgba(112,130,56,0.08)]"
            >
              <div className="flex h-6 w-6 items-center justify-center text-[rgba(112,130,56,0.95)]">
                {icon}
              </div>
            </motion.div>
            <div>
              <p className="text-[0.65rem] uppercase tracking-[0.24em] text-slate-500">{id}</p>
              <h3 className="text-[0.95rem] font-semibold leading-snug text-white">{title}</h3>
            </div>
          </div>

        </header>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm leading-relaxed text-slate-300">{category}</span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-white/10" style={{ transformStyle: 'preserve-3d' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${safePercentage}%` }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              style={{
                width: `${safePercentage}%`,
                height: '100%',
                borderRadius: '999px',
                background: 'linear-gradient(90deg, #708238 0%, #B87333 55%, #F5F1E8 100%)',
                boxShadow: '0 0 18px rgba(184,115,51,0.18)',
              }}
            />
          </div>
        </div>

      </div>
    </motion.article>
  );
}
