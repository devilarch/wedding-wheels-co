import React, { useEffect, useState } from 'react';
import { BrandMark } from './BrandMark';
import { BRAND_INFO } from '../data/weddingData';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFading(true), 650);
    const t2 = setTimeout(onComplete, 950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <div className={`loader-overlay ${fading ? 'is-fading' : ''}`} aria-hidden={fading}>
      <div className="loader-inner">
        <BrandMark className="brand-mark-loader" />
        <span className="loader-title">{BRAND_INFO.name}</span>
      </div>
    </div>
  );
};
