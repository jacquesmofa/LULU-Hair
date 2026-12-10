import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { photo } from '../lib/photo';

export type LightboxPhoto = { src: string; alt?: string };

/** Full-screen photo viewer: arrows, swipe, Escape, counter. Styling comes from the site (className props). */
export default function Lightbox({
  photos,
  index,
  onClose,
  className = '',
  buttonClass = '',
}: {
  photos: LightboxPhoto[];
  index: number;
  onClose: () => void;
  className?: string;
  buttonClass?: string;
}) {
  const [i, setI] = useState(index);
  const touch = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const go = useCallback((d: number) => setI((v) => (v + d + photos.length) % photos.length), [photos.length]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [go, onClose]);

  const p = photos[i];
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${i + 1} of ${photos.length}`}
      className={`fixed inset-0 z-[100] flex items-center justify-center ${className}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <img src={photo(p.src, 1800)} alt={p.alt || ''} className="max-h-[86vh] max-w-[92vw] object-contain shadow-2xl" />
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className={`absolute right-4 top-4 h-12 w-12 text-2xl ${buttonClass}`}>
        <i className="ri-close-line" aria-hidden="true" />
      </button>
      {photos.length > 1 && (
        <>
          <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 text-2xl ${buttonClass}`}>
            <i className="ri-arrow-left-line" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 text-2xl ${buttonClass}`}>
            <i className="ri-arrow-right-line" aria-hidden="true" />
          </button>
        </>
      )}
      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm tracking-widest text-white/80">
        {i + 1} / {photos.length}
      </p>
    </div>,
    document.body,
  );
}
