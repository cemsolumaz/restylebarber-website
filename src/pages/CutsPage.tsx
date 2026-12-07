import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { SERVICES } from '../data/services';

interface CutsPageProps {
  devOverlay: boolean;
}

export const CutsPage: React.FC<CutsPageProps> = ({ devOverlay }) => {
  useEffect(() => {
    document.title = 'Cuts & Prices — Re-Style Barber, Exeter';
  }, []);

  return (
    <Layout devOverlay={devOverlay}>
      <section className="section surface-ivory on-dark">
        <div className="container">
          <p className="eyebrow">Service menu</p>
          <h1 className="display-xl">Cuts &amp; prices</h1>
          <p className="lead muted">
            Straightforward pricing at Re-Style Barber on Iron Bridge in Exeter.
          </p>

          <ul className="cut-list" style={{ marginTop: '2rem' }} aria-label="Full service menu">
            {SERVICES.map((service, idx) => (
              <li key={service.id}>
                <Reveal delayMs={idx * 50} className="cut-row">
                  <div>
                    <h2 className="cut-row-title">{service.name}</h2>
                    <p className="cut-row-desc">{service.description}</p>
                  </div>
                  <div className="cut-row-meta">
                    <div className="cut-row-pricing">
                      {service.durationMin && (
                        <span className="cut-duration">{service.durationMin} min</span>
                      )}
                      <span className="cut-price">£{service.pricePounds}</span>
                    </div>
                  </div>
                </Reveal>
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
            <Link className="btn btn-outline-light" to="/lookbook">
              Explore the lookbook
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
