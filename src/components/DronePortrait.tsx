import { useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import { PROFILE } from '../data/portfolio';

interface DronePoint {
  fx: number;
  fy: number;
  fz: number;
  sx: number;
  sy: number;
  sz: number;
  gx: number;
  gy: number;
  gz: number;
  vr: number;
  vth: number;
  vy: number;
  phase: number;
  delayLaunch: number;
  delaySphere: number;
  delayFace: number;
  arcLx: number;
  arcLy: number;
  arcLz: number;
  arcSx: number;
  arcSy: number;
  arcSz: number;
  arcFx: number;
  arcFy: number;
  arcFz: number;
  swarmR: number;
  swarmG: number;
  swarmB: number;
  faceR: number;
  faceG: number;
  faceB: number;
  bri: number;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  g: number;
  r: number;
  gCol: number;
  b: number;
}

interface Building {
  x: number;
  w: number;
  h: number;
  windows: Array<{ x: number; y: number }>;
}

function sstep(x: number): number {
  const c = Math.max(0, Math.min(1, x));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

function gaussRandom(): number {
  const u = Math.max(1e-6, Math.random());
  const v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const h6 = (h % 1) * 6;
  const i = Math.floor(h6) % 6;
  const f = h6 - Math.floor(h6);
  const p = v * (1 - s);
  const q = v * (1 - s * f);
  const t = v * (1 - s * (1 - f));
  const table: Array<[number, number, number]> = [
    [v, t, p],
    [q, v, p],
    [p, v, t],
    [p, q, v],
    [t, p, v],
    [v, p, q],
  ];
  const [r, g, b] = table[i];
  return [r * 255, g * 255, b * 255];
}

const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map((row) => row.map((v) => v / 16));

const FIREWORK_PALETTE: Array<[number, number, number]> = [
  [255, 90, 160],
  [255, 210, 80],
  [90, 255, 160],
  [80, 200, 255],
  [190, 110, 255],
  [255, 140, 60],
  [255, 255, 255],
];

function blurGrid(src: Float32Array, w: number, h: number, radius: number): Float32Array {
  const tmp = new Float32Array(w * h);
  const dst = new Float32Array(w * h);
  const r = Math.max(1, Math.round(radius));

  for (let y = 0; y < h; y++) {
    const rowOff = y * w;
    for (let x = 0; x < w; x++) {
      let sum = 0;
      let count = 0;
      const x0 = Math.max(0, x - r);
      const x1 = Math.min(w - 1, x + r);
      for (let kx = x0; kx <= x1; kx++) {
        sum += src[rowOff + kx];
        count++;
      }
      tmp[rowOff + x] = sum / count;
    }
  }

  for (let x = 0; x < w; x++) {
    for (let y = 0; y < h; y++) {
      let sum = 0;
      let count = 0;
      const y0 = Math.max(0, y - r);
      const y1 = Math.min(h - 1, y + r);
      for (let ky = y0; ky <= y1; ky++) {
        sum += tmp[ky * w + x];
        count++;
      }
      dst[y * w + x] = sum / count;
    }
  }

  return dst;
}

function buildFallbackSphere(): DronePoint[] {
  const count = 1600;
  const pts: DronePoint[] = [];
  for (let i = 0; i < count; i++) {
    const idx = i + 0.5;
    const phi = Math.acos(1 - (2 * idx) / count);
    const th = Math.PI * (1 + Math.sqrt(5)) * idx;
    const sx = Math.sin(phi) * Math.cos(th);
    const sy = Math.cos(phi);
    const sz = Math.sin(phi) * Math.sin(th);
    const [sr, sg, sb] =
      Math.random() < 0.4 ? [204, 230, 255] : hsvToRgb(Math.random(), 0.38, 1.0);
    pts.push({
      fx: sx * 0.32,
      fy: sy * 0.32,
      fz: sz * 0.32,
      sx,
      sy,
      sz,
      gx: (Math.random() - 0.5) * 1.1,
      gy: -0.62 + Math.random() * 0.04,
      gz: (Math.random() - 0.5) * 0.5,
      vr: 0.14 + Math.random() * 0.36,
      vth: Math.random() * Math.PI * 2,
      vy: (Math.random() - 0.5) * 0.55,
      phase: Math.random() * Math.PI * 2,
      delayLaunch: Math.random(),
      delaySphere: Math.random(),
      delayFace: Math.random(),
      arcLx: gaussRandom() * 0.05,
      arcLy: gaussRandom() * 0.05,
      arcLz: gaussRandom() * 0.05,
      arcSx: gaussRandom() * 0.18,
      arcSy: gaussRandom() * 0.18,
      arcSz: gaussRandom() * 0.18,
      arcFx: gaussRandom() * 0.22,
      arcFy: gaussRandom() * 0.22,
      arcFz: gaussRandom() * 0.22,
      swarmR: sr,
      swarmG: sg,
      swarmB: sb,
      faceR: 255,
      faceG: 204,
      faceB: 178,
      bri: 0.78 + Math.random() * 0.22,
    });
  }
  return pts;
}

interface DronePortraitProps {
  imageSrc?: string;
  startOnView?: boolean;
  ready?: boolean;
  minHeightClass?: string;
  fullBleed?: boolean;
  focalXDesktop?: number;
}

export function DronePortrait({
  imageSrc = PROFILE.portraitPath,
  startOnView = false,
  ready = true,
  minHeightClass = 'min-h-[380px] lg:min-h-[480px]',
  fullBleed = false,
  focalXDesktop = 0.5,
}: DronePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const trailCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bloom1Ref = useRef<HTMLCanvasElement | null>(null);
  const bloom2Ref = useRef<HTMLCanvasElement | null>(null);
  const portraitGlowRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  const [pointsVersion, setPointsVersion] = useState(0);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const pointsRef = useRef<DronePoint[]>(buildFallbackSphere());

  // Sample portrait into ~7,600 crisp drones on desktop (~4,400 on mobile) for fast 60fps & clear facial detail
  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.src = imageSrc;

    img.onload = () => {
      if (cancelled) return;
      try {
        const sampleW = 380;
        const sampleH = 380;
        const off = document.createElement('canvas');
        off.width = sampleW;
        off.height = sampleH;
        const octx = off.getContext('2d');
        if (!octx) return;

        const srcSide = Math.min(img.width, img.height);
        const sx0 = (img.width - srcSide) * 0.5;
        const sy0 = Math.max(0, (img.height - srcSide) * 0.06);
        octx.drawImage(img, sx0, sy0, srcSide, srcSide, 0, 0, sampleW, sampleH);

        // Soft feathered portrait glow canvas for razor-sharp facial clarity once formed
        const glowCanvas = document.createElement('canvas');
        glowCanvas.width = sampleW;
        glowCanvas.height = sampleH;
        const gctx = glowCanvas.getContext('2d');
        if (gctx) {
          gctx.drawImage(off, 0, 0);
          gctx.globalCompositeOperation = 'destination-in';
          const maskGrad = gctx.createRadialGradient(
            sampleW * 0.5,
            sampleH * 0.47,
            sampleW * 0.16,
            sampleW * 0.5,
            sampleH * 0.49,
            sampleW * 0.47
          );
          maskGrad.addColorStop(0, 'rgba(255,255,255,1)');
          maskGrad.addColorStop(0.7, 'rgba(255,255,255,0.72)');
          maskGrad.addColorStop(1, 'rgba(255,255,255,0)');
          gctx.fillStyle = maskGrad;
          gctx.fillRect(0, 0, sampleW, sampleH);
          portraitGlowRef.current = glowCanvas;
        }

        const { data } = octx.getImageData(0, 0, sampleW, sampleH);
        const totalPx = sampleW * sampleH;
        const lumArr = new Float32Array(totalPx);
        const maskArr = new Uint8Array(totalPx);
        const maskedLums: number[] = [];

        for (let i = 0; i < totalPx; i++) {
          const r = data[i * 4] / 255;
          const g = data[i * 4 + 1] / 255;
          const b = data[i * 4 + 2] / 255;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          lumArr[i] = lum;

          const px = i % sampleW;
          const py = Math.floor(i / sampleW);
          const oval =
            Math.pow((px - sampleW / 2) / (sampleW * 0.48), 2) +
              Math.pow((py - sampleH / 2) / (sampleH * 0.49), 2) <=
            1.0;
          if (oval && lum > 0.028) {
            maskArr[i] = 1;
            maskedLums.push(lum);
          }
        }

        if (maskedLums.length < 250) {
          pointsRef.current = buildFallbackSphere();
          setPointsVersion((v) => v + 1);
          return;
        }

        maskedLums.sort((a, b) => a - b);
        const lo = maskedLums[Math.floor(maskedLums.length * 0.02)];
        const hi = maskedLums[Math.floor(maskedLums.length * 0.98)];
        const span = Math.max(hi - lo, 1e-3);

        const stretched = new Float32Array(totalPx);
        for (let i = 0; i < totalPx; i++) {
          stretched[i] = Math.max(0, Math.min(1, (lumArr[i] - lo) / span));
        }

        const blurred = blurGrid(stretched, sampleW, sampleH, sampleW / 58);
        const toneArr = new Float32Array(totalPx);
        const maskedTones: number[] = [];
        for (let i = 0; i < totalPx; i++) {
          const t = Math.max(
            0,
            Math.min(1, stretched[i] + 0.85 * (stretched[i] - blurred[i]))
          );
          toneArr[i] = t;
          if (maskArr[i]) maskedTones.push(t);
        }

        maskedTones.sort((a, b) => a - b);
        const darkCutThr = maskedTones[Math.floor(maskedTones.length * 0.06)] ?? 0.06;

        const targetN = window.innerWidth < 768 ? 4400 : 7800;
        const keepFor = (step: number) => {
          const dy = step * 0.8660254;
          const res: Array<{
            x: number;
            y: number;
            tv: number;
            r: number;
            g: number;
            b: number;
          }> = [];
          let row = 0;
          for (let py = 2; py < sampleH - 2; py += dy) {
            let col = 0;
            const xStart = (row % 2) * step * 0.5;
            for (let px = 2 + xStart; px < sampleW - 2; px += step) {
              const xi = Math.floor(px);
              const yi = Math.floor(py);
              const idx = yi * sampleW + xi;
              if (maskArr[idx]) {
                const tv = toneArr[idx];
                const bayerVal = BAYER[row % 4][col % 4];
                if (tv + (bayerVal - 0.5) * 0.25 > darkCutThr) {
                  res.push({
                    x: px,
                    y: py,
                    tv,
                    r: data[idx * 4],
                    g: data[idx * 4 + 1],
                    b: data[idx * 4 + 2],
                  });
                }
              }
              col++;
            }
            row++;
          }
          return res;
        };

        let loS = 1.2;
        let hiS = 14.0;
        for (let iter = 0; iter < 18; iter++) {
          const mid = (loS + hiS) * 0.5;
          if (keepFor(mid).length > targetN) {
            loS = mid;
          } else {
            hiS = mid;
          }
        }
        const picked = keepFor(hiS);
        if (picked.length < 400) {
          pointsRef.current = buildFallbackSphere();
          setPointsVersion((v) => v + 1);
          return;
        }

        const sc = 0.80 / sampleW;
        let minX = Infinity;
        let maxX = -Infinity;
        let minY = Infinity;
        let maxY = -Infinity;
        const mapped = picked.map((p) => {
          const x = (p.x - sampleW / 2) * sc;
          const y = -(p.y - sampleH / 2) * sc;
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          return { ...p, wx: x, wy: y };
        });

        const cx = (maxX + minX) * 0.5;
        const cy = (maxY + minY) * 0.5;
        const maxAbsX = Math.max(Math.abs(maxX - cx), Math.abs(minX - cx), 1e-3);
        const maxAbsY = Math.max(Math.abs(maxY - cy), Math.abs(minY - cy), 1e-3);

        const ptsWithBand = mapped.map((p) => {
          const x = p.wx - cx;
          const y = p.wy - cy + 0.01;
          const rx = x / maxAbsX;
          const ry = y / maxAbsY;
          const z = -(
            0.095 * Math.sqrt(Math.max(0, 1 - 0.55 * rx * rx - 0.35 * ry * ry)) +
            0.025 * p.tv
          );
          return { ...p, x, y, z };
        });

        const N = ptsWithBand.length;
        const nb = Math.max(26, Math.floor(Math.sqrt(N) * 0.8));
        const ySpan = Math.max(maxY - minY, 1e-6);
        ptsWithBand.sort((a, b) => {
          const bandA = Math.floor(((maxY - cy + 0.01 - a.y) / ySpan) * (nb - 1e-3));
          const bandB = Math.floor(((maxY - cy + 0.01 - b.y) / ySpan) * (nb - 1e-3));
          if (bandA !== bandB) return bandA - bandB;
          return a.x - b.x;
        });

        const sphList: Array<{ sx: number; sy: number; sz: number; sband: number; az: number }> =
          [];
        for (let i = 0; i < N; i++) {
          const f = i + 0.5;
          const phi = Math.acos(1 - (2 * f) / N);
          const th = Math.PI * (1 + Math.sqrt(5)) * f;
          const sx = Math.sin(phi) * Math.cos(th);
          const sy = Math.cos(phi);
          const sz = Math.sin(phi) * Math.sin(th);
          const sband = Math.floor(((1 - sy) / 2) * (nb - 1e-3));
          const az = Math.atan2(sx, sz);
          sphList.push({ sx, sy, sz, sband, az });
        }
        sphList.sort((a, b) => (a.sband !== b.sband ? a.sband - b.sband : a.az - b.az));

        const pts: DronePoint[] = ptsWithBand.map((p, i) => {
          const sph = sphList[i];
          const gx = gaussRandom();
          const gy = gaussRandom();
          const gz = gaussRandom();
          const norm = Math.hypot(gx, gy, gz) || 1;
          const rad = Math.cbrt(Math.random());
          const vx0 = (gx / norm) * rad * 0.52;
          const vy0 = (gy / norm) * rad * 0.48;
          const vz0 = (gz / norm) * rad * 0.36;

          const yNorm = Math.max(0, Math.min(1, (maxY - cy + 0.01 - p.y) / ySpan));
          const [sr, sg, sb] =
            Math.random() < 0.4 ? [204, 230, 255] : hsvToRgb(Math.random(), 0.38, 1.0);

          const maxC = Math.max(p.r, p.g, p.b, 84);
          const pr = (p.r / maxC) * 255;
          const pg = (p.g / maxC) * 255;
          const pb = (p.b / maxC) * 255;
          const faceR = 0.72 * pr + 0.28 * 255;
          const faceG = 0.72 * pg + 0.28 * 204;
          const faceB = 0.72 * pb + 0.28 * 178;

          return {
            fx: p.x,
            fy: p.y,
            fz: p.z,
            sx: sph.sx,
            sy: sph.sy,
            sz: sph.sz,
            gx: (Math.random() - 0.5) * 1.1,
            gy: -0.62 + Math.random() * 0.04,
            gz: -0.25 + Math.random() * 0.65,
            vr: Math.hypot(vx0, vz0),
            vth: Math.atan2(vz0, vx0),
            vy: vy0,
            phase: Math.random() * Math.PI * 2,
            delayLaunch: Math.random(),
            delaySphere: Math.random(),
            delayFace: 0.72 * yNorm + 0.28 * Math.random(),
            arcLx: gaussRandom() * 0.05,
            arcLy: gaussRandom() * 0.05,
            arcLz: gaussRandom() * 0.05,
            arcSx: gaussRandom() * 0.18,
            arcSy: gaussRandom() * 0.18,
            arcSz: gaussRandom() * 0.18,
            arcFx: gaussRandom() * 0.22,
            arcFy: gaussRandom() * 0.22,
            arcFz: gaussRandom() * 0.22,
            swarmR: sr,
            swarmG: sg,
            swarmB: sb,
            faceR,
            faceG,
            faceB,
            bri: 0.26 + 0.74 * Math.max(0, Math.min(1, p.tv)),
          };
        });

        pointsRef.current = pts;
        setPointsVersion((v) => v + 1);
      } catch {
        pointsRef.current = buildFallbackSphere();
        setPointsVersion((v) => v + 1);
      }
    };

    img.onerror = () => {
      if (!cancelled) {
        pointsRef.current = buildFallbackSphere();
        setPointsVersion((v) => v + 1);
      }
    };

    return () => {
      cancelled = true;
    };
  }, [imageSrc]);

  // Continuous 60fps ImageData Drone Show loop (Launch -> Vortex -> Sphere -> Portrait -> Loop)
  useEffect(() => {
    if (!ready) return;
    if (startOnView && !isInView) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!dotsCanvasRef.current) dotsCanvasRef.current = document.createElement('canvas');
    if (!trailCanvasRef.current) trailCanvasRef.current = document.createElement('canvas');
    if (!bloom1Ref.current) bloom1Ref.current = document.createElement('canvas');
    if (!bloom2Ref.current) bloom2Ref.current = document.createElement('canvas');

    const dotsCanvas = dotsCanvasRef.current;
    const trailCanvas = trailCanvasRef.current;
    const bloom1 = bloom1Ref.current;
    const bloom2 = bloom2Ref.current;

    const dctx = dotsCanvas.getContext('2d');
    const tctx = trailCanvas.getContext('2d');
    const b1ctx = bloom1.getContext('2d');
    const b2ctx = bloom2.getContext('2d');
    if (!dctx || !tctx || !b1ctx || !b2ctx) return;

    let rafId = 0;
    let width = Math.max(240, container.clientWidth || 520);
    let height = Math.max(240, container.clientHeight || 480);
    let dotsImgData = dctx.createImageData(width, height);
    let dotsBuf32 = new Uint32Array(dotsImgData.data.buffer);

    let buildings: Building[] = [];
    const buildSkyline = (W: number, H: number) => {
      const list: Building[] = [];
      const base = Math.floor(H * 0.968);
      let x = 0;
      let seed = 42;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };
      while (x < W) {
        const bw = Math.max(14, Math.floor((0.03 + rand() * 0.05) * W));
        const bh = Math.max(8, Math.floor((0.015 + rand() * 0.055) * H));
        const windows: Array<{ x: number; y: number }> = [];
        const stepY = Math.max(5, Math.floor(H * 0.012));
        const stepX = Math.max(5, Math.floor(W * 0.014));
        for (let wy = base - bh + 5; wy < base - 3; wy += stepY) {
          for (let wx = x + 4; wx < x + bw - 4; wx += stepX) {
            if (rand() < 0.14) windows.push({ x: wx, y: wy });
          }
        }
        list.push({ x, w: bw, h: bh, windows });
        x += bw + Math.floor(rand() * 0.008 * W);
      }
      buildings = list;
    };

    const resize = () => {
      const nextW = container.clientWidth || 520;
      const nextH = container.clientHeight || 480;
      if (nextW < 40 || nextH < 40) return;
      width = nextW;
      height = nextH;

      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      dotsCanvas.width = width;
      dotsCanvas.height = height;
      dotsImgData = dctx.createImageData(width, height);
      dotsBuf32 = new Uint32Array(dotsImgData.data.buffer);

      trailCanvas.width = width;
      trailCanvas.height = height;

      bloom1.width = Math.max(12, Math.floor(width / 5));
      bloom1.height = Math.max(12, Math.floor(height / 5));
      bloom2.width = Math.max(6, Math.floor(width / 14));
      bloom2.height = Math.max(6, Math.floor(height / 14));

      buildSkyline(width, height);
    };

    resize();

    const starCount = Math.max(60, Math.floor((width * height) / 4600));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.82,
      b: 45 + Math.random() * 115,
      t0: Math.random() * Math.PI * 2,
    }));

    let fwParticles: FireworkParticle[] = [];
    let nextFireworkT = 3.2;

    const spawnBurst = (cx: number, cy: number, U: number) => {
      const kinds = ['peony', 'ring', 'willow', 'peony'] as const;
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      const col = FIREWORK_PALETTE[Math.floor(Math.random() * (FIREWORK_PALETTE.length - 1))];
      const s0 = U * (0.17 + Math.random() * 0.09);

      if (kind === 'ring') {
        const n = 72;
        const tilt = 0.35 + Math.random() * 0.65;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          fwParticles.push({
            x: cx,
            y: cy,
            vx: Math.cos(a) * s0,
            vy: Math.sin(a) * s0 * tilt,
            life: 1.5,
            maxLife: 1.5,
            g: U * 0.05,
            r: col[0],
            gCol: col[1],
            b: col[2],
          });
        }
      } else if (kind === 'willow') {
        const n = 96;
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = s0 * (0.3 + Math.random() * 0.7);
          const life = 2.0 + Math.random() * 1.1;
          fwParticles.push({
            x: cx,
            y: cy,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            life,
            maxLife: life,
            g: U * 0.16,
            r: 255,
            gCol: 199,
            b: 89,
          });
        }
      } else {
        const n = 120;
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = s0 * (0.82 + Math.random() * 0.18);
          const life = 1.4 + Math.random() * 0.7;
          const isWhite = Math.random() < 0.25;
          fwParticles.push({
            x: cx,
            y: cy,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            life,
            maxLife: life,
            g: U * 0.07,
            r: isWhite ? 255 : col[0],
            gCol: isWhite ? 255 : col[1],
            b: isWhite ? 255 : col[2],
          });
        }
      }
    };

    const T_LAUNCH = 2.0;
    const T_SPHERE_START = 3.5;
    const T_SPHERE_FORMED = 5.4;
    const T_FACE_START = 6.8;
    const T_FACE_FORMED = 9.6;
    const T_LOOP = 24.0;

    let t = 0.55;
    let lastTime = performance.now();

    const drawSingleFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      t += dt;
      if (t > T_LOOP) {
        t = 0.45;
        fwParticles = [];
        nextFireworkT = 3.2;
        tctx.clearRect(0, 0, width, height);
      }

      // Clear frame and apply a translucent night sky tint so the background video shines through
      ctx.clearRect(0, 0, width, height);
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, 'rgba(3, 4, 12, 0.36)');
      skyGrad.addColorStop(0.62, 'rgba(8, 7, 24, 0.28)');
      skyGrad.addColorStop(1, 'rgba(32, 13, 56, 0.36)');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Vignette
      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        width * 0.22,
        width * 0.5,
        height * 0.5,
        width * 0.8
      );
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.32)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);

      // Twinkling stars
      for (const s of stars) {
        const tw = (0.55 + 0.45 * Math.sin(t * 2.0 + s.t0)) * s.b;
        const c = Math.min(255, Math.round(tw));
        const cb = Math.min(255, Math.round(tw * 1.1));
        ctx.fillStyle = `rgb(${c},${c},${cb})`;
        ctx.fillRect(s.x, s.y, 1.3, 1.3);
      }

      // Fade firework/swarm trail layer
      tctx.globalCompositeOperation = 'destination-out';
      tctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      tctx.fillRect(0, 0, width, height);
      tctx.globalCompositeOperation = 'lighter';

      const isDesktop = window.innerWidth >= 1024 && width >= 960;
      const focalX = isDesktop ? width * focalXDesktop : width * 0.5;
      const focalY = isDesktop ? height * 0.49 : height * 0.48;
      const U = isDesktop
        ? Math.min(width * 0.52, height * 1.04)
        : Math.min(width, height) * 0.96;

      // Fireworks
      while (t >= nextFireworkT) {
        const zone = Math.random();
        const fx =
          zone < 0.38
            ? 0.08 + Math.random() * 0.22
            : zone < 0.76
            ? 0.72 + Math.random() * 0.22
            : 0.32 + Math.random() * 0.38;
        const fy =
          fx > 0.32 && fx < 0.70
            ? 0.08 + Math.random() * 0.14
            : 0.10 + Math.random() * 0.35;
        spawnBurst(fx * width, fy * height, U);
        nextFireworkT +=
          t < T_FACE_FORMED ? 0.9 + Math.random() * 1.0 : 1.1 + Math.random() * 1.1;
      }

      if (fwParticles.length) {
        const drag = Math.exp(-1.7 * dt);
        const nextFw: FireworkParticle[] = [];
        for (let i = 0; i < fwParticles.length; i++) {
          const fp = fwParticles[i];
          fp.vx *= drag;
          fp.vy = fp.vy * drag + fp.g * dt;
          fp.x += fp.vx * dt;
          fp.y += fp.vy * dt;
          fp.life -= dt;
          if (fp.life > 0) {
            nextFw.push(fp);
            const f =
              Math.pow(Math.max(0, fp.life / fp.maxLife), 0.6) *
              (0.75 + 0.25 * Math.random());
            tctx.fillStyle = `rgba(${fp.r},${fp.gCol},${fp.b},${f.toFixed(2)})`;
            tctx.fillRect(fp.x - 1.2, fp.y - 1.2, 2.4, 2.4);
          }
        }
        fwParticles = nextFw;
      }

      // Soft high-clarity portrait illumination underneath drones once formed
      const tw = sstep((t - T_FACE_START - 0.6) / (T_FACE_FORMED - T_FACE_START));
      if (tw > 0.04 && portraitGlowRef.current) {
        const sizeWorld = 0.80 * U;
        ctx.save();
        ctx.globalAlpha = tw * 0.44;
        ctx.drawImage(
          portraitGlowRef.current,
          focalX - sizeWorld * 0.5,
          focalY - sizeWorld * 0.51,
          sizeWorld,
          sizeWorld
        );
        ctx.restore();
      }

      // Clear Uint32 pixel buffer for crisp zero-GC drone stamping (matches Python stamp())
      dotsBuf32.fill(0);

      const pts = pointsRef.current;
      if (pts.length) {
        const camD = 2.3;
        const sway = sstep((t - T_FACE_START - 1.0) / 3.0);
        const mx = mouseRef.current.active ? mouseRef.current.x * 0.16 : 0;
        const my = mouseRef.current.active ? mouseRef.current.y * 0.10 : 0;
        const yaw =
          0.11 * Math.sin(0.55 * (t - T_FACE_START)) * sway + 0.025 * Math.sin(0.4 * t) + mx;
        const pitch = 0.03 * Math.sin(0.43 * t) * sway + my;

        const cy = Math.cos(yaw);
        const sy = Math.sin(yaw);
        const cp = Math.cos(pitch);
        const sp = Math.sin(pitch);

        const ww = sstep((t - 3.6) / 1.8);
        const launchFade = Math.min(1, t / 0.4 + 0.35);
        const wy = 0.75 - ((Math.max(0, t - T_FACE_FORMED) % 5.5) * 0.42);

        const spinA = 0.75 * t;
        const cSpin = Math.cos(spinA);
        const sSpin = Math.sin(spinA);
        const tilt = 0.32;
        const cTilt = Math.cos(tilt);
        const sTilt = Math.sin(tilt);
        const R = 0.34 * (1 + 0.012 * Math.sin(2.2 * t));
        const drawTrails = t < T_FACE_FORMED + 0.3;

        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];

          const om = 0.55 / (0.22 + p.vr);
          const th = p.vth + om * t;
          const vx = p.vr * Math.cos(th) + 0.10 * Math.sin(0.5 * t);
          const vy =
            p.vy + 0.04 * Math.sin(1.7 * t + p.phase) + 0.06 * Math.sin(0.37 * t) + 0.02;
          const vz = p.vr * Math.sin(th);

          const rx1 = p.sx * cSpin + p.sz * sSpin;
          const rz1 = -p.sx * sSpin + p.sz * cSpin;
          const ry2 = p.sy * cTilt - rz1 * sTilt;
          const rz2 = p.sy * sTilt + rz1 * cTilt;
          const spx = rx1 * R;
          const spy = ry2 * R + 0.02;
          const spz = rz2 * R;

          let px = p.fx;
          let py = p.fy;
          let pz = p.fz;

          if (t < T_LAUNCH) {
            const e = sstep((t / T_LAUNCH - p.delayLaunch * 0.7) / 0.3);
            const arc = Math.sin(Math.PI * e);
            px = p.gx + (vx - p.gx) * e + p.arcLx * arc;
            py = p.gy + (vy - p.gy) * e + p.arcLy * arc;
            pz = p.gz + (vz - p.gz) * e + p.arcLz * arc;
          } else if (t < T_SPHERE_START) {
            px = vx;
            py = vy;
            pz = vz;
          } else if (t < T_SPHERE_FORMED) {
            const u = (t - T_SPHERE_START) / (T_SPHERE_FORMED - T_SPHERE_START);
            const e = sstep((u - p.delaySphere * 0.6) / 0.4);
            const arc = Math.sin(Math.PI * e);
            px = vx + (spx - vx) * e + p.arcSx * arc;
            py = vy + (spy - vy) * e + p.arcSy * arc;
            pz = vz + (spz - vz) * e + p.arcSz * arc;
          } else if (t < T_FACE_START) {
            px = spx;
            py = spy;
            pz = spz;
          } else if (t < T_FACE_FORMED) {
            const u = (t - T_FACE_START) / (T_FACE_FORMED - T_FACE_START);
            const e = sstep((u - p.delayFace * 0.65) / 0.35);
            const arc = Math.sin(Math.PI * e);
            px = spx + (p.fx - spx) * e + p.arcFx * arc;
            py = spy + (p.fy - spy) * e + p.arcFy * arc;
            pz = spz + (p.fz - spz) * e + p.arcFz * arc;
          } else {
            px = p.fx + 0.0012 * Math.sin(2.0 * t + p.phase);
            py = p.fy + 0.0012 * Math.cos(2.3 * t + p.phase * 2);
            pz = p.fz;
          }

          const x1 = px * cy + pz * sy;
          const z1 = -px * sy + pz * cy;
          const y2 = py * cp - z1 * sp;
          const z2 = py * sp + z1 * cp;

          const k = camD / (camD + z2);
          const ix = (focalX + x1 * k * U) | 0;
          const iy = (focalY - y2 * k * U) | 0;

          if (ix < 1 || ix >= width - 1 || iy < 1 || iy >= height - 1) {
            continue;
          }

          const wr = p.swarmR + (255 - p.swarmR) * ww;
          const wg = p.swarmG + (204 - p.swarmG) * ww;
          const wb = p.swarmB + (178 - p.swarmB) * ww;

          const cr = wr + (p.faceR - wr) * tw;
          const cg = wg + (p.faceG - wg) * tw;
          const cb = wb + (p.faceB - wb) * tw;

          let bri = 1.0 + (p.bri - 1.0) * tw;
          bri *= 0.90 + 0.10 * Math.sin(t * 5.0 + p.phase * 3);
          bri *= 1 - 0.28 * Math.max(0, Math.min(1, (z2 + 0.4) / 0.8));
          if (t > T_FACE_FORMED) {
            const dist = (py - wy) / 0.09;
            bri *= 1 + 0.26 * Math.exp(-dist * dist);
          }

          const fr = Math.min(255, (cr * bri) | 0);
          const fg = Math.min(255, (cg * bri) | 0);
          const fb = Math.min(255, (cb * bri) | 0);
          const fa = Math.min(255, (launchFade * (190 + 65 * p.bri)) | 0);

          // Little-endian ABGR packed 32-bit pixel for instant Uint32Array stamping
          const corePixel = (fa << 24) | (fb << 16) | (fg << 8) | fr;
          const idx = iy * width + ix;
          dotsBuf32[idx] = corePixel;

          // Subtle 50% dim glow pixel next to bright cores during motion phases
          if (t < T_FACE_FORMED) {
            const dimA = (fa * 0.45) | 0;
            const dimPixel = (dimA << 24) | (fb << 16) | (fg << 8) | fr;
            dotsBuf32[idx + 1] = dimPixel;
            dotsBuf32[idx + width] = dimPixel;
          }

          if (drawTrails && i % 4 === 0) {
            tctx.fillStyle = `rgba(${fr},${fg},${fb},0.22)`;
            tctx.fillRect(ix, iy, 1.5, 1.5);
          }
        }
      }

      dctx.putImageData(dotsImgData, 0, 0);

      // Compute balanced bloom
      b1ctx.clearRect(0, 0, bloom1.width, bloom1.height);
      b1ctx.imageSmoothingEnabled = true;
      b1ctx.drawImage(dotsCanvas, 0, 0, bloom1.width, bloom1.height);
      b1ctx.drawImage(trailCanvas, 0, 0, bloom1.width, bloom1.height);

      b2ctx.clearRect(0, 0, bloom2.width, bloom2.height);
      b2ctx.imageSmoothingEnabled = true;
      b2ctx.drawImage(bloom1, 0, 0, bloom2.width, bloom2.height);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(trailCanvas, 0, 0, width, height);
      ctx.restore();

      ctx.drawImage(dotsCanvas, 0, 0, width, height);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.22;
      ctx.drawImage(bloom1, 0, 0, width, height);
      ctx.globalAlpha = 0.26;
      ctx.drawImage(bloom2, 0, 0, width, height);
      ctx.restore();

      // City skyline silhouette drawn on top
      const base = Math.floor(height * 0.968);
      ctx.fillStyle = '#020206';
      for (const b of buildings) {
        ctx.fillRect(b.x, base - b.h, b.w, height - base + b.h);
      }
      ctx.fillRect(0, base + Math.floor(height * 0.012), width, height);
      ctx.fillStyle = 'rgba(255, 200, 120, 0.72)';
      const winSize = Math.max(1.5, width / 340);
      for (const b of buildings) {
        for (const w of b.windows) {
          ctx.fillRect(w.x, w.y, winSize, winSize);
        }
      }

      rafId = window.requestAnimationFrame(drawSingleFrame);
    };

    const ro = new ResizeObserver(() => {
      resize();
    });
    ro.observe(container);

    rafId = window.requestAnimationFrame(drawSingleFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [ready, isInView, startOnView, pointsVersion, focalXDesktop]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
  };

  const frameClass = fullBleed
    ? `relative h-full w-full overflow-hidden bg-transparent ${minHeightClass}`
    : `relative h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-transparent ${minHeightClass}`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={frameClass}
    >
      <canvas
        ref={canvasRef}
        aria-label="3D drone light show forming Shaik Sameer's portrait over a night skyline"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
