import { GALLERY_ITEMS } from '../gallery/galleryData';

// What each inner page shows. Server-side only: pages pass plain text props, and
// the shared sections look up the photographs and cutouts that suit them here.

/** A real photo from the portfolio, with its own alt text and focal point. */
export function photo(id, overrides) {
  const { src, alt, objectPosition } = GALLERY_ITEMS.find((item) => item.id === id).after;
  // Landscape prints need a wider source when they fill a tall frame.
  const wide = src.includes('/gallery/') && id !== 'turnover-12';
  return { src, alt, objectPosition, wide, ...overrides };
}

const legacy = (file, alt, objectPosition, wide = false) => ({ src: `/images/${file}_divas.jpg`, alt, objectPosition, wide });

/**
 * photo:  hero photograph. Left out, the page's own image prop is used.
 * print:  a second real photo, laid over the corner of the first.
 * lead:   the cutout that steps out of the frame. [name, css width, rotation]
 * accent: a small, faster cutout nearer the visitor.
 * steps:  four photos for ProcessSteps.
 * room:   the tall photo beside IncludedChecklist, and tool, the cutout on it.
 */
export const SUBJECTS = {
  turnover: {
    print: photo('turnover-04'),
    lead: { name: 'clean-towel-stack', width: 'clamp(9rem, 21vw, 20rem)' },
    accent: { name: 'shell-1', width: 'clamp(3.5rem, 7vw, 6.5rem)', rotate: 18 },
    steps: ['turnover-03', 'turnover-11', 'turnover-02', 'turnover-01'],
    room: 'turnover-10',
    tool: 'clean-spray',
  },
  emergency: {
    photo: photo('turnover-14'),
    print: photo('turnover-29'),
    dark: true,
    lead: { name: 'clean-bucket', width: 'clamp(8.5rem, 18vw, 17rem)' },
    accent: { name: 'bubble-1', width: 'clamp(3.5rem, 8vw, 7.5rem)' },
    steps: ['turnover-18', 'turnover-16', 'turnover-32', 'turnover-25'],
    room: 'turnover-28',
    tool: 'clean-duster',
  },
  property: {
    print: photo('turnover-06'),
    lead: { name: 'clean-keys', width: 'clamp(9rem, 20vw, 19rem)', rotate: -8 },
    accent: { name: 'clean-mug', width: 'clamp(4rem, 8vw, 7.5rem)' },
    steps: ['turnover-21', 'turnover-38', 'turnover-05', 'turnover-27'],
    room: 'turnover-20',
    tool: 'clean-keys',
  },
  residential: {
    photo: photo('glass-dining-room', { objectPosition: '50% 60%' }),
    print: photo('turnover-31'),
    lead: { name: 'clean-mug', width: 'clamp(7rem, 15vw, 14rem)' },
    accent: { name: 'clean-pillow-navy', width: 'clamp(4.5rem, 9vw, 8.5rem)', rotate: 10 },
    steps: ['turnover-34', 'turnover-07', 'turnover-36', 'turnover-39'],
    room: 'turnover-31',
    tool: 'clean-duster',
  },
  deep: {
    photo: photo('turnover-06', { objectPosition: '38% 50%' }),
    print: photo('kitchen-sink-detail'),
    lead: { name: 'clean-brush', width: 'clamp(10rem, 23vw, 22rem)', rotate: -6 },
    accent: { name: 'bubble-3', width: 'clamp(3.5rem, 8vw, 8rem)' },
    steps: ['turnover-08', 'turnover-17', 'turnover-29', 'turnover-13'],
    room: 'turnover-13',
    tool: 'clean-brush',
  },
  eco: {
    photo: photo('turnover-20', { objectPosition: '62% 50%' }),
    print: photo('turnover-37'),
    lead: { name: 'clean-plant', width: 'clamp(8.5rem, 19vw, 18rem)' },
    accent: { name: 'droplet', width: 'clamp(2.75rem, 5vw, 5rem)', rotate: 12 },
    steps: ['turnover-35', 'turnover-26', 'turnover-12', 'turnover-23'],
    room: 'turnover-17',
    tool: 'clean-plant',
  },
  move: {
    photo: photo('turnover-29', { objectPosition: '45% 50%' }),
    print: photo('turnover-13'),
    lead: { name: 'clean-keys', width: 'clamp(9rem, 20vw, 19rem)', rotate: -8 },
    accent: { name: 'bubble-2', width: 'clamp(3.5rem, 8vw, 7.5rem)' },
  },
  pricing: {
    photo: legacy('swans', 'Towel swans and a welcome treat staged on a freshly made bed in a beach rental', '50% 60%', true),
    print: photo('turnover-07'),
    lead: { name: 'clean-towel-stack', width: 'clamp(9rem, 20vw, 19rem)' },
    accent: { name: 'clean-keys', width: 'clamp(4rem, 8vw, 8rem)', rotate: 14 },
    steps: ['turnover-19', 'turnover-30', 'turnover-39', 'turnover-01'],
    room: 'turnover-24',
    tool: 'clean-spray',
  },
  about: {
    print: photo('turnover-01'),
    lead: { name: 'real-crab-solo', width: 'clamp(11rem, 25vw, 24rem)', rotate: -4 },
    accent: { name: 'starfish', width: 'clamp(3.75rem, 8vw, 7.5rem)', rotate: -16 },
    steps: ['turnover-04', 'turnover-33', 'turnover-02', 'turnover-15'],
    room: 'turnover-10',
    tool: 'clean-duster',
  },
  faq: {
    print: photo('turnover-13'),
    lead: { name: 'clean-squeegee', width: 'clamp(9rem, 20vw, 18rem)', rotate: 6 },
    accent: { name: 'bubble-2', width: 'clamp(3.5rem, 8vw, 7.5rem)' },
  },
  inlet: {
    print: photo('turnover-22'),
    lead: { name: 'starfish', width: 'clamp(8.5rem, 18vw, 17rem)', rotate: -10 },
    accent: { name: 'shell-1', width: 'clamp(3.5rem, 7vw, 6.5rem)', rotate: 18 },
  },
  highrise: {
    print: photo('turnover-18'),
    lead: { name: 'clean-keys', width: 'clamp(9rem, 19vw, 18rem)', rotate: -8 },
    accent: { name: 'shell-1', width: 'clamp(3.5rem, 7vw, 6.5rem)', rotate: 18 },
  },
  mainland: {
    print: photo('turnover-34'),
    lead: { name: 'clean-plant', width: 'clamp(8.5rem, 18vw, 17rem)' },
    accent: { name: 'clean-mug', width: 'clamp(4rem, 8vw, 7.5rem)' },
  },
  surf: {
    print: photo('turnover-19'),
    lead: { name: 'mess-flipflops', width: 'clamp(9rem, 19vw, 18rem)' },
    accent: { name: 'starfish', width: 'clamp(3.75rem, 8vw, 7.5rem)', rotate: -16 },
  },
  patio: {
    print: photo('turnover-21'),
    lead: { name: 'clean-towel-stack', width: 'clamp(9rem, 19vw, 18rem)' },
    accent: { name: 'starfish', width: 'clamp(3.75rem, 8vw, 7.5rem)', rotate: -16 },
  },
  beachside: {
    print: photo('turnover-03'),
    lead: { name: 'mess-flipflops', width: 'clamp(9rem, 18vw, 17rem)', rotate: 8 },
    accent: { name: 'shell-1', width: 'clamp(3.5rem, 7vw, 6.5rem)', rotate: 18 },
  },
  beach: {
    print: photo('turnover-04'),
    lead: { name: 'shell-1', width: 'clamp(8rem, 17vw, 16rem)', rotate: -10 },
    accent: { name: 'starfish', width: 'clamp(3.75rem, 8vw, 7.5rem)', rotate: -16 },
  },
};

SUBJECTS.ormond = { ...SUBJECTS.beach, photo: photo('turnover-14') };

// First match wins, so the narrow subjects come first.
const HERO_RULES = [
  [/emergency/i, 'emergency'],
  [/property manage/i, 'property'],
  [/resident/i, 'residential'],
  [/deep/i, 'deep'],
  [/eco|green/i, 'eco'],
  [/move/i, 'move'],
  [/turnover/i, 'turnover'],
  [/pric/i, 'pricing'],
  [/about/i, 'about'],
  [/faq|question/i, 'faq'],
  [/ponce/i, 'inlet'],
  [/by-the-sea/i, 'patio'],
  [/ormond beach/i, 'ormond'],
  [/daytona beach$/i, 'beachside'],
  [/shores/i, 'highrise'],
  [/port orange/i, 'mainland'],
  [/new smyrna/i, 'surf'],
];
const SECTION_RULES = [
  [/eco-friendly|green/i, 'eco'],
  [/emergency|dispatch|triage/i, 'emergency'],
  [/deep clean|grout/i, 'deep'],
  [/portfolio walkthrough|multi-property|property management plan/i, 'property'],
  [/reset visit|residential|your home/i, 'residential'],
  [/no obligation|every tier|turnover price/i, 'pricing'],
  [/calendar|owners/i, 'about'],
];
const match = (rules, text, fallback) => rules.find(([test]) => test.test(text))?.[1] || fallback;

/** subject (a SUBJECTS key) always wins. Otherwise the last breadcrumb names the page. */
export const heroSubject = (subject, breadcrumbs) =>
  SUBJECTS[subject || match(HERO_RULES, breadcrumbs?.at(-1)?.name || '', 'beach')];

/** The same lookup for sections, which only know their own words. */
export const sectionSubject = (subject, words) =>
  SUBJECTS[subject || match(SECTION_RULES, words.join(' '), 'turnover')];

const ROOMS = [
  [/bed/i, 'turnover-11'],
  [/bath/i, 'turnover-32'],
  [/kitchen/i, 'turnover-06'],
  [/living/i, 'turnover-18'],
];
/** A real photo of the room a checklist column is about, or undefined. */
export const roomPhoto = (name) => {
  const id = match(ROOMS, name);
  return id && photo(id);
};

const LINKS = {
  '/services/vacation-rental-turnover': photo('turnover-01'),
  '/services/emergency-cleaning': photo('turnover-14'),
  '/services/property-management': legacy('livingroom2', 'Two-storey living room with ocean-facing windows after a turnover', '50% 55%'),
  '/services/residential-house-cleaning': photo('glass-dining-room', { objectPosition: '50% 60%' }),
  '/services/deep-cleaning': photo('turnover-06'),
  '/services/eco-friendly-cleaning': photo('turnover-20'),
  '/services/move-in-move-out-cleaning': photo('turnover-29'),
  '/cleaning/ormond-beach': photo('turnover-14'),
  '/cleaning/daytona-beach': photo('turnover-03'),
  '/cleaning/new-smyrna-beach': photo('turnover-19'),
  '/cleaning/ponce-inlet': photo('turnover-04'),
  '/cleaning/port-orange': photo('turnover-34'),
  '/cleaning/daytona-beach-shores': photo('turnover-18'),
  '/cleaning/ormond-by-the-sea': legacy('backtard', 'Covered patio with wicker seating swept and set', '50% 70%'),
  '/pricing': legacy('swans', 'Towel swans and a welcome treat on a freshly made bed', '50% 60%'),
  '/about': photo('turnover-25'),
  '/guides': photo('turnover-08'),
};
const GUIDE_PHOTOS = ['turnover-09', 'turnover-21', 'turnover-24', 'turnover-35', 'turnover-16', 'turnover-27', 'turnover-12'];

/** A real photo for an internal link. Guides share a pool, chosen by slug length. */
export const linkPhoto = (href) => LINKS[href]
  || (href.startsWith('/guides/') ? photo(GUIDE_PHOTOS[href.length % GUIDE_PHOTOS.length]) : undefined);
