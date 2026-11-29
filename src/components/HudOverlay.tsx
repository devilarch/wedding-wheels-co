import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { BRAND_INFO, CHAPTERS } from '../data/weddingData';
import { BrandMark } from './BrandMark';

interface HudOverlayProps {
  activeChapter: number;
  onSelectChapter: (idx: number) => void;
  galleryOpen: boolean;
  onOpenGallery: () => void;
}

export const HudOverlay: React.FC<HudOverlayProps> = ({
  activeChapter,
  onSelectChapter,
  galleryOpen,
  onOpenGallery,
}) => {
  const navRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [clipInset, setClipInset] = useState('inset(0 80% 0 0 round 8px)');

  const updateClip = useCallback(() => {
    const container = navRef.current;
    const activeEl = tabRefs.current[activeChapter];
    if (!container || !activeEl) return;

    const totalWidth = container.offsetWidth;
    if (!totalWidth) return;

    const left = (activeEl.offsetLeft / totalWidth) * 100;
    const right = ((totalWidth - (activeEl.offsetLeft + activeEl.offsetWidth)) / totalWidth) * 100;
    setClipInset(`inset(0 ${right.toFixed(2)}% 0 ${left.toFixed(2)}% round 8px)`);
  }, [activeChapter]);

  useEffect(() => {
    updateClip();
    window.addEventListener('resize', updateClip);
    return () => window.removeEventListener('resize', updateClip);
  }, [updateClip]);

  const currentMeta = CHAPTERS[activeChapter];

  return (
    <>
      <header className="site-header">
        <button
          type="button"
          className="brand-link"
          onClick={() => onSelectChapter(0)}
          aria-label="Return to Arrival"
        >
          <BrandMark className="brand-mark-header" />
          <span className="brand-text">
            <span className="brand-name">{BRAND_INFO.name}</span>
            <span className="brand-city">{BRAND_INFO.city}</span>
          </span>
        </button>

        {/* Emil Kowalski clip-path tab bar */}
        <nav className="clip-tabs-shell" aria-label="Showroom sections">
          <div className="clip-tabs-wrap" ref={navRef}>
            <div className="clip-tabs-row">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.number}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => onSelectChapter(ch.index)}
                  aria-current={activeChapter === ch.index ? 'page' : undefined}
                  className="clip-tab-btn"
                >
                  <span className="clip-tab-num">{ch.number}</span>
                  <span>{ch.shortLabel}</span>
                </button>
              ))}
            </div>

            <div
              className="clip-tabs-row clip-tabs-active-layer"
              style={{ clipPath: clipInset }}
              aria-hidden="true"
            >
              {CHAPTERS.map((ch) => (
                <span key={ch.number} className="clip-tab-btn is-overlay">
                  <span className="clip-tab-num">{ch.number}</span>
                  <span>{ch.shortLabel}</span>
                </span>
              ))}
            </div>
          </div>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            onClick={onOpenGallery}
            aria-expanded={galleryOpen}
            className={`btn-header-action ${galleryOpen ? 'is-active' : ''}`}
          >
            <Images size={16} strokeWidth={1.5} />
            <span>Gallery</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectChapter(4)}
            className={`btn-header-action ${!galleryOpen && activeChapter === 4 ? 'is-active' : ''}`}
          >
            Contact
          </button>
        </div>
      </header>

      <footer className="site-footer">
        <div className="footer-left">
          <span className="footer-num tabular">{currentMeta.number}</span>
          <span className="footer-title">{currentMeta.label}</span>
          <span className="footer-hint">Swipe left/right</span>
        </div>

        <div className="stepper">
          <button
            type="button"
            onClick={() => onSelectChapter(Math.max(0, activeChapter - 1))}
            disabled={activeChapter === 0}
            className="stepper-btn"
            aria-label="Previous view"
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
          </button>
          <span className="stepper-count tabular">
            {currentMeta.number} / 0{CHAPTERS.length}
          </span>
          <button
            type="button"
            onClick={() => onSelectChapter(Math.min(CHAPTERS.length - 1, activeChapter + 1))}
            disabled={activeChapter === CHAPTERS.length - 1}
            className="stepper-btn"
            aria-label="Next view"
          >
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </footer>
    </>
  );
};
