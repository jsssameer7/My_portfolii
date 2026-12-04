import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

interface PreloaderProps {
  visible: boolean;
  onComplete: () => void;
}

export function Preloader({ visible, onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const delay = prefersReducedMotion ? 100 : 1150;
    const timer = window.setTimeout(() => {
      onComplete();
    }, delay);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, onComplete, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] px-6 select-none"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-5">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03]"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-[#F2B705]">
                SS
              </span>
            </motion.div>

            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl"
              >
                {PROFILE.name}
              </motion.p>
            </div>

            <div className="h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full w-full bg-[#F2B705]"
              />
            </div>

            <button
              type="button"
              onClick={onComplete}
              className="mt-2 rounded-md px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              Enter Portfolio
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
