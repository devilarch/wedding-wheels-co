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

export interface FleetCar {
  id: string;
  name: string;
  variant: string;
  tag: string;
  image: string;
  objectPosition?: string;
  summary: string;
  whatsappPrefill: string;
}

export const BRAND_INFO = {
  name: 'Wedding Wheels Co.',
  shortName: 'WW',
  tagline: 'Drive your big day in style',
  subtitle: 'Wedding cars & cab service · Patna',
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

export const CHAPTERS: ChapterMeta[] = [
  {
    index: 0,
    number: '01',
    label: 'Arrival',
    shortLabel: 'Arrival',
    headline: 'Drive your big day in style',
    subline:
      'Chauffeur-driven midnight-blue sedans for weddings, airport transfers, and everyday cab bookings across Patna.',
  },
  {
    index: 1,
    number: '02',
    label: 'Fleet & packages',
    shortLabel: 'Fleet',
    headline: 'Wedding charters & cab service',
    subline:
      'Executive sedans for Baraat arrivals, Vidaai departures, airport pickups, and outstation cab rides.',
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
    label: 'Reserve',
    shortLabel: 'Reserve',
    headline: 'Request your date or cab',
    subline:
      'Send your wedding date or cab pickup details directly to Kawish Areeb on WhatsApp.',
  },
  {
    index: 4,
    number: '05',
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
  {
    id: 'cab-service',
    occasion: 'Cab service',
    title: 'City & outstation cab',
    timing: 'Airport · Local · Outstation',
    summary:
      'Reliable chauffeur-driven sedan for everyday Patna rides, airport pickups, and outstation travel across Bihar.',
    inclusions: [
      'Patna airport & railway station transfers',
      'Hourly city rides & full-day outstation trips',
      'Clean, air-conditioned chauffeur-driven sedan',
    ],
    whatsappPrefill:
      'Hello Kawish ji, I would like to book a cab (city/airport/outstation) with Wedding Wheels Co.',
  },
];

export const FLEET_CARS: FleetCar[] = [
  {
    id: 'cla-white',
    name: 'Mercedes-Benz CLA 200',
    variant: 'Pearl White · Panoramic Roof',
    tag: 'Luxury Coupe-Sedan',
    image: '/images/fleet-cla-white.jpg',
    summary: 'Sleek white Mercedes coupe-sedan for VIP wedding entries, shoots & executive rides.',
    whatsappPrefill:
      'Hello Kawish ji, I would like to enquire about the Pearl White Mercedes-Benz CLA 200.',
  },
  {
    id: 'cla-silver',
    name: 'Mercedes-Benz CLA 200',
    variant: 'Metallic Silver · Wedding Edition',
    tag: 'Luxury Wedding',
    image: '/images/fleet-cla-silver.jpg',
    objectPosition: 'center 58%',
    summary: 'Silver CLA 200 styled with fresh ceremony florals for Baraat & grand receptions.',
    whatsappPrefill:
      'Hello Kawish ji, I would like to enquire about the Metallic Silver Mercedes-Benz CLA 200.',
  },
  {
    id: 'audi-a6',
    name: 'Audi A6',
    variant: 'Glacier White · Black Alloys',
    tag: 'Flagship Luxury',
    image: '/images/fleet-audi-a6.jpg',
    objectPosition: 'center 68%',
    summary: 'Full-size executive Audi A6 with spacious rear cabin for the bride, groom & VIPs.',
    whatsappPrefill:
      'Hello Kawish ji, I would like to enquire about the Glacier White Audi A6.',
  },
  {
    id: 'ciaz-blue',
    name: 'Midnight-Blue Sedan',
    variant: 'Executive Ciaz · Wedding & Cab',
    tag: 'Wedding & Cab',
    image: '/images/sedan-hero.jpg',
    summary: 'Our signature floral-dressed wedding sedan and everyday city/outstation cab.',
    whatsappPrefill:
      'Hello Kawish ji, I would like to enquire about the Midnight-Blue Executive Sedan.',
  },
];

export function buildWhatsAppLink(message: string): string {
  return `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
