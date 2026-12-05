export interface VerifiedHoursRow {
  day: string;
  dayIndex: number; // 0 = Sun ... 6 = Sat
  openMin: number | null;
  closeMin: number | null;
  label: string;
}

export interface BusinessConfig {
  brandName: string;
  city: string;
  country: string;
  domain: string;
  canonicalOrigin: string;
  locale: string;
  timezone: string;
  /**
   * Local demo mode enables the first-party SQLite booking engine with
   * clearly labelled illustrative demo prices, hours and barbers.
   * Switch to false once verified live business data is entered below.
   */
  demoMode: boolean;
  externalBookingProvider: {
    enabled: boolean;
    name: string;
    url: string;
    supportsServiceParam: boolean;
    serviceParamName: string;
    supportsStyleRefField: boolean;
  };
  verifiedLocation: {
    streetAddress: string;
    postcode: string;
    city: string;
    county: string;
    directionsUrl: string;
    phone: string;
    email: string;
    openingHours: VerifiedHoursRow[];
    exceptionalClosures: string[];
  };
  demoNotice: string;
}

export const businessConfig: BusinessConfig = {
  brandName: 'Re-Style Barber',
  city: 'Exeter',
  country: 'England',
  domain: 'restylebarber.co.uk',
  canonicalOrigin: 'https://restylebarber.co.uk',
  locale: 'en-GB',
  timezone: 'Europe/London',
  demoMode: true,
  externalBookingProvider: {
    enabled: false,
    name: '',
    url: '',
    supportsServiceParam: false,
    serviceParamName: 'service',
    supportsStyleRefField: false,
  },
  verifiedLocation: {
    streetAddress: '5 Iron Bridge',
    postcode: 'EX4 3RB',
    city: 'Exeter',
    county: 'Devon',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=5+Iron+Bridge,+Exeter+EX4+3RB,+United+Kingdom',
    phone: '+44 7482 636566',
    email: '',
    openingHours: [],
    exceptionalClosures: [],
  },
  demoNotice:
    'Local preview mode: illustrative demo prices, barbers and schedule are active for end-to-end booking tests. Verified shop address, hours and final prices will replace demo fixtures before live launch.',
};

export function isShopOpenNowLondon(config: BusinessConfig): {
  canCalculate: boolean;
  isOpen: boolean;
  todayLabel: string;
} {
  const { openingHours, exceptionalClosures } = config.verifiedLocation;
  if (!openingHours.length) {
    return { canCalculate: false, isOpen: false, todayLabel: '' };
  }

  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: config.timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const dateStr = `${map.year}-${map.month}-${map.day}`;
  if (exceptionalClosures.includes(dateStr)) {
    return { canCalculate: true, isOpen: false, todayLabel: 'Closed today (exceptional closure)' };
  }

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  const dow = dayMap[map.weekday] ?? -1;
  const todayRow = openingHours.find((r) => r.dayIndex === dow);
  if (!todayRow) {
    return { canCalculate: false, isOpen: false, todayLabel: '' };
  }

  if (todayRow.openMin === null || todayRow.closeMin === null) {
    return { canCalculate: true, isOpen: false, todayLabel: `Closed today (${todayRow.day})` };
  }

  const nowMin = Number(map.hour) * 60 + Number(map.minute);
  const isOpen = nowMin >= todayRow.openMin && nowMin < todayRow.closeMin;
  return {
    canCalculate: true,
    isOpen,
    todayLabel: `${todayRow.day}: ${todayRow.label}`,
  };
}
