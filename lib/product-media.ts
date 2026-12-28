import type { Product, ProductGroup } from './catalog.ts';

export type ProductView = {
  file: string;
  label: string;
  alt: string;
  caption: string;
  family?: boolean;
};

const itemMedia: Record<string, ProductView[] | undefined> = {
  'pneumatic-tools': [
    { file: 'pneumatic-ratchet-example', label: 'Air ratchet', alt: 'Pneumatic ratchet with a metal air inlet', caption: 'Check the air connector, drive size and pressure rating on the tool.' },
  ],
  'pvc-hammers': [
    { file: 'soft-face-hammer-example', label: 'Soft-face hammer', alt: 'Workshop hammer with pale plastic striking faces', caption: 'Compare the diameter and material of the striking faces.' },
  ],
  pliers: [
    { file: 'combination-pliers-example', label: 'Combination pliers', alt: 'Combination pliers with black grips and serrated jaws', caption: 'Check the jaw shape and overall length against the tool you need.' },
  ],
  'v-belts': [
    { file: 'v-belt-overview', label: 'Whole belt', alt: 'Continuous loop of a classic black wrapped V-belt', caption: 'Start with the overall shape and the printing on the outside of your old belt.' },
    { file: 'v-belt-profile', label: 'Cross section', alt: 'Cut end of a V-belt with a wide top, narrow bottom and two sloping sides', caption: 'The wider top and narrower base form the wedge profile.' },
    { file: 'v-belt-pulley', label: 'Pulley fit', alt: 'Black V-belt seated in the groove of a metal pulley', caption: 'A V-belt runs in a grooved pulley. A toothed pulley is a clue to check timing belts.' },
  ],
  'timing-belts': [
    { file: 'timing-belt-detail', label: 'Toothed face', alt: 'Timing belt with regular teeth on the inside of the loop', caption: 'Check the tooth profile and the spacing between teeth.' },
  ],
  'cogged-belts': [
    { file: 'cogged-belt-detail', label: 'Notched face', alt: 'Cogged V-belt with sloping sides and flex notches', caption: 'Look for angled sidewalls alongside the flex notches.' },
  ],
  'variable-speed-belts': [
    { file: 'variable-speed-belt-detail', label: 'Width and profile', alt: 'Wide black variable-speed drive belt', caption: 'Check the drive model and belt markings, then compare belt width and profile.' },
  ],
};

export const familyDetails = {
  fasteners: { clue: 'Threaded pieces, washers and clips', imageAlt: 'Examples of steel bolts, a nut and a washer' },
  wheels: { clue: 'Cart wheels, bracket mounts and trolley castors', imageAlt: 'Example of a trolley castor with a mounting bracket' },
  pipes: { clue: 'Smooth or ribbed tubes, flexible hoses and connectors', imageAlt: 'Examples of pipes and a flexible hose' },
  tools: { clue: 'Handheld, air-powered or bench-mounted workshop tools', imageAlt: 'Examples of hand tools' },
  bearings: { clue: 'Shaft rings, sealing lips and coupling inserts', imageAlt: 'Examples of bearings, a seal and coupling hardware' },
  belts: { clue: 'Rubber loops, toothed belts and flat conveyor bands', imageAlt: 'Examples of industrial drive belts' },
  valves: { clue: 'Pipe fittings with handles or pressure dials', imageAlt: 'Examples of a shutoff valve and a pressure gauge' },
  filtration: { clue: 'Woven mesh, filter cloth and sheets with punched holes', imageAlt: 'Examples of wire mesh, filter fabric and a perforated sheet' },
  packing: { clue: 'Twine, straps and film used to wrap or secure packages', imageAlt: 'Examples of packing twine, strapping and stretch film' },
};

export function productMedia(item: Product, group: ProductGroup): ProductView[] {
  return itemMedia[item.slug] ?? [{
    file: group.id,
    label: 'Range illustration',
    alt: familyDetails[group.id].imageAlt,
    caption: familyDetails[group.id].clue + '.',
    family: true,
  }];
}
