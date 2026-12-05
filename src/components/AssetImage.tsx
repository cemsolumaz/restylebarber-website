import React from 'react';
import { getImageAsset } from '../data/imageRegistry';

export interface AssetImageProps {
  slotId: string;
  alt?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  showOverlay?: boolean;
}

export const AssetImage: React.FC<AssetImageProps> = ({
  slotId,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  showOverlay = false,
}) => {
  const asset = getImageAsset(slotId);

  if (!asset || asset.publicationStatus === 'missing') {
    return (
      <div
        className={`asset-image-wrap ${className}`}
        style={{
          display: 'grid',
          placeItems: 'center',
          background: '#21221f',
          color: '#a8aaa6',
          padding: '1.5rem',
          textAlign: 'center',
          minHeight: '14rem',
        }}
        role="img"
        aria-label={alt || asset?.alt || `Missing image slot ${slotId}`}
      >
        <div>
          <strong style={{ display: 'block', color: '#fffcf6' }}>{slotId}</strong>
          <span style={{ fontSize: '0.85rem' }}>
            {asset?.promptNote || 'Awaiting owner-supplied photograph'}
          </span>
        </div>
        {showOverlay && (
          <span className="asset-dev-badge">
            {slotId} · MISSING
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`asset-image-wrap ${className}`}>
      <img
        src={asset.src}
        alt={alt || asset.alt}
        width={asset.actualDimensions?.width || asset.targetDimensions.width}
        height={asset.actualDimensions?.height || asset.targetDimensions.height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        style={{ objectPosition: asset.focalPoint }}
      />
      {showOverlay && (
        <span className="asset-dev-badge">
          {asset.slotId} · {asset.actualDimensions?.width}×{asset.actualDimensions?.height}
        </span>
      )}
    </div>
  );
};
