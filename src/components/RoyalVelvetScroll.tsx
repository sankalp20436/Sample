import { type ComponentProps, type ReactNode, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useTransform } from 'motion/react';
import { ASSETS } from '../constants/assets';
import { TransparentCreamArtwork } from './RoyalOrnaments';

interface RoyalVelvetScrollProps {
  children: ReactNode;
  delay?: number;
  enabled?: boolean;
}

function GoldRoller({ position, style }: { position: 'top' | 'bottom'; style?: ComponentProps<typeof motion.div>['style'] }) {
  return (
    <motion.div style={style} className="relative z-20 flex items-center justify-center w-full max-w-[740px] mx-auto select-none" aria-hidden="true">
      {/* Left End Finial */}
      <div className="flex items-center shrink-0">
        <div className="w-3.5 h-5 sm:w-4 sm:h-6 rounded-l-full scroll-finial-knob" />
        <div className="w-5 h-9 sm:w-7 sm:h-11 rounded-full scroll-finial-knob -ml-1 border-r border-[#7A4D10]/40" />
        <div className="w-2.5 h-6 sm:w-3 sm:h-7 rounded-sm scroll-finial-knob -ml-0.5" />
      </div>

      {/* Main Brass Cylinder Bar */}
      <div
        className={`flex-1 h-7 sm:h-9 scroll-roller-bar relative ${
          position === 'top' ? 'rounded-t-[3px]' : 'rounded-b-[3px]'
        }`}
      >
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-[#FCE9AF]/45" />
      </div>

      {/* Right End Finial */}
      <div className="flex items-center shrink-0">
        <div className="w-2.5 h-6 sm:w-3 sm:h-7 rounded-sm scroll-finial-knob -mr-0.5" />
        <div className="w-5 h-9 sm:w-7 sm:h-11 rounded-full scroll-finial-knob -mr-1 border-l border-[#7A4D10]/40" />
        <div className="w-3.5 h-5 sm:w-4 sm:h-6 rounded-r-full scroll-finial-knob" />
      </div>
    </motion.div>
  );
}

export function RoyalVelvetScroll({
  children,
  delay = 0,
  enabled = true,
}: RoyalVelvetScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [hasOpened, setHasOpened] = useState(false);
  const [sheetHeight, setSheetHeight] = useState(0);

  // 0 = fully rolled up, 1 = fully unrolled. The sheet always occupies its final
  // height in layout, so unrolling never pushes the page down; it just reveals
  // itself over the background.
  const progress = useMotionValue(0);
  const clipPath = useTransform(progress, (p) => `inset(0 0 ${(1 - p) * 100}% 0)`);
  const rollerY = useTransform(progress, (p) => -(1 - p) * sheetHeight);

  useEffect(() => {
    const el = sheetRef.current;
    if (!el) return;
    const update = () => setSheetHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Negative bottom margin ensures the scroll stays rolled up while near the bottom edge,
  // and unrolls only after the visitor actually scrolls down to reach this div.
  const isInView = useInView(containerRef, {
    once: false,
    margin: '0px 0px -42% 0px',
  });

  useEffect(() => {
    if (enabled && isInView && !hasOpened) {
      setHasOpened(true);
    }
  }, [enabled, isInView, hasOpened]);

  useEffect(() => {
    if (!hasOpened) return;
    const controls = animate(progress, 1, {
      duration: 1.15,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [hasOpened, delay, progress]);

  return (
    <div ref={containerRef} className="relative z-10 w-full max-w-[760px] mx-auto px-3 sm:px-6">
      {/* Top Anchored Gold Roller */}
      <GoldRoller position="top" />

      <div className="relative">
        {/* Background flower: sits in the reserved space and is covered as the scroll unrolls over it */}
        <div className="absolute inset-0 z-0 flex items-center justify-center py-3 pointer-events-none" aria-hidden="true">
          <img
            src={ASSETS.scrollBackdropFlower}
            alt=""
            className="h-full w-auto max-w-full object-contain"
          />
        </div>

      {/* Maroon Velvet Sheet: full height reserved, revealed top-to-bottom */}
      <motion.div
        ref={sheetRef}
        style={{ clipPath }}
        className="w-[90%] sm:w-[88%] max-w-[630px] mx-auto -my-1.5 relative z-10"
      >
        <div className="shadow-[0_22px_40px_rgba(45,8,20,0.34)]">
          <div className="relative bg-velvet-maroon text-[#F9EAD6] px-8 sm:px-14 py-10 sm:py-12 text-center border-x border-[#9F6F28]/40">
            {/* Left & Right Beaded Gold Inner Trim */}
            <div className="absolute inset-y-3 left-2.5 sm:left-3.5 w-1.5 velvet-scroll-trim opacity-85" aria-hidden="true" />
            <div className="absolute inset-y-3 right-2.5 sm:right-3.5 w-1.5 velvet-scroll-trim opacity-85" aria-hidden="true" />

            {/* Subtle Top & Bottom Roller Shadow */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/35 to-transparent" aria-hidden="true" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-black/35 to-transparent" aria-hidden="true" />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={hasOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.65, delay: hasOpened ? delay + 0.32 : 0 }}
              className="relative z-10"
            >
              {children}
              <div className="mt-7 flex justify-center">
                <TransparentCreamArtwork
                  src={ASSETS.scrollLotusDivider}
                  alt=""
                  tolerance={38}
                  className="w-full max-w-[420px] h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
      </div>

      {/* Bottom Moving Gold Roller: travels down over the background as the sheet unrolls */}
      <GoldRoller position="bottom" style={{ y: rollerY }} />
    </div>
  );
}
