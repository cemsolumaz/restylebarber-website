export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  pricePounds: number;
  durationMin?: number;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'haircut',
    name: 'Haircut',
    description:
      'Scissor and clipper work tailored to your natural growth pattern, finished with a clean neckline.',
    pricePounds: 18,
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade',
    description:
      'Seamless blend down to bare skin around the sides and back, balanced with your preferred length on top.',
    pricePounds: 20,
  },
  {
    id: 'students',
    name: 'Students',
    description: 'Full haircut tailored to your style at our student rate.',
    pricePounds: 16,
  },
  {
    id: 'kids-under-12',
    name: 'Kids Under 12',
    description: 'Clean, patient haircut for children under 12.',
    pricePounds: 16,
  },
  {
    id: 'oaps',
    name: 'OAPs',
    description: 'Classic tailored haircut at our senior rate.',
    pricePounds: 15,
  },
  {
    id: 'clipper-cut',
    name: 'Clipper Cut',
    description: 'Even all-over clipper cut with neat, tapered edges and neckline.',
    pricePounds: 14,
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim',
    description: 'Balanced length reduction with crisp cheek and neckline detailing.',
    pricePounds: 10,
  },
];
