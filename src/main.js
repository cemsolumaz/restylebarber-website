import './styles/main.css';
import { siteConfig } from './config/siteConfig.js';

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function isSafeHttpUrl(value) {
  const trimmed = cleanText(value);
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function formatTelHref(phone) {
  const cleaned = cleanText(phone).replace(/[^+\d]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}

function bindStaticText() {
  const bindings = {
    businessName: siteConfig.businessName,
    heroEyebrow: siteConfig.hero.eyebrow,
    heroHeadline: siteConfig.hero.headline,
    heroDescription: siteConfig.hero.description,
    servicesHeading: siteConfig.servicesSection.heading,
    servicesIntro: siteConfig.servicesSection.intro,
    bookingHeading: siteConfig.booking.heading,
    bookingDescription: siteConfig.booking.description,
    hoursHeading: siteConfig.hoursSection.heading,
  };

  Object.entries(bindings).forEach(([key, value]) => {
    document.querySelectorAll(`[data-bind="${key}"]`).forEach((el) => {
      el.textContent = value;
    });
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function renderBookingSlots() {
  const bookingUrl = isSafeHttpUrl(siteConfig.booking.url) ? cleanText(siteConfig.booking.url) : '';
  const buttonLabel = cleanText(siteConfig.booking.buttonLabel) || 'Book an appointment';
  const unavailableNotice = cleanText(siteConfig.booking.unavailableNotice);

  document.querySelectorAll('[data-booking-slot]').forEach((slot) => {
    const variant = slot.getAttribute('data-booking-slot');
    slot.replaceChildren();

    if (bookingUrl) {
      const link = document.createElement('a');
      link.href = bookingUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = buttonLabel;
      link.className = variant === 'compact' ? 'btn btn-primary btn-compact' : 'btn btn-primary';
      slot.appendChild(link);
      return;
    }

    // Do not render a missing booking link in the compact header bar
    if (variant === 'compact') {
      return;
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = true;
    button.setAttribute('aria-disabled', 'true');
    button.className = 'btn btn-primary btn-pending';
    button.textContent = buttonLabel;
    slot.appendChild(button);

    if (unavailableNotice) {
      const notice = document.createElement('p');
      notice.className = 'booking-status';
      notice.textContent = unavailableNotice;
      slot.appendChild(notice);
    }
  });
}

function renderServices() {
  const list = document.getElementById('services-list');
  if (!list) return;

  const pendingLabel = cleanText(siteConfig.servicesSection.pricePendingLabel) || 'Price TBC';
  list.replaceChildren();

  siteConfig.services.forEach((service) => {
    const item = document.createElement('li');
    item.className = 'service-card';

    const headerWrap = document.createElement('div');

    const top = document.createElement('div');
    top.className = 'service-top';

    const title = document.createElement('h3');
    title.className = 'service-name';
    title.textContent = service.name;

    const priceValue = cleanText(service.price);
    const price = document.createElement('span');
    price.className = priceValue ? 'service-price' : 'service-price is-pending';
    price.textContent = priceValue || pendingLabel;

    top.append(title, price);
    headerWrap.appendChild(top);

    const descText = cleanText(service.description);
    if (descText) {
      const desc = document.createElement('p');
      desc.className = 'service-desc';
      desc.textContent = descText;
      headerWrap.appendChild(desc);
    }

    item.appendChild(headerWrap);

    const durationText = cleanText(service.duration);
    if (durationText) {
      const duration = document.createElement('p');
      duration.className = 'service-duration';
      duration.textContent = durationText;
      item.appendChild(duration);
    }

    list.appendChild(item);
  });
}

function renderOpeningHours() {
  const list = document.getElementById('hours-list');
  const note = document.getElementById('hours-note');
  if (!list) return;

  const pendingLabel = cleanText(siteConfig.hoursSection.pendingLabel) || 'TBC';
  let hasAnyConfirmedHours = false;
  list.replaceChildren();

  siteConfig.openingHours.forEach((entry) => {
    const row = document.createElement('div');
    row.className = 'hours-row';

    const day = document.createElement('dt');
    day.textContent = entry.day;

    const hoursValue = cleanText(entry.hours);
    const hours = document.createElement('dd');
    if (hoursValue) {
      hasAnyConfirmedHours = true;
      hours.textContent = hoursValue;
    } else {
      hours.textContent = pendingLabel;
      hours.className = 'is-pending';
    }

    row.append(day, hours);
    list.appendChild(row);
  });

  if (note) {
    const pendingNote = cleanText(siteConfig.hoursSection.pendingNote);
    if (!hasAnyConfirmedHours && pendingNote) {
      note.textContent = pendingNote;
      note.hidden = false;
    } else {
      note.hidden = true;
    }
  }
}

function renderLocationAndContact() {
  const addressBlock = document.getElementById('address-block');
  const addressNote = document.getElementById('address-note');
  const locationActions = document.getElementById('location-actions');
  const contactList = document.getElementById('contact-list');
  const contactNote = document.getElementById('contact-note');

  const street = cleanText(siteConfig.location.streetAddress);
  const postcode = cleanText(siteConfig.location.postcode);
  const cityCountry = [cleanText(siteConfig.location.city), cleanText(siteConfig.location.country)]
    .filter(Boolean)
    .join(', ');

  if (addressBlock) {
    addressBlock.replaceChildren();
    const lines = [street, cityCountry, postcode].filter(Boolean);
    lines.forEach((line) => {
      const span = document.createElement('span');
      span.className = 'address-line';
      span.textContent = line;
      addressBlock.appendChild(span);
    });
  }

  if (addressNote) {
    const pendingNote = cleanText(siteConfig.location.addressPendingNote);
    if (!street && pendingNote) {
      addressNote.textContent = pendingNote;
      addressNote.hidden = false;
    } else {
      addressNote.hidden = true;
    }
  }

  if (locationActions) {
    locationActions.replaceChildren();
    if (isSafeHttpUrl(siteConfig.location.mapsUrl)) {
      const mapLink = document.createElement('a');
      mapLink.href = cleanText(siteConfig.location.mapsUrl);
      mapLink.target = '_blank';
      mapLink.rel = 'noopener noreferrer';
      mapLink.className = 'btn btn-secondary';
      mapLink.textContent = cleanText(siteConfig.location.mapsLabel) || 'View on map';
      locationActions.appendChild(mapLink);
      locationActions.hidden = false;
    } else {
      locationActions.hidden = true;
    }
  }

  if (contactList && contactNote) {
    contactList.replaceChildren();
    const phone = cleanText(siteConfig.contact.phone);
    const email = cleanText(siteConfig.contact.email);

    if (phone) {
      const telHref = formatTelHref(phone);
      if (telHref) {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = telHref;
        link.textContent = phone;
        li.appendChild(link);
        contactList.appendChild(li);
      }
    }

    if (email && email.includes('@')) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = `mailto:${email}`;
      link.textContent = email;
      li.appendChild(link);
      contactList.appendChild(li);
    }

    const hasContacts = contactList.children.length > 0;
    contactList.hidden = !hasContacts;

    const pendingContactNote = cleanText(siteConfig.contact.pendingNote);
    if (!hasContacts && pendingContactNote) {
      contactNote.textContent = pendingContactNote;
      contactNote.hidden = false;
    } else {
      contactNote.hidden = true;
    }
  }
}

function renderSocialLinks() {
  const socialList = document.getElementById('social-list');
  if (!socialList) return;

  socialList.replaceChildren();
  const validSocials = (siteConfig.socials || []).filter((item) => isSafeHttpUrl(item.url));

  if (validSocials.length === 0) {
    socialList.hidden = true;
    return;
  }

  validSocials.forEach((item) => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = cleanText(item.url);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = item.label;
    li.appendChild(link);
    socialList.appendChild(li);
  });

  socialList.hidden = false;
}

function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-navigation');
  if (!toggle || !nav) return;

  const setOpen = (isOpen) => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    nav.classList.toggle('is-open', isOpen);
  };

  toggle.addEventListener('click', () => {
    const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!currentlyOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
}

bindStaticText();
renderBookingSlots();
renderServices();
renderOpeningHours();
renderLocationAndContact();
renderSocialLinks();
initMobileNav();
