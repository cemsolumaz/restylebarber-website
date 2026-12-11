import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '../components/Layout';

export const NotFoundPage: React.FC = () => {
  return (
    <Layout>
      <section className="section surface-dark on-dark" aria-labelledby="not-found-heading">
        <div className="container">
          <p className="eyebrow">404 · Page not found</p>
          <h1 id="not-found-heading" className="display-xl">
            Page not found
          </h1>
          <p className="lead muted">
            The page you are looking for does not exist at Re-Style Barbers. Explore our Exeter
            service menu, lookbook or visit details below.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.75rem' }}>
            <Link className="btn btn-light" to="/">
              Back to home
            </Link>
            <Link className="btn btn-outline-light" to="/cuts">
              Cuts &amp; prices
            </Link>
            <Link className="btn btn-outline-light" to="/visit">
              Visit us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
