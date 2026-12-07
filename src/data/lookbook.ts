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
  mappedServiceId: string | null;
}

export const LOOKBOOK_STYLES: LookbookStyle[] = [
  {
    slug: 'haircut',
    title: 'Haircut — £18',
    shortTitle: 'HAIRCUT',
    homeLinkLabel: 'See the haircut',
    masterSlotId: 'IMG-V002',
    angles: [{ id: 'rear-three-quarter', label: 'Rear three-quarter', slotId: 'IMG-V002' }],
    description:
      'Scissor and clipper work tailored to your natural growth pattern, with a clean low taper around the ears and neckline. Keeps balanced length on top so it grows out neatly between visits.',
    whatToAskFor:
      'Classic tailored haircut with a low taper around the ears and neckline, leaving natural length on top.',
    mappedServiceId: 'haircut',
  },
  {
    slug: 'skin-fade',
    title: 'Skin Fade — £20',
    shortTitle: 'SKIN FADE',
    homeLinkLabel: 'See the skin fade',
    masterSlotId: 'IMG-V003',
    angles: [{ id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V003' }],
    description:
      'Seamless blend down to bare skin around the sides and back for crisp contrast, paired with textured length through the top. Easy to style day to day with matte clay or salt spray.',
    whatToAskFor:
      'Mid skin fade blended cleanly down to bare skin with textured scissor work on top.',
    mappedServiceId: 'skin-fade',
  },
  {
    slug: 'students',
    title: 'Students — £16',
    shortTitle: 'STUDENTS',
    homeLinkLabel: 'See the student cut',
    masterSlotId: 'IMG-V006',
    angles: [
      { id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V006' },
      { id: 'rear-three-quarter', label: 'Back & neckline', slotId: 'IMG-V006-B' },
    ],
    description:
      'Full tailored haircut at our student rate — whether you wear a sharp taper, textured crop or natural curls on top. Cut cleanly to hold its shape between university terms.',
    whatToAskFor:
      'Student haircut with a crisp low taper around the temples and neckline, keeping natural length and texture on top.',
    mappedServiceId: 'students',
  },
  {
    slug: 'kids-under-12',
    title: 'Kids Under 12 — £16',
    shortTitle: 'KIDS UNDER 12',
    homeLinkLabel: 'See kids under 12',
    masterSlotId: 'IMG-V008',
    angles: [{ id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V008' }],
    description:
      'A clean, patient haircut shaped for comfort and easy everyday brushing. Neat around the ears and collar without harsh lines so it stays tidy for school and weekends.',
    whatToAskFor:
      'Neat short sides with soft scissor length on top, easy to brush without product.',
    mappedServiceId: 'kids-under-12',
  },
  {
    slug: 'oaps',
    title: 'OAPs — £15',
    shortTitle: 'OAPS',
    homeLinkLabel: 'See OAPs cut',
    masterSlotId: 'IMG-V009',
    angles: [{ id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V009' }],
    description:
      'Traditional short back and sides or classic all-scissor cut tailored at our senior rate. Finished with neat sideburns, tidy ear detailing and a natural neckline.',
    whatToAskFor:
      'Classic short back and sides with scissor work on top, tidy sideburns and a natural tapered neckline.',
    mappedServiceId: 'oaps',
  },
  {
    slug: 'clipper-cut',
    title: 'Clipper Cut — £14',
    shortTitle: 'CLIPPER CUT',
    homeLinkLabel: 'See the clipper cut',
    masterSlotId: 'IMG-V007',
    angles: [{ id: 'side-three-quarter', label: 'Side three-quarter', slotId: 'IMG-V007' }],
    description:
      'Even all-over clipper cut finished with clean, tapered edges around the temples and nape. Sharp, practical and completely low-maintenance.',
    whatToAskFor:
      'All-over clipper cut at my preferred guard grade with neat tapered edges and a clean neckline.',
    mappedServiceId: 'clipper-cut',
  },
  {
    slug: 'beard-trim',
    title: 'Beard Trim — £10',
    shortTitle: 'BEARD TRIM',
    homeLinkLabel: 'See the beard trim',
    masterSlotId: 'IMG-V010',
    angles: [{ id: 'close-up', label: 'Detail view', slotId: 'IMG-V010' }],
    description:
      'Balanced length reduction and structured shaping tailored to your jaw and face shape. Finished with crisp cheek lines and a clean neckline blend.',
    whatToAskFor:
      'Even beard trim keeping natural fullness, with a crisp cheek line and clean neckline.',
    mappedServiceId: 'beard-trim',
  },
];

export function getLookbookStyle(slug: string | undefined): LookbookStyle | undefined {
  if (!slug) return undefined;
  return LOOKBOOK_STYLES.find((s) => s.slug === slug);
}
