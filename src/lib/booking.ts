import site from '../content/site.json';
import services from '../content/services.json';
import { duration, money, type Lang } from './i18n';

export type Service = {
  id: string; setmore: string; name: { fr: string; en: string }; minutes: number | null; minutesTo?: number; price: number | null; priceTo?: number;
  desc: { fr: string; en: string }; extras?: { fr: string[]; en: string[] }; image?: string; alt?: { fr: string; en: string }; gallery?: string[];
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

/** "250 – 270 $" or "150 $" (null when the style is by quote). */
export const priceLabel = (s: Pick<Service, 'price' | 'priceTo'>, lang: Lang) =>
  s.price ? (s.priceTo ? (lang === 'fr' ? `${s.price} – ${s.priceTo} $` : `$${s.price} – ${s.priceTo}`) : money(s.price, lang)) : null;
/** "5 h 30 – 6 h 30" or "2 h". */
export const timeLabel = (s: Pick<Service, 'minutes' | 'minutesTo'>, lang: Lang) =>
  s.minutes ? (s.minutesTo ? `${duration(s.minutes, lang)} – ${duration(s.minutesTo, lang)}` : duration(s.minutes, lang)) : null;

/** Every photo of a style (main photo first), for the full-screen viewer. */
export const stylePhotos = (s: Service, fallback?: string) => [s.image || fallback, ...(s.gallery ?? [])].filter((x): x is string => !!x);
