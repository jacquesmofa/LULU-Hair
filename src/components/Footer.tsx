import { Link } from 'react-router-dom';
import site from '../content/site.json';
import { useLang, type RouteKey } from '../lib/i18n';
import { contact, mailHref, socials, telHref } from '../lib/contact';
import { waHref } from '../lib/booking';
import Logo, { Signature } from './Logo';
import Braid from './Braid';

export default function Footer() {
  const { t, to, lang } = useLang();
  const keys: RouteKey[] = ['services', 'book', 'gallery', 'about', 'care', 'contact'];
  return (
    <footer className="on-plum plum-glow relative overflow-hidden text-haze">
      <Braid dark className="opacity-80" />
      <div className="wrap relative pt-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to={to('home')} aria-label="Lulu Hair" className="inline-block pt-3"><Logo light /></Link>
            {lang === 'fr' && <p className="mt-3 text-xs font-bold uppercase tracking-[0.28em] text-gold">{site.services[lang]}</p>}
            <p className="mt-6 max-w-sm leading-relaxed">{t.footer.blurb}</p>
            <Signature gold className="mt-6 h-24 w-auto" />
          </div>
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.28em] text-gold">{t.footer.explore}</h2>
            <ul className="mt-5 space-y-3">
              {keys.map((k) => (
                <li key={k}><Link to={to(k)} className="text-porcelain/85 transition-colors hover:text-gold-bright">{t.nav[k]}</Link></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.28em] text-gold">{t.footer.visit}</h2>
            <ul className="mt-5 space-y-4">
              {site.locations.map((l) => (
                <li key={l.id}>
                  <span className="block font-display text-xl text-porcelain">{l.city}</span>
                  {l.address ? <span className="block text-sm">{l.place ? `${l.place}, ` : ''}{l.address}</span> : <span className="block text-sm">{l.region}</span>}
                </li>
              ))}
              <li className="text-sm"><i className="ri-time-line mr-2 text-gold" aria-hidden="true" />{site.hours[lang]}</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              {contact.phone && <a href={waHref(lang)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-plum-line text-xl text-porcelain hover:border-gold hover:text-gold-bright"><i className="ri-whatsapp-line" aria-hidden="true" /></a>}
              {contact.phone && <a href={telHref(contact.phone)} aria-label={`${t.common.call} ${contact.phone}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-plum-line text-xl text-porcelain hover:border-gold hover:text-gold-bright"><i className="ri-phone-line" aria-hidden="true" /></a>}
              {contact.email && <a href={mailHref(contact.email)} aria-label={`${t.common.email}: ${contact.email}`} className="flex h-11 w-11 items-center justify-center rounded-full border border-plum-line text-xl text-porcelain hover:border-gold hover:text-gold-bright"><i className="ri-mail-line" aria-hidden="true" /></a>}
              {socials.map((s) => <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="flex h-11 w-11 items-center justify-center rounded-full border border-plum-line text-xl text-porcelain hover:border-gold hover:text-gold-bright"><i className={s.icon} aria-hidden="true" /></a>)}
            </div>
            {contact.phone && <a href={telHref(contact.phone)} className="mt-4 block text-porcelain hover:text-gold-bright">{contact.phone}</a>}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-plum-line py-7 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Lulu Hair. {t.footer.rights}</p>
          <Link to={to('privacy')} className="hover:text-gold-bright">{t.privacy.title}</Link>
        </div>
      </div>
    </footer>
  );
}
