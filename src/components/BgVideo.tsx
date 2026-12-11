import { useEffect, useRef } from 'react';
import { photo } from '../lib/photo';

/**
 * Silent looping video used as a background.
 * - MP4 (H.264) comes first: every iPhone, Mac, Android and PC plays it. The WebM copy is only a lighter
 *   option for browsers that ask for it; iPhones must never be offered it first (Safari picks it and shows nothing).
 * - The still picture sits behind the video, so something always shows: before it loads, in Low Power Mode
 *   (iPhones block autoplay then), for visitors who ask for less motion, or when saving data.
 * - It only plays while it is on screen.
 */
export default function BgVideo({ name, className = '' }: { name: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const base = photo(`/media/lulu/video/${name}`);
  const poster = photo('/media/lulu/video/lulu-braids-poster.jpg');
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    // iPhones only autoplay when these are real attributes, not just properties.
    v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || conn?.saveData) return;
    let loaded = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!loaded) {
          loaded = true;
          const mp4 = document.createElement('source'); mp4.src = `${base}.mp4`; mp4.type = 'video/mp4';
          v.appendChild(mp4);
          if (!/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) { const webm = document.createElement('source'); webm.src = `${base}.webm`; webm.type = 'video/webm'; v.insertBefore(webm, mp4); }
          v.load();
        }
        v.play().catch(() => {});
      } else v.pause();
    }, { rootMargin: '200px' });
    io.observe(v);
    return () => io.disconnect();
  }, [base]);
  return (
    <video
      ref={ref}
      className={className}
      style={{ backgroundImage: `url(${poster})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
