import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ASSETS } from '../constants/assets';
import { DATE_REELS, useLang } from '../i18n';
import { RoyalElephantCutout, TransparentCreamArtwork } from './RoyalOrnaments';

interface SlotReelProps {
  items: string[];
  spinning: boolean;
  revealed: boolean;
  duration: number;
  label: string;
}

/**
 * Painted maroon lotus crest with rising rosebuds and vines.
 */
function MaroonLotusCrest() {
  return (
    <TransparentCreamArtwork
      src={ASSETS.dateRevealFloral}
      alt="Painted lotus and rosebud floral crest"
      tolerance={30}
      className="w-[280px] sm:w-[380px] h-auto"
    />
  );
}

/**
 * Real flower-petal shower for the date reveal. Rose, marigold and jasmine petals are fired up from
 * both sides and the centre, then flutter down on the air: each one slows against drag, sways side to
 * side, tumbles in 3D (its face foreshortens as it turns and darkens on the back), and a few whole
 * marigold heads drop faster. A gentle rain of petals keeps falling from above for a few seconds.
 */
function PartyPopperConfetti({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    if (!width || !height) return;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const unit = Math.min(1.25, Math.max(0.7, width / 900));

    type Kind = 'rose' | 'marigold' | 'jasmine' | 'deepRose' | 'head';
    const PALETTE: Record<Exclude<Kind, 'head'>, [string, string]> = {
      rose: ['#FAD0DB', '#E3708F'],
      deepRose: ['#C83A5C', '#7E0F2D'],
      marigold: ['#FFC24A', '#EA7D0A'],
      jasmine: ['#FFFFFA', '#EADFC2'],
    };

    // Pre-render each petal type (front and darker back, with soft shadow baked in)
    // once onto tiny offscreen canvases so the 60fps loop only calls drawImage().
    const SPRITE_RES = Math.round(72 * dpr);
    const PAD = 10 * dpr;

    const drawPetalOn = (
      sctx: CanvasRenderingContext2D,
      c1: string,
      c2: string,
      L: number,
      Wd: number,
      notch: boolean,
      shade: number,
    ) => {
      const trace = () => {
        sctx.beginPath();
        sctx.moveTo(0, -L / 2);
        if (notch) {
          sctx.quadraticCurveTo(Wd * 0.18, -L * 0.5 + L * 0.09, Wd * 0.34, -L * 0.46);
          sctx.bezierCurveTo(Wd * 0.95, -L * 0.3, Wd * 0.8, L * 0.3, 0, L / 2);
          sctx.bezierCurveTo(-Wd * 0.8, L * 0.3, -Wd * 0.95, -L * 0.3, -Wd * 0.34, -L * 0.46);
          sctx.quadraticCurveTo(-Wd * 0.18, -L * 0.5 + L * 0.09, 0, -L / 2);
        } else {
          sctx.bezierCurveTo(Wd * 0.95, -L * 0.28, Wd * 0.7, L * 0.34, 0, L / 2);
          sctx.bezierCurveTo(-Wd * 0.7, L * 0.34, -Wd * 0.95, -L * 0.28, 0, -L / 2);
        }
        sctx.closePath();
      };

      const g = sctx.createLinearGradient(0, -L / 2, 0, L / 2);
      g.addColorStop(0, c1);
      g.addColorStop(1, c2);
      trace();
      sctx.fillStyle = g;
      sctx.fill();

      sctx.shadowColor = 'transparent';
      sctx.strokeStyle = 'rgba(90,20,40,0.16)';
      sctx.lineWidth = 0.8 * dpr;
      sctx.beginPath();
      sctx.moveTo(0, -L * 0.34);
      sctx.lineTo(0, L * 0.4);
      sctx.stroke();

      sctx.strokeStyle = 'rgba(120,40,60,0.12)';
      sctx.lineWidth = 0.7 * dpr;
      trace();
      sctx.stroke();

      if (shade > 0) {
        sctx.fillStyle = `rgba(60,10,25,${shade})`;
        trace();
        sctx.fill();
      }
    };

    const makeSprite = (kind: Kind, back: boolean): HTMLCanvasElement => {
      const off = document.createElement('canvas');
      off.width = SPRITE_RES;
      off.height = SPRITE_RES;
      const sctx = off.getContext('2d');
      if (!sctx) return off;

      const cx = SPRITE_RES / 2;
      const cy = SPRITE_RES / 2;
      const baseSize = SPRITE_RES - PAD * 2;
      const shade = back ? 0.2 : 0;

      sctx.save();
      sctx.translate(cx, cy);
      sctx.shadowColor = 'rgba(60,20,20,0.22)';
      sctx.shadowBlur = 4 * dpr;
      sctx.shadowOffsetY = 2 * dpr;

      if (kind === 'head') {
        for (let ring = 0; ring < 2; ring++) {
          const n = ring === 0 ? 13 : 9;
          for (let i = 0; i < n; i++) {
            sctx.save();
            sctx.rotate((i / n) * Math.PI * 2 + ring * 0.25);
            sctx.translate(0, -baseSize * (ring === 0 ? 0.28 : 0.17));
            drawPetalOn(
              sctx,
              ring === 0 ? '#FFC24A' : '#FFD369',
              ring === 0 ? '#E8760A' : '#F09A1C',
              baseSize * (ring === 0 ? 0.62 : 0.46),
              baseSize * 0.2,
              false,
              shade,
            );
            sctx.restore();
          }
        }
        sctx.shadowColor = 'transparent';
        sctx.fillStyle = '#B85A06';
        sctx.beginPath();
        sctx.arc(0, 0, baseSize * 0.1, 0, Math.PI * 2);
        sctx.fill();
      } else {
        const [c1, c2] = PALETTE[kind];
        const rosey = kind === 'rose' || kind === 'deepRose';
        const wFactor = rosey ? 0.78 : kind === 'jasmine' ? 0.5 : 0.46;
        drawPetalOn(sctx, c1, c2, baseSize, baseSize * wFactor, rosey, shade);
      }
      sctx.restore();
      return off;
    };

    const sprites: Record<Kind, { front: HTMLCanvasElement; back: HTMLCanvasElement }> = {
      rose: { front: makeSprite('rose', false), back: makeSprite('rose', true) },
      deepRose: { front: makeSprite('deepRose', false), back: makeSprite('deepRose', true) },
      marigold: { front: makeSprite('marigold', false), back: makeSprite('marigold', true) },
      jasmine: { front: makeSprite('jasmine', false), back: makeSprite('jasmine', true) },
      head: { front: makeSprite('head', false), back: makeSprite('head', true) },
    };

    const SPRITE_SCALE = SPRITE_RES / (SPRITE_RES - PAD * 2);

    interface Petal {
      kind: Kind;
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      spin: number;
      spinV: number;
      flip: number;
      flipV: number;
      swayPhase: number;
      swayFreq: number;
      swayAmp: number;
      fall: number;
      drag: number;
      age: number;
      life: number;
    }

    const petals: Petal[] = [];
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const pickKind = (): Kind => {
      const r = Math.random();
      if (r < 0.34) return 'rose';
      if (r < 0.52) return 'deepRose';
      if (r < 0.8) return 'marigold';
      if (r < 0.95) return 'jasmine';
      return 'head';
    };

    const makePetal = (x: number, y: number, vx: number, vy: number): Petal => {
      const kind = pickKind();
      const heavy = kind === 'head';
      return {
        kind,
        x,
        y,
        vx,
        vy,
        size: (heavy ? rnd(26, 34) : kind === 'jasmine' ? rnd(10, 15) : rnd(15, 25)) * unit,
        spin: rnd(0, Math.PI * 2),
        spinV: rnd(-1.6, 1.6),
        flip: rnd(0, Math.PI * 2),
        flipV: rnd(3.6, 7.5),
        swayPhase: rnd(0, Math.PI * 2),
        swayFreq: rnd(1.8, 3.4),
        swayAmp: rnd(35, 95),
        fall: heavy ? rnd(230, 300) : rnd(125, 210),
        drag: heavy ? rnd(1.6, 2.2) : rnd(2.3, 3.6),
        age: 0,
        life: rnd(3.4, 4.8),
      };
    };

    const burst = (ox: number, oy: number, dir: -1 | 0 | 1, count: number) => {
      for (let i = 0; i < count; i++) {
        const base = dir === 1 ? -Math.PI / 3 : dir === -1 ? (-2 * Math.PI) / 3 : -Math.PI / 2;
        const spread = dir === 0 ? 1.5 : 0.95;
        const ang = base + (Math.random() - 0.5) * spread;
        const sp = rnd(520, 1250) * unit;
        petals.push(makePetal(ox, oy, Math.cos(ang) * sp, Math.sin(ang) * sp));
      }
    };

    burst(width * 0.18, height * 0.74, 1, 30);
    burst(width * 0.82, height * 0.74, -1, 30);
    burst(width * 0.5, height * 0.68, 0, 24);

    const SHOWER_MS = 1900;
    let showerCarry = 0;

    let rafId = 0;
    let last = performance.now();
    const start = last;

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);

      if (now - start < SHOWER_MS) {
        showerCarry += dt * 14;
        while (showerCarry >= 1) {
          showerCarry -= 1;
          petals.push(makePetal(rnd(0, width), -20, rnd(-40, 40), rnd(120, 220)));
        }
      }

      let alive = false;
      for (const p of petals) {
        if (p.age >= p.life || p.y > height + 50) continue;
        alive = true;
        p.age += dt;

        const targetVx = Math.sin(p.age * p.swayFreq + p.swayPhase) * p.swayAmp;
        const targetVy = p.fall * (0.75 + 0.35 * Math.abs(Math.cos(p.flip)));
        const k = 1 - Math.exp(-p.drag * dt);
        p.vx += (targetVx - p.vx) * k;
        p.vy += (targetVy - p.vy) * k;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.spin += (p.spinV + p.vx * 0.004) * dt;
        p.flip += p.flipV * dt;

        const face = Math.cos(p.flip);
        const squash = Math.max(0.12, Math.abs(face));
        const fadeOut = Math.min(1, (p.life - p.age) / 1.1);
        const fadeIn = Math.min(1, p.age / 0.12);
        const drawSize = p.size * SPRITE_SCALE;
        const half = drawSize * 0.5;
        const sprite = face < 0 ? sprites[p.kind].back : sprites[p.kind].front;

        ctx.save();
        ctx.globalAlpha = Math.max(0, fadeOut) * fadeIn;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.spin);
        ctx.scale(1, squash);
        ctx.drawImage(sprite, -half, -half, drawSize, drawSize);
        ctx.restore();
      }

      if (alive || now - start < SHOWER_MS) {
        rafId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-30 will-change-transform"
    />
  );
}

/** The pink lotus from the centre of the scroll divider, shown on each plaque until the date is revealed */
function HiddenDateLotus() {
  return (
    <motion.img
      src={ASSETS.plaqueLotus}
      alt=""
      draggable={false}
      className="h-[64px] w-auto select-none"
      style={{
        // soften the cut ends of the vine on either side of the flower
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)',
        maskImage: 'linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%)',
      }}
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

function ScallopedPlaque({ items, spinning, revealed, duration, label }: SlotReelProps) {
  const rowHeight = 68;
  const targetOffset = -((items.length - 1) * rowHeight);

  return (
    <div className="relative flex flex-col items-center">
      {/* Ornate Cream Scalloped Top Label Badge overlapping plaque top edge */}
      <div className="relative z-20 -mb-4 sm:-mb-5 flex items-center justify-center w-[104px] h-[34px] sm:w-[120px] sm:h-[38px]">
        <svg viewBox="0 0 130 42" className="absolute inset-0 w-full h-full drop-shadow-sm" aria-hidden="true">
          <path
            d="M18,6 C30,6 34,2 48,2 L82,2 C96,2 100,6 112,6 C122,6 127,13 127,21 C127,29 122,36 112,36 C100,36 96,40 82,40 L48,40 C34,40 30,36 18,36 C8,36 3,29 3,21 C3,13 8,6 18,6 Z"
            fill="#F5E5CE"
            stroke="#B9873D"
            strokeWidth="1.5"
          />
          <path
            d="M20,9 C31,9 35,5 48,5 L82,5 C95,5 99,9 110,9 C118,9 123,14 123,21 C123,28 118,33 110,33 C99,33 95,37 82,37 L48,37 C35,37 31,33 20,33 C12,33 7,28 7,21 C7,14 12,9 20,9 Z"
            fill="none"
            stroke="#822938"
            strokeOpacity="0.35"
            strokeWidth="0.8"
          />
        </svg>
        <span className="relative z-10 font-serif font-bold text-[11px] sm:text-xs tracking-[0.22em] text-[#5C1726] uppercase">
          {label}
        </span>
      </div>

      {/* Mughal Scalloped Maroon Cartouche */}
      <div className="relative w-[156px] h-[112px] sm:w-[200px] sm:h-[138px] flex items-center justify-center transform-gpu">
        <svg
          viewBox="0 0 210 144"
          className="absolute inset-0 w-full h-full drop-shadow-[0_12px_24px_rgba(77,8,33,0.28)] transform-gpu"
          aria-hidden="true"
        >
          {/* Outer Scalloped Maroon Body */}
          <path
            d="M36,16 C56,16 68,6 105,6 C142,6 154,16 174,16 C192,16 202,32 202,52 C202,60 206,66 206,72 C206,78 202,84 202,92 C202,112 192,128 174,128 C154,128 142,138 105,138 C68,138 56,128 36,128 C18,128 8,112 8,92 C8,84 4,78 4,72 C4,66 8,60 8,52 C8,32 18,16 36,16 Z"
            fill="#680425"
            stroke="#FAF0E2"
            strokeWidth="2.4"
          />
          {/* Crisp Antique Gold Inner Frame */}
          <path
            d="M38,20 C57,20 69,11 105,11 C141,11 153,20 172,20 C188,20 197,34 197,53 C197,60 201,66 201,72 C201,78 197,84 197,91 C197,110 188,124 172,124 C153,124 141,133 105,133 C69,133 57,124 38,124 C22,124 13,110 13,91 C13,84 9,78 9,72 C9,66 13,60 13,53 C13,34 22,20 38,20 Z"
            fill="none"
            stroke="#D6A347"
            strokeWidth="1.5"
          />
        </svg>

        {/* Slot Machine Reel Window */}
        <div className="relative z-10 h-[68px] w-[124px] sm:w-[152px] overflow-hidden flex items-start justify-center mt-1">
          {/* While the date is hidden, a lotus rests in the window; it fades away as the reel spins */}
          <AnimatePresence>
            {!spinning && !revealed && (
              <motion.div
                key="hidden-flower"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7, rotate: 20 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex items-center justify-center"
                aria-hidden="true"
              >
                <HiddenDateLotus />
              </motion.div>
            )}
          </AnimatePresence>
          {(spinning || revealed) && (
            <motion.div
              initial={{ y: 0 }}
              animate={{ y: targetOffset }}
              transition={{
                duration,
                ease: [0.18, 0.88, 0.24, 1.04],
              }}
              style={{ willChange: 'transform' }}
              className="flex flex-col items-center w-full"
            >
              {items.map((val, idx) => (
                <div
                  key={`${val}-${idx}`}
                  style={{ height: `${rowHeight}px` }}
                  className="flex items-center justify-center w-full font-serif font-bold text-3xl sm:text-[42px] text-[#FAF0E2] tracking-wider tabular-nums select-none"
                >
                  {val}
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}


export function SaveTheDateReveal() {
  const [phase, setPhase] = useState<'idle' | 'spinning' | 'revealed'>('idle');
  const reducedMotion = useReducedMotion() ?? false;
  const { t, lang } = useLang();
  const reels = DATE_REELS[lang];

  const handleReveal = () => {
    if (phase !== 'idle') return;
    setPhase('spinning');
    window.setTimeout(() => {
      setPhase('revealed');
    }, 2050);
  };

  return (
    <section className="royal-type relative w-full py-10 sm:py-14 px-4 flex flex-col items-center justify-center overflow-hidden">
      {/* Party Popper Confetti Effect on Reveal */}
      <PartyPopperConfetti active={phase === 'revealed'} />

      {/* Top Symmetrical Maroon Lotus & Buds Crest */}
      <div className="mb-3 sm:mb-4 relative z-0 flex justify-center">
        <MaroonLotusCrest />
      </div>

      {/* Main Row: Flanking Elephants slightly overlapping outer Date/Year Cartouches */}
      <div className="relative z-10 w-full max-w-[1040px] mx-auto flex flex-col lg:flex-row items-center lg:items-end justify-center">
        {/* Left Ceremonial Elephant (facing right) */}
        <div className="hidden lg:block shrink-0 -mr-10 xl:-mr-12 -mb-5 relative z-20">
          <RoyalElephantCutout
            alt="Left royal elephant"
            className="w-80 xl:w-96 h-80 xl:h-96"
          />
        </div>

        {/* 3 Scalloped Date Cartouches */}
        <div className="relative z-10 flex flex-wrap sm:flex-nowrap items-center justify-center gap-4 sm:gap-6">
          <ScallopedPlaque
            label={t('dateLabel')}
            items={reels.date}
            spinning={phase === 'spinning'}
            revealed={phase === 'revealed'}
            duration={1.35}
          />
          <ScallopedPlaque
            label={t('monthLabel')}
            items={reels.month}
            spinning={phase === 'spinning'}
            revealed={phase === 'revealed'}
            duration={1.68}
          />
          <ScallopedPlaque
            label={t('yearLabel')}
            items={reels.year}
            spinning={phase === 'spinning'}
            revealed={phase === 'revealed'}
            duration={1.98}
          />
        </div>

        {/* Right Ceremonial Elephant (facing left) */}
        <div className="hidden lg:block shrink-0 -ml-10 xl:-ml-12 -mb-5 relative z-20">
          <RoyalElephantCutout
            flip
            alt="Right royal elephant"
            className="w-80 xl:w-96 h-80 xl:h-96"
          />
        </div>

        {/* Mobile/Tablet Paired Elephants */}
        <div className="flex lg:hidden items-center justify-center gap-8 mt-4">
          <RoyalElephantCutout alt="Left royal elephant" className="w-44 h-44 sm:w-72 sm:h-72" />
          <RoyalElephantCutout flip alt="Right royal elephant" className="w-44 h-44 sm:w-72 sm:h-72" />
        </div>
      </div>

      {/* Scalloped Maroon Cartouche "Reveal the Date" Button -> Calligraphic Save the Date */}
      <div className="mt-8 sm:mt-10 min-h-[60px] flex items-center justify-center relative z-20">
        <AnimatePresence mode="wait">
          {phase === 'idle' && (
            <motion.button
              key="reveal-btn"
              type="button"
              onClick={handleReveal}
              initial={{ opacity: 0, scale: 0.9, y: 0 }}
              animate={
                reducedMotion
                  ? { opacity: 1, scale: 1, y: 0 }
                  : { opacity: 1, scale: [1, 1.035, 1], y: [0, -4, 0] }
              }
              // exit needs its own one-shot transition: the looping scale/y above would never finish
              exit={{ opacity: 0, scale: 0.92, y: 0, transition: { duration: 0.25 } }}
              transition={
                reducedMotion
                  ? { duration: 0.25 }
                  : {
                      opacity: { duration: 0.4 },
                      scale: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                      y: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
                    }
              }
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="cursor-pointer group relative w-[240px] h-[54px] sm:w-[272px] sm:h-[58px] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#680425]"
            >
              {/* Breathing golden glow behind the button */}
              {!reducedMotion && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-6 -inset-y-5 rounded-full"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(240,190,90,0.48) 0%, rgba(214,163,71,0.18) 45%, transparent 72%)',
                    willChange: 'transform, opacity',
                  }}
                  animate={{ opacity: [0.35, 0.95, 0.35], scale: [0.94, 1.08, 0.94] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}

              <svg
                viewBox="0 0 280 62"
                className="absolute inset-0 w-full h-full drop-shadow-[0_10px_20px_rgba(77,8,33,0.34)]"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="revealBtnClip">
                    <path d="M26,8 C40,8 48,2 64,2 L216,2 C232,2 240,8 254,8 C264,8 272,18 272,26 C272,29 276,31 276,31 C276,31 272,33 272,36 C272,44 264,54 254,54 C240,54 232,60 216,60 L64,60 C48,60 40,54 26,54 C16,54 8,44 8,36 C8,33 4,31 4,31 C4,31 8,29 8,26 C8,18 16,8 26,8 Z" />
                  </clipPath>
                  <linearGradient id="revealBtnSheen" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#FFF3CF" stopOpacity="0" />
                    <stop offset="0.5" stopColor="#FFF3CF" stopOpacity="0.55" />
                    <stop offset="1" stopColor="#FFF3CF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M26,8 C40,8 48,2 64,2 L216,2 C232,2 240,8 254,8 C264,8 272,18 272,26 C272,29 276,31 276,31 C276,31 272,33 272,36 C272,44 264,54 254,54 C240,54 232,60 216,60 L64,60 C48,60 40,54 26,54 C16,54 8,44 8,36 C8,33 4,31 4,31 C4,31 8,29 8,26 C8,18 16,8 26,8 Z"
                  fill="#680425"
                  stroke="#C9963E"
                  strokeWidth="1.8"
                />
                <path
                  d="M28,11 C41,11 49,6 64,6 L216,6 C231,6 239,11 252,11 C260,11 268,20 268,27 C268,29 271,31 271,31 C271,31 268,33 268,35 C268,42 260,51 252,51 C239,51 231,56 216,56 L64,56 C49,56 41,51 28,51 C20,51 12,42 12,35 C12,33 9,31 9,31 C9,31 12,29 12,27 C12,20 20,11 28,11 Z"
                  fill="none"
                  stroke="#F4D392"
                  strokeOpacity="0.35"
                  strokeWidth="0.9"
                />
                {/* Light sweeping across the cartouche like polished metal catching the sun */}
                {!reducedMotion && (
                  <g clipPath="url(#revealBtnClip)">
                    <motion.rect
                      y="-10"
                      width="70"
                      height="82"
                      fill="url(#revealBtnSheen)"
                      transform="skewX(-20)"
                      initial={{ x: -110 }}
                      animate={{ x: [-110, 330] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.9, ease: 'easeInOut' }}
                    />
                  </g>
                )}
              </svg>

              {/* Twinkling sparkles at the tips */}
              {!reducedMotion &&
                [
                  { left: '-4%', top: '6%', delay: 0 },
                  { left: '99%', top: '58%', delay: 0.9 },
                  { left: '12%', top: '96%', delay: 1.6 },
                ].map((sp, i) => (
                  <motion.svg
                    key={i}
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                    className="pointer-events-none absolute w-3.5 h-3.5 sm:w-4 sm:h-4"
                    style={{ left: sp.left, top: sp.top }}
                    animate={{ scale: [0, 1, 0], opacity: [0, 1, 0], rotate: [0, 45, 90] }}
                    transition={{ duration: 1.8, delay: sp.delay, repeat: Infinity, repeatDelay: 0.8, ease: 'easeInOut' }}
                  >
                    <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" fill="#F3CF7A" />
                  </motion.svg>
                ))}

              <span className="relative z-10 font-serif font-bold text-lg sm:text-xl text-[#F5D69B] group-hover:text-[#FFF0CE] tracking-wide whitespace-nowrap">
                {t('revealDate')}
              </span>
            </motion.button>
          )}

          {phase === 'spinning' && (
            <motion.div
              key="spinning-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              className="font-serif italic font-semibold text-xl text-[#6A2E28]"
            >
              {t('revealing')}
            </motion.div>
          )}

          {phase === 'revealed' && (
            <motion.p
              key="save-the-date"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif italic font-bold text-3xl sm:text-4xl text-[#521824] tracking-wide"
            >
              {t('saveTheDate')}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
