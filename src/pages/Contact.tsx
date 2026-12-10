import PageHero from '../components/PageHero';
import ContactForm from '../components/ContactForm';
import Locations from '../components/Locations';
import { useLang } from '../lib/i18n';
import { contact, mailHref, telHref } from '../lib/contact';
import { waHref } from '../lib/booking';

export default function Contact() {
  const { t, lang } = useLang();
  const c = t.contact;
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} text={c.text}>
        <div className="flex flex-wrap gap-3">
          <a href={waHref(lang)} target="_blank" rel="noopener noreferrer" className="btn-royal">WhatsApp <i className="ri-whatsapp-line" aria-hidden="true" /></a>
          {contact.phone && <a href={telHref(contact.phone)} className="btn-line"><i className="ri-phone-line" aria-hidden="true" /> {contact.phone}</a>}
        </div>
      </PageHero>
      <section className="bg-porcelain py-16 md:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <aside className="space-y-4 lg:col-span-4">
            <a href={waHref(lang)} target="_blank" rel="noopener noreferrer" className="block rounded-[1.75rem] bg-royal p-7 text-porcelain transition-transform hover:-translate-y-1" data-reveal>
              <i className="ri-whatsapp-line text-3xl text-gold-bright" aria-hidden="true" />
              <span className="mt-3 block text-xs font-bold uppercase tracking-[0.24em] text-gold-bright">WhatsApp</span>
              <span className="mt-1 block font-display text-2xl">{contact.phone}</span>
            </a>
            {contact.email && (
              <a href={mailHref(contact.email)} className="card block p-7 transition-colors hover:border-royal/40" data-reveal data-reveal-delay="1">
                <i className="ri-mail-line text-3xl text-royal" aria-hidden="true" />
                <span className="mt-3 block text-xs font-bold uppercase tracking-[0.24em] text-gold-deep">{t.common.email}</span>
                <span className="mt-1 block font-display text-lg text-ink [overflow-wrap:anywhere]">{contact.email}</span>
              </a>
            )}
          </aside>
          <div className="card p-6 md:p-10 lg:col-span-8" data-reveal>
            <h2 className="text-3xl text-ink">{c.formTitle}</h2>
            <div className="mt-8">
              <ContactForm labels={t.form} subject="Lulu Hair" choices={c.choices} choiceLabel={c.choiceLabel} />
            </div>
            <p className="mt-6 text-sm text-mauve">{c.note}</p>
          </div>
        </div>
      </section>
      <section className="bg-marble py-16 md:py-24">
        <div className="wrap"><Locations withMap /></div>
      </section>
    </>
  );
}
