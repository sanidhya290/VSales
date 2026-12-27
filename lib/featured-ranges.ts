import { groups, type RangeId } from './catalog.ts';

export const mainRanges = [
  { id: 'fasteners', label: 'Fasteners', examples: 'Nuts, bolts, washers and clips' },
  { id: 'wheels', label: 'Trolley wheels', examples: 'Castors and industrial wheels' },
  { id: 'pipes', label: 'Pipes & hoses', examples: 'PVC, tubing and fittings' },
] as const;

const additionalRanges = [
  { id: 'tools', label: 'Hand tools' },
  { id: 'bearings', label: 'Bearings & seals' },
  { id: 'belts', label: 'Belts & conveyors' },
] as const;

export const featuredRanges = [...mainRanges, ...additionalRanges].map(range => {
  const group = groups.find(group => group.id === range.id);
  if (!group) throw new Error('Unknown featured range: ' + range.id);
  return { ...group, ...range };
});

export type FeaturedRange = (typeof featuredRanges)[number];

export function rangePath(id: RangeId) {
  return '/products/?range=' + encodeURIComponent(id) + '#catalogue-results';
}
