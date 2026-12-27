import { clues } from './product-clues.ts';
import type { Product, ProductGroup } from './catalog.ts';

const checklists = {
  fasteners: ['Thread outside diameter and pitch', 'Length and head or drive shape', 'Material, coating or grade marks'],
  wheels: ['Wheel diameter and width', 'Mounting plate or stem dimensions', 'Fixed or swivelling bracket and load per wheel'],
  pipes: ['Inside diameter and the length you need', 'Printed pressure or service markings', 'Fluid or air carried and both connection ends'],
  tools: ['What the tool is used for', 'Jaw, drive, bore or thread size', 'Any brand or model numbers stamped on it'],
  bearings: ['Every letter and number on the old part', 'Inner diameter, outer diameter and width', 'Seal arrangement, machine model or housing'],
  belts: ['Every letter and number printed on the belt', 'Top width, height and length if known', 'Pulley shape and the equipment model'],
  valves: ['Port size and thread or connector type', 'Service medium and operating pressure', 'Any ratings marked on the body or dial'],
  filtration: ['Dimensions of the sheet or roll', 'Aperture, mesh size or filtration rating', 'Material grade and thickness where applicable'],
  packing: ['Width, roll length or quantity needed', 'Material or packaging markings', 'What you need to wrap, strap or tie'],
};

const mostSimilar: Record<string, string[] | undefined> = {
  'v-belts': ['timing-belts', 'cogged-belts', 'variable-speed-belts'],
  'timing-belts': ['v-belts', 'cogged-belts', 'variable-speed-belts'],
  'cogged-belts': ['v-belts', 'timing-belts', 'variable-speed-belts'],
  'variable-speed-belts': ['v-belts', 'cogged-belts', 'timing-belts'],
};

export function identification(item: Product) {
  return { ...clues[item.slug], checklist: checklists[item.groupId] };
}

export type ProductIdentification = ReturnType<typeof identification>;

export function relatedProducts(item: Product, group: ProductGroup) {
  const similar = mostSimilar[item.slug];
  if (similar) return similar.map(slug => group.items.find(product => product.slug === slug)).filter(product => product !== undefined);
  return group.items.filter(product => product.slug !== item.slug).slice(0, 3);
}

export const recognitionSearches = [
  { label: 'Wedge-shaped belt', query: 'wedge shaped belt' },
  { label: 'Wheel with a mounting plate', query: 'wheel mounting plate' },
  { label: 'Bolt with a hex socket', query: 'hex socket' },
  { label: 'Round rubber seal', query: 'round rubber loop' },
];
