export interface LookbookAngle {
  id: string;
  label: string;
  slotId: string;
}

export interface LookbookStyle {
  slug: string;
  title: string;
  shortTitle: string;
  homeLinkLabel: string;
  masterSlotId: string;
  angles: LookbookAngle[];
  description: string;
  whatToAskFor: string;
  /**
   * Owner-approved mapping to a bookable service ID.
   * Style inspiration and bookable services remain separate data types:
   * multiple looks can map to one service, and a photo never determines a price.
   */
  mappedServiceId: string | null;
}

export const LOOKBOOK_STYLES: LookbookStyle[] = [
  {
    slug: 'low-taper',
    title: 'Low taper with a natural finish',
    shortTitle: 'LOW TAPER',
    homeLinkLabel: 'See the low taper',
    masterSlotId: 'IMG-V002',
    angles: [{ id: 'rear-three-quarter', label: 'Rear three-quarter', slotId: 'IMG-V002' }],
    description:
      'A clean low graduation tucked tight around the ears and neckline so the sides stay fuller and grow out evenly. Works particularly well on straight to slightly wavy hair worn with natural movement on top.',
    whatToAskFor:
      'Keep the taper low around the ears and neckline. Leave enough length on top for a natural side parting.',
    mappedServiceId: 'taper-fade',
  },
  {
    slug: 'mid-skin-fade',
    title: 'Mid skin fade with a textured top',
    shortTitle: 'MID SKIN FADE',
    homeLinkLabel: 'See the mid skin fade',
    masterSlotId: 'IMG-V003',
    angles: [{ id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V003' }],
    description:
      'Blended down to bare skin from mid-temple height for sharp contrast, paired with point-cut texture through the top. Easy to wear with a touch of matte clay or salt spray.',
    whatToAskFor:
      'Mid skin fade blended cleanly into a short, choppy textured top with a natural front hairline.',
    mappedServiceId: 'skin-fade',
  },
  {
    slug: 'french-crop',
    title: 'French crop with a short fringe',
    shortTitle: 'FRENCH CROP',
    homeLinkLabel: 'See the French crop',
    masterSlotId: 'IMG-V004',
    angles: [{ id: 'front-three-quarter', label: 'Front three-quarter', slotId: 'IMG-V004' }],
    description:
      'Brushed forward into a short, softly textured fringe with tight tapered sides that keep the outline crisp. Low-maintenance and practical for everyday wear without heavy styling.',
    whatToAskFor:
      'Short French crop with a lightly textured blunt fringe and tight tapered sides.',
    mappedServiceId: 'classic-cut',
  },
  {
    slug: 'classic-scissor-cut',
    title: 'Classic scissor cut with a side parting',
    shortTitle: 'CLASSIC SCISSOR CUT',
    homeLinkLabel: 'See the classic scissor cut',
    masterSlotId: 'IMG-V005',
    angles: [{ id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V005' }],
    description:
      'Tailored entirely with scissors to follow the natural crown and remove bulk without hard clipper lines. Leaves clean, tapered sideburns and a shape that holds together neatly between visits.',
    whatToAskFor:
      'All-scissor cut with a natural side parting, medium length on top and soft tapered edges around the ears.',
    mappedServiceId: 'scissor-restyle',
  },
  {
    slug: 'curly-taper',
    title: 'Curly taper with length through the top',
    shortTitle: 'CURLY TAPER',
    homeLinkLabel: 'See the curly taper',
    masterSlotId: 'IMG-V006',
    angles: [
      { id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V006' },
      { id: 'rear-three-quarter', label: 'Back & neckline', slotId: 'IMG-V006-B' },
    ],
    description:
      'Preserves full natural curl definition and height through the top while tightening the temples and nape into a crisp low taper. Balances clean edges with natural texture.',
    whatToAskFor:
      'Low taper at the temples and neckline, keeping natural curly length and shape through the top.',
    mappedServiceId: 'taper-fade',
  },
  {
    slug: 'crew-cut',
    title: 'Crew cut with a soft taper at the neckline',
    shortTitle: 'CREW CUT',
    homeLinkLabel: 'See the crew cut',
    masterSlotId: 'IMG-V007',
    angles: [{ id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V007' }],
    description:
      'Short, structured and balanced slightly longer towards the front hairline so it frames the face cleanly. Finished with a soft neckline taper for a tidy grow-out.',
    whatToAskFor:
      'Short crew cut slightly longer at the front, with a soft taper around the ears and neckline.',
    mappedServiceId: 'classic-cut',
  },
];

export function getLookbookStyle(slug: string | undefined): LookbookStyle | undefined {
  if (!slug) return undefined;
  return LOOKBOOK_STYLES.find((s) => s.slug === slug);
}
