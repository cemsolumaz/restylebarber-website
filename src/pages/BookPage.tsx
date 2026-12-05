import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AssetImage } from '../components/AssetImage';
import { Layout } from '../components/Layout';
import { businessConfig } from '../data/businessConfig';
import { getLookbookStyle } from '../data/lookbook';
import { formatUkDate, useBookingConfig } from '../hooks/useBookingConfig';

interface SlotOption {
  time24: string;
  label: string;
  startMin: number;
  availableBarberIds: string[];
}

interface AvailabilityResponse {
  date: string;
  closed: boolean;
  slots: SlotOption[];
  nextAvailable: { date: string; firstSlot: SlotOption } | null;
}

interface ConfirmedReservation {
  id: number;
  reference: string;
  manageToken: string;
  serviceId: string;
  serviceName: string;
  barberId: string;
  barberName: string;
  date: string;
  startTime: string;
  startTimeUk: string;
  endTimeUk: string;
  durationMin: number;
  pricePounds: number;
  customerName: string;
  styleId: string;
  status: string;
}

interface BookPageProps {
  devOverlay: boolean;
}

function addDays(dateStr: string, offset: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + offset)).toISOString().slice(0, 10);
}

function makeIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `rs-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export const BookPage: React.FC<BookPageProps> = ({ devOverlay }) => {
  const [searchParams] = useSearchParams();
  const { config, apiAvailable } = useBookingConfig();

  const initialServiceParam = searchParams.get('service') || '';
  const initialStyleParam = searchParams.get('style') || '';

  const [step, setStep] = useState<number>(1);
  const [serviceId, setServiceId] = useState<string>(initialServiceParam);
  const [barberId, setBarberId] = useState<string>('any');
  const [selectedDate, setSelectedDate] = useState<string>(config.londonToday);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [attachedStyleSlug, setAttachedStyleSlug] = useState<string>(initialStyleParam);

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');

  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [alternatives, setAlternatives] = useState<SlotOption[]>([]);
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() => makeIdempotencyKey());
  const [confirmation, setConfirmation] = useState<ConfirmedReservation | null>(null);
  const [emailNotice, setEmailNotice] = useState('');

  useEffect(() => {
    document.title = 'Book an Appointment — Re-Style Barber, Exeter';
  }, []);

  // Ensure initial service and date stay valid once API config loads
  useEffect(() => {
    if (!config.services.length) return;
    const validParam = config.services.find((s) => s.id === initialServiceParam);
    if (validParam && !serviceId) {
      setServiceId(validParam.id);
    } else if (!serviceId) {
      setServiceId(config.services[0].id);
    }
    if (config.londonToday && !selectedDate) {
      setSelectedDate(config.londonToday);
    }
  }, [config, initialServiceParam, serviceId, selectedDate]);

  // If URL already pre-selected a valid service, start on step 2 (or step 3 if single barber)
  useEffect(() => {
    if (!initialServiceParam || !config.services.length) return;
    const svc = config.services.find((s) => s.id === initialServiceParam);
    if (!svc) return;
    setServiceId(svc.id);
    if (svc.eligibleBarbers.length === 1) {
      setBarberId(svc.eligibleBarbers[0]);
      setStep(3);
    } else {
      setStep(2);
    }
  }, [initialServiceParam, config.services]);

  const selectedService = useMemo(
    () => config.services.find((s) => s.id === serviceId) || config.services[0],
    [config.services, serviceId]
  );

  const eligibleBarbers = useMemo(() => {
    if (!selectedService) return config.barbers;
    return config.barbers.filter((b) => selectedService.eligibleBarbers.includes(b.id));
  }, [config.barbers, selectedService]);

  const skipBarberStep = eligibleBarbers.length <= 1;

  // Keep barberId valid when service changes
  useEffect(() => {
    if (!selectedService) return;
    if (eligibleBarbers.length === 1) {
      setBarberId(eligibleBarbers[0].id);
    } else if (barberId !== 'any' && !eligibleBarbers.some((b) => b.id === barberId)) {
      setBarberId('any');
    }
  }, [selectedService, eligibleBarbers, barberId]);

  // Fetch genuine availability whenever service, barber, or date changes
  useEffect(() => {
    if (!selectedService || !selectedDate || !apiAvailable) return;
    let active = true;
    setLoadingSlots(true);
    setErrorMsg('');

    const qs = new URLSearchParams({
      serviceId: selectedService.id,
      barberId,
      date: selectedDate,
    });

    fetch(`/api/booking/availability?${qs.toString()}`)
      .then((res) => res.json())
      .then((data: AvailabilityResponse) => {
        if (!active) return;
        setAvailability(data);
        setLoadingSlots(false);
        if (selectedTime && !data.slots.some((s) => s.time24 === selectedTime)) {
          setSelectedTime('');
        }
      })
      .catch(() => {
        if (active) {
          setLoadingSlots(false);
          setErrorMsg('Could not load live availability. Please try again.');
        }
      });

    return () => {
      active = false;
    };
  }, [selectedService, barberId, selectedDate, apiAvailable]);

  const dateChoices = useMemo(() => {
    const base = config.londonToday || new Date().toISOString().slice(0, 10);
    return Array.from({ length: 7 }, (_, i) => addDays(base, i));
  }, [config.londonToday]);

  const attachedStyle = getLookbookStyle(attachedStyleSlug);

  const selectedSlotObj = availability?.slots.find((s) => s.time24 === selectedTime);

  const handleSelectService = (newId: string) => {
    setServiceId(newId);
    setSelectedTime('');
    setAlternatives([]);
    setIdempotencyKey(makeIdempotencyKey());
  };

  const handleConfirmBooking = async () => {
    if (!selectedService || !selectedDate || !selectedTime) return;
    setSubmitting(true);
    setErrorMsg('');
    setAlternatives([]);

    try {
      const res = await fetch('/api/booking/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idempotencyKey,
          serviceId: selectedService.id,
          barberId,
          date: selectedDate,
          startTime: selectedTime,
          customerName,
          customerPhone,
          customerEmail,
          styleId: attachedStyle?.slug || '',
        }),
      });

      const data = await res.json();
      if (res.status === 409) {
        setErrorMsg(data.error || 'That time was just reserved.');
        setAlternatives(data.alternatives || []);
        setIdempotencyKey(makeIdempotencyKey());
        setSubmitting(false);
        return;
      }

      if (!res.ok) {
        setErrorMsg(data.error || 'Could not complete your booking. Please check your details.');
        setSubmitting(false);
        return;
      }

      setConfirmation(data.reservation);
      setEmailNotice(data.emailNotice || '');
      setSubmitting(false);
    } catch {
      setErrorMsg('Network error while confirming your booking. Please try again.');
      setSubmitting(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!confirmation?.manageToken) return;
    const res = await fetch(`/api/booking/manage/${confirmation.manageToken}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'cancel' }),
    });
    if (res.ok) {
      const data = await res.json();
      setConfirmation(data.reservation);
    }
  };

  const goNextFromService = () => {
    setErrorMsg('');
    setStep(skipBarberStep ? 3 : 2);
  };

  const goBackFromDate = () => {
    setErrorMsg('');
    setStep(skipBarberStep ? 1 : 2);
  };

  const validateDetailsAndContinue = () => {
    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (customerPhone.replace(/[^+\d]/g, '').length < 7) {
      setErrorMsg('Please enter a valid telephone number.');
      return;
    }
    setErrorMsg('');
    setStep(5);
  };

  const stepsMeta = [
    { num: 1, label: '1. Service' },
    ...(skipBarberStep ? [] : [{ num: 2, label: '2. Barber' }]),
    { num: 3, label: skipBarberStep ? '2. Date & time' : '3. Date & time' },
    { num: 4, label: skipBarberStep ? '3. Your details' : '4. Your details' },
    { num: 5, label: skipBarberStep ? '4. Review' : '5. Review' },
  ];

  return (
    <Layout devOverlay={devOverlay}>
      <section className="section surface-ivory on-ivory">
        <div className="container booking-container">
          <p className="eyebrow">Appointments · Exeter local time (Europe/London)</p>
          <h1 className="display-lg">Book an appointment</h1>

          {config.demoMode && (
            <p className="demo-pill" style={{ marginTop: '1rem' }} role="note">
              {businessConfig.demoNotice}
            </p>
          )}

          {!apiAvailable && (
            <div className="alert-box" role="alert">
              Live booking API is not running in this static preview. Start the local server with{' '}
              <code>npm run dev</code> or <code>npm run preview</code> to test persistent SQLite
              reservations.
            </div>
          )}

          {confirmation ? (
            <div className="booking-panel" style={{ marginTop: '1.5rem' }} role="status" aria-live="polite">
              <p className="eyebrow">
                {confirmation.status === 'cancelled' ? 'Booking cancelled' : 'Booking confirmed'}
              </p>
              <h2 className="display-md">
                Reference: {confirmation.reference}
              </h2>
              {emailNotice && (
                <p className="muted" style={{ marginTop: '0.5rem' }}>
                  {emailNotice}
                </p>
              )}

              <dl className="summary-dl">
                <div className="summary-row">
                  <dt>Status</dt>
                  <dd style={{ textTransform: 'capitalize' }}>{confirmation.status}</dd>
                </div>
                <div className="summary-row">
                  <dt>Service</dt>
                  <dd>{confirmation.serviceName}</dd>
                </div>
                <div className="summary-row">
                  <dt>Barber</dt>
                  <dd>{confirmation.barberName}</dd>
                </div>
                <div className="summary-row">
                  <dt>Date</dt>
                  <dd>{formatUkDate(confirmation.date)}</dd>
                </div>
                <div className="summary-row">
                  <dt>Time (Europe/London)</dt>
                  <dd>
                    {confirmation.startTimeUk} – {confirmation.endTimeUk}
                  </dd>
                </div>
                <div className="summary-row">
                  <dt>Total</dt>
                  <dd>£{confirmation.pricePounds}</dd>
                </div>
                {attachedStyle && (
                  <div className="summary-row">
                    <dt>Haircut reference</dt>
                    <dd>{attachedStyle.shortTitle}</dd>
                  </div>
                )}
              </dl>

              <div className="booking-footer-nav">
                <Link className="btn btn-outline-dark" to="/">
                  Back to home
                </Link>
                {confirmation.status === 'confirmed' && (
                  <button
                    type="button"
                    className="btn btn-outline-dark"
                    onClick={handleCancelBooking}
                  >
                    Cancel this appointment
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              <ol className="step-bar" aria-label="Booking progress" style={{ marginTop: '1.5rem' }}>
                {stepsMeta.map((s) => (
                  <li
                    key={s.num}
                    className={`step-pill${
                      step === s.num ? ' is-active' : step > s.num ? ' is-done' : ''
                    }`}
                    aria-current={step === s.num ? 'step' : undefined}
                  >
                    {s.label}
                  </li>
                ))}
              </ol>

              <div key={step} className="booking-panel step-transition">
                {step === 1 && (
                  <div>
                    <h2 className="display-md">Choose a service</h2>
                    <p className="muted" style={{ marginTop: '0.35rem' }}>
                      Select the cut or beard service you need.
                    </p>
                    <div className="booking-choice-list">
                      {config.services.map((svc) => (
                        <button
                          key={svc.id}
                          type="button"
                          className="booking-choice"
                          aria-pressed={svc.id === selectedService?.id}
                          onClick={() => handleSelectService(svc.id)}
                        >
                          <span>
                            <strong style={{ display: 'block' }}>{svc.name}</strong>
                            <span className="muted" style={{ fontSize: '0.88rem' }}>
                              {svc.durationMin} min
                            </span>
                          </span>
                          <strong>£{svc.pricePounds}</strong>
                        </button>
                      ))}
                    </div>
                    <div className="booking-footer-nav">
                      <Link className="btn btn-outline-dark" to="/cuts">
                        Back to cuts
                      </Link>
                      <button
                        type="button"
                        className="btn btn-oxblood"
                        onClick={goNextFromService}
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && !skipBarberStep && (
                  <div>
                    <h2 className="display-md">Choose a barber</h2>
                    <p className="muted" style={{ marginTop: '0.35rem' }}>
                      Pick a barber or choose any available barber for the widest selection of
                      times.
                    </p>
                    <div className="booking-choice-list">
                      <button
                        type="button"
                        className="booking-choice"
                        aria-pressed={barberId === 'any'}
                        onClick={() => {
                          setBarberId('any');
                          setSelectedTime('');
                        }}
                      >
                        <span>
                          <strong style={{ display: 'block' }}>Any available barber</strong>
                          <span className="muted" style={{ fontSize: '0.88rem' }}>
                            Earliest available chair
                          </span>
                        </span>
                      </button>

                      {eligibleBarbers.map((barber) => (
                        <button
                          key={barber.id}
                          type="button"
                          className="booking-choice"
                          aria-pressed={barberId === barber.id}
                          onClick={() => {
                            setBarberId(barber.id);
                            setSelectedTime('');
                          }}
                        >
                          <span>
                            <strong style={{ display: 'block' }}>{barber.name}</strong>
                            <span className="muted" style={{ fontSize: '0.88rem' }}>
                              {barber.specialties.join(' · ')}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="booking-footer-nav">
                      <button
                        type="button"
                        className="btn btn-outline-dark"
                        onClick={() => setStep(1)}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        className="btn btn-oxblood"
                        onClick={() => setStep(3)}
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h2 className="display-md">Choose a date and time</h2>
                    <p className="muted" style={{ marginTop: '0.35rem' }}>
                      Showing available slots for <strong>{selectedService?.name}</strong> (
                      {selectedService?.durationMin} min · £{selectedService?.pricePounds}) in
                      Exeter local time.
                    </p>

                    <div className="field" style={{ marginTop: '1rem' }}>
                      <label htmlFor="booking-date-select">Date</label>
                      <select
                        id="booking-date-select"
                        value={selectedDate}
                        onChange={(e) => {
                          setSelectedDate(e.target.value);
                          setSelectedTime('');
                          setIdempotencyKey(makeIdempotencyKey());
                        }}
                      >
                        {dateChoices.map((d) => (
                          <option key={d} value={d}>
                            {formatUkDate(d)}
                          </option>
                        ))}
                      </select>
                    </div>

                    {availability?.nextAvailable &&
                      availability.slots.length === 0 &&
                      availability.nextAvailable.date !== selectedDate && (
                        <div className="alert-box" role="status">
                          No available times on {formatUkDate(selectedDate)}.{' '}
                          <button
                            type="button"
                            className="editorial-link"
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                            onClick={() => {
                              setSelectedDate(availability.nextAvailable!.date);
                              setSelectedTime(availability.nextAvailable!.firstSlot.time24);
                            }}
                          >
                            Jump to next available: {formatUkDate(availability.nextAvailable.date)} at{' '}
                            {availability.nextAvailable.firstSlot.label}
                          </button>
                        </div>
                      )}

                    {loadingSlots ? (
                      <p className="muted" style={{ marginTop: '1rem' }}>
                        Checking live availability…
                      </p>
                    ) : availability && availability.slots.length > 0 ? (
                      <div className="slot-grid" role="group" aria-label="Available times">
                        {availability.slots.map((slot) => (
                          <button
                            key={slot.time24}
                            type="button"
                            className="slot-btn"
                            aria-pressed={selectedTime === slot.time24}
                            onClick={() => {
                              setSelectedTime(slot.time24);
                              setIdempotencyKey(makeIdempotencyKey());
                              setErrorMsg('');
                            }}
                          >
                            {slot.label}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="muted" style={{ marginTop: '1rem' }}>
                        {availability?.closed
                          ? 'The shop is closed on this day.'
                          : 'No remaining slots on this date.'}
                      </p>
                    )}

                    <div className="booking-footer-nav">
                      <button
                        type="button"
                        className="btn btn-outline-dark"
                        onClick={goBackFromDate}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        className="btn btn-oxblood"
                        disabled={!selectedTime}
                        onClick={() => setStep(4)}
                      >
                        Continue
                      </button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h2 className="display-md">Your details</h2>
                    <p className="muted" style={{ marginTop: '0.35rem' }}>
                      We only collect what the shop needs to hold and confirm your chair.
                    </p>

                    <div className="form-grid">
                      <div className="field">
                        <label htmlFor="customer-name">Full name</label>
                        <input
                          id="customer-name"
                          type="text"
                          autoComplete="name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Oliver Bennett"
                          required
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="customer-phone">Mobile or telephone number</label>
                        <input
                          id="customer-phone"
                          type="tel"
                          autoComplete="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="e.g. 07700 900123"
                          required
                        />
                      </div>

                      <div className="field">
                        <label htmlFor="customer-email">Email address (optional)</label>
                        <input
                          id="customer-email"
                          type="email"
                          autoComplete="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="For booking confirmation"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <div className="alert-box" role="alert">
                        {errorMsg}
                      </div>
                    )}

                    <div className="booking-footer-nav">
                      <button
                        type="button"
                        className="btn btn-outline-dark"
                        onClick={() => setStep(3)}
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        className="btn btn-oxblood"
                        onClick={validateDetailsAndContinue}
                      >
                        Review booking
                      </button>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div>
                    <h2 className="display-md">Review and confirm</h2>
                    <p className="muted" style={{ marginTop: '0.35rem' }}>
                      Check your appointment details below. You can go back to change your service,
                      barber or time without losing your contact details.
                    </p>

                    <dl className="summary-dl">
                      <div className="summary-row">
                        <dt>Service</dt>
                        <dd>{selectedService?.name}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Duration</dt>
                        <dd>{selectedService?.durationMin} min</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Barber</dt>
                        <dd>
                          {barberId === 'any'
                            ? 'Any available barber'
                            : config.barbers.find((b) => b.id === barberId)?.name || barberId}
                        </dd>
                      </div>
                      <div className="summary-row">
                        <dt>Date</dt>
                        <dd>{formatUkDate(selectedDate)}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Time (Europe/London)</dt>
                        <dd>{selectedSlotObj?.label || selectedTime}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Total</dt>
                        <dd>£{selectedService?.pricePounds}</dd>
                      </div>
                      <div className="summary-row">
                        <dt>Name</dt>
                        <dd>{customerName}</dd>
                      </div>
                    </dl>

                    {attachedStyle && (
                      <div className="style-ref-chip">
                        <AssetImage slotId={attachedStyle.masterSlotId} loading="eager" />
                        <div style={{ flex: 1 }}>
                          <span className="eyebrow" style={{ marginBottom: '0.15rem' }}>
                            Attached haircut reference
                          </span>
                          <strong style={{ display: 'block' }}>{attachedStyle.shortTitle}</strong>
                          <span className="muted" style={{ fontSize: '0.84rem' }}>
                            “{attachedStyle.whatToAskFor}”
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn btn-outline-dark btn-sm"
                          onClick={() => setAttachedStyleSlug('')}
                        >
                          Remove
                        </button>
                      </div>
                    )}

                    {errorMsg && (
                      <div className="alert-box" role="alert">
                        <p style={{ margin: 0 }}>{errorMsg}</p>
                        {alternatives.length > 0 && (
                          <div className="slot-grid" style={{ marginTop: '0.75rem' }}>
                            {alternatives.map((alt) => (
                              <button
                                key={alt.time24}
                                type="button"
                                className="slot-btn"
                                onClick={() => {
                                  setSelectedTime(alt.time24);
                                  setErrorMsg('');
                                  setAlternatives([]);
                                  setIdempotencyKey(makeIdempotencyKey());
                                }}
                              >
                                {alt.label}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="booking-footer-nav">
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn btn-outline-dark"
                          onClick={() => setStep(4)}
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-dark"
                          onClick={() => setStep(1)}
                        >
                          Change service
                        </button>
                      </div>
                      <button
                        type="button"
                        className="btn btn-oxblood"
                        disabled={submitting || !apiAvailable}
                        onClick={handleConfirmBooking}
                      >
                        {submitting ? 'Reserving chair…' : 'Confirm booking'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </Layout>
  );
};
