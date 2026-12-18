import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CeremonyItem } from './constants/assets';

export type Lang = 'en' | 'hi';

/** Every piece of visible text on the site, in English and Hindi. */
const STRINGS = {
  en: {
    // language selector + music
    languageLabel: 'Language',
    playMusic: 'Play wedding music',
    muteMusic: 'Mute wedding music',

    // cover card
    inviteLine1: 'we cordially invite you to',
    inviteLine2: 'grace the auspicious',
    inviteLine3: 'occasion of the marriage',
    inviteLine4: 'of...',
    tapToOpen: 'Tap to open',
    loadingCard: 'Loading...',
    coverLabel: 'Royal Wedding Invitation Cover',

    // couple
    brideFirst: 'Aakriti',
    groomFirst: 'Gaurav',
    and: '&',
    coupleNames: 'Aakriti & Gaurav',

    // bride scroll
    brideName: 'Aakriti Varma',
    daughterOf: 'Daughter of',
    brideFather: 'Shri Rakesh Kumar Varma',
    brideMother: 'Smt. Rekha Varma',
    granddaughterOf: 'Granddaughter of',
    brideGrandfather: 'Late Shri Shivram Varma',
    brideGrandmother: 'Late Smt. Shakuntala Varma',

    // groom scroll
    groomName: 'Gaurav Sharma',
    sonOf: 'Son of',
    groomFather: 'Shri Kanhaiya Sharma',
    groomMother: 'Smt. Sangeeta Sharma',
    grandsonOf: 'Grandson of',
    groomGrandfather: 'Late Shri Shivcharan Sharma',
    groomGrandmother: 'Late Smt. KamlaBai Sharma',
    pending: '(pending)',

    // save the date
    dateLabel: 'Date',
    monthLabel: 'Month',
    yearLabel: 'Year',
    revealDate: 'Reveal the Date',
    revealing: 'Revealing the auspicious date...',
    saveTheDate: 'Save the Date',

    // story gallery
    storyGallery: 'Our Story Photo Gallery',
    swipeStory: 'Swipe to browse our story',
    yourPhotoHere: 'Your photo here',
    addPhoto: 'Add photo',
    addPhotoHint: 'Click to preview your own photo inside this frame',
    coupleMemory: 'Couple memory',
    quote1: 'Some stories begin with grand gestures. Ours started with a simple conversation.',
    quote2:
      "Friendship grew into something more, and we realized life's best moments were the ones we shared together.",

    // ceremonies
    ceremonies: 'Ceremonies',
    ceremonyArtAlt: 'ceremony illustration',
    viewVenueMap: 'View venue map for',

    // compliments
    complimentsTitle: 'With Best Compliments From:',
    compliment1: 'Smt. Ruchi & Shri Vijay Varma (Chacha-Chachi)',
    compliment2: 'Srishti Varma (Sister)',
    compliment3: 'Bhumika Varma (Sister)',
    compliment4: 'Sankalp Varma (Brother)',
    compliment5: 'Vaibhav Varma (Brother)',

    // venues
    venues: 'Venues',
    viewMap: 'View map',
    viewMapFor: 'View map for',

    // closing card
    closingLine: 'Your Presence Means the World to Us',

    // map popup
    venueAddress: 'Venue Address',
    openInGoogleMaps: 'Open in Google Maps',
    tapToOpenMap: 'Tap to open the location in Google Maps',
    closeMap: 'Close venue map',
    venueMapFor: 'Venue map for',
    mapOf: 'Map of',
  },
  hi: {
    languageLabel: 'भाषा',
    playMusic: 'विवाह संगीत चलाएँ',
    muteMusic: 'विवाह संगीत बंद करें',

    inviteLine1: 'हमारे विवाह के',
    inviteLine2: 'शुभ अवसर पर पधारकर',
    inviteLine3: 'हमें अनुगृहीत करने हेतु',
    inviteLine4: 'आप सादर आमंत्रित हैं...',
    tapToOpen: 'खोलने के लिए टैप करें',
    loadingCard: 'लोड हो रहा है...',
    coverLabel: 'शाही विवाह निमंत्रण',

    brideFirst: 'आकृति',
    groomFirst: 'गौरव',
    and: 'संग',
    coupleNames: 'आकृति संग गौरव',

    brideName: 'आकृति वर्मा',
    daughterOf: 'सुपुत्री',
    brideFather: 'श्री राकेश कुमार वर्मा',
    brideMother: 'श्रीमती रेखा वर्मा',
    granddaughterOf: 'सुपौत्री',
    brideGrandfather: 'स्व. श्री शिवराम वर्मा',
    brideGrandmother: 'स्व. श्रीमती शकुंतला वर्मा',

    groomName: 'गौरव शर्मा',
    sonOf: 'सुपुत्र',
    groomFather: 'श्री कन्हैया शर्मा',
    groomMother: 'श्रीमती संगीता शर्मा',
    grandsonOf: 'सुपौत्र',
    groomGrandfather: 'स्व. श्री शिवचरण शर्मा',
    groomGrandmother: 'स्व. श्रीमती कमलाबाई शर्मा',
    pending: '(लंबित)',

    dateLabel: 'दिनांक',
    monthLabel: 'माह',
    yearLabel: 'वर्ष',
    revealDate: 'शुभ तिथि देखें',
    revealing: 'शुभ तिथि प्रकट हो रही है...',
    saveTheDate: 'यह शुभ तिथि याद रखें',

    storyGallery: 'हमारी कहानी की तस्वीरें',
    swipeStory: 'हमारी कहानी देखने के लिए स्वाइप करें',
    yourPhotoHere: 'आपकी तस्वीर यहाँ',
    addPhoto: 'तस्वीर जोड़ें',
    addPhotoHint: 'इस फ़्रेम में अपनी तस्वीर देखने के लिए क्लिक करें',
    coupleMemory: 'जोड़े की याद',
    quote1: 'कुछ कहानियाँ बड़े इशारों से शुरू होती हैं। हमारी एक साधारण बातचीत से शुरू हुई।',
    quote2: 'दोस्ती कुछ और गहरी हो गई, और हमने जाना कि जीवन के सबसे सुंदर पल वही थे जो हमने साथ बिताए।',

    ceremonies: 'मांगलिक कार्यक्रम',
    ceremonyArtAlt: 'कार्यक्रम का चित्र',
    viewVenueMap: 'स्थल का मानचित्र देखें:',

    complimentsTitle: 'शुभकामनाओं सहित:',
    compliment1: 'श्रीमती रुचि एवं श्री विजय वर्मा (चाचा-चाची)',
    compliment2: 'सृष्टि वर्मा (बहन)',
    compliment3: 'भूमिका वर्मा (बहन)',
    compliment4: 'संकल्प वर्मा (भाई)',
    compliment5: 'वैभव वर्मा (भाई)',

    venues: 'कार्यक्रम स्थल',
    viewMap: 'मानचित्र देखें',
    viewMapFor: 'मानचित्र देखें:',

    closingLine: 'आपकी उपस्थिति ही हमारा सौभाग्य है',

    venueAddress: 'स्थल का पता',
    openInGoogleMaps: 'गूगल मैप्स में खोलें',
    tapToOpenMap: 'गूगल मैप्स में स्थान खोलने के लिए टैप करें',
    closeMap: 'मानचित्र बंद करें',
    venueMapFor: 'स्थल का मानचित्र:',
    mapOf: 'मानचित्र:',
  },
} as const;

export type StringKey = keyof (typeof STRINGS)['en'];

/** Hindi wording for each ceremony card (keyed by ceremony id). English comes from the data itself. */
const CEREMONY_HI: Record<string, Partial<Pick<CeremonyItem, 'title' | 'venue' | 'city' | 'date' | 'time' | 'addressNote'>>> = {
  haldi: {
    title: 'हल्दी',
    venue: 'वर्मा निवास,',
    city: 'वाराणसी',
    date: 'मंगलवार, 26 जनवरी 2027',
    time: 'प्रातः 11:00 बजे',
    addressNote: 'सुरभि नगर कॉलोनी, अवलेशपुर, कंदवा, वाराणसी, उत्तर प्रदेश 221106',
  },
  'mehendi-sangeet': {
    title: 'मेहंदी एवं संगीत',
    venue: 'वर्मा निवास,',
    city: 'वाराणसी',
    date: 'मंगलवार, 26 जनवरी 2027',
    time: 'सायं 7:00 बजे',
    addressNote: 'सुरभि नगर कॉलोनी, अवलेशपुर, कंदवा, वाराणसी, उत्तर प्रदेश 221106',
  },
  vivaah: {
    title: 'विवाह',
    venue: 'कमला पैलेस लॉन,',
    city: 'वाराणसी',
    date: 'बुधवार, 27 जनवरी 2027',
    time: 'रात्रि 8:00 बजे',
    addressNote: 'सुरभि नगर कॉलोनी, अवलेशपुर, कंदवा, वाराणसी, उत्तर प्रदेश 221106',
  },
  vidaai: {
    title: 'विदाई',
    venue: 'वर्मा निवास,',
    city: 'वाराणसी',
    date: 'शुक्रवार, 29 जनवरी 2027',
    time: 'प्रातः 9:00 बजे',
    addressNote: 'सुरभि नगर कॉलोनी, अवलेशपुर, कंदवा, वाराणसी, उत्तर प्रदेश 221106',
  },
};

/** Returns the ceremony with its visible text in the chosen language (pins and ids never change). */
export function localizeCeremony(ceremony: CeremonyItem, lang: Lang): CeremonyItem {
  if (lang === 'en') return ceremony;
  return { ...ceremony, ...(CEREMONY_HI[ceremony.id] ?? {}) };
}

/** Reel values for the date reveal; the last item of each list is the real date. */
export const DATE_REELS: Record<Lang, { date: string[]; month: string[]; year: string[] }> = {
  en: {
    date: ['07', '19', '14', '22', '11', '10', '05', '31', '27'],
    month: ['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'FEB', 'MAY', 'DEC', 'JAN'],
    year: ['2023', '2024', '2025', '2026', '2024', '2026', '2027'],
  },
  hi: {
    date: ['07', '19', '14', '22', '11', '10', '05', '31', '27'],
    month: ['जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'फरवरी', 'मई', 'दिसंबर', 'जनवरी'],
    year: ['2023', '2024', '2025', '2026', '2024', '2026', '2027'],
  },
};

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: StringKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = 'invitation-language';

function readSavedLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'hi' || saved === 'en') return saved;
  } catch {
    // storage can be unavailable (private mode); fall through to the default
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readSavedLang);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // not being able to remember the choice is fine
    }
  }, []);

  // Tell the browser (and screen readers) which language the page is in
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: (key) => STRINGS[lang][key] }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}

/** English / हिन्दी switch. */
export function LanguageSelector({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  const options: Array<{ code: Lang; label: string; name: string }> = [
    { code: 'en', label: 'EN', name: 'English' },
    { code: 'hi', label: 'हिं', name: 'हिन्दी' },
  ];
  return (
    <div
      role="group"
      aria-label={t('languageLabel')}
      className={`inline-flex items-center rounded-full bg-white/90 p-0.5 shadow-[0_4px_16px_rgba(0,0,0,0.22)] border border-[#D4A24E]/40 ${className}`}
    >
      {options.map((o) => {
        const active = lang === o.code;
        return (
          <button
            key={o.code}
            type="button"
            lang={o.code}
            onClick={() => setLang(o.code)}
            aria-pressed={active}
            aria-label={o.name}
            title={o.name}
            className={`cursor-pointer min-w-[40px] h-9 px-3 rounded-full text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D1230] ${
              active ? 'bg-[#4D0821] text-[#F9EAD6]' : 'text-[#4D0821] hover:bg-[#4D0821]/10'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
