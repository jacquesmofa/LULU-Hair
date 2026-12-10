import Img from './Img';
import Braid from './Braid';

/** Inner-page opener on soft marble light, with an arched "mirror" photo in a gold frame. */
export default function PageHero({ eyebrow, title, text, image, imageAlt, children }: { eyebrow?: string; title: string; text?: string; image?: string; imageAlt?: string; children?: React.ReactNode }) {
  const parts = title.split(/(?<=[.!?,])\s+/);
  const last = parts.length > 1 ? parts.pop() : '';
  return (
    <section className="marble-bg relative overflow-hidden pt-20">
      <div className={`wrap relative grid items-center gap-10 pb-14 pt-12 md:pb-20 ${image ? 'lg:grid-cols-12' : ''}`}>
        <div className={image ? 'lg:col-span-7' : 'max-w-4xl'}>
          {eyebrow && <p className="eyebrow rise text-gold-deep">{eyebrow}</p>}
          <h1 className="rise rise-2 mt-6 text-[clamp(2.7rem,6.6vw,5.4rem)] text-ink">
            {parts.join(' ')} {last && <span className="text-royal">{last}</span>}
          </h1>
          {text && <p className="rise rise-3 mt-6 max-w-2xl text-lg leading-relaxed text-mauve md:text-xl">{text}</p>}
          {children && <div className="rise rise-4 mt-9">{children}</div>}
        </div>
        {image && (
          <div className="rise rise-3 relative mx-auto w-full max-w-[22rem] lg:col-span-5">
            <div className="absolute -right-6 top-10 h-[85%] w-[80%] rounded-[999px_999px_28px_28px] bg-lilac-2" aria-hidden="true" />
            <div className="arch-frame relative">
              <div className="arch aspect-[3/4] bg-marble">
                <Img src={image} alt={imageAlt || ''} priority width={700} ratio={1.33} sizes="22rem" className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        )}
      </div>
      <Braid />
    </section>
  );
}
