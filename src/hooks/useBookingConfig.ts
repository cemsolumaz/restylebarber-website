import { useEffect, useState } from 'react';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  durationMin: number;
  pricePounds: number;
  active: boolean;
  eligibleBarbers: string[];
}

export interface BarberItem {
  id: string;
  name: string;
  specialties: string[];
}

export interface BookingApiConfig {
  demoMode: boolean;
  timezone: string;
  services: ServiceItem[];
  barbers: BarberItem[];
  londonToday: string;
}

const FALLBACK_DEMO_SERVICES: ServiceItem[] = [
  {
    id: 'classic-cut',
    name: 'Classic Haircut',
    description:
      'Scissor and clipper work shaped to your natural growth pattern, finished with a clean neckline.',
    durationMin: 30,
    pricePounds: 24,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade',
    description:
      'Seamless blend down to bare skin around the sides and back, balanced with textured length on top.',
    durationMin: 40,
    pricePounds: 28,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
  {
    id: 'taper-fade',
    name: 'Taper Fade',
    description:
      'Clean graduation around the temples and nape while preserving natural fullness through the sides.',
    durationMin: 35,
    pricePounds: 26,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
  {
    id: 'scissor-restyle',
    name: 'Scissor Cut & Restyle',
    description:
      'Full consultation and all-scissor tailoring for longer shapes, side partings or a new silhouette.',
    durationMin: 45,
    pricePounds: 32,
    active: true,
    eligibleBarbers: ['barber-sam'],
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim & Line-Up',
    description: 'Structured length balance, crisp cheek and necklines, and conditioning finish.',
    durationMin: 20,
    pricePounds: 15,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
  {
    id: 'cut-and-beard',
    name: 'Haircut & Beard Trim',
    description:
      'Any haircut or fade paired with full beard shaping in one unhurried appointment.',
    durationMin: 50,
    pricePounds: 36,
    active: true,
    eligibleBarbers: ['barber-sam', 'barber-theo'],
  },
];

export function useBookingConfig() {
  const [config, setConfig] = useState<BookingApiConfig>({
    demoMode: true,
    timezone: 'Europe/London',
    services: FALLBACK_DEMO_SERVICES,
    barbers: [
      { id: 'barber-sam', name: 'Sam (Demo barber)', specialties: ['Scissor cuts', 'Tapers'] },
      { id: 'barber-theo', name: 'Theo (Demo barber)', specialties: ['Skin fades', 'Beards'] },
    ],
    londonToday: new Date().toISOString().slice(0, 10),
  });
  const [apiAvailable, setApiAvailable] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/booking/config')
      .then((res) => {
        if (!res.ok) throw new Error('API unavailable');
        return res.json();
      })
      .then((data: BookingApiConfig) => {
        if (active && data?.services?.length) {
          setConfig(data);
          setApiAvailable(true);
        }
      })
      .catch(() => {
        if (active) setApiAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { config, apiAvailable };
}

export function formatUkDate(dateStr: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(dt);
}
