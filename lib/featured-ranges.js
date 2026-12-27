import { groups } from './catalog.js';

export const mainRanges = [
  { id: 'fasteners', label: 'Fasteners', examples: 'Nuts, bolts, washers and clips' },
  { id: 'wheels', label: 'Trolley wheels', examples: 'Castors and industrial wheels' },
  { id: 'pipes', label: 'Pipes & hoses', examples: 'PVC, tubing and fittings' },
];

const additionalRanges = [
  { id: 'tools', label: 'Hand tools' },
  { id: 'bearings', label: 'Bearings & seals' },
  { id: 'belts', label: 'Belts & conveyors' },
];

export const featuredRanges = [...mainRanges, ...additionalRanges].map(range => ({
  ...groups.find(group => group.id === range.id),
  ...range,
}));

export function rangePath(id) {
  return '/products/?range=' + encodeURIComponent(id) + '#catalogue-results';
}
