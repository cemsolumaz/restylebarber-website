import React, { useEffect } from 'react';
import { AssetImage } from '../components/AssetImage';
import { Layout } from '../components/Layout';
import { businessConfig, isShopOpenNowLondon } from '../data/businessConfig';
import { BUSINESS_SUMMARY } from '../data/seoConfig';
import { trackInteraction } from '../utils/analytics';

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
          <p className="eyebrow">Visit Re-Style Barbers</p>
          <h1 className="display-xl">Iron Bridge, Exeter</h1>
          <p className="lead muted">{BUSINESS_SUMMARY}</p>

          <div className="visit-grid visit-page-grid" style={{ marginTop: '2.5rem' }}>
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
                  <address className="visit-address-text">
                    {loc.streetAddress
                      ? `${loc.streetAddress}, ${loc.city}, ${loc.county} ${loc.postcode}, United Kingdom`
                      : `${loc.city}, ${loc.county}`}
                  </address>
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
                    <a
                      className="editorial-link"
                      href={`tel:${loc.phone.replace(/[^+\d]/g, '')}`}
                      onClick={() => trackInteraction('tel_click', 'visit_panel')}
                    >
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
                      onClick={() => trackInteraction('directions_click', 'visit_panel')}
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
                    onClick={() => trackInteraction('tel_click', 'visit_cta')}
                  >
                    Call {loc.phone}
                  </a>
                </div>
              )}
            </div>

            <div className="visit-bridge-media">
              <AssetImage slotId="IMG-H003" showOverlay={devOverlay} />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
