export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  durationMin: number;
  pricePounds: number;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'classic-cut',
    name: 'Classic Haircut',
    description:
      'Scissor and clipper work shaped to your natural growth pattern, finished with a clean neckline.',
    durationMin: 30,
    pricePounds: 24,
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade',
    description:
      'Seamless blend down to bare skin around the sides and back, balanced with textured length on top.',
    durationMin: 40,
    pricePounds: 28,
  },
  {
    id: 'taper-fade',
    name: 'Taper Fade',
    description:
      'Clean graduation around the temples and nape while preserving natural fullness through the sides.',
    durationMin: 35,
    pricePounds: 26,
  },
  {
    id: 'scissor-restyle',
    name: 'Scissor Cut & Restyle',
    description:
      'Full consultation and all-scissor tailoring for longer shapes, side partings or a new silhouette.',
    durationMin: 45,
    pricePounds: 32,
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim & Line-Up',
    description: 'Structured length balance, crisp cheek and necklines, and conditioning finish.',
    durationMin: 20,
    pricePounds: 15,
  },
  {
    id: 'cut-and-beard',
    name: 'Haircut & Beard Trim',
    description:
      'Any haircut or fade paired with full beard shaping in one unhurried visit.',
    durationMin: 50,
    pricePounds: 36,
  },
];
