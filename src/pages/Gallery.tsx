import { useState } from 'react';
import gallery from '../content/gallery.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import Lightbox from '../components/Lightbox';
import { categories } from '../lib/booking';
import { tr, useLang } from '../lib/i18n';

export default function Gallery() {
  const { t, lang } = useLang();
  const [cat, setCat] = useState('all');
  const [view, setView] = useState<number | null>(null);
  const shown = gallery.photos.filter((p) => cat === 'all' || p.cat === cat);
  const used = categories.filter((c) => gallery.photos.some((p) => p.cat === c.id));
  return (
    <>
      <PageHero eyebrow={t.gallery.eyebrow} title={t.gallery.title} text={t.gallery.text} />
      <section className="bg-porcelain py-14 md:py-20">
        <div className="wrap">
          <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2" role="tablist">
            {[{ id: 'all', label: t.gallery.all }, ...used.map((c) => ({ id: c.id, label: tr(c.name, lang)! }))].map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)} className={`chip shrink-0 ${cat === c.id ? 'border-royal bg-royal text-porcelain' : 'border-marble-line bg-white text-ink hover:border-royal/50'}`}>{c.label}</button>
            ))}
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {shown.map((p, k) => (
              <li key={p.src} className={`chip-in ${k % 3 === 1 ? 'md:mt-12' : ''}`} style={{ animationDelay: `${k * 60}ms` }}>
                <button type="button" onClick={() => setView(k)} aria-label={`${t.gallery.open}: ${tr(p.alt, lang)}`} className="zoom group relative block w-full overflow-hidden rounded-[999px_999px_24px_24px]">
                  <Img src={p.src} alt={tr(p.alt, lang) || ''} width={700} sizes="(min-width:768px) 30vw, 46vw" className="aspect-[3/4] w-full object-cover" />
                  <span className="absolute inset-0 rounded-[999px_999px_24px_24px] border-4 border-gold/0 transition-colors duration-500 group-hover:border-gold/80" aria-hidden="true" />
                  <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-xl text-royal opacity-0 transition-opacity group-hover:opacity-100"><i className="ri-zoom-in-line" aria-hidden="true" /></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      {view !== null && (
        <Lightbox photos={shown.map((p) => ({ src: p.src, alt: tr(p.alt, lang) || '' }))} index={view} onClose={() => setView(null)} className="bg-plum/[.97] backdrop-blur-md" buttonClass="flex items-center justify-center rounded-full bg-gold text-plum hover:bg-gold-bright" />
      )}
    </>
  );
}
