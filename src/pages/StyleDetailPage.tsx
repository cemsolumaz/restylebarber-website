import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AssetImage } from '../components/AssetImage';
import { Layout } from '../components/Layout';
import { getLookbookStyle } from '../data/lookbook';
import { useBookingConfig } from '../hooks/useBookingConfig';

interface StyleDetailPageProps {
  devOverlay: boolean;
}

export const StyleDetailPage: React.FC<StyleDetailPageProps> = ({ devOverlay }) => {
  const { style: slug } = useParams<{ style: string }>();
  const style = getLookbookStyle(slug);
  const { config } = useBookingConfig();

  const [angleIndex, setAngleIndex] = useState(0);
  const [wiping, setWiping] = useState(false);
  const [barberModeOpen, setBarberModeOpen] = useState(false);
  const [copyMessage, setCopyMessage] = useState('');
  const showBarberTriggerRef = useRef<HTMLButtonElement | null>(null);
  const modalCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setAngleIndex(0);
    setCopyMessage('');
    window.scrollTo(0, 0);
    document.title = style
      ? `${style.shortTitle} — Lookbook — Re-Style Barber, Exeter`
      : 'Style not found — Re-Style Barber';
  }, [slug, style]);

  useEffect(() => {
    if (!barberModeOpen) return;
    modalCloseRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBarberModeOpen(false);
        showBarberTriggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [barberModeOpen]);

  if (!style) {
    return (
      <Layout devOverlay={devOverlay}>
        <section className="section surface-dark on-dark">
          <div className="container">
            <h1 className="display-lg">Style reference not found</h1>
            <p className="lead muted">This lookbook entry could not be found.</p>
            <div style={{ marginTop: '1.5rem' }}>
              <Link className="btn btn-outline-light" to="/lookbook">
                Back to lookbook
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  const activeAngle = style.angles[angleIndex] || style.angles[0];
  const mappedService = style.mappedServiceId
    ? config.services.find((s) => s.id === style.mappedServiceId)
    : undefined;

  const handleSelectAngle = (idx: number) => {
    if (idx === angleIndex) return;
    setAngleIndex(idx);
    setWiping(true);
    window.setTimeout(() => setWiping(false), 360);
  };

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/lookbook/${style.slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyMessage('Link copied — ready to paste or share.');
    } catch {
      setCopyMessage(`Share link: ${shareUrl}`);
    }
  };

  return (
    <Layout devOverlay={devOverlay}>
      <section className="section surface-dark on-dark">
        <div className="container">
          <div style={{ marginBottom: '1.5rem' }}>
            <Link className="editorial-link" to="/lookbook">
              ← Back to lookbook
            </Link>
          </div>

          <div className="style-detail-grid">
            <div>
              <div className={`style-photo-stage${wiping ? ' is-wiping' : ''}`}>
                <AssetImage
                  slotId={activeAngle.slotId}
                  loading="eager"
                  fetchPriority="high"
                  showOverlay={devOverlay}
                />
              </div>

              {style.angles.length > 1 && (
                <div
                  className="angle-controls"
                  role="group"
                  aria-label="Available haircut angles"
                >
                  {style.angles.map((angle, idx) => (
                    <button
                      key={angle.id}
                      type="button"
                      className="angle-btn"
                      aria-pressed={idx === angleIndex}
                      onClick={() => handleSelectAngle(idx)}
                    >
                      {angle.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="eyebrow">Style inspiration · Haircut reference</p>
              <h1 className="display-xl">{style.shortTitle}</h1>
              <p className="lead muted">{style.description}</p>

              <div className="ask-card">
                <p className="ask-card-label">What to ask for</p>
                <p className="ask-card-quote">“{style.whatToAskFor}”</p>
              </div>

              <div className="style-actions">
                <button
                  ref={showBarberTriggerRef}
                  type="button"
                  className="btn btn-light"
                  onClick={() => setBarberModeOpen(true)}
                >
                  Show this to your barber
                </button>

                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={handleCopyLink}
                >
                  Copy link
                </button>

                {mappedService && (
                  <Link
                    className="btn btn-oxblood"
                    to={`/book?service=${encodeURIComponent(mappedService.id)}&style=${encodeURIComponent(style.slug)}`}
                  >
                    Book this look
                  </Link>
                )}
              </div>

              {mappedService && (
                <p className="muted" style={{ marginTop: '0.85rem', fontSize: '0.88rem' }}>
                  Suggested service: <strong>{mappedService.name}</strong> ({mappedService.durationMin}{' '}
                  min · £{mappedService.pricePounds}). You can change the service at any point
                  during booking.
                </p>
              )}

              <p className="copy-feedback" role="status" aria-live="polite">
                {copyMessage}
              </p>
            </div>
          </div>
        </div>
      </section>

      {barberModeOpen && (
        <div
          className="barber-view-modal on-dark"
          role="dialog"
          aria-modal="true"
          aria-labelledby="barber-modal-title"
        >
          <div className="barber-view-inner">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow" style={{ margin: 0 }}>
                Show this to your barber
              </span>
              <button
                ref={modalCloseRef}
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => {
                  setBarberModeOpen(false);
                  showBarberTriggerRef.current?.focus();
                }}
              >
                Close
              </button>
            </div>

            <div className="barber-view-photo">
              <AssetImage slotId={activeAngle.slotId} loading="eager" />
            </div>

            <div className="barber-view-ref">
              <h2 id="barber-modal-title" className="display-md" style={{ marginBottom: '0.5rem' }}>
                {style.shortTitle}
              </h2>
              <p className="ask-card-quote">“{style.whatToAskFor}”</p>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};
