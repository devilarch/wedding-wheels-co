export type StudioMoodId = 'ivory' | 'evening' | 'courtyard';

export interface StudioMood {
  id: StudioMoodId;
  name: string;
  subtitle: string;
  warmth: number;
  exposure: number;
  swatchHex: string;
}

export interface ChapterMeta {
  index: number;
  number: string;
  label: string;
  shortLabel: string;
  headline: string;
  subline: string;
}

export interface CraftHighlight {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface WeddingPackage {
  id: string;
  occasion: string;
  title: string;
  timing: string;
  summary: string;
  inclusions: string[];
  whatsappPrefill: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: string;
}

export const BRAND_INFO = {
  name: 'Wedding Wheels Co.',
  shortName: 'WW',
  tagline: 'Drive your big day in style',
  subtitle: 'Sedan for the bride, groom and more',
  motto: 'Luxury, elegance, and lasting memories',
  footerMotto: 'Make every journey a celebration',
  owner: 'Kawish Areeb',
  phoneDisplay: '+91 70507 03822',
  phoneRaw: '7050703822',
  phoneTel: 'tel:+917050703822',
  whatsappUrl: 'https://wa.me/917050703822',
  address: 'Ashiana Road, Patna, Bihar',
  city: 'Patna, Bihar',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ashiana+Road+Patna+Bihar',
};

export const STUDIO_MOODS: StudioMood[] = [
  {
    id: 'ivory',
    name: 'Studio Ivory',
    subtitle: 'Crisp showroom balance',
    warmth: 0.0,
    exposure: 1.0,
    swatchHex: '#f5f2eb',
  },
  {
    id: 'evening',
    name: 'Golden Baraat',
    subtitle: 'Warm ceremonial light',
    warmth: 0.35,
    exposure: 1.08,
    swatchHex: '#d4af37',
  },
  {
    id: 'courtyard',
    name: 'Midnight Courtyard',
    subtitle: 'Deep sapphire contrast',
    warmth: -0.18,
    exposure: 0.94,
    swatchHex: '#25427a',
  },
];

export const CHAPTERS: ChapterMeta[] = [
  {
    index: 0,
    number: '01',
    label: 'Arrival',
    shortLabel: 'Arrival',
    headline: 'Drive your big day in style',
    subline:
      'Chauffeur-driven midnight-blue sedans dressed with fresh florals for weddings across Patna.',
  },
  {
    index: 1,
    number: '02',
    label: 'Fleet & packages',
    shortLabel: 'Fleet',
    headline: 'Tailored for every ceremony',
    subline:
      'Executive sedans styled for Baraat arrivals, Vidaai departures, and full-day wedding charters.',
  },
  {
    index: 2,
    number: '03',
    label: 'Craft & florals',
    shortLabel: 'Craft',
    headline: 'Every detail prepared to arrive early',
    subline:
      'Fresh floral hood bouquets, silk satin ribbons, and courteous uniformed chauffeurs.',
  },
  {
    index: 3,
    number: '04',
    label: 'Real car gallery',
    shortLabel: 'Gallery',
    headline: 'Our sedan in real weddings',
    subline:
      'Browse real photographs of our midnight-blue Maruti Suzuki Ciaz dressed for Patna weddings.',
  },
  {
    index: 4,
    number: '05',
    label: 'Reserve',
    shortLabel: 'Reserve',
    headline: 'Request your wedding date',
    subline:
      'Send your ceremony date and pickup location directly to Kawish Areeb on WhatsApp.',
  },
  {
    index: 5,
    number: '06',
    label: 'Contact',
    shortLabel: 'Contact',
    headline: 'Connect in Patna',
    subline:
      'Call or message Kawish Areeb on WhatsApp to check availability and rates.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'real-3',
    src: '/images/gallery/photo-3.jpg',
    title: 'Ceremonial hood & jasmine styling',
    caption: 'Front three-quarter view dressed with rose blooms, jasmine strings, and satin drape.',
    category: 'Wedding decor',
  },
  {
    id: 'real-2',
    src: '/images/gallery/photo-2.jpg',
    title: 'Side profile ready for Baraat',
    caption: 'Full side stance with rose clusters, door-handle ribbons, and alloy wheels.',
    category: 'Full exterior',
  },
  {
    id: 'real-1',
    src: '/images/gallery/photo-1.jpg',
    title: 'Evening banquet venue arrival',
    caption: 'Our decorated midnight-blue Ciaz parked at a Patna wedding reception entrance.',
    category: 'Venue arrival',
  },
  {
    id: 'real-4',
    src: '/images/gallery/photo-4.jpg',
    title: 'Rear styling & ribbon trails',
    caption: 'Fresh roses, chrome garnish, and rear decklid spoiler dressed for the ceremony.',
    category: 'Rear detail',
  },
  {
    id: 'real-5',
    src: '/images/gallery/photo-5.jpg',
    title: 'Mirror-finish midnight sapphire paint',
    caption: 'Detailed and prepped with ceremonial red ribbons before wedding pickup.',
    category: 'Showroom prep',
  },
  {
    id: 'real-6',
    src: '/images/gallery/photo-6.jpg',
    title: 'Ivory lounge cabin & evening stance',
    caption: 'Plush light-ivory interior seating visible through tinted glass at dusk.',
    category: 'Evening arrival',
  },
  {
    id: 'real-7',
    src: '/images/gallery/photo-7.jpg',
    title: 'Roofline & interior view',
    caption: 'Clean dual-tone cream cabin and sculpted sedan proportions.',
    category: 'Cabin view',
  },
];

export const CRAFT_HIGHLIGHTS: CraftHighlight[] = [
  {
    id: 'sedan',
    number: '01',
    title: 'Premium sedans',
    summary: 'Deep midnight-blue finish & plush cabin',
    detail:
      'Spotless executive sedans with generous rear legroom, dual-zone climate control, and showroom detailing before every pickup.',
  },
  {
    id: 'florals',
    number: '02',
    title: 'Wedding specials',
    summary: 'Fresh hood bouquet & satin V-ribbons',
    detail:
      'Hand-arranged floral hood center-pieces with matching door-handle rosettes and mirror ribbons tailored to your ceremony.',
  },
  {
    id: 'punctual',
    number: '03',
    title: 'On-time service',
    summary: 'Punctual to every muhurat across Patna',
    detail:
      'Built-in early arrival buffer at your residence, hotel, or banquet hall so your Baraat or Vidaai never waits.',
  },
  {
    id: 'chauffeur',
    number: '04',
    title: 'Professional & reliable',
    summary: 'Experienced, uniformed wedding chauffeurs',
    detail:
      'Courteous chauffeurs familiar with Patna venues and festive processions, coordinated directly with Kawish Areeb.',
  },
];

export const WEDDING_PACKAGES: WeddingPackage[] = [
  {
    id: 'groom-baraat',
    occasion: 'Evening ceremony',
    title: 'Groom & Baraat entry',
    timing: 'Ceremony evening',
    summary:
      'Signature midnight-blue sedan with white rose hood bouquet, satin drape, and uniformed chauffeur.',
    inclusions: [
      'Fresh hood floral bouquet & satin V-ribbons',
      'Matching door-handle & mirror rosettes',
      'Uniformed chauffeur & fuel included',
    ],
    whatsappPrefill:
      'Hello Kawish ji, I would like to enquire about the Groom & Baraat entry wedding sedan.',
  },
  {
    id: 'bride-vidaai',
    occasion: 'Departure',
    title: 'Bride & groom Vidaai',
    timing: 'Ceremony & drop',
    summary:
      'Quiet, climate-controlled executive sedan styled in soft ivory florals for a serene Vidaai journey.',
    inclusions: [
      'Custom ivory or ceremonial floral styling',
      'Sanitized, scented rear lounge cabin',
      'Flexible Patna or outstation drop',
    ],
    whatsappPrefill:
      'Hello Kawish ji, I am enquiring about the Bride & groom Vidaai sedan rental.',
  },
  {
    id: 'full-day',
    occasion: 'Full-day charter',
    title: 'Full-day wedding charter',
    timing: 'Multi-venue · Patna',
    summary:
      'Dedicated chauffeur-driven sedan for pre-wedding shoots, hotel & airport VIP pickups, and main events.',
    inclusions: [
      'Full-day standby across Patna venues',
      'Airport, hotel & banquet guest transfers',
      'Prepared & detailed for wedding photography',
    ],
    whatsappPrefill:
      'Hello Kawish ji, I need a Full-day wedding charter sedan in Patna.',
  },
];

export function buildWhatsAppLink(message: string): string {
  return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
