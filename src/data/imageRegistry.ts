export type ImageProvenance = 'generated-editorial' | 'owner-supplied' | 'awaiting-owner';
export type PublicationStatus = 'approved-preview' | 'missing' | 'production-ready';

export interface MirrorMaskSpec {
  /** Normalised UV centre X (0..1) */
  cx: number;
  /** Normalised UV centre Y (0..1, 0 = bottom in WebGL UV) */
  cy: number;
  /** Normalised UV radius X */
  rx: number;
  /** Normalised UV radius Y */
  ry: number;
  /** Rotation in radians */
  angleRad: number;
}

export interface ImageAssetEntry {
  slotId: string;
  sourceId: string;
  label: string;
  filename: string;
  src: string;
  alt: string;
  focalPoint: string;
  targetDimensions: { width: number; height: number };
  actualDimensions: { width: number; height: number } | null;
  provenance: ImageProvenance;
  publicationStatus: PublicationStatus;
  hasMirrorMask?: boolean;
  mirrorMask?: MirrorMaskSpec;
  promptNote?: string;
}

export const IMAGE_REGISTRY: Record<string, ImageAssetEntry> = {
  'BRAND-LOGO': {
    slotId: 'BRAND-LOGO',
    sourceId: 'SRC-OWNER-LOGO-PNG',
    label: 'Approved Re-Style Barbers Exeter logo',
    filename: 'LogoReStyle.png',
    src: '/images/brand/LogoReStyle.png',
    alt: 'Re-Style Barbers Exeter',
    focalPoint: '50% 50%',
    targetDimensions: { width: 1800, height: 600 },
    actualDimensions: { width: 1800, height: 600 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
  },
  'IMG-H001': {
    slotId: 'IMG-H001',
    sourceId: 'SRC-HERO-DESKTOP-V3',
    label: 'Desktop mirror hero',
    filename: 'IMG-H001.webp',
    src: '/images/slots/IMG-H001.webp',
    alt: 'A seated client in three-quarter profile at Re-Style Barber while the barber holds a brushed-metal hand mirror catching the fresh low taper at the back of the head',
    focalPoint: '68% 35%',
    targetDimensions: { width: 3840, height: 2160 },
    actualDimensions: { width: 1920, height: 1080 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
    hasMirrorMask: true,
    mirrorMask: { cx: 0.595, cy: 0.555, rx: 0.088, ry: 0.145, angleRad: -0.1 },
  },
  'IMG-V001': {
    slotId: 'IMG-V001',
    sourceId: 'SRC-HERO-MOBILE-V3',
    label: 'Mobile vertical hero',
    filename: 'IMG-V001.webp',
    src: '/images/slots/IMG-V001.webp',
    alt: 'Vertical editorial view of a client in three-quarter profile with a barber holding a hand mirror showing the finished taper, above a calm charcoal base',
    focalPoint: '50% 24%',
    targetDimensions: { width: 2160, height: 3840 },
    actualDimensions: { width: 1080, height: 1920 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
    hasMirrorMask: true,
    mirrorMask: { cx: 0.35, cy: 0.68, rx: 0.175, ry: 0.105, angleRad: -0.08 },
  },
  'IMG-V002': {
    slotId: 'IMG-V002',
    sourceId: 'SRC-LOOK-LOW-TAPER-V3',
    label: 'Lookbook 01 — Low taper master',
    filename: 'IMG-V002.webp',
    src: '/images/slots/IMG-V002.webp',
    alt: 'Rear three-quarter editorial portrait showing a low taper around the ears and neckline with natural length through the top',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: { width: 1080, height: 1440 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-V003': {
    slotId: 'IMG-V003',
    sourceId: 'SRC-LOOK-MID-SKIN-FADE-V3',
    label: 'Lookbook 02 — Mid skin fade master',
    filename: 'IMG-V003.webp',
    src: '/images/slots/IMG-V003.webp',
    alt: 'Side three-quarter portrait showing a clean mid skin fade blended into a textured crop on top',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: { width: 1080, height: 1440 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-V004': {
    slotId: 'IMG-V004',
    sourceId: 'SRC-LOOK-FRENCH-CROP-V3',
    label: 'Lookbook 03 — French crop master',
    filename: 'IMG-V004.webp',
    src: '/images/slots/IMG-V004.webp',
    alt: 'Front three-quarter portrait showing a French crop with a short textured fringe and clean tapered sides',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: { width: 1080, height: 1440 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-V005': {
    slotId: 'IMG-V005',
    sourceId: 'SRC-LOOK-CLASSIC-SCISSOR-V3',
    label: 'Lookbook 04 — Classic scissor cut master',
    filename: 'IMG-V005.webp',
    src: '/images/slots/IMG-V005.webp',
    alt: 'Side three-quarter portrait showing a classic all-scissor cut with a natural side parting and neat sideburns',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: { width: 1080, height: 1440 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-V006': {
    slotId: 'IMG-V006',
    sourceId: 'SRC-LOOK-CURLY-TAPER-V3',
    label: 'Lookbook 05 — Curly taper master',
    filename: 'IMG-V006.webp',
    src: '/images/slots/IMG-V006.webp',
    alt: 'Side three-quarter portrait showing a crisp low curly taper around the temples and neckline with natural curly length through the top',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: { width: 1080, height: 1440 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-V006-B': {
    slotId: 'IMG-V006-B',
    sourceId: 'SRC-LOOK-CURLY-TAPER-BACK-V3',
    label: 'Lookbook 05 — Curly taper rear three-quarter',
    filename: 'IMG-V006-B.webp',
    src: '/images/slots/IMG-V006-B.webp',
    alt: 'Rear three-quarter view of the same curly taper showing the crisp low neckline taper and natural curly crown',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: { width: 1080, height: 1440 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-V007': {
    slotId: 'IMG-V007',
    sourceId: 'SRC-LOOK-CLIPPER-CUT-V3',
    label: 'Lookbook 06 — Clipper Cut master',
    filename: 'IMG-V007.webp',
    src: '/images/slots/IMG-V007.webp',
    alt: 'Side three-quarter portrait showing an even short clipper cut with neat tapered edges and neckline',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: { width: 1080, height: 1440 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-V008': {
    slotId: 'IMG-V008',
    sourceId: 'SRC-LOOK-KIDS-UNDER-12',
    label: 'Lookbook 04 — Kids Under 12 master',
    filename: 'IMG-V008.webp',
    src: '/images/slots/IMG-V008.webp',
    alt: 'Side three-quarter portrait of a boy under 12 with a neat, fresh classic short haircut',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: null,
    provenance: 'awaiting-owner',
    publicationStatus: 'missing',
    promptNote:
      'Kids Under 12 portrait pending (image generator returned temporary 503 capacity error). Retry generation or supply public/images/slots/IMG-V008.webp.',
  },
  'IMG-V009': {
    slotId: 'IMG-V009',
    sourceId: 'SRC-LOOK-OAPS',
    label: 'Lookbook 05 — OAPs master',
    filename: 'IMG-V009.webp',
    src: '/images/slots/IMG-V009.webp',
    alt: 'Side three-quarter portrait of an older gentleman with silver-grey hair in a classic tailored short back and sides cut',
    focalPoint: '50% 22%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: null,
    provenance: 'awaiting-owner',
    publicationStatus: 'missing',
    promptNote:
      'OAPs portrait pending (image generator returned temporary 503 capacity error). Retry generation or supply public/images/slots/IMG-V009.webp.',
  },
  'IMG-V010': {
    slotId: 'IMG-V010',
    sourceId: 'SRC-LOOK-BEARD-TRIM-V3',
    label: 'Lookbook 07 — Beard Trim master',
    filename: 'IMG-V010.jpg',
    src: '/images/slots/IMG-V010.jpg',
    alt: 'Close-up editorial portrait showing a freshly trimmed and sculpted beard with crisp cheek and neckline detailing',
    focalPoint: '50% 35%',
    targetDimensions: { width: 2160, height: 2880 },
    actualDimensions: { width: 1080, height: 1440 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-H002': {
    slotId: 'IMG-H002',
    sourceId: 'SRC-DETAIL-TOOLS-V3',
    label: 'At the chair — Scissors and comb detail',
    filename: 'IMG-H002.webp',
    src: '/images/slots/IMG-H002.webp',
    alt: 'Close-up editorial photograph of Japanese barber scissors and a fine dark comb in soft directional window light',
    focalPoint: '50% 50%',
    targetDimensions: { width: 3840, height: 2160 },
    actualDimensions: { width: 1920, height: 1080 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-H003': {
    slotId: 'IMG-H003',
    sourceId: 'SRC-OWNER-EXTERIOR',
    label: 'Owner-approved shop exterior',
    filename: 'IMG-H003.webp',
    src: '/images/slots/IMG-H003.webp',
    alt: 'Exterior photograph of Re-Style Barber in Exeter (awaiting owner-supplied photography)',
    focalPoint: '50% 50%',
    targetDimensions: { width: 3840, height: 2160 },
    actualDimensions: null,
    provenance: 'awaiting-owner',
    publicationStatus: 'missing',
    promptNote: 'Owner to supply real exterior photograph of the Exeter premises as public/images/slots/IMG-H003.webp.',
  },
};

export function getImageAsset(slotId: string): ImageAssetEntry | undefined {
  return IMAGE_REGISTRY[slotId];
}
