import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CurtainEntry } from './components/CurtainEntry';
import { HeroMandap } from './components/HeroMandap';
import { RoyalVelvetScroll } from './components/RoyalVelvetScroll';
import { SaveTheDateReveal } from './components/SaveTheDateReveal';
import { FountainShowcase } from './components/FountainShowcase';
import { HangingStoryGallery } from './components/HangingStoryGallery';
import { CeremoniesSection } from './components/CeremoniesSection';
import { ActionIconsAndEasel } from './components/ActionIconsAndEasel';
import { VenueMapModal } from './components/VenueMapModal';
import { ParchmentFloralBorder } from './components/RoyalOrnaments';
import type { CeremonyItem } from './constants/assets';
import { royalAudio } from './utils/royalAudio';
import { preloadAllImages } from './utils/preloadImages';
import { LanguageSelector, useLang } from './i18n';

export default function App() {
  const [curtainStartedOpening, setCurtainStartedOpening] = useState(false);
  const [curtainDismissed, setCurtainDismissed] = useState(false);
  const [imagesReady, setImagesReady] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeVenue, setActiveVenue] = useState<CeremonyItem | null>(null);
  const userMutedRef = useRef(false);
  const audioButtonRef = useRef<HTMLButtonElement | null>(null);
  const { t, lang } = useLang();

  // Preload and decode all gallery & invitation images before opening the card
  useEffect(() => {
    let active = true;
    void preloadAllImages().then(() => {
      if (active) setImagesReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Lock page scrolling until the royal curtains open
  useEffect(() => {
    if (!curtainDismissed) {
      document.body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [curtainDismissed]);

  // Enable sound by default on start, with first-gesture fallback when browser autoplay is blocked
  useEffect(() => {
    let active = true;

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    const handleFirstInteraction = (event: Event) => {
      if (userMutedRef.current) {
        cleanupListeners();
        return;
      }
      if (audioButtonRef.current && event.target instanceof Node && audioButtonRef.current.contains(event.target)) {
        return;
      }
      void royalAudio.start().then((started) => {
        if (!active) return;
        if (started && !userMutedRef.current) {
          setIsAudioPlaying(true);
          cleanupListeners();
        }
      });
    };

    void royalAudio.start().then((started) => {
      if (!active) return;
      if (started && !userMutedRef.current) {
        setIsAudioPlaying(true);
      } else if (!userMutedRef.current) {
        window.addEventListener('pointerdown', handleFirstInteraction, true);
        window.addEventListener('touchstart', handleFirstInteraction, true);
        window.addEventListener('click', handleFirstInteraction, true);
        window.addEventListener('keydown', handleFirstInteraction, true);
      }
    });

    return () => {
      active = false;
      cleanupListeners();
    };
  }, []);

  const handleOpenStart = () => {
    setCurtainStartedOpening(true);
    if (!userMutedRef.current && !royalAudio.getPlaying()) {
      void royalAudio.start().then((playing) => {
        if (!userMutedRef.current) {
          setIsAudioPlaying(playing);
        }
      });
    }
  };

  const handleOpenComplete = () => {
    setCurtainDismissed(true);
  };

  const handleToggleAudio = () => {
    if (royalAudio.getPlaying()) {
      userMutedRef.current = true;
      royalAudio.stop();
      setIsAudioPlaying(false);
    } else {
      userMutedRef.current = false;
      void royalAudio.start().then(setIsAudioPlaying);
    }
  };

  return (
    <div
      lang={lang}
      className="min-h-screen w-full bg-parchment-damask text-[#4A1424] selection:bg-[#6D1230] selection:text-[#F9EAD6]"
    >
      {/* Fixed Top-Left Language Selector (present across cover & invitation) */}
      <LanguageSelector className="fixed top-4 left-4 sm:top-5 sm:left-5 z-50" />

      {/* Fixed Top-Right Audio Toggle (present across cover & invitation) */}
      <button
        ref={audioButtonRef}
        type="button"
        onClick={handleToggleAudio}
        aria-label={isAudioPlaying ? t('muteMusic') : t('playMusic')}
        title={isAudioPlaying ? t('muteMusic') : t('playMusic')}
        className="cursor-pointer fixed top-4 right-4 sm:top-5 sm:right-5 z-50 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#4D0821] shadow-[0_4px_16px_rgba(0,0,0,0.22)] border border-[#D4A24E]/40 flex items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1230]"
      >
        {isAudioPlaying ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>

      {/* 1. Royal Curtain Entry Screen */}
      <CurtainEntry
        imagesReady={imagesReady}
        onOpenStart={handleOpenStart}
        onOpenComplete={handleOpenComplete}
      />

      <main>
        {/* 2. Twilight Palace Mandap Hero */}
        <HeroMandap revealNames={curtainStartedOpening} />

        {/* 3. Bride & Groom Royal Velvet Scrolls (bride first) */}
        <section className="relative w-full bg-parchment-damask pt-8 sm:pt-12 pb-6">
          <RoyalVelvetScroll enabled={curtainDismissed}>
            <h2 className="font-serif text-[28px] sm:text-[34px] font-medium tracking-wide text-[#FFF3E2] mb-5">
              {t('brideName')}
            </h2>
            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 mb-1">{t('daughterOf')}</p>
            <p className="font-serif text-[20px] sm:text-[23px] leading-snug text-[#FFF3E2]">
              {t('brideMother')}
            </p>
            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 my-0.5">{lang === 'hi' ? 'एवं' : '&'}</p>
            <p className="font-serif text-[20px] sm:text-[23px] leading-snug text-[#FFF3E2] mb-5">
              {t('brideFather')}
            </p>

            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 mb-1">{t('granddaughterOf')}</p>
            <p className="font-serif text-[19px] sm:text-[22px] leading-snug text-[#FFF3E2]">
              {t('brideGrandmother')}
            </p>
            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 my-0.5">{lang === 'hi' ? 'एवं' : '&'}</p>
            <p className="font-serif text-[19px] sm:text-[22px] leading-snug text-[#FFF3E2]">
              {t('brideGrandfather')}
            </p>
          </RoyalVelvetScroll>

          <div className="h-6 sm:h-8" />

          <RoyalVelvetScroll enabled={curtainDismissed} delay={0.05}>
            <h2 className="font-serif text-[28px] sm:text-[34px] font-medium tracking-wide text-[#FFF3E2] mb-5">
              {t('groomName')}
            </h2>
            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 mb-1">{t('sonOf')}</p>
            <p className="font-serif text-[20px] sm:text-[23px] leading-snug text-[#FFF3E2]">
              {t('groomMother')}
            </p>
            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 my-0.5">{lang === 'hi' ? 'एवं' : '&'}</p>
            <p className="font-serif text-[20px] sm:text-[23px] leading-snug text-[#FFF3E2] mb-5">
              {t('groomFather')}
            </p>

            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 mb-1">{t('grandsonOf')}</p>
            <p className="font-serif text-[19px] sm:text-[22px] leading-snug text-[#FFF3E2]">
              {t('groomGrandmother')}
            </p>
            <p className="font-serif italic text-base sm:text-lg text-[#F5DEC2]/90 my-0.5">{lang === 'hi' ? 'एवं' : '&'}</p>
            <p className="font-serif text-[19px] sm:text-[22px] leading-snug text-[#FFF3E2]">
              {t('groomGrandfather')}
            </p>
          </RoyalVelvetScroll>

          <div className="mt-10 sm:mt-14">
            <ParchmentFloralBorder />
          </div>
        </section>

        {/* 4. Save the Date Slot-Machine Reveal */}
        <SaveTheDateReveal />

        {/* 5. Fountain Pavilion Showcase */}
        <FountainShowcase />

        {/* 6. Hanging Story Gallery */}
        <HangingStoryGallery />

        {/* 7. Royal Maroon Ceremonies Section */}
        <CeremoniesSection onSelectVenue={(ceremony) => setActiveVenue(ceremony)} />

        {/* 8. Best Compliments Scroll */}
        <section className="relative w-full bg-parchment-damask pt-10 sm:pt-14 pb-6">
          <RoyalVelvetScroll enabled={curtainDismissed}>
            <h2 className="font-serif text-[26px] sm:text-[32px] font-medium tracking-wide text-[#FFF3E2] mb-6">
              {t('complimentsTitle')}
            </h2>
            <div className="space-y-3.5 font-serif text-[19px] sm:text-[22px] text-[#FFF3E2] leading-snug">
              <p>{t('compliment1')}</p>
              <p>{t('compliment2')}</p>
              <p>{t('compliment3')}</p>
              <p>{t('compliment4')}</p>
              <p>{t('compliment5')}</p>
            </div>
          </RoyalVelvetScroll>
        </section>

        {/* 9. Venues scroll & closing arch card */}
        <ActionIconsAndEasel onOpenVenue={(ceremony) => setActiveVenue(ceremony)} />
      </main>

      {/* Interactive Venue Map Modal */}
      <VenueMapModal ceremony={activeVenue} onClose={() => setActiveVenue(null)} />
    </div>
  );
}
