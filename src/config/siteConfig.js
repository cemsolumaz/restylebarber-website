/**
 * Restyle Barber — Single Source of Truth for Site Content & Business Details
 * ---------------------------------------------------------------------------
 * Edit this file to add or update prices, opening hours, street address,
 * phone number, email, social media links, and the online booking URL.
 *
 * Behaviour for empty fields:
 * - Any missing URL (booking, maps, phone, email, social links) is
 *   automatically hidden from the website so broken links are never shown.
 * - Empty prices and opening hours display a clean "To be confirmed" (TBC)
 *   placeholder until you fill them in.
 */

export const siteConfig = {
  businessName: 'Restyle Barber',
  domain: 'restylebarber.co.uk',
  siteUrl: 'https://restylebarber.co.uk',
  city: 'Exeter',
  country: 'United Kingdom',

  hero: {
    eyebrow: 'Exeter, United Kingdom',
    headline: 'Precision Cuts. Modern Grooming.',
    description:
      'A contemporary men’s barbershop in Exeter, built around sharp tailoring, classic craft, and relaxed attention to detail.',
  },

  /**
   * Online Booking
   * Paste your booking link (e.g. Fresha, Booksy, Square, Timely) into `url`.
   * While `url` is empty, no booking link is rendered on the site.
   */
  booking: {
    url: '',
    buttonLabel: 'Book an appointment',
    heading: 'Book an appointment',
    description:
      'Reserve your chair online at a time that suits you. Walk-in availability and full booking details will be published here.',
    unavailableNotice: 'Online booking link coming soon.',
  },

  /**
   * Location & Contact Details
   * Leave any unknown field as an empty string ('').
   * Empty contact details and map links are not displayed on the site.
   */
  location: {
    streetAddress: '',
    postcode: '',
    city: 'Exeter',
    country: 'United Kingdom',
    addressPendingNote: 'Full Exeter street address to be confirmed.',
    mapsUrl: '',
    mapsLabel: 'View on map',
  },

  contact: {
    phone: '',
    email: '',
    pendingNote: 'Direct contact details will be added here shortly.',
  },

  /**
   * Services & Prices
   * Fill in `price` (for example '£24') and optional `duration` (for example '30 min').
   * Leave `price` empty ('') if not yet confirmed.
   */
  servicesSection: {
    heading: 'Services & Prices',
    intro:
      'Clean, considered cuts and beard grooming tailored to your style. Confirmed pricing will be listed alongside each service below.',
    pricePendingLabel: 'Price TBC',
  },

  services: [
    {
      id: 'classic-haircut',
      name: 'Classic Haircut',
      description: 'Tailored scissor or clipper cut finished with clean neckline detailing and styling.',
      duration: '',
      price: '',
    },
    {
      id: 'skin-fade',
      name: 'Skin Fade',
      description: 'Seamless zero or foil fade blended to your preferred length and texture on top.',
      duration: '',
      price: '',
    },
    {
      id: 'restyle-cut',
      name: 'Restyle Haircut',
      description: 'Consultation-led transformation for a noticeably shorter or completely new silhouette.',
      duration: '',
      price: '',
    },
    {
      id: 'beard-trim',
      name: 'Beard Trim & Shape',
      description: 'Structured beard sculpting, crisp cheek and neck line-up, and conditioning finish.',
      duration: '',
      price: '',
    },
    {
      id: 'cut-and-beard',
      name: 'Haircut & Beard Package',
      description: 'Complete haircut or fade paired with full beard shaping and line-up.',
      duration: '',
      price: '',
    },
    {
      id: 'buzz-cut',
      name: 'Buzz Cut',
      description: 'Even all-over clipper cut with sharp tapered edges and tidy finish.',
      duration: '',
      price: '',
    },
  ],

  /**
   * Opening Hours
   * Fill in `hours` for each day (for example '09:00 – 18:00' or 'Closed').
   * Leave empty ('') while hours are yet to be confirmed.
   */
  hoursSection: {
    heading: 'Opening Hours',
    pendingLabel: 'TBC',
    pendingNote: 'Opening hours are yet to be confirmed and will be updated here soon.',
  },

  openingHours: [
    { day: 'Monday', hours: '' },
    { day: 'Tuesday', hours: '' },
    { day: 'Wednesday', hours: '' },
    { day: 'Thursday', hours: '' },
    { day: 'Friday', hours: '' },
    { day: 'Saturday', hours: '' },
    { day: 'Sunday', hours: '' },
  ],

  /**
   * Social Links
   * Add full URLs (https://...) when ready. Empty entries are hidden.
   */
  socials: [
    { label: 'Instagram', url: '' },
    { label: 'Facebook', url: '' },
    { label: 'TikTok', url: '' },
  ],
};
