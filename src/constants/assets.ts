import heroMandap from '../assets/images/hero_palace_mandap_1794848613141.jpg';
import fountainPavilion from '../assets/images/fountain_pavilion_garden_1794848603135.jpg';
import dateRevealFloral from '../assets/images/date_reveal_floral.png';
import scrollLotusDivider from '../assets/images/scroll_lotus_divider.jpg';
import fountainFloralDivider from '../assets/images/fountain_floral_divider.jpg';
import scrollBackdropFlower from '../assets/images/scroll_backdrop_flower.png';
import ceremonyCornerLeft from '../assets/images/ceremony_corner_left.png';
import ceremonyCornerRight from '../assets/images/ceremony_corner_right.png';
import curtainVine from '../assets/images/curtain_vine.png';
import ceremonyDivider from '../assets/images/ceremony_divider.png';
import ganeshCard from '../assets/images/ganesh_card.jpg';
import plaqueLotus from '../assets/images/plaque_lotus.png';
import ceremonySangeet from '../assets/images/ceremony_sangeet.png';
import royalElephant from '../assets/images/royal_elephant.png';
import lotusCrest from '../assets/images/lotus_floral_crest_1794848601855.jpg';
import ceremonyHaldi from '../assets/images/ceremony_haldi.png';
import ceremonyMehendi from '../assets/images/ceremony_mehendi.png';
import ceremonyVivaah from '../assets/images/ceremony_vivaah.png';

export const ASSETS = {
  heroMandap,
  fountainPavilion,
  royalElephant,
  dateRevealFloral,
  scrollLotusDivider,
  ceremonySangeet,
  plaqueLotus,
  ganeshCard,
  ceremonyDivider,
  curtainVine,
  ceremonyCornerLeft,
  ceremonyCornerRight,
  scrollBackdropFlower,
  fountainFloralDivider,
  lotusCrest,
  ceremonyHaldi,
  ceremonyMehendi,
  ceremonyVivaah,
} as const;

export interface CeremonyItem {
  id: string;
  title: string;
  venue: string;
  city: string;
  date: string;
  time: string;
  image: string;
  coordinates: { lat: number; lng: number };
  addressNote: string;
}

export const CEREMONIES: CeremonyItem[] = [
  {
    id: 'haldi',
    title: 'Haldi',
    venue: 'Varma Residence,',
    city: 'Varanasi',
    date: 'Tue, 26 Jan 2027',
    time: '11:00 AM',
    image: ASSETS.ceremonyHaldi,
    coordinates: { lat: 25.2604167, lng: 82.9561111 },
    addressNote: 'Surabhi Nagar Colony, Awaleshpur, Kandwa, Varanasi, Uttar Pradesh 221106',
  },
  {
    id: 'mehendi-sangeet',
    title: 'Mehendi & Sangeet',
    venue: 'Varma Residence,',
    city: 'Varanasi',
    date: 'Tue, 26 Jan 2027',
    time: '7:00 PM',
    image: ASSETS.ceremonyMehendi,
    coordinates: { lat: 25.2604167, lng: 82.9561111 },
    addressNote: 'Surabhi Nagar Colony, Awaleshpur, Kandwa, Varanasi, Uttar Pradesh 221106',
  },
  {
    id: 'vivaah',
    title: 'Vivaah',
    venue: 'Kamla Palace Lawn,',
    city: 'Varanasi',
    date: 'Wed, 27 Jan 2027',
    time: '8:00 PM',
    image: ASSETS.ceremonyVivaah,
    coordinates: { lat: 25.2589305, lng: 82.9565292 },
    addressNote: 'Surabhi Nagar Colony, Awaleshpur, Kandwa, Varanasi, Uttar Pradesh 221106',
  },
  {
    id: 'vidaai',
    title: 'Vidaai',
    venue: 'Varma Residence,',
    city: 'Varanasi',
    date: 'Fri, 29 Jan 2027',
    time: '9:00 AM',
    image: ASSETS.ceremonySangeet, // placeholder until a Vidaai picture is ready
    coordinates: { lat: 25.2604167, lng: 82.9561111 },
    addressNote: 'Surabhi Nagar Colony, Awaleshpur, Kandwa, Varanasi, Uttar Pradesh 221106',
  },
];

export interface StoryFrameItem {
  id: string;
  type: 'photo' | 'quote';
  orientation: 'portrait' | 'landscape';
  tiltDeg: number;
  quote?: string;
  image?: string;
  imageScale?: number;
  imageOrigin?: string;
  swayDelay: number;
}

export const STORY_FRAMES: StoryFrameItem[] = [
  {
    id: 'frame-1',
    type: 'photo',
    orientation: 'portrait',
    tiltDeg: -1.8,
    image: '/assets/aistudio/IMG_8981_73e254e9.JPEG',
    imageScale: 1.55,
    imageOrigin: '52% 66%',
    swayDelay: 0,
  },
  {
    id: 'frame-2',
    type: 'photo',
    orientation: 'landscape',
    tiltDeg: 1.6,
    image: '/assets/aistudio/IMG_8991_15ca8e87.JPEG',
    imageScale: 1.55,
    imageOrigin: '51% 86%',
    swayDelay: 0.7,
  },
  {
    id: 'frame-3',
    type: 'photo',
    orientation: 'portrait',
    tiltDeg: -2.2,
    image: '/assets/aistudio/IMG_8995_9756b9b2.JPEG',
    imageScale: 1.85,
    imageOrigin: '56% 76%',
    swayDelay: 1.4,
  },
  {
    id: 'frame-4',
    type: 'photo',
    orientation: 'portrait',
    tiltDeg: 2.1,
    image: '/assets/aistudio/IMG_8984_4fa68fb8.JPEG',
    imageScale: 1.65,
    imageOrigin: '55% 78%',
    swayDelay: 0.4,
  },
  {
    id: 'frame-5',
    type: 'photo',
    orientation: 'portrait',
    tiltDeg: -1.5,
    image: '/assets/aistudio/IMG_9883_78e8ab13.JPEG',
    imageScale: 1.25,
    imageOrigin: '51% 74%',
    swayDelay: 1.1,
  },
  {
    id: 'frame-7',
    type: 'photo',
    orientation: 'portrait',
    tiltDeg: -1.4,
    image: '/assets/aistudio/IMG_8998_39972fb6.JPEG',
    imageScale: 1.35,
    imageOrigin: '60% 78%',
    swayDelay: 0.5,
  },
  {
    id: 'frame-8',
    type: 'photo',
    orientation: 'landscape',
    tiltDeg: 1.9,
    image: '/assets/aistudio/IMG_8994_aeddc427.JPEG',
    imageScale: 1.8,
    imageOrigin: '67% 84%',
    swayDelay: 1.3,
  },
];
