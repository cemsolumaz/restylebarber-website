import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { businessConfig } from '../data/businessConfig';

interface LayoutProps {
  children: React.ReactNode;
  showMobileStickyBook?: boolean;
  devOverlay?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  showMobileStickyBook = false,
  devOverlay = false,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const location = useLocation();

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

  // Hide mobile sticky bar while an input/select/textarea is focused (mobile keyboard)
  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) {
        setInputFocused(true);
      }
    };
    const onFocusOut = () => setInputFocused(false);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  const suppressSticky =
    location.pathname.startsWith('/book') ||
    location.pathname.startsWith('/staff') ||
    inputFocused ||
    menuOpen;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header on-dark">
        <div className="container header-inner">
          <Link className="brand-lockup" to="/" aria-label="Re-Style Barber Exeter home">
            <img
              src="/images/brand/Re-Style-Logo.webp"
              alt="Re-Style Barber Exeter"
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
            <Link className="btn btn-oxblood btn-sm" to="/book">
              Book an appointment
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" key={location.pathname} className="page-transition">
        {children}
      </main>

      {showMobileStickyBook && !suppressSticky && (
        <div className="mobile-sticky-book on-dark" role="region" aria-label="Quick booking">
          <Link className="btn btn-oxblood" to="/book">
            Book an appointment
          </Link>
        </div>
      )}

      <footer className="site-footer on-dark">
        <div className="container">
          <div className="footer-grid">
            <Link className="brand-lockup" to="/" aria-label="Re-Style Barber Exeter home">
              <img
                src="/images/brand/Re-Style-Logo.webp"
                alt="Re-Style Barber Exeter"
                className="brand-logo-footer"
                loading="lazy"
                decoding="async"
              />
            </Link>

            <nav className="footer-links" aria-label="Footer">
              <Link to="/cuts">Cuts &amp; prices</Link>
              <Link to="/lookbook">Lookbook</Link>
              <Link to="/visit">Visit us</Link>
              <Link to="/book">Book an appointment</Link>
              <Link to="/staff">Staff diary</Link>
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
