import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SKILLS, type SkillItem } from '../data/portfolio';

type SkillFilter = 'All' | SkillItem['category'];

const FILTER_TABS: SkillFilter[] = [
  'All',
  'Languages',
  'Web Development',
  'Engineering',
];

export function Skills() {
  const [activeTab, setActiveTab] = useState<SkillFilter>('All');

  const filteredSkills =
    activeTab === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeTab);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-medium tracking-wide text-[#F2B705]">
              02. Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Core languages, frontend frameworks, and engineering fundamentals.
            </h2>
          </motion.div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/20 bg-black/25 p-1 backdrop-blur-md"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    isSelected
                      ? 'text-[#050505]'
                      : 'text-zinc-200 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skillFilterActiveBg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#F2B705]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Staggered Translucent Skill Grid */}
        {filteredSkills.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/20 bg-black/25 p-10 text-center backdrop-blur-md">
            <p className="text-sm text-zinc-200">No skills found for this category.</p>
            <button
              type="button"
              onClick={() => setActiveTab('All')}
              className="mt-4 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#050505]"
            >
              Show All Skills
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, idx) => (
                <motion.article
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="gradient-border-card rounded-2xl border border-white/20 bg-black/25 p-6 backdrop-blur-md transition-colors duration-200 hover:bg-black/35"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-zinc-300">
                        {skill.category} <span aria-hidden="true">·</span> {skill.focus}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-zinc-50">
                        {skill.name}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-medium text-[#F2B705] tabular-nums">
                      {skill.level}%
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-200">
                    {skill.note}
                  </p>

                  {/* Compositor-only progress indicator */}
                  <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: skill.level / 100 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.08 + idx * 0.025,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: 'left' }}
                      className="h-full w-full rounded-full bg-gradient-to-r from-[#F2B705]/70 to-[#F2B705]"
                    />
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
