import PageHero from '../components/PageHero';
import { useLang } from '../lib/i18n';

export default function Privacy() {
  const { t } = useLang();
  return (
    <>
      <PageHero eyebrow="Lulu Hair" title={t.privacy.title} />
      <section className="bg-porcelain py-16 md:py-24">
        <div className="wrap max-w-3xl space-y-10">
          {t.privacy.sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-3xl text-ink">{s.h}</h2>
              <p className="mt-3 text-lg leading-relaxed text-mauve">{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
