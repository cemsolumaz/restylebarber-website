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
  hidden?: boolean;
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
    sourceId: 'SRC-OWNER-BANNER-DESKTOP',
    label: 'Desktop editorial hero',
    filename: 'IMG-H001.webp',
    src: '/images/slots/IMG-H001.webp?v=3',
    alt: 'Monochrome editorial portrait of a man with textured hair looking over his shoulder at Re-Style Barber Exeter',
    focalPoint: '72% 22%',
    targetDimensions: { width: 3840, height: 2160 },
    actualDimensions: { width: 1920, height: 1080 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
    hasMirrorMask: false,
  },
  'IMG-V001': {
    slotId: 'IMG-V001',
    sourceId: 'SRC-OWNER-BANNER-MOBILE',
    label: 'Mobile vertical hero',
    filename: 'IMG-V001.webp',
    src: '/images/slots/IMG-V001.webp?v=3',
    alt: 'Vertical monochrome editorial portrait above a dark charcoal base at Re-Style Barber Exeter',
    focalPoint: '50% 10%',
    targetDimensions: { width: 2160, height: 3840 },
    actualDimensions: { width: 1080, height: 1920 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
    hasMirrorMask: false,
  },
  'IMG-V002': {
    slotId: 'IMG-V002',
    sourceId: 'SRC-LOOK-LOW-TAPER-V3',
    label: 'Lookbook 01 — Haircut master',
    filename: 'IMG-V002.webp',
    src: '/images/slots/IMG-V002.webp?v=3',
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
    sourceId: 'SRC-DETAIL-COMB-V3',
    label: 'At the chair — Barber comb detail',
    filename: 'IMG-H002.jpg',
    src: '/images/slots/IMG-H002.jpg?v=2',
    alt: 'Close-up editorial photograph of a fine dark barber comb on a textured slate stone and brushed steel surface in soft directional window light',
    focalPoint: '50% 50%',
    targetDimensions: { width: 3840, height: 2160 },
    actualDimensions: { width: 1920, height: 1080 },
    provenance: 'generated-editorial',
    publicationStatus: 'approved-preview',
  },
  'IMG-H003': {
    slotId: 'IMG-H003',
    sourceId: 'SRC-OWNER-IRON-BRIDGE',
    label: 'Iron Bridge, Exeter — Visit Us',
    filename: 'IMG-H003.webp',
    src: '/images/slots/IMG-H003.webp?v=2',
    alt: 'Historic Iron Bridge in Exeter near Re-Style Barber at 5 Iron Bridge, EX4 3RB',
    focalPoint: '50% 50%',
    targetDimensions: { width: 2100, height: 800 },
    actualDimensions: { width: 2100, height: 800 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
  },
  'IMG-S001': {
    slotId: 'IMG-S001',
    sourceId: 'SRC-OWNER-SHOP-A',
    label: 'Behind the Chair — Berkan portrait (A)',
    filename: 'IMG-S001.webp',
    src: '/images/slots/IMG-S001.webp',
    alt: 'Barber portrait (Berkan) inside Re-Style Barber in Exeter',
    focalPoint: '56% 24%',
    targetDimensions: { width: 1448, height: 1086 },
    actualDimensions: { width: 1448, height: 1086 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
    hidden: true,
  },
  'IMG-S002': {
    slotId: 'IMG-S002',
    sourceId: 'SRC-OWNER-SHOP-1',
    label: 'Behind the Chair — Barber chairs & window light (1)',
    filename: 'IMG-S002.webp',
    src: '/images/slots/IMG-S002.webp',
    alt: 'Leather barber chairs facing walnut workstations and backlit mirrors in natural daylight at Re-Style Barber',
    focalPoint: '50% 50%',
    targetDimensions: { width: 1672, height: 941 },
    actualDimensions: { width: 1672, height: 941 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
  },
  'IMG-S003': {
    slotId: 'IMG-S003',
    sourceId: 'SRC-OWNER-SHOP-2',
    label: 'Behind the Chair — Workstations & mirrors (2)',
    filename: 'IMG-S003.webp',
    src: '/images/slots/IMG-S003.webp',
    alt: 'Walnut barber counters, backlit mirrors and grooming shelves at Re-Style Barber in Exeter',
    focalPoint: '50% 50%',
    targetDimensions: { width: 1672, height: 941 },
    actualDimensions: { width: 1672, height: 941 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
  },
  'IMG-S004': {
    slotId: 'IMG-S004',
    sourceId: 'SRC-OWNER-SHOP-3',
    label: 'Behind the Chair — Main floor & price board (3)',
    filename: 'IMG-S004.webp',
    src: '/images/slots/IMG-S004.webp',
    alt: 'Interior of Re-Style Barber showing the timber price board, wall clock and waiting lounge doorway',
    focalPoint: '50% 50%',
    targetDimensions: { width: 1671, height: 941 },
    actualDimensions: { width: 1671, height: 941 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
  },
  'IMG-S005': {
    slotId: 'IMG-S005',
    sourceId: 'SRC-OWNER-SHOP-4',
    label: 'Behind the Chair — Waiting lounge (4)',
    filename: 'IMG-S005.webp',
    src: '/images/slots/IMG-S005.webp',
    alt: 'Waiting lounge at Re-Style Barber with tufted black leather armchairs, walnut coffee table and coffee station',
    focalPoint: '50% 50%',
    targetDimensions: { width: 1672, height: 941 },
    actualDimensions: { width: 1672, height: 941 },
    provenance: 'owner-supplied',
    publicationStatus: 'production-ready',
  },
};

export function getImageAsset(slotId: string): ImageAssetEntry | undefined {
  return IMAGE_REGISTRY[slotId];
}
