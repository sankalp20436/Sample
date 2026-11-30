import type { ReactNode } from 'react';
import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSETS, CEREMONIES, type CeremonyItem } from '../constants/assets';
import { localizeCeremony, useLang } from '../i18n';
import { TornPaperEdge } from './RoyalOrnaments';

interface CeremoniesSectionProps {
  onSelectVenue: (ceremony: CeremonyItem) => void;
}

/**
 * The cream Mughal ogee-arch card used for the ceremonies: gold outline, soft parchment gradient
 * and a fine inner border. Children are laid over the arch.
 */
export function MughalArchFrame({
  gradientId,
  contentClassName = 'px-6 pt-[21%] pb-5',
  children,
}: {
  gradientId: string;
  contentClassName?: string;
  children: ReactNode;
}) {
  return (
    <>
    {/* Continuous Single Mughal Ogee Arch Parchment Frame */}
    <div className="relative flex flex-col">
      {/* Top Ogee Arch SVG + Side/Bottom Frame Unified Look */}
      <svg
        viewBox="0 0 300 440"
        className="w-full h-auto block drop-shadow-[0_18px_36px_rgba(0,0,0,0.42)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`archGrad-${gradientId}`} cx="50%" cy="46%" r="65%">
            <stop offset="0%" stopColor="#FAF0DF" />
            <stop offset="68%" stopColor="#F4E2C8" />
            <stop offset="100%" stopColor="#DEC098" />
          </radialGradient>
        </defs>
        {/* Outer Arch Card Silhouette */}
        <path
          d="M4,436 L4,148 C4,104 44,92 84,64 C118,40 138,22 150,8 C162,22 182,40 216,64 C256,92 296,104 296,148 L296,436 Z"
          fill={`url(#archGrad-${gradientId})`}
          stroke="#C89342"
          strokeWidth="2.5"
        />
        {/* Inner Delicate Arch Border */}
        <path
          d="M11,429 L11,150 C11,110 49,98 88,70 C120,47 139,30 150,17 C161,30 180,47 212,70 C251,98 289,110 289,150 L289,429 Z"
          fill="none"
          stroke="#7C1D37"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
      </svg>

      {/* Content laid over the arch */}
        <div className={`absolute inset-0 flex flex-col ${contentClassName}`}>{children}</div>
      </div>
    </>
  );
}

function MughalArchCard({
  ceremony: source,
  index,
  onSelectVenue,
}: {
  ceremony: CeremonyItem;
  index: number;
  onSelectVenue: (ceremony: CeremonyItem) => void;
}) {
  const { lang, t } = useLang();
  // text in the chosen language; the map popup localises the original item itself
  const ceremony = localizeCeremony(source, lang);
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[295px] mx-auto"
    >
      <MughalArchFrame gradientId={source.id}>
          {/* Artwork: pre-cut transparent illustration, scaled to fill the free space above the
              title and centred in the wide part of the arch */}
          <div className="flex-1 min-h-0 flex items-center justify-center pb-3">
            <img
              src={ceremony.image}
              alt={`${ceremony.title} ${t('ceremonyArtAlt')}`}
              draggable={false}
              className="max-h-full max-w-[84%] w-auto h-auto object-contain select-none drop-shadow-[0_10px_8px_rgba(92,38,20,0.22)]"
            />
          </div>

          {/* Lower Typography + Venue + Date/Time */}
          <div className="w-full">
            <h3 className="font-serif text-[27px] sm:text-[29px] font-semibold text-[#3C0919] text-center leading-tight mb-3.5">
              {ceremony.title}
            </h3>

            {/* Venue & Rounded-Square Location Pin Row */}
            <div className="flex items-center justify-between gap-3">
              <div className="text-left font-sans text-[14px] font-medium leading-[1.35] text-[#3C0919]">
                <div>{ceremony.venue}</div>
                <div>{ceremony.city}</div>
              </div>

              <button
                type="button"
                onClick={() => onSelectVenue(source)}
                aria-label={`${t('viewVenueMap')} ${ceremony.title}, ${ceremony.venue} ${ceremony.city}`}
                className="cursor-pointer w-9 h-9 rounded-[9px] border-[1.5px] border-[#4B0C20] bg-[#FAF0DF]/60 text-[#4B0C20] hover:bg-[#4B0C20] hover:text-[#FAF0DF] flex items-center justify-center shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B0C20]"
              >
                <MapPin className="w-4 h-4 fill-current" />
              </button>
            </div>

            {/* Hairline Divider + Date & Time */}
            <div className="mt-3 pt-2.5 border-t border-[#7C1D37]/25 flex items-baseline justify-between gap-2 tabular-nums">
              <span className="font-sans text-[13px] font-medium text-[#3C0919] whitespace-nowrap">
                {ceremony.date}
              </span>
              <span className="font-sans text-[11.5px] font-medium text-[#5A2131] whitespace-nowrap">
                {ceremony.time}
              </span>
            </div>
          </div>
      </MughalArchFrame>
    </motion.article>
  );
}

function CeremonyLotusLineDivider({ className = 'my-10 sm:my-14 max-w-[760px]' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center mx-auto px-2 select-none pointer-events-none ${className}`} aria-hidden="true">
      <img src={ASSETS.ceremonyDivider} alt="" className="w-full h-auto" />
    </div>
  );
}

export function CeremoniesSection({ onSelectVenue }: CeremoniesSectionProps) {
  const { t } = useLang();
  const firstRow = CEREMONIES.slice(0, 2);
  const secondRow = CEREMONIES.slice(2);

  return (
    <section id="ceremonies" className="relative w-full bg-maroon-damask text-[#F9EAD6] overflow-hidden">
      {/* Top Ragged Paper Tear Edge */}
      <TornPaperEdge topColor="#F7F0E9" bottomColor="#4D0821" />

      {/* Top Left & Top Right Ornate Triangular Corner Brackets with Hanging Tassels */}
      <img
        src={ASSETS.ceremonyCornerLeft}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-5 left-0 z-10 w-36 sm:w-56 lg:w-72 h-auto"
      />
      <img
        src={ASSETS.ceremonyCornerRight}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-5 right-0 z-10 w-36 sm:w-56 lg:w-72 h-auto"
      />

      <div className="relative z-20 max-w-[980px] mx-auto px-4 sm:px-8 pt-9 pb-12 sm:pt-12 sm:pb-16">
        <h2 className="font-serif text-4xl sm:text-[44px] font-semibold text-center text-[#F2B57B] tracking-wide mb-7 sm:mb-9">
          {t('ceremonies')}
        </h2>

        {/* Row 1: Haldi, Mehendi & Sangeet */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:max-w-[640px] md:mx-auto gap-x-7 gap-y-4 lg:gap-x-8 items-end">
          {firstRow.map((ceremony, idx) => (
            <div key={ceremony.id}>
              <MughalArchCard ceremony={ceremony} index={idx} onSelectVenue={onSelectVenue} />
              {/* Single-column layout: a divider after every ceremony */}
              <CeremonyLotusLineDivider className="md:hidden mt-8 mb-1" />
            </div>
          ))}
        </div>

        {/* Gold & Lotus Horizontal Divider */}
        <CeremonyLotusLineDivider className="hidden md:flex my-9 lg:my-10 max-w-[560px]" />

        {/* Row 2: Vivaah, Vidaai */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:max-w-[640px] md:mx-auto gap-x-7 gap-y-4 lg:gap-x-8 items-end">
          {secondRow.map((ceremony, idx) => (
            <div key={ceremony.id}>
              <MughalArchCard ceremony={ceremony} index={idx + 2} onSelectVenue={onSelectVenue} />
              {idx < secondRow.length - 1 && (
                <CeremonyLotusLineDivider className="md:hidden mt-8 mb-1" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Ragged Paper Tear Edge */}
      <div className="rotate-180">
        <TornPaperEdge topColor="#F7F0E9" bottomColor="#4D0821" />
      </div>
    </section>
  );
}
