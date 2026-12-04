import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { TIMELINE } from '../data/portfolio';

export function Timeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-wide text-[#F2B705]">
            04. Education &amp; Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            From computer science fundamentals to full-stack web engineering.
          </h2>
        </motion.div>

        <div ref={containerRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-white/10 sm:left-4"
          />

          {/* Scroll-animated progress line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : lineScaleY,
              transformOrigin: 'top',
            }}
            className="absolute top-2 bottom-2 left-3 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[#F2B705] via-[#F2B705]/80 to-[#F2B705]/20 sm:left-4"
          />

          <div className="space-y-8">
            {TIMELINE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#F2B705] bg-black/30 backdrop-blur-xs sm:-left-[37px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2B705]" />
                </span>

                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="gradient-border-card rounded-2xl border border-white/20 bg-black/25 p-6 backdrop-blur-md transition-colors hover:bg-black/35 sm:p-7"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
                    <span className="font-medium text-[#F2B705]">{item.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.context}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold text-zinc-50 sm:text-2xl">
                    {item.role}
                  </h3>

                  <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-zinc-200 sm:text-base">
                    {item.description}
                  </p>

                  <p className="mt-4 text-xs font-medium text-zinc-100">
                    {item.highlights.join(' · ')}
                  </p>
                </motion.article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
