import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../components/AssetImage';
import { BehindTheChairSection } from '../components/BehindTheChairSection';
import { Layout } from '../components/Layout';
import { MirrorRevealHero } from '../components/MirrorRevealHero';
import { Reveal } from '../components/Reveal';
import { businessConfig, isShopOpenNowLondon } from '../data/businessConfig';
import { LOOKBOOK_STYLES } from '../data/lookbook';
import { BUSINESS_SUMMARY, VERIFIED_FAQS } from '../data/seoConfig';
import { SERVICES } from '../data/services';
import { trackInteraction } from '../utils/analytics';

interface HomePageProps {
  devOverlay: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({ devOverlay }) => {
  useEffect(() => {
    document.title = 'Re-Style Barber — Men’s Barbershop in Exeter';
  }, []);

  const openStatus = isShopOpenNowLondon(businessConfig);
  const loc = businessConfig.verifiedLocation;
  const telHref = loc.phone ? `tel:${loc.phone.replace(/[^+\d]/g, '')}` : '';
  const featuredPrimary = LOOKBOOK_STYLES[0]; // Haircut
  const featuredSideA = LOOKBOOK_STYLES[1]; // Skin Fade
  const featuredSideB = LOOKBOOK_STYLES[4]; // Beard Trim

  return (
    <Layout devOverlay={devOverlay}>
      {/* SCENE A — THE MIRROR */}
      <MirrorRevealHero showOverlay={devOverlay} />

      {/* SCENE B — THE CUT LIST */}
      <section className="section surface-ivory on-dark" aria-labelledby="cut-list-heading">
        <div className="container">
          <Reveal>
            <div className="cut-list-header">
              <p className="eyebrow">Service menu</p>
              <h2 id="cut-list-heading" className="display-lg">
                Cuts &amp; prices
              </h2>
            </div>
          </Reveal>

          <ul className="cut-list" aria-label="Services and prices">
            {SERVICES.map((service, idx) => (
              <li key={service.id}>
                <Reveal delayMs={idx * 55} className="cut-row">
                  <div>
                    <h3 className="cut-row-title">{service.name}</h3>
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
        </div>
      </section>

      {/* SCENE C — FIND YOUR LOOK */}
      <section className="section surface-dark on-dark" aria-labelledby="find-look-heading">
        <div className="container">
          <Reveal>
            <p className="eyebrow">Editorial lookbook · Style inspiration</p>
            <h2 id="find-look-heading" className="display-lg">
              Find your look
            </h2>
            <p className="lead muted">
              Pick a reference before you sit down. Each look includes what to ask for and a
              distraction-free screen you can show your barber.
            </p>
          </Reveal>

          <div className="look-spread">
            <Reveal>
              <article className="look-feature-card">
                <Link to={`/lookbook/${featuredPrimary.slug}`} className="look-image-frame">
                  <AssetImage slotId={featuredPrimary.masterSlotId} showOverlay={devOverlay} />
                </Link>
                <h3 className="look-card-title">{featuredPrimary.shortTitle}</h3>
                <Link className="editorial-link" to={`/lookbook/${featuredPrimary.slug}`}>
                  {featuredPrimary.homeLinkLabel}
                </Link>
              </article>
            </Reveal>

            <div className="look-spread-side">
              {[featuredSideA, featuredSideB].map((style, idx) => (
                <Reveal key={style.slug} delayMs={(idx + 1) * 90}>
                  <article className="look-feature-card">
                    <Link to={`/lookbook/${style.slug}`} className="look-image-frame">
                      <AssetImage slotId={style.masterSlotId} showOverlay={devOverlay} />
                    </Link>
                    <h3 className="look-card-title">{style.shortTitle}</h3>
                    <Link className="editorial-link" to={`/lookbook/${style.slug}`}>
                      {style.homeLinkLabel}
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="look-spread-footer">
            <Link className="btn btn-outline-light" to="/lookbook">
              Explore the lookbook
            </Link>
          </div>
        </div>
      </section>

      {/* BEHIND THE CHAIR */}
      <BehindTheChairSection devOverlay={devOverlay} />

      {/* SCENE D — AT THE CHAIR */}
      <section className="section surface-dark on-dark" aria-labelledby="at-chair-heading">
        <Reveal className="container chair-grid">
          <div className="chair-media">
            <AssetImage slotId="IMG-H002" showOverlay={devOverlay} />
          </div>

          <div className="chair-copy">
            <p className="eyebrow">At the chair</p>
            <h2 id="at-chair-heading" className="display-lg">
              What shall we do today?
            </h2>
            <p>
              Tell us what you like about your current cut, what you’d change and how you wear it
              day to day. A photo helps, too.
            </p>
            <p>
              Every cut in our lookbook opens a clean, distraction-free reference card you can show
              your barber on your phone.
            </p>
            <div style={{ marginTop: '1.5rem' }}>
              <Link className="editorial-link" to="/lookbook/haircut">
                Try “Show this to your barber”
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SCENE E — VISIT RE-STYLE & FAQ */}
      <section className="section surface-ivory on-dark" aria-labelledby="visit-restyle-heading">
        <Reveal className="container visit-grid">
          <div>
            <p className="eyebrow">Visit Re-Style Barbers</p>
            <h2 id="visit-restyle-heading" className="display-lg">
              Iron Bridge, Exeter
            </h2>
            <p className="lead muted">{BUSINESS_SUMMARY}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.75rem' }}>
              {telHref && (
                <a
                  className="btn btn-oxblood"
                  href={telHref}
                  onClick={() => trackInteraction('tel_click', 'home_visit')}
                >
                  Call {loc.phone}
                </a>
              )}
              <Link className="btn btn-outline-light" to="/visit">
                Location &amp; details
              </Link>
            </div>
          </div>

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

              {openStatus.todayLabel && (
                <li>
                  <span className="visit-meta-label">Today’s hours (Europe/London)</span>
                  <span>{openStatus.todayLabel}</span>
                </li>
              )}

              {telHref && (
                <li>
                  <span className="visit-meta-label">Telephone</span>
                  <a
                    className="editorial-link"
                    href={telHref}
                    onClick={() => trackInteraction('tel_click', 'home_panel')}
                  >
                    {loc.phone}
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
                    onClick={() => trackInteraction('directions_click', 'home_panel')}
                  >
                    Get directions
                  </a>
                </li>
              )}
            </ul>
          </div>
        </Reveal>

        <div className="container faq-section-wrap">
          <Reveal>
            <p className="eyebrow">Common questions</p>
            <h2 className="display-md">Frequently asked questions</h2>
            <div className="faq-list">
              {VERIFIED_FAQS.map((faq) => (
                <details key={faq.question} className="faq-item">
                  <summary>
                    <span>{faq.question}</span>
                    <span className="faq-plus" aria-hidden="true" />
                  </summary>
                  <p className="faq-answer">{faq.answer}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};
