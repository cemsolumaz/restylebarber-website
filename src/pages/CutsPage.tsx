import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { businessConfig } from '../data/businessConfig';
import { useBookingConfig } from '../hooks/useBookingConfig';

interface CutsPageProps {
  devOverlay: boolean;
}

export const CutsPage: React.FC<CutsPageProps> = ({ devOverlay }) => {
  const { config } = useBookingConfig();

  useEffect(() => {
    document.title = 'Cuts & Prices — Re-Style Barber, Exeter';
  }, []);

  return (
    <Layout devOverlay={devOverlay}>
      <section className="section surface-ivory on-ivory">
        <div className="container">
          <p className="eyebrow">Service menu</p>
          <h1 className="display-xl">Cuts &amp; prices</h1>
          <p className="lead muted">
            Straightforward pricing and realistic appointment durations in Exeter. Select any
            service below to go straight into booking with it pre-selected.
          </p>

          {config.demoMode && (
            <p className="demo-pill" style={{ marginTop: '1.5rem' }} role="note">
              {businessConfig.demoNotice}
            </p>
          )}

          <ul className="cut-list" style={{ marginTop: '2rem' }} aria-label="Full service menu">
            {config.services.map((service) => (
              <li key={service.id} className="cut-row">
                <div>
                  <h2 className="cut-row-title">{service.name}</h2>
                  <p className="cut-row-desc">{service.description}</p>
                </div>
                <div className="cut-row-meta">
                  <div className="cut-row-pricing">
                    <span className="cut-duration">{service.durationMin} min</span>
                    <span className="cut-price">£{service.pricePounds}</span>
                  </div>
                  <Link
                    className="btn btn-oxblood btn-sm"
                    to={`/book?service=${encodeURIComponent(service.id)}`}
                  >
                    Book this service
                  </Link>
                </div>
              </li>
            ))}
          </ul>

          <div
            className="rule-top"
            style={{
              marginTop: '3rem',
              paddingTop: '2rem',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <div>
              <h2 className="display-md">Not sure which cut fits?</h2>
              <p className="muted" style={{ margin: '0.4rem 0 0' }}>
                Browse the lookbook for style references and “What to ask for” wording.
              </p>
            </div>
            <Link className="btn btn-outline-dark" to="/lookbook">
              Explore the lookbook
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
