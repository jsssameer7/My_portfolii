import { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { ArrowDown, ArrowUpRight, Github } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';
import { DronePortrait } from './DronePortrait';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  onNavigate: (id: string) => void;
  ready?: boolean;
}

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    let raf = 0;
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [value, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? value : display;

  return (
    <span className="font-mono text-2xl font-semibold tracking-tight text-zinc-100 tabular-nums sm:text-3xl">
      {shownValue}
      <span className="text-[#F2B705]">{suffix}</span>
    </span>
  );
}

export function Hero({ onNavigate, ready = true }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(35);
  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${spotX}% ${spotY}%, rgba(242, 183, 5, 0.08), transparent 65%)`;

  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentRole = PROFILE.roles[roleIndex];
    let timeout = 0;

    if (!isDeleting && typedText.length < currentRole.length) {
      timeout = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 65);
    } else if (!isDeleting && typedText.length === currentRole.length) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && typedText.length > 0) {
      timeout = window.setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 36);
    } else if (isDeleting && typedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }

    return () => window.clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex, prefersReducedMotion]);

  const shownRole = prefersReducedMotion ? PROFILE.roles[0] : typedText;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    spotX.set(((e.clientX - rect.left) / rect.width) * 100);
    spotY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const nameChars = PROFILE.name.split('');

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pb-10"
    >
      {/* Unified single-canvas top-of-page Drone Light Show stage */}
      <div className="relative flex w-full flex-col overflow-hidden lg:block lg:min-h-[86vh]">
        {/* Single responsive DronePortrait canvas: top stage on mobile/tablet, full-bleed sky on desktop */}
        <div className="relative mt-16 h-[390px] w-full sm:h-[450px] lg:absolute lg:inset-0 lg:mt-0 lg:h-full">
          <DronePortrait
            ready={ready}
            fullBleed={true}
            focalXDesktop={0.73}
            minHeightClass="h-full"
          />
          {/* Left-side subtle contrast scrim on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-y-0 lg:left-0 lg:w-[58%] bg-gradient-to-r from-black/40 via-black/15 to-transparent"
          />
        </div>

        {/* Mouse-following subtle spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Hero Typographic Content */}
        <div className="pointer-events-none relative z-20 mx-auto flex max-w-7xl flex-col justify-center px-6 pt-8 pb-14 lg:min-h-[86vh] lg:px-10 lg:pt-24 lg:pb-20">
          <div className="pointer-events-auto max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium text-zinc-300"
            >
              {PROFILE.headlineKicker}
            </motion.p>

            {/* Character-by-character reveal for Shaik Sameer */}
            <h1
              aria-label={PROFILE.name}
              className="mt-4 font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl"
            >
              {nameChars.map((char, idx) => (
                <motion.span
                  key={`${char}-${idx}`}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.032,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block whitespace-pre"
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            {/* Typing role line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex min-h-[2rem] items-center gap-2 text-lg font-medium text-[#F2B705] sm:text-xl"
            >
              <span>{shownRole}</span>
              <span
                aria-hidden="true"
                className="inline-block h-5 w-[2px] animate-pulse bg-[#F2B705]"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-zinc-200"
            >
              {PROFILE.heroBio}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => onNavigate('projects')}
                className="rounded-lg bg-[#F2B705] px-6 py-3 text-sm font-semibold text-[#050505] hover:bg-[#fbbf24]"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/25 bg-transparent px-5 py-3 text-sm font-medium text-zinc-100 backdrop-blur-sm hover:border-white/45 hover:bg-white/[0.08]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {PROFILE.handle}
              </MagneticButton>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column metrics strip below top drone stage */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-4 border-y border-white/[0.08] py-6 sm:grid-cols-4 lg:gap-8"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1">
              <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              <span className="text-xs font-medium text-zinc-200 sm:text-sm">
                {metric.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 text-xs font-medium text-zinc-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-transparent backdrop-blur-xs group-hover:border-[#F2B705]/50"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
            </motion.span>
          </button>
        </div>
      </div>

      {/* Transparent marquee ribbon divider */}
      <div
        aria-hidden="true"
        className="mt-12 overflow-hidden border-y border-white/15 bg-transparent py-3"
      >
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wide text-zinc-200">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 whitespace-nowrap">
              <span>Selected Works</span>
              <span className="text-[#F2B705]">·</span>
              <span>React.js &amp; JavaScript</span>
              <span className="text-[#F2B705]">·</span>
              <span>Full Stack Development</span>
              <span className="text-[#F2B705]">·</span>
              <span>Responsive Web Design</span>
              <span className="text-[#F2B705]">·</span>
              <span>Python, Java &amp; C</span>
              <span className="text-[#F2B705]">·</span>
              <span>Learning by Building</span>
              <span className="text-[#F2B705]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
