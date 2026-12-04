import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Code2, GraduationCap, Layers, Target } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const ABOUT_ICONS = [GraduationCap, Code2, Layers, Target];

export function About() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [24, -24]
  );

  return (
    <section id="about" ref={sectionRef} className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-wide text-[#F2B705]">
            01. About Me
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Learning by building real-world web applications.
          </h2>
        </motion.div>

        {/* Split Content */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Clean Studio Portrait Column (no duplicate drone show) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, clipPath: 'inset(8% 0% 8% 0% round 1rem)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 1rem)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-white/20 bg-transparent backdrop-blur-xs"
            >
              <motion.div
                style={{ y: imageParallaxY }}
                className="relative -top-[4%] h-[108%] w-full"
              >
                {!imgError ? (
                  <>
                    {!imgLoaded && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 animate-pulse bg-white/[0.04]"
                      />
                    )}
                    <img
                      src={PROFILE.portraitPath}
                      alt="Studio portrait of Shaik Sameer"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onLoad={() => setImgLoaded(true)}
                      onError={() => setImgError(true)}
                      className={`h-full w-full object-cover object-top transition-opacity duration-500 ${
                        imgLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </>
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#12141C] to-[#070709] p-8 text-center">
                    <span className="font-display text-4xl font-bold text-[#F2B705]">
                      SS
                    </span>
                    <p className="mt-2 text-sm text-zinc-300">{PROFILE.name}</p>
                  </div>
                )}
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"
              />

              <div className="absolute right-5 bottom-5 left-5 flex items-center justify-between text-xs text-zinc-200">
                <span className="font-medium">{PROFILE.name}</span>
                <span className="text-zinc-300">Diploma in Computer Science</span>
              </div>
            </motion.div>
          </div>

          {/* Bio & Career Objective Column */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-7">
            <div className="divide-y divide-white/15 border-y border-white/15">
              {PROFILE.aboutBullets.map((item, idx) => {
                const Icon = ABOUT_ICONS[idx % ABOUT_ICONS.length];
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex items-start gap-4 py-5"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-transparent text-[#F2B705] backdrop-blur-xs">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-300">
                        {item.label}
                      </p>
                      <p className="mt-1 text-base leading-relaxed text-zinc-50">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Career Objective block */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-white/20 bg-black/25 p-6 backdrop-blur-md"
            >
              <p className="text-xs font-medium text-[#F2B705]">
                Career Objective
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-100 sm:text-base">
                {PROFILE.careerObjective}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
