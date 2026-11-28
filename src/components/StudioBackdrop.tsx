import React from 'react';
import { STUDIO_MOODS, type StudioMoodId } from '../data/weddingData';
import { BrandMark } from './BrandMark';

interface StudioBackdropProps {
  activeChapter: number;
  studioMood: StudioMoodId;
  swipeProgress: number; // -0.45 .. 0.45 live 1:1 gesture drag offset
}

export const StudioBackdrop: React.FC<StudioBackdropProps> = ({
  activeChapter,
  studioMood,
  swipeProgress,
}) => {
  const mood = STUDIO_MOODS.find((m) => m.id === studioMood) ?? STUDIO_MOODS[0];

  // Map studio mood to subtle CSS photographic grading
  const moodFilter =
    mood.id === 'evening'
      ? 'sepia(0.14) saturate(1.12) brightness(1.04)'
      : mood.id === 'courtyard'
        ? 'contrast(1.08) brightness(0.92) saturate(0.96)'
        : 'none';

  // Live 1:1 vertical drag offset during touch swipe (tracks finger smoothly)
  const dragShiftY = -swipeProgress * 48;

  // Chapter-specific composition classes for pure GPU transform/opacity transitions
  const heroVisible = activeChapter !== 1;
  const sideVisible = activeChapter === 1;
  const contactMonogramVisible = activeChapter === 4;

  return (
    <div className="studio-backdrop" aria-hidden="true">
      {/* Studio Hero Sedan (Chapters 01 Arrival, 03 Craft zoom, 04 Reserve, 05 subtle backdrop) */}
      <div
        className={`studio-layer studio-layer-hero is-ch-${activeChapter} ${heroVisible ? 'is-visible' : ''}`}
        style={{
          transform: `translate3d(0, ${dragShiftY}px, 0)`,
          filter: moodFilter,
        }}
      >
        <img
          src="/images/sedan-hero.jpg"
          alt=""
          className="studio-photo"
          draggable={false}
        />
      </div>

      {/* Side Profile Sedan (Chapter 02 Fleet) */}
      <div
        className={`studio-layer studio-layer-side ${sideVisible ? 'is-visible' : ''}`}
        style={{
          transform: `translate3d(0, ${dragShiftY}px, 0)`,
          filter: moodFilter,
        }}
      >
        <img
          src="/images/sedan-side.jpg"
          alt=""
          className="studio-photo"
          draggable={false}
        />
      </div>

      {/* Subtle architectural brand mark on left during Contact view */}
      <div className={`studio-contact-mark ${contactMonogramVisible ? 'is-visible' : ''}`}>
        <BrandMark className="w-20 h-20" />
        <span className="studio-contact-motto">Make every journey a celebration</span>
      </div>

      <div className="studio-vignette" />
    </div>
  );
};
