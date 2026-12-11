import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { findService } from '../lib/booking';
import { money, tr, useLang } from '../lib/i18n';
import Img from './Img';

export type HeroSlide = { src: string; style: string; alt: { fr: string; en: string } };
const MS = 5200;

/**
 * Home hero: Lulu's own photos in a gold-framed arched mirror (like the mirrors of her salon).
 * Slow crossfade with a gentle zoom; a label names the style and its price; small arches below
 * jump to a photo. The mirror leans toward the pointer. Stops for reduced-motion visitors.
 */
export default function MirrorHero({ slides }: { slides: HeroSlide[] }) {
  const { lang, t, to } = useLang();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [motion, setMotion] = useState(true);
  const frame = useRef<HTMLDivElement>(null);
  useEffect(() => setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);
  useEffect(() => {
    if (!motion || paused) return;
    const id = window.setTimeout(() => go(i + 1), MS);
    return () => window.clearTimeout(id);
  }, [i, paused, motion, go]);
  useEffect(() => {
    const el = frame.current;
    if (!el || !motion) return;
    const on = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      el.style.transform = `perspective(1200px) rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
    };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, [motion]);

  const cur = slides[i];
  const svc = findService(cur.style);
  return (
    <div className="relative mx-auto w-full max-w-[30rem]" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* depth: a lilac arch and a gold ring behind the mirror */}
      <div className="absolute -left-8 top-16 h-[82%] w-[78%] rounded-[999px_999px_32px_32px] bg-lilac-2" aria-hidden="true" />
      <div className="floaty absolute -right-4 -top-4 h-28 w-28 rounded-full border-[10px] border-gold/40" aria-hidden="true" />
      <div ref={frame} className="relative transition-transform duration-700 ease-out will-change-transform">
        <div className="arch-frame">
          <div className="arch relative aspect-[3/4] bg-marble" aria-roledescription="carousel" aria-label="Lulu Hair">
            {slides.map((s, k) => (
              <div key={s.src} className={`slide ${k === i ? 'on' : ''}`} aria-hidden={k !== i}>
                <Img src={s.src} alt={tr(s.alt, lang) || ''} priority={k === 0} width={900} sizes="(min-width:1024px) 30rem, 90vw" className="h-full w-full object-cover" />
              </div>
            ))}
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-plum/70 to-transparent" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/25" aria-hidden="true">
              {motion && <div key={`${i}-${paused}`} className={`h-full bg-gold-bright ${paused ? '' : 'bar-run'}`} style={{ ['--ms' as string]: `${MS}ms`, transform: paused ? 'scaleX(0)' : undefined }} />}
            </div>
          </div>
        </div>
        {svc && (
          <Link key={svc.id} to={`${to('book')}?style=${svc.id}`} className="chip-in absolute -left-3 bottom-12 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 py-3 pl-4 pr-3 shadow-[0_20px_50px_-24px_rgba(35,19,47,.8)] backdrop-blur md:-left-10">
            <span>
              <span className="block text-[0.7rem] font-bold uppercase tracking-[0.2em] text-gold-deep">{t.common.bookThis}</span>
              <span className="block font-display text-lg text-ink">{tr(svc.name, lang)}</span>
            </span>
            <span className="rounded-full bg-royal px-3 py-1.5 text-sm font-bold text-porcelain">{svc.price ? `${t.common.from} ${money(svc.price, lang)}` : t.common.quote}</span>
          </Link>
        )}
      </div>
      <div className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-2.5" role="group" aria-label={lang === 'fr' ? 'Choisir une photo' : 'Choose a photo'}>
        {slides.map((s, k) => (
          <button key={s.src} type="button" onClick={() => go(k)} aria-label={`${k + 1} / ${slides.length}: ${tr(s.alt, lang)}`} aria-current={k === i} className={`relative h-12 w-9 overflow-hidden rounded-[999px_999px_8px_8px] sm:h-14 sm:w-11 border-2 transition-all duration-500 ${k === i ? 'scale-110 border-gold' : 'border-transparent opacity-60 hover:opacity-100'}`}>
            <Img src={s.src} alt="" width={120} sizes="3rem" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
