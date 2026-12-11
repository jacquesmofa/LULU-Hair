import { useState } from 'react';
import { Link } from 'react-router-dom';
import site from '../content/site.json';
import gallery from '../content/gallery.json';
import MirrorHero, { type HeroSlide } from '../components/MirrorHero';
import StyleFinder from '../components/StyleFinder';
import Heading from '../components/Heading';
import Img from '../components/Img';
import BgVideo from '../components/BgVideo';
import Braid from '../components/Braid';
import Locations from '../components/Locations';
import { Crown, Signature } from '../components/Logo';
import { useLang } from '../lib/i18n';
import { categories, fromPrice, priceLabel, waHref } from '../lib/booking';
import { money } from '../lib/i18n';

/** The main banner: Lulu's own photos, each linked to the style (and price) it shows. */
const HERO: [string, string][] = [
  ['knotless-long-salon', 'small-knotless'],
  ['fulani-style', 'fulani-style'],
  ['boho-medium', 'medium-boho'],
  ['knotless-copper-curly-ends', 'large-knotless'],
  ['fulani-beads', 'fulani-beads'],
  ['boho-small-medium', 'small-medium-boho'],
  ['fulani-bohemian', 'fulani-bohemian'],
  ['knotless-medium-side', 'small-medium-knotless'],
  ['fulani-lemonade', 'fulani-lemonade'],
];

/** The signature collections: three families, each with three of her photos. */
const SIGNATURE: { cat: string; photos: string[] }[] = [
  { cat: 'knotless', photos: ['knotless-large-black', 'knotless-medium-side', 'knotless-copper-curly-ends'] },
  { cat: 'fulani', photos: ['fulani-lemonade-boho', 'fulani-style', 'fulani-stitch'] },
  { cat: 'boho', photos: ['boho-jumbo', 'boho-medium', 'boho-small'] },
];

export default function Home() {
  const { t, lang, to } = useLang();
  const h = t.home;
  const photo = (name: string) => gallery.photos.find((p) => p.src.endsWith(`/${name}.webp`))!;
  const [sig, setSig] = useState(0);
  const sigCat = categories.find((c) => c.id === SIGNATURE[sig].cat)!;
  const sigFrom = fromPrice(sigCat);
  const slides: HeroSlide[] = HERO.map(([n, style]) => ({ src: photo(n).src, alt: photo(n).alt, style }));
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

      {/* ── Intro: more than a hairstyle. Lulu's own video of a finished set plays behind it ── */}
      <section className="relative isolate overflow-hidden bg-porcelain py-24 md:py-32 lg:min-h-[52rem]">
        {/* desktop: the video fills the right side and melts into the page */}
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[60%] lg:block" aria-hidden="true">
          <BgVideo name="lulu-braids-loop" className="h-full w-full object-cover object-[50%_30%]" />
          <span className="absolute inset-0 bg-gradient-to-r from-porcelain from-0% via-porcelain/0 via-[38%] to-transparent" />
          <span className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-porcelain to-transparent" />
          <span className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-porcelain/60 to-transparent" />
        </div>
        <div className="wrap grid items-center gap-14 [&>*]:min-w-0 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading eyebrow={h.introEyebrow} heading={h.introTitle} />
            {h.introText.map((p, k) => <p key={k} className="mt-6 text-lg leading-relaxed text-mauve" data-reveal data-reveal-delay={String(k + 1)}>{p}</p>)}
            <Link to={to('about')} className="link-royal mt-8 inline-flex items-center gap-2" data-reveal>{h.introLink} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
          </div>
          <div className="relative lg:col-span-7 lg:min-h-[40rem]">
            {/* phone and tablet: the video in a tall arch */}
            <div className="overflow-hidden rounded-[999px_999px_28px_28px] shadow-[0_40px_80px_-40px_rgba(35,19,47,.6)] lg:hidden" aria-hidden="true">
              <BgVideo name="lulu-braids-loop" className="aspect-[4/5] w-full object-cover object-[50%_35%]" />
            </div>
            <figure className="absolute -bottom-10 left-0 w-[46%] max-w-[17rem] lg:bottom-0 lg:left-2 lg:w-[16rem]" data-reveal data-reveal-delay="2">
              <div className="overflow-hidden rounded-[999px_999px_24px_24px] border-[6px] border-porcelain shadow-[0_30px_60px_-25px_rgba(35,19,47,.7)]">
                <Img src="/media/lulu/lulu-at-work.webp" alt={lang === 'fr' ? 'Lucrece (Lulu), souriante devant le mur Lulu Hair, présente de longues tresses knotless cuivrées qu’elle vient de terminer' : 'Lucrece (Lulu), smiling in front of the Lulu Hair wall, shows long copper knotless braids she has just finished'} width={640} sizes="(min-width:1024px) 16rem, 46vw" className="aspect-[3/4] w-full object-cover object-top" />
              </div>
              <div className="absolute -bottom-4 -right-5 flex h-16 w-16 flex-col items-center justify-center rounded-full bg-plum lg:-right-8 lg:bottom-8 lg:h-24 lg:w-24 text-center shadow-[0_20px_50px_-20px_rgba(35,19,47,.9)]">
                <Crown className="h-4 w-6" id="ic" />
                <span className="mt-1 font-script text-2xl leading-none text-gold-bright lg:text-3xl">Lulu</span>
              </div>
            </figure>
          </div>
        </div>
      </section>

      {/* ── Her signatures: knotless, Fulani, boho, in her own salon photos ── */}
      <section className="on-plum plum-glow relative overflow-hidden py-24 text-porcelain md:py-32" aria-labelledby="sig-h">
        <div className="wrap grid items-center gap-14 [&>*]:min-w-0 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow text-gold-bright" data-reveal>{h.knotEyebrow}</p>
            <h2 id="sig-h" className="mt-5 text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] text-porcelain" data-reveal data-reveal-delay="1">{h.sigTitle}</h2>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label={h.sigTitle} data-reveal data-reveal-delay="2">
              {SIGNATURE.map((g, k) => {
                const c = categories.find((x) => x.id === g.cat)!;
                return (
                  <button key={g.cat} type="button" role="tab" aria-selected={sig === k} aria-controls="sig-panel" onClick={() => setSig(k)} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition-all duration-300 ${sig === k ? 'border-gold bg-gold text-plum shadow-[0_10px_30px_-10px_rgba(207,166,94,.8)]' : 'border-plum-line text-porcelain hover:border-gold/70'}`}>
                    {c.name[lang].split(' & ')[0]}
                  </button>
                );
              })}
            </div>
            <div key={sigCat.id} className="sig-in">
              <p className="mt-7 max-w-md text-lg leading-relaxed text-haze">{sigCat.tagline[lang]}</p>
              <p className="mt-6 font-display text-2xl text-gold-bright">{sigCat.services.length} {t.common.styles} · {h.knotFrom} <span className="text-5xl">{sigFrom ? money(sigFrom, lang) : ''}</span></p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={`${to('services')}#${sigCat.id}`} className="btn-gold">{h.sigCta} <i className="ri-arrow-right-line" aria-hidden="true" /></Link>
              <Link to={to('book')} className="btn-ghost">{h.primary} <i className="ri-calendar-check-line" aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="lg:col-span-7" id="sig-panel" role="tabpanel" aria-live="polite">
            <div key={sigCat.id} className="grid grid-cols-3 gap-3 md:gap-4">
              {SIGNATURE[sig].photos.map((n, k) => {
                const svc = sigCat.services.find((x) => x.image?.endsWith(`/${n}.webp`));
                return (
                  <figure key={n} className={`sig-card self-start ${k === 1 ? 'mt-10 md:mt-16' : ''}`} style={{ animationDelay: `${k * 110}ms` }}>
                    <div className="zoom overflow-hidden rounded-[999px_999px_20px_20px] ring-1 ring-gold/40">
                      <Img src={`/media/lulu/${n}.webp`} alt={photo(n).alt[lang]} width={560} sizes="(min-width:1024px) 18vw, 31vw" className="aspect-[3/5] w-full object-cover" />
                    </div>
                    {svc && (
                      <figcaption className="mt-3 text-center">
                        <span className="block font-display text-sm leading-tight text-porcelain md:text-lg">{svc.name[lang]}</span>
                        <span className="mt-0.5 block text-xs font-bold text-gold-bright md:text-sm">{priceLabel(svc, lang)}</span>
                      </figcaption>
                    )}
                  </figure>
                );
              })}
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
