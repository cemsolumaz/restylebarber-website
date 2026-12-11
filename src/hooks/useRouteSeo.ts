import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { buildStructuredDataGraph, getRouteSeoMeta } from '../data/seoConfig';
import { trackInteraction } from '../utils/analytics';

export function useRouteSeo(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteSeoMeta(pathname);
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', meta.canonical);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', meta.canonical);

    const ldScript = document.getElementById('restyle-jsonld');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(buildStructuredDataGraph(meta));
    }

    trackInteraction('page_view');
  }, [pathname]);
}
