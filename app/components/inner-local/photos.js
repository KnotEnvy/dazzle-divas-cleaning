import { GALLERY_ITEMS } from '../gallery/galleryData';

// The company's own job photos. Alt text comes from the gallery data so each
// photo is described the same way everywhere.
const fromGallery = Object.fromEntries(
  GALLERY_ITEMS.map(({ id, after }) => [id, { src: after.src, alt: after.alt, position: after.objectPosition }]),
);

const others = {
  swans: {
    src: '/images/swans_divas.jpg',
    alt: 'Towel swans folded into a heart on a bed with a Beach House pillow after a Dazzle Divas turnover',
  },
  'swan-room': {
    src: '/images/swansAngle_divas.jpg',
    alt: 'Bedroom after a Dazzle Divas turnover: towel swans on white bedding beside a bright window',
    position: '50% 70%',
  },
  'blue-bed': {
    src: '/images/blueCrab_divas.jpg',
    alt: 'Twin bed with ocean-blue bedding and a small towel crab after a Dazzle Divas turnover',
  },
  crabs: {
    src: '/images/crabs_divas.jpg',
    alt: 'Two towel crabs on a coral bedspread after a Dazzle Divas turnover',
  },
  'round-mirror': {
    src: '/images/bath2_divas.jpg',
    alt: 'Bathroom with a glass shower and a round mirror after a Dazzle Divas turnover',
  },
};

export function photo(id) {
  const found = fromGallery[id] || others[id];
  if (!found) throw new Error(`Unknown photo: ${id}`);
  return found;
}
