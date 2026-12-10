/** Section heading: crown eyebrow + display heading; the last sentence turns violet (gold on plum). */
export default function Heading({ eyebrow, heading, text, dark = false, center = false, as: As = 'h2' }: { eyebrow?: string; heading: string; text?: string; dark?: boolean; center?: boolean; as?: 'h1' | 'h2' }) {
  const parts = heading.split(/(?<=[.!?,:])\s+/);
  const last = parts.length > 1 ? parts.pop() : '';
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} data-reveal>
      {eyebrow && <p className={`eyebrow ${dark ? 'text-gold' : 'text-gold-deep'}`}>{eyebrow}</p>}
      <As className={`mt-5 text-[clamp(2.15rem,4.6vw,3.8rem)] ${dark ? 'text-porcelain' : 'text-ink'}`}>
        {parts.join(' ')} {last && <em className={`not-italic ${dark ? 'text-gold-bright' : 'text-royal'}`}>{last}</em>}
      </As>
      {text && <p className={`mt-5 text-lg leading-relaxed ${dark ? 'text-haze' : 'text-mauve'}`}>{text}</p>}
    </div>
  );
}
