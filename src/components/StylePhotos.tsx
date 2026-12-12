import { useState } from 'react';
import Img from './Img';
import Lightbox from './Lightbox';
import { useLang } from '../lib/i18n';

export const LB = {
  className: 'bg-plum/[.97] backdrop-blur-md',
  buttonClass: 'flex items-center justify-center rounded-full bg-gold text-plum hover:bg-gold-bright',
};

/** A row of a style's photos; tapping one opens it full screen, so clients can judge the braid size. */
export function PhotoStrip({ photos, alt, className = '' }: { photos: string[]; alt: string; className?: string }) {
  const { lang } = useLang();
  const [view, setView] = useState<number | null>(null);
  if (!photos.length) return null;
  const label = lang === 'fr' ? 'Agrandir la photo' : 'Enlarge photo';
  return (
    <>
      <ul className={`no-scrollbar flex gap-2 overflow-x-auto ${className}`}>
        {photos.map((p, k) => (
          <li key={p} className="shrink-0">
            <button type="button" onClick={() => setView(k)} aria-label={`${label} ${k + 1}`} className="group relative block h-24 w-[4.5rem] overflow-hidden rounded-xl ring-1 ring-black/5 transition hover:ring-2 hover:ring-gold">
              <Img src={p} alt="" width={160} ratio={1.33} sizes="5rem" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <i className="ri-zoom-in-line absolute bottom-1 right-1 rounded-full bg-plum/70 px-1 text-xs text-porcelain" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      {view !== null && <Lightbox photos={photos.map((src) => ({ src, alt }))} index={view} onClose={() => setView(null)} {...LB} />}
    </>
  );
}

/** The big photo of a style that opens full screen when tapped. */
export function ZoomPhoto({ photos, alt, children, imgClass }: { photos: string[]; alt: string; children?: React.ReactNode; imgClass: string }) {
  const { lang } = useLang();
  const [view, setView] = useState<number | null>(null);
  return (
    <>
      <button type="button" onClick={() => setView(0)} className="group relative block w-full cursor-zoom-in text-left" aria-label={lang === 'fr' ? `Agrandir la photo : ${alt}` : `Enlarge photo: ${alt}`}>
        <Img src={photos[0]} alt={alt} width={800} ratio={0.75} sizes="(min-width:1024px) 34vw, 100vw" className={imgClass} />
        {children}
        <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-plum/75 px-3 py-1.5 text-xs font-bold text-porcelain backdrop-blur">
          <i className="ri-zoom-in-line" aria-hidden="true" />
          {photos.length > 1 ? (lang === 'fr' ? `${photos.length} photos` : `${photos.length} photos`) : lang === 'fr' ? 'Agrandir' : 'Enlarge'}
        </span>
      </button>
      {view !== null && <Lightbox photos={photos.map((src) => ({ src, alt }))} index={view} onClose={() => setView(null)} {...LB} />}
    </>
  );
}
