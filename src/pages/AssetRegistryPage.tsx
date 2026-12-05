import React, { useState } from 'react';
import { AssetImage } from '../components/AssetImage';
import { Layout } from '../components/Layout';
import { IMAGE_REGISTRY } from '../data/imageRegistry';

export const AssetRegistryPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'missing' | 'approved'>('all');
  const [copiedId, setCopiedId] = useState('');

  const entries = Object.values(IMAGE_REGISTRY).filter((entry) => {
    if (filter === 'missing') return entry.publicationStatus === 'missing';
    if (filter === 'approved') return entry.publicationStatus !== 'missing';
    return true;
  });

  const handleCopyPath = async (slotId: string, filename: string) => {
    const targetPath = `public/images/slots/${filename}`;
    try {
      await navigator.clipboard.writeText(targetPath);
      setCopiedId(slotId);
      window.setTimeout(() => setCopiedId(''), 1800);
    } catch {
      setCopiedId(slotId);
    }
  };

  return (
    <Layout devOverlay>
      <section className="section surface-ivory on-ivory">
        <div className="container">
          <p className="eyebrow">Development only · Press Shift+I anywhere for live overlay</p>
          <h1 className="display-lg">Canonical image registry</h1>
          <p className="lead muted">
            Replace any image slot by dropping a WebP file into <code>public/images/slots/</code>{' '}
            using the exact slot filename below — no React component edits required.
          </p>

          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            {(['all', 'missing', 'approved'] as const).map((f) => (
              <button
                key={f}
                type="button"
                className={`btn btn-sm ${filter === f ? 'btn-oxblood' : 'btn-outline-dark'}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all'
                  ? 'All slots'
                  : f === 'missing'
                    ? 'Missing images'
                    : 'Populated slots'}
              </button>
            ))}
          </div>

          <div className="lookbook-grid" style={{ marginTop: '2rem' }}>
            {entries.map((entry) => (
              <article
                key={entry.slotId}
                className="booking-panel"
                style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', borderRadius: '2px' }}>
                  <AssetImage slotId={entry.slotId} showOverlay />
                </div>
                <div>
                  <strong>
                    {entry.slotId} — {entry.label}
                  </strong>
                  <p className="muted" style={{ margin: '0.25rem 0', fontSize: '0.84rem' }}>
                    Source: <code>{entry.sourceId}</code> · Provenance: {entry.provenance} · Status:{' '}
                    <strong>{entry.publicationStatus}</strong>
                  </p>
                  <p className="muted" style={{ margin: '0.25rem 0', fontSize: '0.84rem' }}>
                    Target: {entry.targetDimensions.width}×{entry.targetDimensions.height} · Actual:{' '}
                    {entry.actualDimensions
                      ? `${entry.actualDimensions.width}×${entry.actualDimensions.height}`
                      : 'Missing'}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => handleCopyPath(entry.slotId, entry.filename)}
                >
                  {copiedId === entry.slotId
                    ? 'Copied replacement path'
                    : `Copy public/images/slots/${entry.filename}`}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
