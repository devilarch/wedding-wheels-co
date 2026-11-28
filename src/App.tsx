import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS, type StudioMoodId } from './data/weddingData';
import { StudioBackdrop } from './components/StudioBackdrop';
import { HudOverlay } from './components/HudOverlay';
import { SceneSections } from './components/SceneSections';
import { GalleryView } from './components/GalleryView';
import { LoadingScreen } from './components/LoadingScreen';

const SWIPE_DISTANCE_PX = 56;
const SWIPE_VELOCITY_THRESHOLD = 0.11;

export function App() {
  const [loaded, setLoaded] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [studioMood, setStudioMood] = useState<StudioMoodId>('ivory');
  const [swipeProgress, setSwipeProgress] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const lastNavTimeRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const goToChapter = useCallback((idx: number) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    setGalleryOpen(false);
    setActiveChapter(clamped);
  }, []);

  const stepChapter = useCallback((delta: number) => {
    const now = performance.now();
    if (now - lastNavTimeRef.current < 420) return;
    lastNavTimeRef.current = now;
    setActiveChapter((prev) => Math.max(0, Math.min(CHAPTERS.length - 1, prev + delta)));
  }, []);

  // Wheel & Instant Keyboard Navigation
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (galleryOpen) return;
      const target = e.target as HTMLElement | null;
      const scrollable = target?.closest('.surface-card, .package-drawer') as HTMLElement | null;
      if (scrollable && scrollable.scrollHeight > scrollable.clientHeight + 4) {
        const atTop = scrollable.scrollTop <= 0;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) {
          return;
        }
      }

      if (Math.abs(e.deltaY) > 22) {
        stepChapter(e.deltaY > 0 ? 1 : -1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (galleryOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setActiveChapter((prev) => Math.min(CHAPTERS.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setActiveChapter((prev) => Math.max(0, prev - 1));
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [galleryOpen, stepChapter]);

  // 1:1 Vertical Touch Swipe with Velocity Threshold + Boundary Rubber-Band Damping
  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      if (galleryOpen || e.touches.length !== 1) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          'input, select, textarea, button, a, .package-drawer, .occasion-cards, .gallery-modal-backdrop'
        )
      ) {
        touchStartRef.current = null;
        return;
      }
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        time: performance.now(),
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (galleryOpen || !touchStartRef.current || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - touchStartRef.current.x;
      const dy = e.touches[0].clientY - touchStartRef.current.y;

      if (Math.abs(dx) > Math.abs(dy)) {
        setSwipeProgress(0);
        return;
      }

      let bias = Math.max(-0.45, Math.min(0.45, -dy / 320));
      if ((activeChapter === 0 && bias < 0) || (activeChapter === CHAPTERS.length - 1 && bias > 0)) {
        bias *= 0.28;
      }
      setSwipeProgress(bias);
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (galleryOpen || !touchStartRef.current || e.changedTouches.length === 0) {
        setSwipeProgress(0);
        return;
      }
      const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
      const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
      const elapsed = Math.max(1, performance.now() - touchStartRef.current.time);
      touchStartRef.current = null;
      setSwipeProgress(0);

      if (Math.abs(dy) <= Math.abs(dx)) return;
      const velocity = Math.abs(dy) / elapsed;

      if (
        Math.abs(dy) >= SWIPE_DISTANCE_PX ||
        (Math.abs(dy) > 18 && velocity > SWIPE_VELOCITY_THRESHOLD)
      ) {
        stepChapter(dy < 0 ? 1 : -1);
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [activeChapter, galleryOpen, stepChapter]);

  return (
    <div className="app-viewport">
      <StudioBackdrop
        activeChapter={activeChapter}
        studioMood={studioMood}
        swipeProgress={swipeProgress}
      />

      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <HudOverlay
        activeChapter={activeChapter}
        onSelectChapter={goToChapter}
        galleryOpen={galleryOpen}
        onOpenGallery={() => setGalleryOpen((o) => !o)}
      />

      <SceneSections
        activeChapter={activeChapter}
        onSelectChapter={goToChapter}
        studioMood={studioMood}
        onChangeMood={setStudioMood}
      />

      <GalleryView open={galleryOpen} onClose={() => setGalleryOpen(false)} />
    </div>
  );
}

export default App;
