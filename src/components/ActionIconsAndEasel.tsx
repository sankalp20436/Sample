import { MapPin } from 'lucide-react';
import { ASSETS, CEREMONIES, type CeremonyItem } from '../constants/assets';
import { localizeCeremony, useLang } from '../i18n';
import { MughalArchFrame } from './CeremoniesSection';
import { RoyalVelvetScroll } from './RoyalVelvetScroll';
import { DiyaTwinkleLights, FlyingTwilightBirds, type LightPoint } from './SceneAtmosphere';

const EASEL_LIGHTS: LightPoint[] = [
  { x: '8%', y: '52%', size: 32, duration: 2.3, delay: 0.2 },
  { x: '16%', y: '56%', size: 28, duration: 2.6, delay: 0.8 },
  { x: '84%', y: '56%', size: 28, duration: 2.4, delay: 0.5 },
  { x: '92%', y: '52%', size: 32, duration: 2.1, delay: 1.0 },
  { x: '29%', y: '86%', size: 38, duration: 2.2, delay: 0.3 },
  { x: '71%', y: '86%', size: 38, duration: 2.5, delay: 0.7 },
];

const EASEL_BIRDS = [
  { id: 1, startX: '-6%', endX: '106%', top: '14%', arcY: -14, size: 17, duration: 24, delay: 1, flapDuration: 0.6, opacity: 0.45 },
  { id: 2, startX: '106%', endX: '-8%', top: '18%', arcY: -12, size: 14, duration: 27, delay: 5, flapDuration: 0.54, opacity: 0.38 },
];

interface ActionIconsAndEaselProps {
  onOpenVenue: (ceremony: CeremonyItem) => void;
}

interface VenueGroup {
  key: string;
  first: CeremonyItem;
  ceremonies: CeremonyItem[];
}

/** One group per distinct map pin, listing the ceremonies held there */
const VENUE_GROUPS: VenueGroup[] = CEREMONIES.reduce<VenueGroup[]>((acc, c) => {
  const key = `${c.coordinates.lat},${c.coordinates.lng}`;
  const hit = acc.find((g) => g.key === key);
  if (hit) hit.ceremonies.push(c);
  else acc.push({ key, first: c, ceremonies: [c] });
  return acc;
}, []);

/** One venue inside the venues scroll: ceremonies held there, when, the address and a map button */
function VenueBlock({ group, onOpenVenue }: { group: VenueGroup; onOpenVenue: (c: CeremonyItem) => void }) {
  const { lang, t } = useLang();
  const first = localizeCeremony(group.first, lang);
  const ceremonies = group.ceremonies.map((c) => localizeCeremony(c, lang));
  const venueName = first.venue.replace(/,\s*$/, '');
  return (
    <div>
      <h3 className="font-serif text-[25px] sm:text-[30px] font-medium tracking-wide text-[#FFF3E2] leading-tight">
        {venueName}
      </h3>
      <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 mb-4">{first.city}</p>

      <div className="space-y-3.5">
        {ceremonies.map((c) => (
          <div key={c.id}>
            <p className="font-serif text-[20px] sm:text-[23px] leading-snug text-[#FFF3E2]">{c.title}</p>
            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90">
              {c.date} &middot; {c.time}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-5 font-serif text-[15px] sm:text-base leading-relaxed text-[#F5DEC2]/85 max-w-[420px] mx-auto">
        {first.addressNote}
      </p>

      <button
        type="button"
        onClick={() => onOpenVenue(group.first)}
        aria-label={`${t('viewMapFor')} ${venueName}, ${first.city}`}
        className="cursor-pointer mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-[#E5BA67] bg-[#F3CF7A]/10 hover:bg-[#F3CF7A]/25 text-[#FFF3E2] font-sans text-sm font-medium px-6 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3CF7A]"
      >
        <MapPin className="w-4 h-4 text-[#F3CF7A]" aria-hidden="true" />
        {t('viewMap')}
      </button>
    </div>
  );
}

export function ActionIconsAndEasel({ onOpenVenue }: ActionIconsAndEaselProps) {
  const { t } = useLang();
  return (
    <section className="relative w-full overflow-hidden">
      {/* Both venues on a single velvet scroll */}
      <div className="relative z-20 bg-parchment-damask pt-8 sm:pt-10 pb-8">
        <RoyalVelvetScroll>
          <h2 className="font-serif text-[26px] sm:text-[32px] font-medium tracking-wide text-[#FFF3E2] mb-6">
            {t('venues')}
          </h2>
          {VENUE_GROUPS.map((group, i) => (
            <div key={group.key}>
              {i > 0 && (
                <div
                  aria-hidden="true"
                  className="mx-auto my-7 h-px w-48 bg-gradient-to-r from-transparent via-[#E5BA67] to-transparent"
                />
              )}
              <VenueBlock group={group} onOpenVenue={onOpenVenue} />
            </div>
          ))}
        </RoyalVelvetScroll>
      </div>

      {/* Twilight palace courtyard with the closing arch card */}
      <div className="relative w-full min-h-[540px] sm:min-h-[650px] flex items-center justify-center py-14 px-4 overflow-hidden">
        <img
          src={ASSETS.heroMandap}
          alt="Twilight palace courtyard backdrop"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <FlyingTwilightBirds birds={EASEL_BIRDS} className="h-[42%]" />
        <DiyaTwinkleLights lights={EASEL_LIGHTS} />

        {/* Feathered Top & Bottom Parchment Blends */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#F7F0E9] via-[#F7F0E9]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F7F0E9] via-[#F7F0E9]/75 to-transparent"
        />

        {/* Closing line on the same Mughal arch card used for the ceremonies */}
        <div className="relative z-10 w-full max-w-[320px] sm:max-w-[380px]">
          <MughalArchFrame gradientId="closing" contentClassName="px-7 sm:px-9 pt-[30%] pb-[9%]">
            <div className="flex justify-center">
              <img
                src={ASSETS.plaqueLotus}
                alt=""
                draggable={false}
                className="h-[72px] sm:h-[88px] w-auto select-none drop-shadow-[0_8px_8px_rgba(92,38,20,0.2)]"
              />
            </div>
            <div className="flex-1 flex flex-col items-center justify-center text-center">
              <p className="font-serif text-[28px] sm:text-[34px] font-semibold leading-[1.2] text-[#3C0919]">
                {t('closingLine')}
              </p>
              <div
                aria-hidden="true"
                className="my-4 h-px w-40 bg-gradient-to-r from-transparent via-[#B9873D] to-transparent"
              />
              <p className="font-serif italic text-xl sm:text-2xl text-[#5A2131]">{t('coupleNames')}</p>
            </div>
          </MughalArchFrame>
        </div>
      </div>
    </section>
  );
}
