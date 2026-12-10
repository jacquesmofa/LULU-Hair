import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { useLang } from '../lib/i18n';

const ICONS = ['ri-moon-clear-line', 'ri-drop-line', 'ri-showers-line', 'ri-sparkling-2-line', 'ri-user-heart-line', 'ri-scissors-cut-line'];

export default function Care() {
  const { t, lang, to } = useLang();
  const c = t.care;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} text={c.text} image="/media/lulu/kinky-twists-updo.webp" imageAlt={lang === 'fr' ? 'Twists bouclées relevées en chignon' : 'Curly twists in a high bun'} />
      <section className="bg-porcelain py-20 md:py-28">
        <div className="wrap">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {c.sections.map((s, k) => (
              <li key={s.t} className="card p-8 transition-all duration-500 hover:-translate-y-1 hover:border-royal/40 hover:shadow-[0_30px_60px_-40px_rgba(91,45,142,.7)]" data-reveal data-reveal-delay={String(k % 3)}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lilac text-2xl text-royal"><i className={ICONS[k % ICONS.length]} aria-hidden="true" /></span>
                <h2 className="mt-6 text-2xl text-ink">{s.t}</h2>
                <ul className="mt-4 space-y-3">
                  {s.items.map((x) => <li key={x} className="flex gap-3 leading-relaxed text-mauve"><i className="ri-check-line mt-1 text-gold-deep" aria-hidden="true" />{x}</li>)}
                </ul>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-mauve">{c.note}</p>
          <Link to={to('book')} className="btn-royal mt-8">{t.nav.cta} <i className="ri-calendar-check-line" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
