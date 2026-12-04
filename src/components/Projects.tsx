import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  MonitorPlay,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

type ProjectFilter = 'all' | 'live' | 'academic';

function ProjectDemoImage({
  project,
  heightClass = 'h-56',
}: {
  project: ProjectItem;
  heightClass?: string;
}) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-white/20 bg-black/30`}
    >
      {!imgError ? (
        <>
          {!imgLoaded && (
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-white/[0.05]"
            />
          )}
          <img
            src={project.imagePath}
            alt={`${project.title} demo preview`}
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover object-center transition-all duration-500 ease-out group-hover:scale-105 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center p-6 text-center"
          style={{
            background: `radial-gradient(circle at 75% 20%, ${project.accentHex}24, transparent 60%), rgba(11,12,17,0.7)`,
          }}
        >
          <Layers className="h-7 w-7 text-[#F2B705]" aria-hidden="true" />
          <p className="mt-2 font-display text-sm font-semibold text-zinc-100">
            {project.shortTitle}
          </p>
        </div>
      )}

      {/* Subtle shimmer sweep on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />

      {/* Bottom contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
      />

      <div className="absolute right-3.5 bottom-3 left-3.5 flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-100">
          {project.liveUrl ? 'Live Demo Available' : 'Architecture Preview'}
        </span>
        <span className="inline-flex items-center gap-1 font-medium text-[#F2B705]">
          <MonitorPlay className="h-3.5 w-3.5" aria-hidden="true" />
          Interactive Demo
        </span>
      </div>
    </div>
  );
}

function InteractiveDemoSandbox({ project }: { project: ProjectItem }) {
  const [amsCompleted, setAmsCompleted] = useState<Record<string, boolean>>({
    'Data Structures': true,
    'Web Technologies': true,
    'Database Systems': false,
    'Operating Systems': true,
  });
  const [bagCount, setBagCount] = useState(2);
  const [season, setSeason] = useState<'Kharif' | 'Rabi'>('Kharif');
  const [comparePair, setComparePair] = useState<'phones' | 'laptops'>('phones');

  if (project.previewType === 'ams') {
    const subjects = Object.entries(amsCompleted);
    const pct = Math.round(
      (subjects.filter(([, done]) => done).length / subjects.length) * 100
    );
    return (
      <div className="flex min-h-64 flex-col justify-between gap-4 rounded-xl border border-white/20 bg-black/30 p-5 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs text-zinc-300">Interactive Syllabus Tracker</p>
            <p className="font-display text-base font-semibold text-zinc-50">
              Click subjects to toggle completion
            </p>
          </div>
          <span className="font-mono text-lg font-bold text-[#F2B705] tabular-nums">
            {pct}%
          </span>
        </div>

        <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
          <motion.div
            animate={{ scaleX: pct / 100 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'left' }}
            className="h-full w-full bg-[#F2B705]"
          />
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {subjects.map(([subj, done]) => (
            <button
              key={subj}
              type="button"
              onClick={() =>
                setAmsCompleted((prev) => ({ ...prev, [subj]: !prev[subj] }))
              }
              className={`flex min-h-[42px] items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                done
                  ? 'border-[#F2B705]/60 bg-[#F2B705]/15 text-zinc-50'
                  : 'border-white/20 bg-black/25 text-zinc-200 hover:text-white'
              }`}
            >
              <span className="truncate">{subj}</span>
              <span className="font-mono text-[11px] shrink-0">
                {done ? 'Done' : 'Pending'}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (project.previewType === 'ecommerce') {
    const items = [
      { name: 'Minimal Desk Lamp', price: '$68' },
      { name: 'Wireless Studio Headphones', price: '$149' },
      { name: 'Mechanical Keyboard', price: '$115' },
    ];
    return (
      <div className="flex min-h-64 flex-col justify-between gap-4 rounded-xl border border-white/20 bg-black/30 p-5 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs text-zinc-300">Interactive Storefront Preview</p>
            <p className="font-display text-base font-semibold text-zinc-50">
              Add products to shopping bag
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
            Bag ({bagCount})
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-lg border border-white/20 bg-black/25 p-3"
            >
              <div>
                <p className="text-xs font-medium text-zinc-50">{item.name}</p>
                <p className="mt-1 font-mono text-xs text-zinc-300 tabular-nums">
                  {item.price}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBagCount((c) => c + 1)}
                className="mt-3 min-h-[36px] rounded-md bg-white/15 px-2.5 py-1.5 text-[11px] font-medium text-zinc-50 transition-colors hover:bg-[#F2B705] hover:text-[#050505] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                Add to Bag
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.previewType === 'agriculture') {
    const data =
      season === 'Kharif'
        ? { weather: '29°C · Monsoon Showers', seeds: 'Paddy, Maize, Cotton', rate: '₹2,180 / qtl' }
        : { weather: '21°C · Clear Sunny', seeds: 'Wheat, Mustard, Gram', rate: '₹2,420 / qtl' };
    return (
      <div className="flex min-h-64 flex-col justify-between gap-4 rounded-xl border border-white/20 bg-black/30 p-5 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs text-zinc-300">Interactive Farmer Advisory</p>
            <p className="font-display text-base font-semibold text-zinc-50">
              Select farming season
            </p>
          </div>
          <div className="inline-flex gap-1 rounded-lg border border-white/20 bg-black/25 p-1">
            {(['Kharif', 'Rabi'] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSeason(s)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                  season === s
                    ? 'bg-[#34D399] text-[#050505]'
                    : 'text-zinc-200 hover:text-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-white/20 bg-black/25 p-3">
            <p className="text-[11px] text-zinc-300">Weather Forecast</p>
            <p className="mt-1.5 text-xs font-semibold text-zinc-50">{data.weather}</p>
          </div>
          <div className="rounded-lg border border-white/20 bg-black/25 p-3">
            <p className="text-[11px] text-zinc-300">Suitable Seeds</p>
            <p className="mt-1.5 text-xs font-semibold text-zinc-50">{data.seeds}</p>
          </div>
          <div className="rounded-lg border border-white/20 bg-black/25 p-3">
            <p className="text-[11px] text-zinc-300">Market Seed Rate</p>
            <p className="mt-1.5 font-mono text-xs font-semibold text-[#34D399] tabular-nums">
              {data.rate}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const specs =
    comparePair === 'phones'
      ? [
          { name: 'Pixel Pro X', display: '6.7" OLED 120Hz', battery: '5050 mAh' },
          { name: 'Galaxy Ultra S', display: '6.8" AMOLED 120Hz', battery: '5000 mAh' },
        ]
      : [
          { name: 'ZenBook 14 OLED', display: '14" 2.8K OLED', battery: '75 Wh' },
          { name: 'ThinkPad X1', display: '14" IPS Anti-Glare', battery: '57 Wh' },
        ];

  return (
    <div className="flex min-h-64 flex-col justify-between gap-4 rounded-xl border border-white/20 bg-black/30 p-5 backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs text-zinc-300">Interactive Spec Matrix</p>
          <p className="font-display text-base font-semibold text-zinc-50">
            Compare electronic categories
          </p>
        </div>
        <div className="inline-flex gap-1 rounded-lg border border-white/20 bg-black/25 p-1">
          {(['phones', 'laptops'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setComparePair(c)}
              className={`rounded-md px-3 py-1 text-xs font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                comparePair === c
                  ? 'bg-[#A78BFA] text-[#050505]'
                  : 'text-zinc-200 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {specs.map((item) => (
          <div
            key={item.name}
            className="rounded-lg border border-white/20 bg-black/25 p-3.5"
          >
            <p className="text-sm font-semibold text-zinc-50">{item.name}</p>
            <div className="mt-2.5 space-y-1.5 text-xs text-zinc-300">
              <div className="flex justify-between gap-2">
                <span>Display</span>
                <span className="font-mono text-zinc-100">{item.display}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Battery</span>
                <span className="font-mono text-zinc-100 tabular-nums">
                  {item.battery}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TiltProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem, startInteractive?: boolean) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const springRotX = useSpring(rotX, { stiffness: 260, damping: 24 });
  const springRotY = useSpring(rotY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotX.set(-py * 7);
    rotY.set(px * 7);
  };

  const handleMouseLeave = () => {
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.45,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: 1000,
        rotateX: springRotX,
        rotateY: springRotY,
      }}
      className="group gradient-border-card flex flex-col justify-between rounded-2xl border border-white/20 bg-black/25 p-6 backdrop-blur-md transition-colors duration-200 hover:bg-black/35"
    >
      <div>
        <button
          type="button"
          onClick={() => onSelect(project, false)}
          aria-label={`Open demo visual for ${project.title}`}
          className="block w-full rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
        >
          <ProjectDemoImage project={project} />
        </button>

        {/* Unboxed metadata line */}
        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-zinc-300">
          <span className="font-mono text-[#F2B705]">{project.index}</span>
          <span aria-hidden="true">·</span>
          <span>{project.categoryLabel}</span>
          <span aria-hidden="true">·</span>
          <span className={project.liveUrl ? 'text-zinc-100' : 'text-zinc-300'}>
            {project.statusLabel}
          </span>
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-zinc-50 sm:text-2xl">
          <button
            type="button"
            onClick={() => onSelect(project, false)}
            className="text-left transition-colors group-hover:text-[#F2B705] hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-200">
          {project.description}
        </p>

        {/* Staggered animated key features preview */}
        <ul className="mt-4 space-y-1.5">
          {project.features.map((feat, fIdx) => (
            <motion.li
              key={feat}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.35,
                delay: 0.1 + fIdx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex items-start gap-2 text-xs text-zinc-200"
            >
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2B705]/90"
                aria-hidden="true"
              />
              <span>{feat}</span>
            </motion.li>
          ))}
        </ul>

        {/* Unboxed technology list */}
        <p className="mt-4 text-xs font-medium text-zinc-100">
          {project.technologies.join(' · ')}
        </p>
      </div>

      {/* Action Footer */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5">
        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveUrl ? (
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#050505] whitespace-nowrap shrink-0 transition-colors hover:bg-[#fbbf24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.a>
          ) : (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => onSelect(project, true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#050505] whitespace-nowrap shrink-0 transition-colors hover:bg-[#fbbf24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              Interactive Demo
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.button>
          )}

          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3.5 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub Profile
          </motion.a>
        </div>

        <button
          type="button"
          onClick={() => onSelect(project, true)}
          className="text-xs font-medium text-zinc-200 underline-offset-4 transition-colors hover:text-[#F2B705] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
        >
          Try UI Preview
        </button>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<'image' | 'interactive'>('image');

  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  const openProjectModal = (project: ProjectItem, startInteractive = false) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setModalTab(startInteractive ? 'interactive' : 'image');
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <p className="text-xs font-medium tracking-wide text-[#F2B705]">
              03. My Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Practical web applications built with React.js and JavaScript.
            </h2>
          </motion.div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-black/25 p-1 backdrop-blur-md"
          >
            {[
              { id: 'all' as const, label: 'All Projects' },
              { id: 'live' as const, label: 'Live Demos' },
              { id: 'academic' as const, label: 'Academic' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    active ? 'text-[#050505]' : 'text-zinc-200 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterActiveBg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#F2B705]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column 3D Tilt Project Grid */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/20 bg-black/25 p-10 text-center backdrop-blur-md">
            <p className="text-sm text-zinc-200">No projects match this filter.</p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-4 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#050505]"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <TiltProjectCard
                  key={project.id}
                  project={project}
                  index={idx}
                  onSelect={openProjectModal}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Project Portfolio Overview Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 overflow-hidden rounded-2xl border border-white/20 bg-black/25 backdrop-blur-md"
        >
          <div className="border-b border-white/15 px-6 py-4">
            <h3 className="font-display text-lg font-semibold text-zinc-50">
              Project Portfolio Index
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-xs font-medium text-zinc-300">
                  <th className="px-6 py-3.5 font-mono">#</th>
                  <th className="px-6 py-3.5">Project</th>
                  <th className="px-6 py-3.5">Description</th>
                  <th className="px-6 py-3.5 text-right">Live Demo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {PROJECTS.map((item, idx) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.05,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="transition-colors hover:bg-white/[0.05]"
                  >
                    <td className="px-6 py-4 font-mono text-xs text-[#F2B705] tabular-nums">
                      {item.index}
                    </td>
                    <td className="px-6 py-4 font-medium text-zinc-50">
                      {item.shortTitle}
                    </td>
                    <td className="px-6 py-4 text-zinc-200">{item.summary}</td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      {item.liveUrl ? (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F2B705] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                        >
                          View Project
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openProjectModal(item, true)}
                          className="text-xs font-medium text-zinc-200 hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                        >
                          Coming Soon
                        </button>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Project Lightbox / Interactive Demo Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={modalRef}
              key={selectedProject.id}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/20 bg-black/75 p-6 backdrop-blur-xl sm:p-8"
            >
              <div className="sticky top-0 z-10 -mx-6 -mt-6 flex items-start justify-between gap-4 border-b border-white/10 bg-black/85 px-6 pt-6 pb-4 backdrop-blur-xl sm:-mx-8 sm:-mt-8 sm:px-8 sm:pt-8">
                <div>
                  <p className="text-xs font-medium text-[#F2B705]">
                    {selectedProject.index} <span aria-hidden="true">·</span>{' '}
                    {selectedProject.categoryLabel}
                  </p>
                  <h3
                    id="modal-project-title"
                    className="mt-1.5 font-display text-xl font-bold text-zinc-50 sm:text-2xl"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="hidden font-mono text-[11px] text-zinc-400 sm:inline">
                    Esc
                  </span>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-transparent text-zinc-200 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Modal Preview Switcher */}
              <div className="mt-5 inline-flex items-center gap-1 rounded-lg border border-white/20 bg-black/30 p-1">
                <button
                  type="button"
                  onClick={() => setModalTab('image')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    modalTab === 'image'
                      ? 'bg-[#F2B705] text-[#050505]'
                      : 'text-zinc-200 hover:text-white'
                  }`}
                >
                  Demo Visual
                </button>
                <button
                  type="button"
                  onClick={() => setModalTab('interactive')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    modalTab === 'interactive'
                      ? 'bg-[#F2B705] text-[#050505]'
                      : 'text-zinc-200 hover:text-white'
                  }`}
                >
                  Interactive UI Demo
                </button>
              </div>

              <div className="mt-4">
                {modalTab === 'image' ? (
                  <ProjectDemoImage project={selectedProject} heightClass="h-56 sm:h-64" />
                ) : (
                  <InteractiveDemoSandbox project={selectedProject} />
                )}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-5">
                <p className="text-xs font-medium text-zinc-300">Key Features</p>
                <ul className="mt-2.5 space-y-2">
                  {selectedProject.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-zinc-100"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B705]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-white/15 pt-4 text-xs text-zinc-300">
                <span className="font-medium text-zinc-100">Technologies: </span>
                {selectedProject.technologies.join(' · ')}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-xs font-semibold text-[#050505] hover:bg-[#fbbf24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                  >
                    Visit Live Demo
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-zinc-100 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  GitHub Profile
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
