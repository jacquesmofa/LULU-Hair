import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ServiceRow from '../components/ServiceRow';
import Img from '../components/Img';
import { categories, fromPrice, waHref } from '../lib/booking';
import { money, tr, useLang } from '../lib/i18n';

export default function Services() {
  const { t, lang, to } = useLang();
  return (
    <>
      <PageHero eyebrow={t.services.eyebrow} title={t.services.title} text={t.services.text} image="/media/lulu/boho-curly-braids.webp" imageAlt={lang === 'fr' ? 'Longues boho braids bouclées aux reflets caramel' : 'Long curly boho braids with caramel highlights'}>
        <Link to={to('book')} className="btn-royal">{t.nav.cta} <i className="ri-calendar-check-line" aria-hidden="true" /></Link>
      </PageHero>

      <nav aria-label={t.services.jump} className="sticky top-20 z-30 border-b border-marble-line bg-porcelain/95 backdrop-blur">
        <div className="wrap no-scrollbar flex gap-2 overflow-x-auto py-3">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip shrink-0 border-marble-line bg-white text-ink hover:border-royal hover:text-royal">{tr(c.name, lang)}</a>
          ))}
        </div>
      </nav>

      <div className="bg-porcelain">
        {categories.map((c, k) => {
          const f = fromPrice(c);
          return (
            <section key={c.id} id={c.id} aria-labelledby={`${c.id}-h`} className={`scroll-mt-40 py-16 md:py-24 ${k % 2 ? 'bg-marble' : ''}`}>
              <div className="wrap grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-40">
                    <div className="zoom hidden overflow-hidden rounded-[999px_999px_24px_24px] lg:block" data-reveal>
                      <Img src={c.image} alt={tr(c.alt, lang) || ''} width={600} ratio={1.2} sizes="28vw" className="aspect-[5/6] w-full object-cover" />
                    </div>
                    <p className="eyebrow mt-0 text-gold-deep lg:mt-8">{String(k + 1).padStart(2, '0')} · {c.services.length} {t.common.styles}</p>
                    <h2 id={`${c.id}-h`} className="mt-4 text-[clamp(2rem,3.8vw,3rem)] text-ink">{tr(c.name, lang)}</h2>
                    <p className="mt-3 text-lg text-mauve">{tr(c.tagline, lang)}</p>
                    <p className="mt-4 font-display text-2xl text-royal">{f ? `${t.common.from} ${money(f, lang)}` : t.common.quote}</p>
                    {c.quote && (
                      <div className="mt-6 rounded-2xl border border-gold/50 bg-white p-5">
                        <p className="text-sm text-mauve">{t.services.quoteText}</p>
                        <a href={waHref(lang, lang === 'fr' ? 'Bonjour Lulu ! J\'aimerais un devis pour :' : 'Hi Lulu! I would like a quote for:')} target="_blank" rel="noopener noreferrer" className="btn-royal mt-4 !min-h-[44px] text-sm">{t.common.askQuote} <i className="ri-whatsapp-line" aria-hidden="true" /></a>
                      </div>
                    )}
                  </div>
                </div>
                <ul className="space-y-3 lg:col-span-8">
                  {c.services.map((s) => <ServiceRow key={s.id} s={s} quote={c.quote} fallbackImage={c.image} />)}
                </ul>
              </div>
            </section>
          );
        })}
      </div>
      <p className="wrap pb-16 text-sm text-mauve">{t.common.priceNote}</p>
    </>
  );
}
