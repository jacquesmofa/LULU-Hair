import { Link } from 'react-router-dom';
import site from '../content/site.json';
import gallery from '../content/gallery.json';
import MirrorHero, { type HeroSlide } from '../components/MirrorHero';
import StyleFinder from '../components/StyleFinder';
import Heading from '../components/Heading';
import Img from '../components/Img';
import Braid from '../components/Braid';
import Locations from '../components/Locations';
import { Crown, Signature } from '../components/Logo';
import { useLang } from '../lib/i18n';
import { categories, fromPrice, waHref } from '../lib/booking';
import { money } from '../lib/i18n';

const HERO_STYLE: Record<string, string> = {
  'knotless-long-salon': 'medium-knotless',
  'knotless-copper-curly-ends': 'medium-knotless',
  'knotless-medium-side': 'medium-knotless',
  'knotless-large-black': 'large-knotless',
  'boho-curly-braids': 'medium-boho',
  'stitch-design-cornrows': 'stitch-braids',
  'french-curl-braids': 'french-curl',
  'kinky-twists-updo': 'kinky-twists',
  'jumbo-box-braids': 'jumbo-braids',
  'marley-twists-long': 'marley-twists',
};

export default function Home() {
  const { t, lang, to } = useLang();
  const h = t.home;
  const photo = (name: string) => gallery.photos.find((p) => p.src.endsWith(`/${name}.webp`))!;
  const knotless = categories.find((c) => c.id === 'knotless')!;
  const knotFrom = fromPrice(knotless);
  const slides: HeroSlide[] = gallery.photos.filter((p) => !('hero' in p && p.hero === false)).map((p) => ({ src: p.src, alt: p.alt, style: HERO_STYLE[p.src.split('/').pop()!.replace('.webp', '')] }));
  return (
    <>
      {/* ── Hero: the words, and Lulu's work in a gold-framed mirror ── */}
      <section className="marble-bg relative overflow-hidden pt-20">
        <div className="wrap relative grid items-center gap-12 pb-14 pt-10 [&>*]:min-w-0 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-14">
          <div className="lg:col-span-6">
            <p className="eyebrow rise text-gold-deep">{h.eyebrow}</p>
            <h1 className="mt-6 text-[clamp(3.1rem,8vw,6.6rem)] leading-[0.98] text-ink">
              <span className="rise rise-2 block">{h.title1}</span>
              <span className="rise rise-3 block text-royal">{h.title2}</span>
            </h1>
            <p className="rise rise-4 mt-7 max-w-xl text-lg leading-relaxed text-mauve md:text-xl">{h.text}</p>
            <div className="rise rise-5 mt-9 flex flex-wrap gap-3">
              <Link to={to('book')} className="btn-royal">{h.primary} <i className="ri-calendar-check-line" aria-hidden="true" /></Link>
              <Link to={to('services')} className="btn-line">{h.secondary}</Link>
            </div>
            <div className="rise rise-5 mt-10 flex items-center gap-4">
              <Signature className="h-24 w-auto md:h-28" />
            </div>
          </div>
          <div className="rise rise-3 lg:col-span-6">
            <MirrorHero slides={slides} />
          </div>
        </div>
        <Braid />
      </section>

      {/* ── Style names ribbon ── */}
      <div className="marquee-wrap relative overflow-hidden bg-royal py-5 text-porcelain" aria-label={h.ribbon.join(', ')}>
        <div className="marquee" aria-hidden="true">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {h.ribbon.map((w) => (
                <span key={w + k} className="flex items-center gap-7 px-7 font-display text-2xl md:text-3xl">
                  {w} <Crown className="h-3.5 w-5" id={`rb${k}`} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Intro: more than a hairstyle ── */}
      <section className="bg-porcelain py-24 md:py-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="zoom overflow-hidden rounded-[999px_999px_24px_24px]" data-reveal>
                <Img src="/media/lulu/knotless-long-salon.webp" alt={photo('knotless-long-salon').alt[lang]} width={640} sizes="(min-width:1024px) 22vw, 45vw" className="aspect-[3/4] w-full object-cover" />
              </div>
              <div className="zoom mt-16 overflow-hidden rounded-[999px_999px_24px_24px]" data-reveal data-reveal-delay="2">
                <Img src="/media/lulu/knotless-copper-curly-ends.webp" alt={photo('knotless-copper-curly-ends').alt[lang]} width={640} sizes="(min-width:1024px) 22vw, 45vw" className="aspect-[3/4] w-full object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-6 left-1/2 flex h-28 w-28 -translate-x-1/2 flex-col items-center justify-center rounded-full bg-plum text-center shadow-[0_20px_50px_-20px_rgba(35,19,47,.9)]" data-reveal data-reveal-delay="3">
              <Crown className="h-4 w-6" id="ic" />
              <span className="mt-1 font-script text-3xl leading-none text-gold-bright">Lulu</span>
            </div>
          </div>
          <div className="lg:col-span-6">
            <Heading eyebrow={h.introEyebrow} heading={h.introTitle} />
            {h.introText.map((p, k) => <p key={k} className="mt-6 text-lg leading-relaxed text-mauve" data-reveal data-reveal-delay={String(k + 1)}>{p}</p>)}
            <Link to={to('about')} className="link-royal mt-8 inline-flex items-center gap-2" data-reveal>{h.introLink} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* ── Knotless: her signature, in her own salon photos ── */}
      <section className="on-plum plum-glow relative overflow-hidden py-24 text-porcelain md:py-32" aria-labelledby="knot-h">
        <div className="wrap grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold-bright" data-reveal>{h.knotEyebrow}</p>
            <h2 id="knot-h" className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] text-porcelain" data-reveal data-reveal-delay="1">{h.knotTitle}</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-haze" data-reveal data-reveal-delay="2">{h.knotText}</p>
            {knotFrom && <p className="mt-8 font-display text-2xl text-gold-bright" data-reveal data-reveal-delay="3">{h.knotFrom} <span className="text-5xl">{money(knotFrom, lang)}</span></p>}
            <div className="mt-8 flex flex-wrap gap-3" data-reveal data-reveal-delay="3">
              <Link to={`${to('services')}#knotless`} className="btn-gold">{h.knotCta} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
              <Link to={to('book')} className="btn-ghost">{h.primary} <i className="ri-calendar-check-line" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {(['knotless-large-black', 'knotless-medium-side', 'knotless-classic'] as const).map((n, k) => (
                <div key={n} className={`zoom self-start overflow-hidden rounded-[999px_999px_20px_20px] ring-1 ring-gold/40 ${k === 1 ? 'mt-10 md:mt-16' : ''}`} data-reveal data-reveal-delay={String(k + 1)}>
                  <Img src={`/media/lulu/${n}.webp`} alt={photo(n).alt[lang]} width={560} sizes="(min-width:1024px) 18vw, 31vw" className="aspect-[3/5] w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Style finder ── */}
      <section className="bg-marble py-24 md:py-32">
        <div className="wrap">
          <Heading eyebrow={h.finderEyebrow} heading={h.finderTitle} text={h.finderText} />
          <StyleFinder />
        </div>
      </section>

      {/* ── How booking works ── */}
      <section className="on-plum plum-glow relative overflow-hidden py-24 text-porcelain md:py-32">
        <div className="wrap">
          <Heading dark eyebrow={h.stepsEyebrow} heading={h.stepsTitle} />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
            <span className="absolute left-0 right-0 top-7 hidden md:block" aria-hidden="true"><Braid dark /></span>
            {h.steps.map((s, k) => (
              <li key={s.t} className="relative" data-reveal data-reveal-delay={String(k)}>
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-gold font-display text-2xl text-plum shadow-[0_0_0_8px_#23132F]">{k + 1}</span>
                <h3 className="mt-7 text-3xl text-porcelain">{s.t}</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-haze">{s.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex flex-wrap gap-3" data-reveal>
            <Link to={to('book')} className="btn-gold">{h.primary} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
            <a href={waHref(lang)} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp <i className="ri-whatsapp-line" aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      {/* ── A real client review ── */}
      <section className="bg-porcelain py-24 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4" data-reveal>
            <div className="arch-frame mx-auto max-w-[17rem]">
              <div className="arch aspect-[3/4]">
                <Img src="/media/lulu/french-curl-braids.webp" alt={gallery.photos[2].alt[lang]} width={600} sizes="17rem" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
          <figure className="lg:col-span-8" data-reveal data-reveal-delay="1">
            <p className="eyebrow text-gold-deep">{h.reviewEyebrow}</p>
            <div className="mt-6 flex gap-1 text-2xl text-gold" aria-label="5/5">{[0, 1, 2, 3, 4].map((k) => <i key={k} className="ri-star-fill" aria-hidden="true" />)}</div>
            <blockquote className="mt-5 font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-[1.18] text-ink" lang="en">
              “{site.review.quote}”
            </blockquote>
            <figcaption className="mt-6 text-mauve"><strong className="text-ink">{site.review.author}</strong> · {lang === 'fr' ? 'avis' : 'review'} {site.review.source}</figcaption>
          </figure>
        </div>
      </section>

      {/* ── Locations ── */}
      <section className="bg-marble py-24 md:py-28">
        <div className="wrap">
          <Heading eyebrow={h.locEyebrow} heading={h.locTitle} />
          <div className="mt-12"><Locations /></div>
        </div>
      </section>

      {/* ── Final call ── */}
      <section className="on-plum plum-glow relative overflow-hidden py-24 text-center text-porcelain md:py-28 lg:text-left">
        <div className="wrap relative grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
          <Crown className="mx-auto h-8 w-12 lg:mx-0" id="fin" />
          <h2 className="mx-auto mt-6 max-w-3xl text-[clamp(2.4rem,5.4vw,4.4rem)] lg:mx-0" data-reveal>{h.finalTitle}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-haze lg:mx-0" data-reveal>{h.finalText}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start" data-reveal>
            <Link to={to('book')} className="btn-gold">{h.primary} <i className="ri-calendar-check-line" aria-hidden="true" /></Link>
            <a href={waHref(lang)} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp <i className="ri-whatsapp-line" aria-hidden="true" /></a>
          </div>
          <Signature gold className="mx-auto mt-12 h-32 w-auto md:h-36 lg:mx-0" />
          </div>
          <div className="lg:col-span-6" data-reveal>
            <div className="arch-frame mx-auto max-w-[25rem]">
              <div className="arch aspect-[3/4] bg-marble">
                <Img src="/media/lulu/salon-wall-flowers.webp" alt={lang === 'fr' ? 'Le mur du salon Lulu Hair : logo, lumière dorée et fleurs blanches' : 'The Lulu Hair salon wall: logo, golden light and white flowers'} width={900} sizes="(min-width:1024px) 25rem, 85vw" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
