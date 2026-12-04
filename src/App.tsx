/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { MotionConfig, motion, useReducedMotion, useScroll } from 'motion/react';
import { About } from './components/About';
import { BackgroundCanvas } from './components/BackgroundCanvas';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Contact } from './components/Contact';
import { CustomCursor } from './components/CustomCursor';
import { Hero } from './components/Hero';
import { NAV_SECTIONS, Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [preloaderVisible, setPreloaderVisible] = useState(!prefersReducedMotion);
  const [activeSection, setActiveSection] = useState('hero');
  const [videoPaused, setVideoPaused] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const { scrollYProgress } = useScroll();

  // Initialize Lenis smooth scrolling on desktop/standard motion
  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Pause Lenis scrolling while Preloader curtain is visible
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (preloaderVisible) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [preloaderVisible]);

  // Active section observer for navbar indicator
  useEffect(() => {
    const sectionIds = ['hero', ...NAV_SECTIONS.map((s) => s.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.05,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-transparent text-zinc-100">
        {/* Skip to main content landmark for keyboard users */}
        <a
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            const mainEl = document.getElementById('main-content');
            mainEl?.focus();
            handleNavigate('hero');
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[#F2B705] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#050505] focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Top reading scroll progress bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
          className="fixed top-0 right-0 left-0 z-50 h-[2px] bg-[#F2B705]"
        />

        <Preloader
          visible={preloaderVisible}
          onComplete={() => setPreloaderVisible(false)}
        />

        <CustomCursor />
        <BackgroundVideo onPausedChange={setVideoPaused} />
        {(videoPaused || prefersReducedMotion) && <BackgroundCanvas />}

        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        <main
          id="main-content"
          tabIndex={-1}
          className="relative z-10 outline-none [text-shadow:0_1px_12px_rgba(0,0,0,0.72)]"
        >
          <Hero onNavigate={handleNavigate} ready={!preloaderVisible} />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <Contact onNavigate={handleNavigate} />
        </main>
      </div>
    </MotionConfig>
  );
}
