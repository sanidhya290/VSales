import { clues } from './product-clues.ts';

const ranges = [
  {
    id: 'fasteners', title: 'Fasteners & clips',
    guide: 'Share diameter, thread pitch, length, material and grade. For hose clips, include the outside diameter.',
    names: 'Imported fasteners|Nuts|Hex bolts|Washers|Allen bolts|Grub screws|Machine screws|Circlips|Copper rivets|Stainless steel hose clips|Mild steel hose clips',
  },
  {
    id: 'wheels', title: 'Wheels & trolley wheels',
    guide: 'Include the wheel diameter, load per wheel, mounting type and whether you need a fixed or swivel wheel.',
    names: 'Trolley wheels|Caster wheels~castor wheels|Polypropylene wheels|Nylon wheels|Cast iron wheels|Rubber wheels|Galvanised iron castors~GI castors|Mild steel castors~MS castors',
  },
  {
    id: 'pipes', title: 'Pipes, hoses & tubing',
    guide: 'Include inner diameter, length, operating pressure and what the pipe or hose will carry.',
    names: 'PVC pipes|Corrugated PVC pipes|PVC braided hoses|Pneumatic hoses|Water hoses|Chemical hoses|Rock drill hoses|Power spray hoses|Car wash hoses|Firefighting canvas hoses|Welding hoses|Industrial hoses|Agricultural hoses|Rigid PVC duct hoses|Flexible dust hoses|SWR duct hoses|Suction hoses|Discharge hoses|Oil hoses|Extra-heavy transparent tubing|PU pneumatic pipes|PU coils|Pipe fittings',
  },
  {
    id: 'tools', title: 'Hand & pneumatic tools',
    guide: 'Include the application, size or drive and the part number or brand if available.',
    names: 'Hand tools|Pneumatic tools|PVC hammers|Pliers|Pipe dies|Ratchet dies|Hole punches|Pipe vices|Chain wrenches|Bearing pullers|Circlip pliers|Files|Drills|Clamping equipment|Welding rods|Grinding wheels|Abrasives',
  },
  {
    id: 'bearings', title: 'Bearings, seals & couplings',
    guide: 'Send a part number or the relevant shaft, bore and housing dimensions. For seals, include the operating medium.',
    names: 'Bearings|Oil seals|O-rings|Viton seals|Viper seals|Couplings|Coupling spiders|Pulleys|Chains|Sprockets',
  },
  {
    id: 'belts', title: 'Belts & conveyor spares',
    guide: 'Include the profile, width and length, or the markings from the old belt.',
    names: 'V-belts|Variable-speed belts|Timing belts|Cogged belts|Leather belts|Nylon sandwich belts|Cotton conveyor belts|Rubber conveyor belts|Perforated link belts|Ginning spares',
  },
  {
    id: 'valves', title: 'Valves & gauges',
    guide: 'Include the connection size, operating pressure and service medium.',
    names: 'Valves|Cocks|Pressure gauges',
  },
  {
    id: 'filtration', title: 'Mesh, sheets & filtration',
    guide: 'Include dimensions, material and aperture or thickness as applicable.',
    names: 'Filter cloth|Nylon mesh|Stainless steel wire mesh|Mild steel perforated sheets|Stainless steel perforated sheets|Rubber sheets|PTFE tape~Teflon tape',
  },
  {
    id: 'packing', title: 'Packing materials',
    guide: 'Include the size, roll length or pack quantity and how the material will be used.',
    names: 'PVC twine|Packing strip|Stretch film',
  },
] as const;

export const groups = ranges.map(({ names, ...range }) => ({
  ...range,
  items: names.split('|').map(entry => {
    const [name, alias] = entry.split('~');
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return { name, alias, slug, groupId: range.id };
  }),
}));

export const products = groups.flatMap(group => group.items);
export type ProductGroup = (typeof groups)[number];
export type Product = (typeof products)[number];
export type RangeId = ProductGroup['id'];

export const productPath = (slug: string) => '/products/' + slug + '/';
export const categoryPath = (id: RangeId) => '/products/category/' + id + '/';

export function searchProducts(query: string) {
  const normalise = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const terms = normalise(query).split(' ').filter(Boolean);
  return groups.map(group => ({
    ...group,
    items: group.items.filter(item => {
      const clue = clues[item.slug];
      const text = normalise([group.title, item.name, item.alias, clue?.appearance, clue?.application].join(' '));
      return terms.every(term => text.includes(term));
    }),
  })).filter(group => group.items.length);
}
