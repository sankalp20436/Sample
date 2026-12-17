import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ImagePlus } from 'lucide-react';
import { ASSETS, STORY_FRAMES, type StoryFrameItem } from '../constants/assets';
import { TransparentCreamArtwork } from './RoyalOrnaments';
import { useLang } from '../i18n';

function TopLotusBranchDivider() {
  return (
    <div className="w-full flex justify-center px-4 py-2 select-none pointer-events-none">
      <TransparentCreamArtwork
        src={ASSETS.fountainFloralDivider}
        alt="Painted lotus and rose floral divider"
        tolerance={30}
        className="w-full max-w-[760px] h-auto"
      />
    </div>
  );
}

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function HangingFrameCard({
  item,
  customPhoto,
  onUploadPhoto,
  swipeVelocity,
  reducedMotion,
}: {
  item: StoryFrameItem;
  customPhoto?: string;
  onUploadPhoto: (id: string, url: string) => void;
  /** Horizontal velocity (px/s) caused by the visitor's swipe; 0 when idle */
  swipeVelocity: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { t } = useLang();
  const quote = item.quote;
  const isLandscape = item.orientation === 'landscape';
  const cardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(cardRef, { once: true, margin: '0px 0px -10% 0px' });

  // Pendulum swing: a swipe pushes the frame sideways, then a lightly damped spring
  // lets it swing past centre a few times and settle. Each frame has its own
  // stiffness/damping so the row never swings in lockstep.
  const stiffness = 38 + (item.swayDelay % 1.7) * 14;
  const damping = 3.2 + (item.swayDelay % 1.3) * 1.2;
  const swingTarget = useTransform(swipeVelocity, (v) => (reducedMotion ? 0 : clamp(-v * 0.011, -17, 17)));
  const swing = useSpring(swingTarget, { stiffness, damping, mass: 1 });

  // Entrance: frames drop in tilted and swing to rest
  const entrance = useSpring(reducedMotion ? 0 : 16 * (item.tiltDeg < 0 ? -1 : 1), {
    stiffness: 30,
    damping: 2.6,
    mass: 1,
  });
  useEffect(() => {
    if (!inView) return;
    const id = window.setTimeout(() => entrance.set(0), 120 + item.swayDelay * 220);
    return () => window.clearTimeout(id);
  }, [inView, entrance, item.swayDelay]);

  const rotate = useTransform([swing, entrance], ([sw, en]: number[]) => item.tiltDeg + sw + en);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onUploadPhoto(item.id, url);
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative flex flex-col items-center shrink-0 pt-14 sm:pt-16"
      style={{ rotate, originX: 0.5, originY: 0 }}
    >
      {/* Golden Eyelet Pin anchored directly on the horizontal crimson cord */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-4 h-4 rounded-full bg-gradient-to-br from-[#FCE8A6] via-[#D49D3F] to-[#865812] shadow-md border border-[#FFF4CE]"
      />

      {/* Triangular Crimson Dotted Hanging Threads */}
      <svg
        viewBox="0 0 220 68"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[210px] sm:w-[250px] h-14 sm:h-16 pointer-events-none z-10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="110" y1="0" x2="22" y2="68" stroke="#9B1B3D" strokeWidth="1.6" strokeDasharray="3 1.5" />
        <line x1="110" y1="0" x2="198" y2="68" stroke="#9B1B3D" strokeWidth="1.6" strokeDasharray="3 1.5" />
      </svg>

      {/* Swaying Picture Frame */}
      <div
        className="relative bg-[#6D0F2B] p-2.5 sm:p-3 rounded-[2px] shadow-[0_20px_38px_rgba(45,8,20,0.3)] border border-[#420616] [backface-visibility:hidden]"
      >
        {/* Inner Gold Bevel Line + Warm Mat */}
        <div className="border border-[#DFB975]/75 bg-[#EBD7BD] p-3 sm:p-4">
          {item.type === 'photo' ? (
            item.image ? (
              <div
                className={`relative bg-[#DFC8AA] border border-[#C6AB89] shadow-[inset_0_2px_8px_rgba(74,20,36,0.12)] overflow-hidden ${
                  isLandscape
                    ? 'w-[280px] h-[200px] sm:w-[345px] sm:h-[245px]'
                    : 'w-[215px] h-[280px] sm:w-[255px] sm:h-[330px]'
                }`}
              >
                <img
                  src={item.image}
                  alt={t('coupleMemory')}
                  draggable={false}
                  decoding="sync"
                  style={
                    item.imageScale
                      ? {
                          transform: `scale(${item.imageScale})`,
                          transformOrigin: item.imageOrigin || '50% 50%',
                        }
                      : undefined
                  }
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </div>
            ) : (
              <div
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    inputRef.current?.click();
                  }
                }}
                role="button"
                tabIndex={0}
                title={t('addPhotoHint')}
                className={`group relative cursor-pointer bg-[#DFC8AA] border border-[#C6AB89] shadow-[inset_0_2px_8px_rgba(74,20,36,0.12)] flex flex-col items-center justify-center overflow-hidden transition-colors hover:border-[#6D1230] ${
                  isLandscape
                    ? 'w-[280px] h-[200px] sm:w-[345px] sm:h-[245px]'
                    : 'w-[215px] h-[280px] sm:w-[255px] sm:h-[330px]'
                }`}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />

                {customPhoto ? (
                  <img
                    src={customPhoto}
                    alt={t('coupleMemory')}
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
                    <span className="font-serif italic text-base sm:text-lg text-[#6C4B3B]/80">
                      {t('yourPhotoHere')}
                    </span>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-[#6D1230]/65 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ImagePlus className="w-3.5 h-3.5" />
                      {t('addPhoto')}
                    </span>
                  </div>
                )}
              </div>
            )
          ) : (
            /* Quote Card Frame */
            <div
              className={`bg-[#E7D1B5] border border-[#C6AB89] shadow-[inset_0_2px_8px_rgba(74,20,36,0.1)] flex items-center justify-center p-6 sm:p-8 text-center ${
                isLandscape
                  ? 'w-[280px] h-[200px] sm:w-[345px] sm:h-[245px]'
                  : 'w-[215px] h-[280px] sm:w-[255px] sm:h-[330px]'
              }`}
            >
              <p className="font-serif italic text-lg sm:text-[21px] leading-[1.45] text-[#4E1924]">
                {quote}
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

const AUTO_DRIFT_SECONDS = 60; // time for the strip to travel one full set of frames
const FLING_FRICTION = 2.6; // higher = momentum dies faster
const DRAG_THRESHOLD = 6; // px before a press counts as a swipe (so taps still open the photo picker)

export function HangingStoryGallery() {
  const [photos, setPhotos] = useState<Record<string, string>>({});
  const reducedMotion = useReducedMotion() ?? false;
  const { t } = useLang();

  const handleUploadPhoto = (id: string, url: string) => {
    const target = STORY_FRAMES.find((frame) => frame.id === id);
    if (target?.image) return;
    setPhotos((prev) => ({ ...prev, [id]: url }));
  };

  // Duplicate frames so the strip can wrap around seamlessly
  const loopedFrames = [...STORY_FRAMES, ...STORY_FRAMES];

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const swipeVelocity = useMotionValue(0); // drives the frames' swing
  const halfWidth = useRef(0);
  const state = useRef({
    dragging: false,
    moved: 0,
    pointerId: -1,
    lastX: 0,
    lastT: 0,
    velocity: 0, // px/s from swiping / fling momentum
    hovering: false,
  });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      halfWidth.current = el.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const wrap = (value: number) => {
    const half = halfWidth.current;
    if (!half) return value;
    let v = value % half;
    if (v > 0) v -= half;
    return v;
  };

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 50) / 1000;
    const st = state.current;
    let next = x.get();

    if (st.dragging) {
      // finger held still: velocity bleeds away quickly so the frames start swinging back
      st.velocity *= Math.exp(-dt * 9);
    } else {
      if (Math.abs(st.velocity) > 4) {
        next += st.velocity * dt;
        st.velocity *= Math.exp(-dt * FLING_FRICTION);
      } else {
        st.velocity = 0;
        if (!reducedMotion && !st.hovering && halfWidth.current) {
          next -= (halfWidth.current / AUTO_DRIFT_SECONDS) * dt;
        }
      }
    }
    x.set(wrap(next));
    swipeVelocity.set(st.velocity);
  });

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const st = state.current;
    st.dragging = true;
    st.moved = 0;
    st.pointerId = e.pointerId;
    st.lastX = e.clientX;
    st.lastT = performance.now();
    st.velocity = 0;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const st = state.current;
    if (!st.dragging || e.pointerId !== st.pointerId) return;
    const now = performance.now();
    const dx = e.clientX - st.lastX;
    const dt = Math.max(1, now - st.lastT) / 1000;
    st.moved += Math.abs(dx);
    if (st.moved > DRAG_THRESHOLD && !containerRef.current?.hasPointerCapture(e.pointerId)) {
      containerRef.current?.setPointerCapture(e.pointerId);
    }
    if (st.moved > DRAG_THRESHOLD) {
      x.set(wrap(x.get() + dx));
      // smoothed pointer velocity, clamped so a flick can't spin the strip wildly
      st.velocity = clamp(st.velocity * 0.6 + (dx / dt) * 0.4, -3200, 3200);
    }
    st.lastX = e.clientX;
    st.lastT = now;
  };

  const endDrag = (e: React.PointerEvent) => {
    const st = state.current;
    if (e.pointerId !== st.pointerId) return;
    st.dragging = false;
    st.pointerId = -1;
    if (containerRef.current?.hasPointerCapture(e.pointerId)) {
      containerRef.current.releasePointerCapture(e.pointerId);
    }
  };

  // A swipe must not also count as a tap on a frame (which opens the photo picker)
  const onClickCapture = (e: React.MouseEvent) => {
    if (state.current.moved > DRAG_THRESHOLD) {
      e.stopPropagation();
      e.preventDefault();
      state.current.moved = 0;
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') state.current.velocity = 1100;
    if (e.key === 'ArrowRight') state.current.velocity = -1100;
  };

  return (
    <section
      id="our-story"
      className="relative w-full bg-story-botanical py-10 sm:py-14 overflow-hidden"
      aria-label={t('storyGallery')}
    >
      {/* Top Floral Lotus Divider */}
      <TopLotusBranchDivider />

      {/* Swipeable Hanging Cord & Frames: drag to scroll, frames swing and settle */}
      <div
        ref={containerRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={t('swipeStory')}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') state.current.hovering = true;
        }}
        onPointerLeave={() => {
          state.current.hovering = false;
        }}
        onClickCapture={onClickCapture}
        style={{ touchAction: 'pan-y' }}
        className="relative w-full mt-8 sm:mt-10 pb-10 overflow-hidden cursor-grab active:cursor-grabbing select-none outline-none"
      >
        {/* Continuous Taut Crimson Cord across full viewport */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#5D0B25] via-[#8A173B] to-[#5D0B25] shadow-sm z-10"
        />

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max items-start gap-12 sm:gap-16 pr-12 sm:pr-16 will-change-transform"
        >
          {loopedFrames.map((item, idx) => (
            <HangingFrameCard
              key={`${item.id}-${idx}`}
              item={item}
              customPhoto={photos[item.id]}
              onUploadPhoto={handleUploadPhoto}
              swipeVelocity={swipeVelocity}
              reducedMotion={reducedMotion}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
