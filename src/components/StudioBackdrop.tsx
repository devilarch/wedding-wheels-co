import React from 'react';
import { BrandMark } from './BrandMark';

interface StudioBackdropProps {
  activeChapter: number;
  swipeProgress: number;
}

export const StudioBackdrop: React.FC<StudioBackdropProps> = ({
  activeChapter,
  swipeProgress,
}) => {
  const dragShiftX = -swipeProgress * 48;

  const heroVisible = activeChapter !== 1;
  const sideVisible = activeChapter === 1;
  const contactMonogramVisible = activeChapter === 4;

  return (
    <div className="studio-backdrop" aria-hidden="true">
      <div
        className={`studio-layer studio-layer-hero is-ch-${activeChapter} ${heroVisible ? 'is-visible' : ''}`}
        style={{
          transform: `translate3d(${dragShiftX}px, 0, 0)`,
        }}
      >
        <img
          src="/images/sedan-hero.jpg"
          alt=""
          className="studio-photo"
          draggable={false}
        />
      </div>

      <div
        className={`studio-layer studio-layer-side ${sideVisible ? 'is-visible' : ''}`}
        style={{
          transform: `translate3d(${dragShiftX}px, 0, 0)`,
        }}
      >
        <img
          src="/images/sedan-side.jpg"
          alt=""
          className="studio-photo"
          draggable={false}
        />
      </div>

      <div className={`studio-contact-mark ${contactMonogramVisible ? 'is-visible' : ''}`}>
        <BrandMark className="brand-mark-contact" />
        <span className="studio-contact-motto">Make every journey a celebration</span>
      </div>

      <div className="studio-vignette" />
    </div>
  );
};
