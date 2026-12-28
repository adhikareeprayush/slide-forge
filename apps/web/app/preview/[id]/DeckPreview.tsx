'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { SlideCanvas, getDeckTheme } from '@slideforge/ui';
import type { Deck } from '../../../lib/api-client';
import styles from './preview.module.css';

interface DeckPreviewProps {
  deck: Deck;
}

export function DeckPreview({ deck }: DeckPreviewProps) {
  const [index, setIndex] = useState(0);
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const slide = deck.slides[index];
  const theme = getDeckTheme(deck.theme);

  const updateScale = useCallback(() => {
    if (!containerRef.current) return;
    const { width } = containerRef.current.getBoundingClientRect();
    setScale(Math.min(width / 1280, 1));
  }, []);

  useEffect(() => {
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [updateScale]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setIndex((i) => Math.min(i + 1, deck.slides.length - 1));
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setIndex((i) => Math.max(i - 1, 0));
      }
      if (e.key === 'f' || e.key === 'F') {
        document.documentElement.requestFullscreen?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.slides.length]);

  if (!slide) {
    return <p className={styles.empty}>This deck has no slides.</p>;
  }

  return (
    <div className={styles.preview}>
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Presentation</p>
          <h1 className={styles.title}>{deck.title}</h1>
        </div>
        <span className={styles.counter}>
          {index + 1} / {deck.slides.length}
        </span>
      </header>

      <main className={styles.main}>
        <div ref={containerRef} className={styles.canvasWrap}>
          {slide.layout ? (
            <SlideCanvas
              layout={slide.layout}
              slotData={slide.slotData}
              theme={theme}
              scale={scale}
            />
          ) : (
            <div
              className={styles.errorSlide}
              style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}
            >
              <p>{slide.layoutError ?? 'Layout not found'}</p>
            </div>
          )}
        </div>
      </main>

      <footer className={styles.footer}>
        <button
          type="button"
          className={styles.navBtn}
          onClick={() => setIndex((i) => Math.max(i - 1, 0))}
          disabled={index === 0}
        >
          ← Previous
        </button>
        <div className={styles.dots}>
          {deck.slides.map((_s, i) => (
            <button
              key={i}
              type="button"
              className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          className={styles.navBtn}
          onClick={() => setIndex((i) => Math.min(i + 1, deck.slides.length - 1))}
          disabled={index === deck.slides.length - 1}
        >
          Next →
        </button>
      </footer>
    </div>
  );
}
