import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, fromPrice, priceLabel, timeLabel } from '../lib/booking';
import { duration, money, tr, useLang } from '../lib/i18n';
import Img from './Img';

/** Home: browse every style by family. Cards show time and price and lead straight to booking. */
export default function StyleFinder() {
  const { t, lang, to } = useLang();
  const [cat, setCat] = useState<string>('all');
  const cats = categories;
  const items = cats
    .filter((c) => cat === 'all' || c.id === cat)
    .flatMap((c) => c.services.map((s) => ({ s, c })))
    .filter(({ s }) => cat !== 'all' || s.image)
    .slice(0, cat === 'all' ? 8 : 12);
  return (
    <div className="mt-12">
      <div className="no-scrollbar -mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2" role="tablist" aria-label={t.home.finderEyebrow}>
        {[{ id: 'all', label: t.home.finderAll }, ...cats.map((c) => ({ id: c.id, label: tr(c.name, lang)! }))].map((c) => (
          <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)} className={`chip shrink-0 ${cat === c.id ? 'border-royal bg-royal text-porcelain' : 'border-marble-line bg-white text-ink hover:border-royal/50'}`}>
            {c.label}
          </button>
        ))}
      </div>
      {cat !== 'all' && (() => {
        const c = cats.find((x) => x.id === cat)!;
        const f = fromPrice(c);
        return <p className="mt-5 text-mauve">{tr(c.tagline, lang)} {f ? <strong className="text-royal">{t.common.from} {money(f, lang)}</strong> : null}</p>;
      })()}
      <ul className="mt-8 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
        {items.map(({ s, c }, k) => (
          <li key={s.id} className="chip-in" style={{ animationDelay: `${k * 50}ms` }}>
            <Link to={c.quote ? to('services') + `#${c.id}` : `${to('book')}?style=${s.id}`} className="group block">
              <span className="zoom relative block overflow-hidden rounded-[999px_999px_22px_22px] bg-marble">
                <Img src={s.image || c.image} alt={tr(s.alt || c.alt, lang) || ''} width={520} ratio={1.3} sizes="(min-width:1024px) 22vw, 46vw" className="aspect-[10/13] w-full object-cover" />
                <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-royal backdrop-blur">{s.price ? priceLabel(s, lang) : t.common.quote}</span>
                <span className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-2 rounded-full bg-royal py-2.5 text-sm font-bold text-porcelain opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {c.quote ? t.common.askQuote : t.common.bookThis} <i className="ri-arrow-right-up-line" aria-hidden="true" />
                </span>
              </span>
              <span className="mt-4 block font-display text-xl leading-tight text-ink md:text-2xl">{tr(s.name, lang)}</span>
              <span className="mt-1 block text-sm font-medium text-mauve">{tr(c.name, lang)}{s.minutes ? ` · ${timeLabel(s, lang)}` : ''}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center"><Link to={to('services')} className="btn-line">{t.common.seeAll} <i className="ri-arrow-right-line" aria-hidden="true" /></Link></div>
    </div>
  );
}
