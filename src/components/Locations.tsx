import { useState } from 'react';
import site from '../content/site.json';
import { useLang } from '../lib/i18n';
import { waHref } from '../lib/booking';

/** The salons (Montréal, Longueuil, Brampton), and Lulu's home visits. Brampton's address is shown once Lulu gives it; until then visitors ask on WhatsApp. */
export default function Locations({ withMap = false }: { withMap?: boolean }) {
  const { t, lang } = useLang();
  const [map, setMap] = useState(false);
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {site.locations.map((l, k) => (
        <li key={l.id} className="card relative overflow-hidden p-8 md:p-10" data-reveal data-reveal-delay={String(k)}>
          <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lilac" aria-hidden="true" />
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-royal text-xl text-porcelain"><i className="ri-map-pin-2-line" aria-hidden="true" /></span>
          <h3 className="relative mt-6 text-4xl text-ink">{l.city}</h3>
          {l.address ? (
            <p className="relative mt-3 text-lg text-mauve">
              {l.place && <span className="block font-semibold text-ink">{l.place}</span>}
              {l.address}<br />{l.region}
            </p>
          ) : (
            <p className="relative mt-3 text-lg text-mauve">{l.region}<br /><span className="text-base">{t.book.bramptonNote}</span></p>
          )}
          <p className="relative mt-4 text-sm font-semibold text-ink"><i className="ri-time-line mr-2 text-gold-deep" aria-hidden="true" />{t.common.open} {site.hours[lang]}</p>
          <div className="relative mt-6 flex flex-wrap gap-3">
            {l.mapUrl ? (
              <a href={l.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-line">{t.common.directions} <i className="ri-direction-line" aria-hidden="true" /></a>
            ) : (
              <a href={waHref(lang, `${lang === 'fr' ? 'Bonjour Lulu ! Quelle est l\'adresse à Brampton ?' : 'Hi Lulu! What is the Brampton address?'}`)} target="_blank" rel="noopener noreferrer" className="btn-line">WhatsApp <i className="ri-whatsapp-line" aria-hidden="true" /></a>
            )}
          </div>
          {withMap && l.mapEmbed && (
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-marble-line">
              {map ? (
                <iframe title={`${l.city}: ${l.address}`} src={l.mapEmbed} className="h-64 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              ) : (
                <button type="button" onClick={() => setMap(true)} className="flex h-40 w-full flex-col items-center justify-center gap-2 bg-marble text-royal">
                  <i className="ri-map-2-line text-3xl" aria-hidden="true" /><span className="font-semibold">{t.contact.mapButton}</span><span className="text-xs text-mauve">{t.contact.mapNote}</span>
                </button>
              )}
            </div>
          )}
        </li>
      ))}
      <li className="card relative overflow-hidden bg-plum p-8 text-porcelain md:p-10" data-reveal data-reveal-delay="3">
        <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-plum-3" aria-hidden="true" />
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gold text-xl text-plum"><i className="ri-home-heart-line" aria-hidden="true" /></span>
        <h3 className="relative mt-6 text-4xl text-porcelain">{t.book.homeTitle}</h3>
        <p className="relative mt-3 text-lg text-haze">{t.book.homeNote}</p>
        <div className="relative mt-6">
          <a href={waHref(lang, t.book.homeWa)} target="_blank" rel="noopener noreferrer" className="btn-gold">{t.book.homeCta} <i className="ri-whatsapp-line" aria-hidden="true" /></a>
        </div>
      </li>
    </ul>
  );
}
