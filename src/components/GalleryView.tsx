import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/weddingData';

interface GalleryViewProps {
  open: boolean;
  onClose: () => void;
}

export const GalleryView: React.FC<GalleryViewProps> = ({ open, onClose }) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [swapping, setSwapping] = useState(false);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [open]);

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
    if (!open) return;
    const activeThumb = thumbRefs.current[photoIdx];
    activeThumb?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [open, photoIdx]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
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
  }, [goToPhoto, onClose, open, photoIdx]);

  if (!open) return null;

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

  return createPortal(
    <div
      className="gallery-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Real wedding car gallery"
      onClick={onClose}
    >
      <div className="gallery-shell" onClick={(e) => e.stopPropagation()}>
        <div className="gallery-top">
          <div className="gallery-heading-group">
            <div className="sig-row">
              <span className="sig-line" />
              <span className="sig-text">Real car gallery</span>
            </div>
            <h2 className="section-title">Our sedan in real weddings</h2>
          </div>

          <div className="gallery-top-controls">
            <span className="gallery-counter tabular">{counterLabel}</span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="icon-btn"
              title="Close gallery"
              aria-label="Close gallery"
            >
              <X size={16} strokeWidth={1.5} />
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
    </div>,
    document.body
  );
};
