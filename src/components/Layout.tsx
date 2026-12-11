import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { businessConfig } from '../data/businessConfig';
import { useRouteSeo } from '../hooks/useRouteSeo';
import { trackInteraction } from '../utils/analytics';

interface LayoutProps {
  children: React.ReactNode;
  devOverlay?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  devOverlay = false,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useRouteSeo();
  const phone = businessConfig.verifiedLocation.phone;
  const telHref = phone ? `tel:${phone.replace(/[^+\d]/g, '')}` : '';

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header on-dark">
        <div className="container header-inner">
          <Link className="brand-lockup" to="/" aria-label="Re-Style Barber Exeter home">
            <img
              src="/images/brand/LogoReStyle.png"
              alt="Re-Style Barbers Exeter"
              className="brand-logo-header"
              decoding="async"
            />
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
          </button>

          <nav
            id="primary-navigation"
            className={`primary-nav${menuOpen ? ' is-open' : ''}`}
            aria-label="Primary"
          >
            <ul className="nav-list">
              <li>
                <NavLink to="/cuts">Cuts &amp; prices</NavLink>
              </li>
              <li>
                <NavLink to="/lookbook">Lookbook</NavLink>
              </li>
              <li>
                <NavLink to="/visit">Visit us</NavLink>
              </li>
            </ul>
            {telHref && (
              <a
                className="btn btn-oxblood btn-sm"
                href={telHref}
                onClick={() => trackInteraction('tel_click', 'header')}
              >
                Call {phone}
              </a>
            )}
          </nav>
        </div>
      </header>

      <main id="main-content" key={location.pathname} className="page-transition">
        {children}
      </main>

      <footer className="site-footer on-dark">
        <div className="container">
          <div className="footer-grid">
            <Link className="brand-lockup" to="/" aria-label="Re-Style Barber Exeter home">
              <img
                src="/images/brand/LogoReStyle.png"
                alt="Re-Style Barbers Exeter"
                className="brand-logo-footer"
                loading="lazy"
                decoding="async"
              />
            </Link>

            <nav className="footer-links" aria-label="Footer">
              <Link to="/cuts">Cuts &amp; prices</Link>
              <Link to="/lookbook">Lookbook</Link>
              <Link to="/visit">Visit us</Link>
              {import.meta.env.DEV && <Link to="/asset-registry">Asset registry</Link>}
            </nav>
          </div>

          <div className="footer-bottom" style={{ marginTop: '1.5rem' }}>
            <span>
              &copy; {new Date().getFullYear()} {businessConfig.brandName} · {businessConfig.domain}
            </span>
            <span>
              {devOverlay ? 'Asset overlay active (Shift+I to hide)' : 'Exeter, Devon · en-GB'}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
