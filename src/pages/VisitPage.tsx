import React, { useEffect } from 'react';
import { AssetImage } from '../components/AssetImage';
import { Layout } from '../components/Layout';
import { businessConfig, isShopOpenNowLondon } from '../data/businessConfig';

interface VisitPageProps {
  devOverlay: boolean;
}

export const VisitPage: React.FC<VisitPageProps> = ({ devOverlay }) => {
  useEffect(() => {
    document.title = 'Visit Us — Re-Style Barber, Exeter';
  }, []);

  const loc = businessConfig.verifiedLocation;
  const openStatus = isShopOpenNowLondon(businessConfig);

  return (
    <Layout devOverlay={devOverlay}>
      <section className="section surface-dark on-dark">
        <div className="container">
          <p className="eyebrow">Visit Re-Style Barber</p>
          <h1 className="display-xl">Exeter, England</h1>
          <p className="lead muted">
            Verified address, opening hours and direct contact details appear here once confirmed by
            the shop.
          </p>

          <div className="visit-grid" style={{ marginTop: '2.5rem' }}>
            <div className="visit-panel">
              {openStatus.canCalculate && (
                <div className="status-badge">
                  <span
                    className={`status-dot${openStatus.isOpen ? '' : ' is-closed'}`}
                    aria-hidden="true"
                  />
                  <span>{openStatus.isOpen ? 'Open now' : 'Currently closed'}</span>
                </div>
              )}

              <ul className="visit-meta-list">
                <li>
                  <span className="visit-meta-label">Address</span>
                  <span>
                    {loc.streetAddress
                      ? `${loc.streetAddress}, ${loc.city}${loc.postcode ? ` ${loc.postcode}` : ''}, United Kingdom`
                      : `${loc.city}, ${loc.county} (full street address awaiting owner confirmation)`}
                  </span>
                </li>

                {loc.openingHours.length > 0 && (
                  <li>
                    <span className="visit-meta-label">Opening hours (Europe/London)</span>
                    <div style={{ display: 'grid', gap: '0.35rem', marginTop: '0.4rem' }}>
                      {loc.openingHours.map((row) => (
                        <div
                          key={row.day}
                          style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}
                        >
                          <span>{row.day}</span>
                          <span className="muted">{row.label}</span>
                        </div>
                      ))}
                    </div>
                  </li>
                )}

                {loc.phone && (
                  <li>
                    <span className="visit-meta-label">Telephone</span>
                    <a className="editorial-link" href={`tel:${loc.phone.replace(/[^+\d]/g, '')}`}>
                      {loc.phone}
                    </a>
                  </li>
                )}

                {loc.email && (
                  <li>
                    <span className="visit-meta-label">Email</span>
                    <a className="editorial-link" href={`mailto:${loc.email}`}>
                      {loc.email}
                    </a>
                  </li>
                )}

                {loc.directionsUrl && (
                  <li>
                    <a
                      className="editorial-link"
                      href={loc.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Get directions
                    </a>
                  </li>
                )}
              </ul>

              {loc.phone && (
                <div style={{ marginTop: '1.75rem' }}>
                  <a
                    className="btn btn-oxblood"
                    href={`tel:${loc.phone.replace(/[^+\d]/g, '')}`}
                  >
                    Call {loc.phone}
                  </a>
                </div>
              )}
            </div>

            <div style={{ borderRadius: '3px', overflow: 'hidden' }}>
              <AssetImage slotId="IMG-H003" showOverlay={devOverlay} />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
