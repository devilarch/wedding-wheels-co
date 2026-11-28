import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { CHAPTERS, GALLERY_PHOTOS } from '../data/weddingData';

export const GalleryView: React.FC = () => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [swapping, setSwapping] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const goToPhoto = useCallback(
    (nextIndex: number, dir?: 1 | -1) => {
      const total = GALLERY_PHOTOS.length;
      const wrapped = ((nextIndex % total) + total) % total;
      if (wrapped === photoIdx) return;

      const resolvedDir: 1 | -1 = dir ?? (wrapped > photoIdx ? 1 : -1);
      setDirection(resolvedDir);
      setSwapping(true);
      setTimeout(() => {
        setPhotoIdx(wrapped);
        setSwapping(false);
      }, 115);
    },
    [photoIdx]
  );

  useEffect(() => {
    const activeThumb = thumbRefs.current[photoIdx];
    activeThumb?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [photoIdx]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        goToPhoto(photoIdx + 1, 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        goToPhoto(photoIdx - 1, -1);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [goToPhoto, lightboxOpen, photoIdx]);

  const handleStageTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: performance.now(),
    };
  };

  const handleStageTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    const elapsed = Math.max(1, performance.now() - touchStartRef.current.time);
    touchStartRef.current = null;

    if (Math.abs(dx) > Math.abs(dy) && (Math.abs(dx) >= 40 || Math.abs(dx) / elapsed > 0.14)) {
      goToPhoto(dx < 0 ? photoIdx + 1 : photoIdx - 1, dx < 0 ? 1 : -1);
    }
  };

  const current = GALLERY_PHOTOS[photoIdx];
  const counterLabel = `${String(photoIdx + 1).padStart(2, '0')} / ${String(GALLERY_PHOTOS.length).padStart(2, '0')}`;

  return (
    <section className="stage stage-gallery" aria-label="Real wedding car gallery">
      <div className="gallery-shell">
        <div className="gallery-top">
          <div className="gallery-heading-group">
            <div className="sig-row">
              <span className="sig-num tabular">{CHAPTERS[3].number}</span>
              <span className="sig-line" />
              <span className="sig-text">{CHAPTERS[3].label}</span>
            </div>
            <h2 className="section-title">{CHAPTERS[3].headline}</h2>
          </div>

          <div className="gallery-top-controls">
            <span className="gallery-counter tabular">{counterLabel}</span>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="icon-btn"
              title="Expand photo"
              aria-label="Expand photo fullscreen"
            >
              <Maximize2 size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* One-by-one Photo Stage */}
        <div
          className="gallery-stage"
          onTouchStart={handleStageTouchStart}
          onTouchEnd={handleStageTouchEnd}
        >
          <button
            type="button"
            onClick={() => goToPhoto(photoIdx - 1, -1)}
            className="gallery-arrow gallery-arrow-prev"
            aria-label="Previous photo"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          <div
            className={`gallery-frame ${swapping ? `is-swapping dir-${direction > 0 ? 'next' : 'prev'}` : ''}`}
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            aria-label={`View ${current.title} larger`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLightboxOpen(true);
              }
            }}
          >
            <img
              key={current.id}
              src={current.src}
              alt={current.title}
              className="gallery-main-img"
              draggable={false}
            />
          </div>

          <button
            type="button"
            onClick={() => goToPhoto(photoIdx + 1, 1)}
            className="gallery-arrow gallery-arrow-next"
            aria-label="Next photo"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>
        </div>

        {/* Caption & Thumbnail Strip */}
        <div className="gallery-bottom">
          <div className={`gallery-caption-block ${swapping ? 'is-swapping' : ''}`}>
            <span className="gallery-cat">{current.category}</span>
            <span className="gallery-cap-title">{current.title}</span>
            <span className="gallery-cap-sub">{current.caption}</span>
          </div>

          <div className="gallery-thumbs" role="tablist" aria-label="Choose a car photo">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                ref={(el) => {
                  thumbRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={photoIdx === idx}
                aria-label={`Photo ${idx + 1}: ${photo.title}`}
                onClick={() => goToPhoto(idx)}
                className={`gallery-thumb-btn ${photoIdx === idx ? 'is-active' : ''}`}
                style={{ animationDelay: `${Math.min(idx, 6) * 35}ms` }}
              >
                <img src={photo.src} alt="" className="gallery-thumb-img" draggable={false} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal (portaled to body so it sits above fixed header/footer) */}
      {lightboxOpen &&
        createPortal(
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            onClick={() => setLightboxOpen(false)}
          >
            <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
              <span className="lightbox-meta">
                <span className="tabular text-accent">{counterLabel}</span> · {current.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="icon-btn"
                aria-label="Close expanded photo"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div
              className="lightbox-body"
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleStageTouchStart}
              onTouchEnd={handleStageTouchEnd}
            >
              <button
                type="button"
                onClick={() => goToPhoto(photoIdx - 1, -1)}
                className="gallery-arrow"
                aria-label="Previous photo"
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>

              <img
                src={current.src}
                alt={current.title}
                className={`lightbox-img ${swapping ? 'is-swapping' : ''}`}
                draggable={false}
              />

              <button
                type="button"
                onClick={() => goToPhoto(photoIdx + 1, 1)}
                className="gallery-arrow"
                aria-label="Next photo"
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
