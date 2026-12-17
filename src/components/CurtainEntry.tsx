import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSETS } from '../constants/assets';
import { useLang } from '../i18n';
import { RoyalElephantCutout } from './RoyalOrnaments';

interface CurtainEntryProps {
  imagesReady: boolean;
  onOpenStart: () => void;
  onOpenComplete: () => void;
}

// Pleated-velvet look for the cover doors (folds, sheen and a darker hem + gathered head)
// Gate-style opening: each door swings on its outer hinge, like heavy palace gates
const GATE_SECONDS = 2;
const GATE_EASE: [number, number, number, number] = [0.6, 0.02, 0.22, 1];
const GATE_ANGLE = 100; // doors swing outward, toward the visitor

const PLEAT_BACKGROUND = [
  'repeating-linear-gradient(90deg, rgba(20,0,8,0.46) 0px, rgba(20,0,8,0) 11px, rgba(255,214,200,0.13) 24px, rgba(20,0,8,0) 33px, rgba(20,0,8,0.46) 52px)',
  'repeating-linear-gradient(90deg, rgba(20,0,8,0.16) 0px, rgba(255,255,255,0.05) 14px, rgba(20,0,8,0.16) 31px)',
  'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 14%, rgba(0,0,0,0) 80%, rgba(0,0,0,0.38) 100%)',
].join(', ');

function CurtainFolds({ inner, opening }: { inner: 'left' | 'right'; opening: boolean }) {
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ backgroundImage: PLEAT_BACKGROUND }} />
      {/* The door darkens as it swings away from the light */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0.55 : 0 }}
        transition={{ duration: GATE_SECONDS, delay: opening ? 0.35 : 0, ease: GATE_EASE }}
        className="pointer-events-none absolute inset-0 z-20 bg-black"
      />
      {/* Brass hinge plates on the outer edge */}
      {[18, 50, 82].map((top) => (
        <div
          key={top}
          aria-hidden="true"
          className={`pointer-events-none absolute ${inner === 'right' ? 'left-0 rounded-r-sm' : 'right-0 rounded-l-sm'} w-3 sm:w-4 h-12 sm:h-16`}
          style={{
            top: `${top}%`,
            background: 'linear-gradient(180deg, #F3D58A 0%, #B98A35 50%, #6E4510 100%)',
            boxShadow: '0 2px 6px rgba(0,0,0,0.5)',
          }}
        />
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 w-1/3"
        style={{
          [inner]: 0,
          background: `linear-gradient(${inner === 'right' ? 90 : 270}deg, rgba(255,200,190,0) 0%, rgba(255,200,190,0.09) 100%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-4 sm:h-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 100%, rgba(255,214,150,0.5) 0, rgba(255,214,150,0) 55%), linear-gradient(180deg, rgba(0,0,0,0.55), rgba(0,0,0,0))',
          backgroundSize: '26px 100%, 100% 100%',
        }}
      />
    </>
  );
}

const DEVANAGARI_FONT = "'Noto Serif Devanagari', 'Cormorant Garamond', serif";

export function CurtainEntry({ imagesReady, onOpenStart, onOpenComplete }: CurtainEntryProps) {
  const [opening, setOpening] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { t } = useLang();

  const handleTapToOpen = () => {
    if (opening || !imagesReady) return;
    setOpening(true);
    onOpenStart();
    window.setTimeout(() => {
      setDismissed(true);
      onOpenComplete();
    }, 2250);
  };

  if (dismissed) return null;

  return (
    <div
      style={{ perspective: '2200px', perspectiveOrigin: '50% 50%' }}
      className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden select-none"
      role="dialog"
      aria-label={t('coverLabel')}
    >
      {/* Left Royal Maroon Curtain Door */}
      <motion.div
        initial={{ rotateY: 0 }}
        animate={opening ? { rotateY: -GATE_ANGLE } : { rotateY: 0 }}
        transition={{ duration: GATE_SECONDS, delay: opening ? 0.35 : 0, ease: GATE_EASE }}
        style={{ transformOrigin: '0% 50%' }}
        className="absolute inset-y-0 left-0 w-1/2 [backface-visibility:hidden] bg-maroon-damask border-r border-[#8A5A2B]/40 shadow-[12px_0_32px_rgba(0,0,0,0.45)] flex flex-col justify-between py-8 sm:py-12 pl-2 sm:pl-6 pr-[84px] sm:pr-[155px] md:pr-[195px]"
      >
        <CurtainFolds inner="right" opening={opening} />
        {/* Top Hanging Floral Motif */}
        <div className="relative flex justify-center">
          <img src={ASSETS.curtainVine} alt="" aria-hidden="true" className="w-24 sm:w-36 md:w-44 h-auto select-none pointer-events-none drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]" />
        </div>

        {/* Bottom Facing Royal Elephant (centered in visible left panel) */}
        <div className="relative flex justify-center">
          <RoyalElephantCutout
            alt="Ceremonial elephant on left door"
            className="h-auto w-[clamp(5rem,calc(50vw-120px),8rem)] sm:w-[clamp(8rem,calc(50vw-175px),16rem)] md:w-[clamp(10rem,calc(50vw-200px),24rem)] drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
          />
        </div>
      </motion.div>

      {/* Right Royal Maroon Curtain Door */}
      <motion.div
        initial={{ rotateY: 0 }}
        animate={opening ? { rotateY: GATE_ANGLE } : { rotateY: 0 }}
        transition={{ duration: GATE_SECONDS, delay: opening ? 0.35 : 0, ease: GATE_EASE }}
        style={{ transformOrigin: '100% 50%' }}
        className="absolute inset-y-0 right-0 w-1/2 [backface-visibility:hidden] bg-maroon-damask border-l border-[#8A5A2B]/40 shadow-[-12px_0_32px_rgba(0,0,0,0.45)] flex flex-col justify-between py-8 sm:py-12 pr-2 sm:pr-6 pl-[84px] sm:pl-[155px] md:pl-[195px]"
      >
        <CurtainFolds inner="left" opening={opening} />
        {/* Top Hanging Floral Motif */}
        <div className="relative flex justify-center">
          <img src={ASSETS.curtainVine} alt="" aria-hidden="true" className="-scale-x-100 w-24 sm:w-36 md:w-44 h-auto select-none pointer-events-none drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]" />
        </div>

        {/* Bottom Facing Royal Elephant (centered in visible right panel) */}
        <div className="relative flex justify-center">
          <RoyalElephantCutout
            flip
            alt="Ceremonial elephant on right door"
            className="h-auto w-[clamp(5rem,calc(50vw-120px),8rem)] sm:w-[clamp(8rem,calc(50vw-175px),16rem)] md:w-[clamp(10rem,calc(50vw-200px),24rem)] drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
          />
        </div>
      </motion.div>

      {/* Gold curtain rod across the top (part of the look; leaves with the doors) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={opening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.9, delay: opening ? 0.35 : 0, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none absolute top-0 inset-x-0 z-[5] h-2.5 sm:h-3.5"
        style={{
          background: 'linear-gradient(180deg, #F3D58A 0%, #C9963E 45%, #7A4D10 100%)',
          boxShadow: '0 4px 10px rgba(0,0,0,0.5)',
        }}
      />

      {/* Center Vertical Cream Parchment Ribbon */}
      <AnimatePresence>
        {!opening && (
          <motion.div
            key="center-ribbon"
            initial={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0.72 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 h-full w-[216px] sm:w-[290px] md:w-[340px] bg-parchment-damask shadow-[0_0_50px_rgba(0,0,0,0.55)] flex flex-col items-center justify-center px-5 sm:px-6 text-center"
          >
            {/* Left & Right ornate gold-maroon vertical border strips */}
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-3 border-r border-[#C9963E]/60"
              style={{
                background: 'linear-gradient(180deg, #B57F2D, #E8C57B, #9A671F)',
                maskImage: 'repeating-linear-gradient(to bottom, #000 0px, #000 6px, transparent 6px, transparent 10px)',
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-3 border-l border-[#C9963E]/60"
              style={{
                background: 'linear-gradient(180deg, #B57F2D, #E8C57B, #9A671F)',
                maskImage: 'repeating-linear-gradient(to bottom, #000 0px, #000 6px, transparent 6px, transparent 10px)',
              }}
            />
            <div className="absolute inset-y-0 left-3.5 w-[1px] bg-[#6D1230]/25" aria-hidden="true" />
            <div className="absolute inset-y-0 right-3.5 w-[1px] bg-[#6D1230]/25" aria-hidden="true" />

            <div className="flex flex-col items-center max-w-[300px]">
              <img
                src={ASSETS.ganeshCard}
                alt="Lord Ganesha"
                draggable={false}
                className="block w-[210px] sm:w-[260px] md:w-[300px] h-auto mb-3 select-none pointer-events-none mix-blend-multiply"
                style={{
                  // fade only the outer edge so the printed backdrop melts into the cream card
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage:
                    'linear-gradient(to right, transparent 0%, #000 14%, #000 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%)',
                  maskComposite: 'intersect',
                }}
              />

              {/* No letter-spacing here: it pulls Devanagari marks (like the visarga in नमः) away from their letters */}
              <p
                lang="sa"
                style={{ fontFamily: DEVANAGARI_FONT }}
                className="text-lg sm:text-xl font-medium tracking-normal text-[#6A2E28] mb-2 whitespace-nowrap"
              >
                श्री गणेशाय नमः ॥
              </p>

              {/* Vakratunda Mahakaya shloka */}
              <p
                lang="sa"
                style={{ fontFamily: DEVANAGARI_FONT }}
                className="text-[12.5px] sm:text-[14px] leading-[1.75] text-[#7A3B30] text-center mb-5"
              >
                वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।
                <br />
                निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
              </p>

              <p className="font-serif italic text-[17px] sm:text-[19px] leading-[1.45] text-[#6B3E2E] mb-7">
                {t('inviteLine1')}
                <br />
                {t('inviteLine2')}
                <br />
                {t('inviteLine3')}
                <br />
                {t('inviteLine4')}
              </p>

              <button
                type="button"
                onClick={handleTapToOpen}
                disabled={!imagesReady}
                aria-busy={!imagesReady}
                className={`inline-flex items-center justify-center gap-2 bg-[#6D1230] text-[#F9EAD6] font-sans text-sm font-medium tracking-wide px-7 py-2.5 rounded-full shadow-[0_6px_18px_rgba(77,8,33,0.35)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1230] whitespace-nowrap shrink-0 ${
                  imagesReady
                    ? 'cursor-pointer hover:bg-[#570C25] hover:scale-[1.03] active:scale-[0.97]'
                    : 'cursor-wait opacity-85'
                }`}
              >
                {!imagesReady && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{imagesReady ? t('tapToOpen') : t('loadingCard')}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
