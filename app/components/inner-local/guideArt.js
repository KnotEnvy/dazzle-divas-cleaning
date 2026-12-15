import { photo } from './photos';

// A job photo per guide (never one the article itself uses), and one piece of
// scenery standing in front of it.
// width is a percentage of the photo column.
const ART = {
  'vacation-rental-turnover-checklist': { room: 'turnover-11', name: 'clean-towel-stack', w: 900, h: 825, width: 46 },
  'airbnb-cleaning-fee-florida': { room: 'turnover-36', name: 'clean-mug', w: 637, h: 900, width: 27 },
  'volusia-county-short-term-rental-rules': { room: 'turnover-37', name: 'clean-keys', w: 900, h: 819, width: 42 },
  'daytona-race-week-bike-week-rental-prep': { room: 'turnover-03', name: 'mess-cups', w: 900, h: 781, width: 40 },
  'hurricane-prep-vacation-rental-volusia': { room: 'turnover-35', name: 'clean-bucket', w: 743, h: 900, width: 36 },
  'snowbird-season-cleaning-volusia': { room: 'turnover-29', name: 'clean-plant', w: 709, h: 900, width: 40 },
  'how-to-hire-vacation-rental-cleaner-volusia': { room: 'turnover-13', name: 'clean-spray', w: 405, h: 900, width: 23 },
};

const INDEX = { room: 'turnover-04', name: 'clean-mug', w: 637, h: 900, width: 28 };

export function guideArt(slug) {
  const { room, ...art } = ART[slug] || INDEX;
  return { ...art, photo: photo(room) };
}
