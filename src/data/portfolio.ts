export const PERSON = {
  name: 'RAJAGANAPATHY',
  role: 'Tamil Filmmaker & Visual Storyteller',
  location: 'Chennai, Tamil Nadu',
  bio: 'Storyteller. Filmmaker. Live, let live.',
  phoneDisplay: '+91 733 951 1446',
  phoneHref: 'tel:+917339511446',
  whatsappNumber: '917339511446',
  email: 'rajaganapathy435@gmail.com',
  instagramHandle: '@rajaganapathy_01',
  instagramUrl: 'https://www.instagram.com/rajaganapathy_01/',
  igFollowers: '3,465',
  igPosts: '68',
  snapshotDate: 'as of Dec 2026'
} as const;

export const WHATSAPP_BRIEF_URL = `https://wa.me/${PERSON.whatsappNumber}?text=${encodeURIComponent(
  "Hi Raja, I'm [Your Name]. We're planning [project] in [city]. Budget range [x]. Timeline [y]."
)}`;

export const WHATSAPP_DIRECT_URL = `https://wa.me/${PERSON.whatsappNumber}?text=${encodeURIComponent(
  'Hi Raja, saw your portfolio and would like to discuss a film project.'
)}`;

export const MAIN_FILM = {
  tamilTitle: 'சூரை',
  title: 'SOORAI',
  year: '2025',
  releaseDate: '25 Jul 2025',
  youtubeUrl: 'https://youtu.be/o7nskM7Zq3o',
  channel: 'Cinema Calendar',
  channelSubs: '343K subscribers',
  views: '33,237 views',
  likes: '2,157 likes',
  hype: '3.2K hype points',
  igLikes: '555K+ IG reel likes',
  logline:
    'During a temple festival, while the whole town is away, a gang of four plans a robbery—only for the attempt to place them inside an unexpected moral storm.',
  craftHighlights: [
    'Shot in Reverse Order — filmed starting from the final scene backward.',
    'Day-for-Night Cinematography — all night scenes were shot in the morning.',
    '24-Hour Principal Shoot — wrapped in a single 24-hour production window.',
    'Adapted from S. Ramakrishnan — inspired by his short novel (Special Credits).'
  ]
} as const;

export const SECOND_FILM = {
  title: 'SALAIYORA SIRUVAN',
  camera: 'Shot on Nikon Z50',
  instagramUrl: 'https://www.instagram.com/p/C_vPxlfPBGB/'
} as const;

export const ASSOCIATE_FILM = {
  tamilTitle: 'ஜன்னல்காரன்',
  title: 'JANNALKAARAN',
  role: 'Assistant / Associate Director & Cast',
  director: 'Radha Krishnan',
  releaseDate: '13 Dec 2024',
  channel: 'LIGHTZ ÖN',
  channelSubs: '197K subscribers',
  youtubeUrl: 'https://youtu.be/UvH5DFJLq3o',
  views: '8,866 views',
  likes: '654 likes',
  logline:
    'A village drama about a roadside man yearning for a mother’s affection and a transgender woman who recognizes his pain.'
} as const;

export const DIRECTOR_PORTRAITS = [
  { src: './images/portraits/iconic.webp', label: 'On Set Focus' },
  { src: './images/portraits/autho.webp', label: 'Screening Q&A' },
  { src: './images/portraits/director.webp', label: 'Monochrome Study' },
  { src: './images/portraits/mass.webp', label: 'Location Scout' }
] as const;
