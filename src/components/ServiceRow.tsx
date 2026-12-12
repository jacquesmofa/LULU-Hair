import { useState } from 'react';
import { Link } from 'react-router-dom';
import { tr, useLang } from '../lib/i18n';
import { priceLabel, stylePhotos, timeLabel, waHref, type Service } from '../lib/booking';
import { PhotoStrip } from './StylePhotos';
import Img from './Img';

/** One style on the menu: name, time, price; opens to show the description and its options. */
export default function ServiceRow({ s, quote, fallbackImage }: { s: Service; quote?: boolean; fallbackImage?: string }) {
  const { t, lang, to } = useLang();
  const [open, setOpen] = useState(false);
  const id = `svc-${s.id}`;
  const img = s.image || fallbackImage;
  return (
    <li className={`group rounded-[1.5rem] border bg-white transition-all duration-500 ${open ? 'border-royal/40 shadow-[0_30px_60px_-40px_rgba(91,45,142,.7)]' : 'border-marble-line hover:border-royal/30'}`}>
      <h3 className="m-0">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className="flex w-full items-center gap-4 p-4 text-left md:gap-5 md:p-5">
          {img && (
            <span className="relative h-16 w-14 shrink-0 overflow-hidden rounded-[999px_999px_12px_12px] bg-marble md:h-20 md:w-16">
              <Img src={img} alt="" width={160} ratio={1.25} sizes="4rem" className="h-full w-full object-cover" />
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block font-display text-[1.3rem] leading-tight text-ink md:text-2xl">{tr(s.name, lang)}</span>
            <span className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-mauve">
              {s.minutes ? <span><i className="ri-time-line mr-1 text-gold-deep" aria-hidden="true" />{timeLabel(s, lang)}</span> : null}
              {s.extras && <span className="hidden sm:inline">{tr(s.extras, lang)!.length} {lang === 'fr' ? 'options' : 'options'}</span>}
            </span>
          </span>
          <span className="shrink-0 text-right">
            <span className="block font-display text-2xl text-royal md:text-[1.7rem]">{priceLabel(s, lang) ?? t.common.quote}</span>
          </span>
          <i className={`ri-arrow-down-s-line shrink-0 text-2xl text-royal transition-transform duration-500 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>
      </h3>
      <div id={id} inert={!open} className={`grid transition-all duration-500 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <div className="overflow-hidden">
          <div className="border-t border-marble-line px-5 pb-6 pt-5 md:px-6">
            <p className="leading-relaxed text-mauve">{tr(s.desc, lang)}</p>
            {img && <PhotoStrip photos={stylePhotos(s, fallbackImage)} alt={tr(s.alt, lang) || tr(s.name, lang) || ''} className="mt-4" />}
            {s.extras && (
              <>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-gold-deep">{t.common.options}</p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {tr(s.extras, lang)!.map((x) => (
                    <li key={x} className="flex gap-2 text-sm text-ink"><i className="ri-add-circle-line mt-0.5 text-royal" aria-hidden="true" />{x}</li>
                  ))}
                </ul>
              </>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              {quote ? (
                <a href={waHref(lang, `${t.book.waText} ${tr(s.name, lang)}`)} target="_blank" rel="noopener noreferrer" className="btn-royal">{t.common.askQuote} <i className="ri-whatsapp-line" aria-hidden="true" /></a>
              ) : (
                <Link to={`${to('book')}?style=${s.id}`} className="btn-royal">{t.common.bookThis} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}
