import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getImageAsset } from '../data/imageRegistry';
import { AssetImage } from './AssetImage';
import { Reveal } from './Reveal';

interface BehindTheChairSectionProps {
  devOverlay?: boolean;
}

const ALL_SHOP_SLOTS = ['IMG-S001', 'IMG-S002', 'IMG-S003', 'IMG-S004', 'IMG-S005'] as const;

export const BehindTheChairSection: React.FC<BehindTheChairSectionProps> = ({
  devOverlay = false,
}) => {
  const visibleSlots = useMemo(
    () => ALL_SHOP_SLOTS.filter((slotId) => !getImageAsset(slotId)?.hidden),
    []
  );

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const justSwipedRef = useRef(false);

  const openLightbox = (index: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const stepLightbox = (delta: number) => {
    setActiveIndex((prev) => {
      if (prev === null || visibleSlots.length === 0) return null;
      return (prev + delta + visibleSlots.length) % visibleSlots.length;
    });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    justSwipedRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      justSwipedRef.current = true;
      stepLightbox(dx < 0 ? 1 : -1);
      window.setTimeout(() => {
        justSwipedRef.current = false;
      }, 250);
    }
  };

  const handleMediaClick = () => {
    if (justSwipedRef.current) return;
    stepLightbox(1);
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, visibleSlots.length]);

  const activeAsset = activeIndex !== null ? getImageAsset(visibleSlots[activeIndex]) : null;

  return (
    <section
      className="section surface-ivory on-dark"
      id="behind-the-chair"
      aria-labelledby="behind-chair-heading"
    >
      <div className="container">
        <Reveal>
          <p className="eyebrow">The shop · Iron Bridge, Exeter</p>
          <h2 id="behind-chair-heading" className="display-lg">
            Behind the Chair
          </h2>
          <p className="lead muted">
            Step inside Re-Style Barber — dark timber stations, calm light and a dedicated lounge
            while you wait. Select any photograph to view it full size.
          </p>
        </Reveal>

        <div className="behind-chair-grid-2x2">
          {visibleSlots.map((slotId, idx) => {
            const asset = getImageAsset(slotId);
            return (
              <Reveal key={slotId} delayMs={idx * 70}>
                <button
                  type="button"
                  className="behind-chair-tile behind-chair-salon"
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                  aria-label={`View full-size photograph: ${asset?.alt || `Shop photograph ${idx + 1}`}`}
                >
                  <AssetImage slotId={slotId} showOverlay={devOverlay} />
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {activeIndex !== null &&
        activeAsset &&
        createPortal(
          <div
            className="shop-lightbox on-dark"
            role="dialog"
            aria-modal="true"
            aria-label="Behind the Chair photograph viewer"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <div className="shop-lightbox-dialog">
              <div className="shop-lightbox-toolbar">
                <span className="shop-lightbox-counter">
                  {activeIndex + 1} / {visibleSlots.length}
                </span>
                <div className="shop-lightbox-controls">
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous photograph"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-light btn-sm"
                    onClick={() => stepLightbox(1)}
                    aria-label="Next photograph"
                  >
                    Next
                  </button>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    className="btn btn-light btn-sm"
                    onClick={closeLightbox}
                    aria-label="Close photograph viewer"
                  >
                    Close
                  </button>
                </div>
              </div>

              <div
                className="shop-lightbox-media"
                onClick={handleMediaClick}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                title="Click or swipe for next photograph"
              >
                <img
                  key={activeAsset.slotId}
                  src={activeAsset.src}
                  alt={activeAsset.alt}
                  width={activeAsset.actualDimensions?.width}
                  height={activeAsset.actualDimensions?.height}
                  draggable={false}
                />
              </div>

              <p className="shop-lightbox-caption">{activeAsset.alt}</p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
