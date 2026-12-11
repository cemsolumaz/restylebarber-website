import { businessConfig } from './businessConfig';
import { IMAGE_REGISTRY } from './imageRegistry';
import { LOOKBOOK_STYLES, getLookbookStyle } from './lookbook';
import { SERVICES } from './services';

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface RouteSeoMeta {
  path: string;
  title: string;
  description: string;
  canonical: string;
  ogType: 'website' | 'article';
  ogImage: string;
  robots?: string;
  pageType: 'WebPage' | 'CollectionPage' | 'ContactPage';
  breadcrumbs: BreadcrumbItem[];
  includeFaqSchema?: boolean;
}

export const BUSINESS_ENTITY_ID = `${businessConfig.canonicalOrigin}/#business`;
export const WEBSITE_ENTITY_ID = `${businessConfig.canonicalOrigin}/#website`;

export const BUSINESS_SUMMARY =
  'Re-Style Barbers is an independent men’s barbershop located on Iron Bridge in Exeter, Devon, United Kingdom. The barbershop offers a welcoming environment and personalised men’s barbering services for local residents, students and visitors to Exeter.';

/**
 * Verified FAQs — every answer is strictly backed by confirmed business data.
 * Questions requiring unconfirmed policies (opening hours, walk-in terms, online booking)
 * are intentionally omitted until verified by the owner.
 */
export const VERIFIED_FAQS: FaqEntry[] = [
  {
    question: 'Where is Re-Style Barbers in Exeter?',
    answer:
      'Re-Style Barbers is located at 5 Iron Bridge, Exeter, Devon, EX4 3RB, United Kingdom — a short walk from Exeter city centre.',
  },
  {
    question: 'What barbering services and prices does Re-Style Barbers offer?',
    answer:
      'Verified services at Re-Style Barbers in Exeter include Haircut (£18), Skin Fade (£20), Students (£16), Clipper Cut (£14) and Beard Trim (£10).',
  },
  {
    question: 'Is Re-Style Barbers located near Exeter city centre?',
    answer:
      'Yes. The barbershop sits on historic Iron Bridge right beside Exeter city centre, convenient for local residents, Exeter students, professionals and visitors.',
  },
  {
    question: 'How can I contact Re-Style Barbers?',
    answer:
      'You can call Re-Style Barbers directly on +44 7482 636566 or visit the shop at 5 Iron Bridge, Exeter, EX4 3RB.',
  },
  {
    question: 'How do I get directions to Re-Style Barbers?',
    answer:
      'Use our verified Google Maps location link for 5 Iron Bridge, Exeter EX4 3RB to open turn-by-turn walking or driving directions straight to the shop.',
  },
];

export const PUBLIC_ROUTES: string[] = [
  '/',
  '/cuts',
  '/lookbook',
  ...LOOKBOOK_STYLES.map((s) => `/lookbook/${s.slug}`),
  '/visit',
];

function absUrl(path: string): string {
  if (path === '/') return `${businessConfig.canonicalOrigin}/`;
  return `${businessConfig.canonicalOrigin}${path.startsWith('/') ? path : `/${path}`}`;
}

export function getRouteSeoMeta(pathname: string): RouteSeoMeta {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const defaultOgImage = `${businessConfig.canonicalOrigin}/images/slots/IMG-H001.webp?v=3`;

  if (normalized === '/') {
    return {
      path: '/',
      title: 'Re-Style Barbers | Men’s Barber in Exeter, Devon',
      description:
        'Visit Re-Style Barbers on Iron Bridge in Exeter, Devon. Men’s haircuts, skin fades, student cuts, clipper cuts and beard trims near Exeter city centre.',
      canonical: absUrl('/'),
      ogType: 'website',
      ogImage: defaultOgImage,
      pageType: 'WebPage',
      breadcrumbs: [{ name: 'Home', path: '/' }],
      includeFaqSchema: true,
    };
  }

  if (normalized === '/cuts') {
    return {
      path: '/cuts',
      title: 'Cuts & Prices | Men’s Haircut, Skin Fade & Beard Trim Exeter — Re-Style Barbers',
      description:
        'View verified men’s barbering prices at Re-Style Barbers on Iron Bridge, Exeter: Haircut £18, Skin Fade £20, Students £16, Clipper Cut £14 and Beard Trim £10.',
      canonical: absUrl('/cuts'),
      ogType: 'website',
      ogImage: defaultOgImage,
      pageType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Cuts & prices', path: '/cuts' },
      ],
    };
  }

  if (normalized === '/lookbook') {
    return {
      path: '/lookbook',
      title: 'Men’s Haircut Lookbook Exeter | Style References — Re-Style Barbers',
      description:
        'Browse men’s haircut, skin fade, student cut, clipper cut and beard trim references at Re-Style Barbers in Exeter. Show your chosen cut directly to your barber.',
      canonical: absUrl('/lookbook'),
      ogType: 'website',
      ogImage: `${businessConfig.canonicalOrigin}/images/slots/IMG-V002.webp?v=3`,
      pageType: 'CollectionPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Lookbook', path: '/lookbook' },
      ],
    };
  }

  if (normalized.startsWith('/lookbook/')) {
    const slug = normalized.slice('/lookbook/'.length);
    const style = getLookbookStyle(slug);
    if (style) {
      const asset = IMAGE_REGISTRY[style.masterSlotId];
      const imgUrl = asset
        ? `${businessConfig.canonicalOrigin}${asset.src}`
        : defaultOgImage;
      return {
        path: `/lookbook/${style.slug}`,
        title: `${style.title} | Exeter Barber Style Reference — Re-Style Barbers`,
        description: `${style.description} What to ask for at Re-Style Barbers on Iron Bridge, Exeter: “${style.whatToAskFor}”`,
        canonical: absUrl(`/lookbook/${style.slug}`),
        ogType: 'article',
        ogImage: imgUrl,
        pageType: 'WebPage',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Lookbook', path: '/lookbook' },
          { name: style.shortTitle, path: `/lookbook/${style.slug}` },
        ],
      };
    }
  }

  if (normalized === '/visit') {
    return {
      path: '/visit',
      title: 'Visit Re-Style Barbers | 5 Iron Bridge, Exeter EX4 3RB',
      description:
        'Find Re-Style Barbers at 5 Iron Bridge, Exeter, Devon EX4 3RB. Call +44 7482 636566 or get Google Maps directions to our Exeter city centre barbershop.',
      canonical: absUrl('/visit'),
      ogType: 'website',
      ogImage: `${businessConfig.canonicalOrigin}/images/slots/IMG-H003.webp?v=2`,
      pageType: 'ContactPage',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Visit us', path: '/visit' },
      ],
    };
  }

  return {
    path: normalized,
    title: 'Page Not Found — Re-Style Barbers, Exeter',
    description:
      'The requested page could not be found. Visit Re-Style Barbers at 5 Iron Bridge, Exeter, Devon.',
    canonical: absUrl('/'),
    ogType: 'website',
    ogImage: defaultOgImage,
    robots: 'noindex, nofollow',
    pageType: 'WebPage',
    breadcrumbs: [{ name: 'Home', path: '/' }],
  };
}

export function buildStructuredDataGraph(meta: RouteSeoMeta): Record<string, unknown> {
  const loc = businessConfig.verifiedLocation;
  const shopPhotos = ['IMG-S002', 'IMG-S003', 'IMG-S004', 'IMG-S005', 'IMG-H003']
    .map((id) => IMAGE_REGISTRY[id])
    .filter((entry) => entry && !entry.hidden && entry.publicationStatus !== 'missing')
    .map((entry) => `${businessConfig.canonicalOrigin}${entry.src}`);

  const prices = SERVICES.map((s) => s.pricePounds);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  const businessNode: Record<string, unknown> = {
    '@type': ['HairSalon', 'LocalBusiness'],
    '@id': BUSINESS_ENTITY_ID,
    name: businessConfig.brandName,
    alternateName: ['Re-Style Barber', 'Restyle Barber Exeter', 'Restyle Barbers Exeter'],
    url: `${businessConfig.canonicalOrigin}/`,
    description: BUSINESS_SUMMARY,
    logo: {
      '@type': 'ImageObject',
      url: `${businessConfig.canonicalOrigin}/images/brand/LogoReStyle.png`,
    },
    image: shopPhotos,
    priceRange: `£${minPrice}–£${maxPrice}`,
    currenciesAccepted: 'GBP',
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.streetAddress,
      addressLocality: loc.city,
      addressRegion: loc.county,
      postalCode: loc.postcode,
      addressCountry: 'GB',
    },
    areaServed: [
      { '@type': 'City', name: 'Exeter' },
      { '@type': 'AdministrativeArea', name: 'Devon' },
      { '@type': 'AdministrativeArea', name: 'South West England' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Men’s Barbering Services',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        priceCurrency: 'GBP',
        price: String(service.pricePounds),
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          provider: { '@id': BUSINESS_ENTITY_ID },
          areaServed: { '@type': 'City', name: 'Exeter' },
        },
      })),
    },
  };

  if (loc.phone) {
    businessNode.telephone = loc.phone;
  }
  if (loc.directionsUrl) {
    businessNode.hasMap = loc.directionsUrl;
  }
  if (loc.email) {
    businessNode.email = loc.email;
  }

  const websiteNode: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': WEBSITE_ENTITY_ID,
    url: `${businessConfig.canonicalOrigin}/`,
    name: businessConfig.brandName,
    inLanguage: 'en-GB',
    publisher: { '@id': BUSINESS_ENTITY_ID },
  };

  const webPageNode: Record<string, unknown> = {
    '@type': meta.pageType,
    '@id': `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    inLanguage: 'en-GB',
    isPartOf: { '@id': WEBSITE_ENTITY_ID },
    about: { '@id': BUSINESS_ENTITY_ID },
  };

  const graph: Record<string, unknown>[] = [businessNode, websiteNode, webPageNode];

  if (meta.breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${meta.canonical}#breadcrumb`,
      itemListElement: meta.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: absUrl(crumb.path),
      })),
    });
  }

  if (meta.includeFaqSchema && VERIFIED_FAQS.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${meta.canonical}#faq`,
      mainEntity: VERIFIED_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
