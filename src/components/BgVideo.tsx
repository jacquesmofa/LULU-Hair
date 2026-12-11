import { useEffect, useRef, useState } from 'react';
import { photo } from '../lib/photo';

/**
 * Silent looping video used as a background. It only loads and plays while it is on screen,
 * and stays on its still picture for visitors who ask for less motion or save data.
 */
export default function BgVideo({ name, className = '' }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || conn?.saveData) { setStill(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); } v.play().catch(() => {}); }
      else v.pause();
    }, { rootMargin: '200px' });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const base = photo(`/media/lulu/video/${name}`);
  return (
    <video
      ref={ref}
      className={className}
      poster={`${photo('/media/lulu/video/lulu-braids-poster.webp')}`}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    >
      {!still && <source src={`${base}.webm`} type="video/webm" />}
      {!still && <source src={`${base}.mp4`} type="video/mp4" />}
    </video>
  );
}
