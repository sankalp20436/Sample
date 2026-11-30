import { ExternalLink, MapPin, Navigation, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { CeremonyItem } from '../constants/assets';
import { localizeCeremony, useLang } from '../i18n';

interface VenueMapModalProps {
  ceremony: CeremonyItem | null;
  onClose: () => void;
}

export function VenueMapModal({ ceremony: source, onClose }: VenueMapModalProps) {
  const { lang, t } = useLang();
  const ceremony = source ? localizeCeremony(source, lang) : null;
  const lat = ceremony?.coordinates.lat ?? 0;
  const lng = ceremony?.coordinates.lng ?? 0;
  const venueName = (ceremony?.venue ?? '').replace(/,\s*$/, '');

  // The live map only takes over (and takes clicks) once it has actually loaded;
  // until then, or if embeds are blocked, the tap-to-open card underneath stays usable.
  const [mapLoaded, setMapLoaded] = useState(false);
  useEffect(() => {
    setMapLoaded(false);
  }, [lat, lng]);

  return (
    <AnimatePresence>
      {ceremony && (
        <motion.div
          key="venue-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${t('venueMapFor')} ${ceremony.title}`}
            className="w-full max-w-[680px] bg-white rounded-2xl shadow-2xl overflow-hidden border border-stone-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 bg-[#FAF5EE]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#4D0821] text-[#F9EAD6] flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#4A1424] leading-tight">
                    {ceremony.title} — {ceremony.venue} {ceremony.city}
                  </h3>
                  <p className="text-xs text-stone-500">
                    {ceremony.date} · {ceremony.time}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t('closeMap')}
                className="cursor-pointer w-9 h-9 rounded-full hover:bg-stone-200/70 text-stone-600 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive map embed + venue card, driven by the ceremony's own pin */}
            <div className="grid grid-cols-1 sm:grid-cols-5">
              <div className="sm:col-span-2 p-5 bg-stone-50 border-b sm:border-b-0 sm:border-r border-stone-200 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#6D1230] mb-1.5">
                    {t('venueAddress')}
                  </p>
                  <p className="text-sm font-medium text-stone-800 mb-1">
                    {venueName}, {ceremony.city}
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    {ceremony.addressNote}
                  </p>

                </div>

                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#4D0821] hover:bg-[#6D1230] text-[#F9EAD6] text-xs font-medium transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{t('openInGoogleMaps')}</span>
                  <ExternalLink className="w-3 h-3 opacity-75" />
                </a>
              </div>

              <div className="sm:col-span-3 h-[280px] sm:h-[320px] bg-stone-100 relative">
                {/* Shown only if the embedded map cannot load (some in-app browsers block embeds);
                    the live Google map sits on top and covers it when it loads */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center bg-[#F4EDE4] hover:bg-[#EFE5D8] transition-colors"
                >
                  <span className="w-11 h-11 rounded-full bg-[#4D0821] text-[#F9EAD6] flex items-center justify-center shadow-md">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-semibold text-[#4A1424]">
                    {venueName}, {ceremony.city}
                  </span>
                  <span className="text-xs text-stone-600">{t('tapToOpenMap')}</span>
                </a>
                <iframe
                  title={`${t('mapOf')} ${venueName}, ${ceremony.city}`}
                  // Google's key-less embed address (the older ?output=embed form redirects here)
                  src={`https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${lat},${lng}!6i16`}
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                  className={`relative w-full h-full border-0 transition-opacity duration-300 ${
                    mapLoaded ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
