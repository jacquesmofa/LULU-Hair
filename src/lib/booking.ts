import site from '../content/site.json';
import services from '../content/services.json';
import type { Lang } from './i18n';

export type Service = {
  id: string; setmore: string; name: { fr: string; en: string }; minutes: number | null; price: number | null;
  desc: { fr: string; en: string }; extras?: { fr: string[]; en: string[] }; image?: string; alt?: { fr: string; en: string };
};
export type Category = {
  id: string; name: { fr: string; en: string }; tagline: { fr: string; en: string }; image: string; alt: { fr: string; en: string };
  quote?: boolean; services: Service[];
};
export const categories = services.categories as Category[];
export const allServices = categories.flatMap((c) => c.services.map((s) => ({ ...s, cat: c })));
export const findService = (id?: string | null) => allServices.find((s) => s.id === id);
export const fromPrice = (c: Category) => {
  const p = c.services.map((s) => s.price).filter((n): n is number => typeof n === 'number');
  return p.length ? Math.min(...p) : null;
};

/** The booking address: one service when the booking app knows it, otherwise the general booking page. */
export const bookingUrl = (s?: Service) => {
  const b = site.booking;
  if (s?.setmore && b.serviceUrl) return b.serviceUrl.replace('{id}', s.setmore);
  return b.url;
};

const digits = (site.contact.whatsapp || site.contact.phone || '').replace(/\D/g, '');
/** WhatsApp chat with Lulu, with an optional ready-made message. */
export const waHref = (lang: Lang, text?: string) =>
  `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : lang === 'fr' ? `?text=${encodeURIComponent('Bonjour Lulu !')}` : `?text=${encodeURIComponent('Hi Lulu!')}`}`;
