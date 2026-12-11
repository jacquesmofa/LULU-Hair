import { Link } from 'react-router-dom';
import site from '../content/site.json';
import PageHero from '../components/PageHero';
import Heading from '../components/Heading';
import Img from '../components/Img';
import { Crown } from '../components/Logo';
import { useLang } from '../lib/i18n';
import { Signature } from '../components/Logo';

export default function About() {
  const { t, lang, to } = useLang();
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} text={a.text} image="/media/lulu/french-curl-braids.webp" imageAlt={lang === 'fr' ? 'Fines tresses brunes aux pointes bouclées caramel' : 'Fine brown braids with caramel curly ends'} />
      <section className="bg-porcelain py-24 md:py-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Heading heading={a.storyTitle} />
            {a.story.map((p, k) => <p key={k} className="mt-6 text-lg leading-relaxed text-mauve" data-reveal data-reveal-delay={String(k + 1)}>{p}</p>)}
            <div className="mt-8" data-reveal><Signature className="h-32 w-auto" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <div className="zoom overflow-hidden rounded-[999px_999px_24px_24px]" data-reveal><Img src="/media/lulu/lulu-portrait.webp" alt={lang === 'fr' ? 'Lucrece (Lulu) en train de finir de longues tresses cuivrées' : 'Lucrece (Lulu) finishing long copper braids'} width={640} sizes="(min-width:1024px) 22vw, 45vw" className="aspect-[3/4] w-full object-cover object-top" /></div>
            <div className="zoom mt-14 overflow-hidden rounded-[999px_999px_24px_24px]" data-reveal data-reveal-delay="2"><Img src="/media/lulu/salon-wall-clean.webp" alt={lang === 'fr' ? 'Le mur du salon Lulu Hair : logo et lumière dorée' : 'The Lulu Hair salon wall: logo and golden light'} width={640} sizes="(min-width:1024px) 22vw, 45vw" className="aspect-[3/4] w-full object-cover" /></div>
          </div>
        </div>
      </section>
      <section className="on-plum plum-glow py-24 text-porcelain md:py-32">
        <div className="wrap">
          <Heading dark heading={a.valuesTitle} />
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {a.values.map((v, k) => (
              <li key={v.t} className="rounded-[1.75rem] border border-plum-line bg-plum-2 p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60" data-reveal data-reveal-delay={String(k)}>
                <Crown className="h-5 w-8" id={`v${k}`} />
                <h3 className="mt-6 font-script text-6xl leading-none text-gold-bright">{v.t}</h3>
                <p className="mt-4 leading-relaxed text-haze">{v.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="bg-marble py-24 md:py-28">
        <div className="wrap max-w-4xl text-center">
          <p className="text-mauve" data-reveal>{a.quoteIntro}</p>
          <blockquote className="mt-6 font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.18] text-ink" lang="en" data-reveal>“{site.review.quote}”</blockquote>
          <p className="mt-5 text-mauve" data-reveal><strong className="text-ink">{site.review.author}</strong> · {lang === 'fr' ? 'avis' : 'review'} {site.review.source}</p>
          <Link to={to('book')} className="btn-royal mt-10" data-reveal>{t.nav.cta} <i className="ri-calendar-check-line" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}
