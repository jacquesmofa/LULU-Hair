import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import Img from '../components/Img';
import { bookingUrl, categories, findService, fromPrice, priceLabel, stylePhotos, timeLabel, waHref, type Category, type Service } from '../lib/booking';
import { PhotoStrip, ZoomPhoto } from '../components/StylePhotos';
import { duration, money, tr, useLang } from '../lib/i18n';
import { contact, telHref } from '../lib/contact';

/**
 * The booking journey, inside the site: 1. family of styles → 2. style (time, price, options)
 * → 3. salon + Lulu's online calendar (embedded below, or in a new tab). Quote-only styles go to WhatsApp.
 * The chosen style is kept in the address (?style=…) so "Book this style" links land on step 3.
 */
export default function Book() {
  const { t, lang } = useLang();
  const [params, setParams] = useSearchParams();
  const pre = findService(params.get('style'));
  const [cat, setCat] = useState<Category | undefined>(pre?.cat);
  const [svc, setSvc] = useState<Service | undefined>(pre);
  const [loc, setLoc] = useState(site.locations[0].id);
  const [calendar, setCalendar] = useState(false);
  const stepRef = useRef<HTMLDivElement>(null);
  const step = svc ? 3 : cat ? 2 : 1;

  useEffect(() => {
    const s = findService(params.get('style'));
    if (s) { setCat(s.cat); setSvc(s); }
  }, [params]);
  const scrollToSteps = () => requestAnimationFrame(() => stepRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  const pickCat = (c: Category) => { setCat(c); setSvc(undefined); setCalendar(false); scrollToSteps(); };
  const pickSvc = (s: Service) => { setSvc(s); setCalendar(false); setParams({ style: s.id }, { replace: true }); scrollToSteps(); };
  const reset = (to: 1 | 2) => { setCalendar(false); setSvc(undefined); if (to === 1) setCat(undefined); setParams({}, { replace: true }); scrollToSteps(); };

  const atHome = loc === 'home';
  const location = site.locations.find((l) => l.id === loc) ?? site.locations[0];
  const place = atHome ? t.book.homeTitle : location.city;
  const waMsg = svc ? `${t.book.waText} ${tr(svc.name, lang)}${svc.price ? ` (${priceLabel(svc, lang)})` : ''}. ${t.book.waLocation} : ${place}.${atHome ? ` ${t.book.homeWa}` : ''}` : '';
  const steps = [t.book.step1, t.book.step2, t.book.step3];

  return (
    <>
      <PageHero eyebrow={t.book.eyebrow} title={t.book.title} text={t.book.text} />

      <section className="bg-porcelain py-14 md:py-20">
        <div ref={stepRef} className="wrap scroll-mt-24">
          {/* stepper */}
          <ol className="grid grid-cols-3 gap-2 md:gap-4" aria-label={t.book.eyebrow}>
            {steps.map((label, k) => {
              const n = k + 1;
              const state = n < step ? 'done' : n === step ? 'now' : 'next';
              return (
                <li key={label} aria-current={state === 'now' ? 'step' : undefined} className="relative">
                  <span className={`block h-1.5 rounded-full transition-colors duration-700 ${state === 'next' ? 'bg-marble-line' : 'bg-gradient-to-r from-royal to-gold'}`} />
                  <span className={`mt-3 flex items-center gap-2 text-sm font-bold md:text-base ${state === 'next' ? 'text-mauve' : 'text-royal'}`}>
                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${state === 'done' ? 'bg-gold text-plum' : state === 'now' ? 'bg-royal text-porcelain' : 'bg-marble text-mauve'}`}>
                      {state === 'done' ? <i className="ri-check-line" aria-hidden="true" /> : n}
                    </span>
                    <span className="truncate">{label}</span>
                  </span>
                </li>
              );
            })}
          </ol>

          {/* step 1: family */}
          {step === 1 && (
            <div className="mt-12">
              <h2 className="text-[clamp(1.9rem,3.6vw,2.8rem)] text-ink">{t.book.chooseCat}</h2>
              <ul className="mt-8 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-3">
                {categories.map((c, k) => {
                  const f = fromPrice(c);
                  return (
                    <li key={c.id} className="chip-in" style={{ animationDelay: `${k * 60}ms` }}>
                      <button type="button" onClick={() => pickCat(c)} className="group block w-full text-left">
                        <span className="zoom relative block overflow-hidden rounded-[999px_999px_24px_24px] bg-marble">
                          <Img src={c.image} alt="" width={600} ratio={1.15} sizes="(min-width:1024px) 30vw, 46vw" className="aspect-[20/23] w-full object-cover" />
                          <span className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/10 to-transparent" aria-hidden="true" />
                          <span className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                            <span className="block font-display text-xl leading-tight text-porcelain md:text-3xl">{tr(c.name, lang)}</span>
                            <span className="mt-1 block text-sm font-semibold text-gold-bright">{c.services.length} {t.common.styles} · {f ? `${t.common.from} ${money(f, lang)}` : t.common.quote}</span>
                          </span>
                          <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-royal transition-transform duration-500 group-hover:rotate-45"><i className="ri-arrow-right-up-line" aria-hidden="true" /></span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* step 2: style */}
          {step === 2 && cat && (
            <div className="mt-12">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-gold-deep">{tr(cat.name, lang)}</p>
                  <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.8rem)] text-ink">{t.book.chooseStyle}</h2>
                </div>
                <button type="button" onClick={() => reset(1)} className="btn-line !min-h-[42px] text-sm"><i className="ri-arrow-left-line" aria-hidden="true" /> {t.common.back}</button>
              </div>
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {cat.services.map((s, k) => (
                  <li key={s.id} className="chip-in" style={{ animationDelay: `${k * 50}ms` }}>
                    <button type="button" onClick={() => pickSvc(s)} className="group flex h-full w-full items-center gap-4 rounded-[1.5rem] border border-marble-line bg-white p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-royal/50 hover:shadow-[0_24px_50px_-34px_rgba(91,45,142,.8)] md:p-5">
                      <span className="h-24 w-[4.5rem] shrink-0 overflow-hidden rounded-[999px_999px_14px_14px] bg-marble">
                        <Img src={s.image || cat.image} alt="" width={180} ratio={1.33} sizes="5rem" className="h-full w-full object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-[1.35rem] leading-tight text-ink">{tr(s.name, lang)}</span>
                        <span className="mt-1 line-clamp-2 block text-sm text-mauve">{tr(s.desc, lang)}</span>
                        <span className="mt-2 flex items-center gap-4 text-sm font-semibold">
                          {s.minutes ? <span className="text-mauve"><i className="ri-time-line mr-1 text-gold-deep" aria-hidden="true" />{timeLabel(s, lang)}</span> : null}
                          <span className="text-royal">{priceLabel(s, lang) ?? t.common.quote}</span>
                        </span>
                      </span>
                      <i className="ri-arrow-right-s-line text-2xl text-royal transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* step 3: summary, salon, calendar */}
          {step === 3 && svc && cat && (
            <div className="mt-12 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-[2rem] bg-plum text-porcelain shadow-[0_40px_80px_-40px_rgba(35,19,47,.9)]">
                  <ZoomPhoto photos={stylePhotos(svc, cat.image)} alt={tr(svc.alt || cat.alt, lang) || ''} imgClass="aspect-[4/3] w-full object-cover object-[50%_25%]">
                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum to-transparent" aria-hidden="true" />
                    <p className="absolute bottom-4 left-6 text-xs font-bold uppercase tracking-[0.24em] text-gold-bright">{t.book.summary}</p>
                  </ZoomPhoto>
                  {stylePhotos(svc, cat.image).length > 1 && <PhotoStrip photos={stylePhotos(svc, cat.image)} alt={tr(svc.alt || cat.alt, lang) || ''} className="px-6 pt-5 md:px-8" />}
                  <div className="p-6 md:p-8">
                    <h2 className="text-3xl md:text-4xl">{tr(svc.name, lang)}</h2>
                    <p className="mt-1 text-haze">{tr(cat.name, lang)}</p>
                    <dl className="mt-6 grid grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-plum-2 p-4"><dt className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{t.common.duration}</dt><dd className="mt-1 font-display text-2xl">{timeLabel(svc, lang) ?? '·'}</dd></div>
                      <div className="rounded-2xl bg-plum-2 p-4"><dt className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{t.common.price}</dt><dd className="mt-1 font-display text-2xl text-gold-bright">{priceLabel(svc, lang) ?? t.common.quote}</dd></div>
                    </dl>
                    <p className="mt-5 text-sm leading-relaxed text-haze">{tr(svc.desc, lang)}</p>
                    {svc.extras && (
                      <ul className="mt-4 space-y-1.5 text-sm">
                        {tr(svc.extras, lang)!.map((x) => <li key={x} className="flex gap-2"><i className="ri-add-circle-line mt-0.5 text-gold" aria-hidden="true" />{x}</li>)}
                      </ul>
                    )}
                    <div className="mt-6 flex flex-wrap gap-2">
                      <button type="button" onClick={() => reset(2)} className="btn-ghost !min-h-[40px] text-sm">{t.book.change}</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <fieldset>
                  <legend className="text-xs font-bold uppercase tracking-[0.24em] text-gold-deep">{t.book.location}</legend>
                  <div className="mt-3 grid grid-cols-2 gap-3 xl:grid-cols-4">
                    {site.locations.map((l) => (
                      <label key={l.id} className={`cursor-pointer rounded-2xl border-2 p-4 transition-colors ${loc === l.id ? 'border-royal bg-lilac' : 'border-marble-line bg-white hover:border-royal/40'}`}>
                        <input type="radio" name="loc" value={l.id} checked={loc === l.id} onChange={() => { setLoc(l.id); setCalendar(false); }} className="sr-only" />
                        <span className="block font-display text-2xl text-ink">{l.city}</span>
                        <span className="mt-1 block text-sm text-mauve">{l.address ? `${l.address}` : l.region}</span>
                      </label>
                    ))}
                    <label className={`cursor-pointer rounded-2xl border-2 p-4 transition-colors ${atHome ? 'border-royal bg-lilac' : 'border-marble-line bg-white hover:border-royal/40'}`}>
                      <input type="radio" name="loc" value="home" checked={atHome} onChange={() => { setLoc('home'); setCalendar(false); }} className="sr-only" />
                      <span className="flex items-center gap-2 whitespace-nowrap font-display text-xl text-ink sm:text-2xl"><i className="ri-home-heart-line text-lg text-royal" aria-hidden="true" />{t.book.homeTitle}</span>
                      <span className="mt-1 block text-sm text-mauve">{t.book.homeSub}</span>
                    </label>
                  </div>
                </fieldset>

                {cat.quote || !svc.price ? (
                  <div className="mt-8 rounded-[1.75rem] border border-gold/50 bg-white p-7">
                    <h3 className="text-2xl text-ink">{t.book.quoteTitle}</h3>
                    <p className="mt-2 text-mauve">{t.book.quoteText}</p>
                    <a href={waHref(lang, waMsg)} target="_blank" rel="noopener noreferrer" className="btn-royal mt-6">{t.common.askQuote} <i className="ri-whatsapp-line" aria-hidden="true" /></a>
                  </div>
                ) : atHome ? (
                  <div className="mt-8 rounded-[1.75rem] border border-gold/50 bg-white p-7">
                    <h3 className="text-2xl text-ink"><i className="ri-home-heart-line mr-2 text-royal" aria-hidden="true" />{t.book.homeTitle}</h3>
                    <p className="mt-2 text-mauve">{t.book.homeNote}</p>
                    <a href={waHref(lang, waMsg)} target="_blank" rel="noopener noreferrer" className="btn-royal mt-6">{t.book.homeCta} <i className="ri-whatsapp-line" aria-hidden="true" /></a>
                  </div>
                ) : location.address && location.calendar ? (
                  <div className="mt-8">
                    {!calendar ? (
                      <div className="rounded-[1.75rem] border border-marble-line bg-white p-7">
                        <p className="text-mauve">{t.book.calendarNote}</p>
                        <div className="mt-6 flex flex-wrap gap-3">
                          <button type="button" onClick={() => (site.booking.embed ? setCalendar(true) : window.open(bookingUrl(svc), '_blank', 'noopener'))} className="btn-royal">{t.book.pickTime} <i className="ri-calendar-event-line" aria-hidden="true" /></button>
                          <a href={waHref(lang, waMsg)} target="_blank" rel="noopener noreferrer" className="btn-line">WhatsApp <i className="ri-whatsapp-line" aria-hidden="true" /></a>
                        </div>
                      </div>
                    ) : (
                      <div className="overflow-hidden rounded-[1.75rem] border border-marble-line bg-white">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-marble-line px-5 py-3">
                          <p className="font-semibold text-ink"><i className="ri-calendar-event-line mr-2 text-royal" aria-hidden="true" />{t.book.calendarTitle}</p>
                          <a href={bookingUrl(svc)} target="_blank" rel="noopener noreferrer" className="link-royal text-sm">{t.book.openNew} <i className="ri-external-link-line" aria-hidden="true" /></a>
                        </div>
                        <iframe title={t.book.calendarTitle} src={bookingUrl(svc)} className="block h-[780px] w-full" loading="lazy" />
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="mt-8 rounded-[1.75rem] border border-marble-line bg-white p-7">
                    <p className="text-mauve">{location.address ? t.book.waBookNote : t.book.bramptonNote}</p>
                    <a href={waHref(lang, waMsg)} target="_blank" rel="noopener noreferrer" className="btn-royal mt-6">WhatsApp <i className="ri-whatsapp-line" aria-hidden="true" /></a>
                  </div>
                )}

                <p className="mt-6 text-sm text-mauve">{t.common.priceNote}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="on-plum plum-glow py-16 text-porcelain">
        <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl md:text-4xl">{t.book.help}</h2>
            <p className="mt-2 max-w-xl text-haze">{t.book.helpText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={waHref(lang)} target="_blank" rel="noopener noreferrer" className="btn-gold">WhatsApp <i className="ri-whatsapp-line" aria-hidden="true" /></a>
            {contact.phone && <a href={telHref(contact.phone)} className="btn-ghost">{contact.phone}</a>}
          </div>
        </div>
      </section>
    </>
  );
}
