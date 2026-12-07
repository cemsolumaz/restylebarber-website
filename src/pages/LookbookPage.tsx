import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../components/AssetImage';
import { Layout } from '../components/Layout';
import { Reveal } from '../components/Reveal';
import { LOOKBOOK_STYLES } from '../data/lookbook';

interface LookbookPageProps {
  devOverlay: boolean;
}

const SCROLL_KEY = 'restyle_lookbook_scroll_y';

export const LookbookPage: React.FC<LookbookPageProps> = ({ devOverlay }) => {
  useEffect(() => {
    document.title = 'Lookbook — Re-Style Barber, Exeter';

    const saved = sessionStorage.getItem(SCROLL_KEY);
    if (saved) {
      const y = Number(saved);
      if (!Number.isNaN(y) && y > 0) {
        requestAnimationFrame(() => window.scrollTo(0, y));
      }
    }

    const onScroll = () => {
      sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Layout devOverlay={devOverlay}>
      <section className="section surface-dark on-dark">
        <div className="container">
          <p className="eyebrow">Editorial style inspiration</p>
          <h1 className="display-xl">Lookbook</h1>
          <p className="lead muted">
            Seven haircut and grooming references matching our Cuts &amp; prices menu. Share, save
            or show any look directly to your barber in the chair.
          </p>

          <div className="lookbook-grid" style={{ marginTop: '2.5rem' }}>
            {LOOKBOOK_STYLES.map((style, idx) => (
              <Reveal key={style.slug} delayMs={(idx % 3) * 80}>
                <article className="look-feature-card">
                  <Link to={`/lookbook/${style.slug}`} className="look-image-frame">
                    <AssetImage slotId={style.masterSlotId} showOverlay={devOverlay} />
                  </Link>
                  <h2 className="look-card-title">{style.shortTitle}</h2>
                  <p className="muted" style={{ margin: 0, fontSize: '0.92rem' }}>
                    {style.title}
                  </p>
                  <Link className="editorial-link" to={`/lookbook/${style.slug}`}>
                    {style.homeLinkLabel}
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
