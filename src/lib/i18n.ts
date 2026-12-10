import { useLocation } from 'react-router-dom';
import fr from '../content/i18n/fr.json';
import en from '../content/i18n/en.json';

export type Lang = 'fr' | 'en';
export type Dict = typeof fr;

/** Every page, in both languages. French is the main language (Québec): no prefix. English lives under /en. */
export const ROUTES = {
  home: { fr: '/', en: '/en' },
  services: { fr: '/services', en: '/en/services' },
  book: { fr: '/reserver', en: '/en/book' },
  gallery: { fr: '/galerie', en: '/en/gallery' },
  about: { fr: '/a-propos', en: '/en/about' },
  care: { fr: '/entretien', en: '/en/hair-care' },
  contact: { fr: '/contact', en: '/en/contact' },
  privacy: { fr: '/confidentialite', en: '/en/privacy' },
} as const;
export type RouteKey = keyof typeof ROUTES;

export const langOf = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'fr');
const DICTS: Record<Lang, Dict> = { fr, en: en as Dict };

export function useLang() {
  const { pathname } = useLocation();
  const lang = langOf(pathname);
  const t = DICTS[lang];
  const to = (key: RouteKey) => ROUTES[key][lang];
  /** The same page in the other language (keeps the page; falls back to that language's home). */
  const other: Lang = lang === 'fr' ? 'en' : 'fr';
  const clean = pathname.replace(/\/+$/, '') || '/';
  const key = (Object.keys(ROUTES) as RouteKey[]).find((k) => ROUTES[k][lang] === clean);
  const switchTo = key ? ROUTES[key][other] : ROUTES.home[other];
  return { lang, t, to, other, switchTo };
}

/** Pick the right language from a { fr, en } field. */
export const tr = <T,>(v: { fr: T; en: T } | undefined, lang: Lang): T | undefined => (v ? v[lang] ?? v.fr : undefined);

export const money = (n: number, lang: Lang) => (lang === 'fr' ? `${n} $` : `$${n}`);
export const duration = (mins: number, lang: Lang) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (lang === 'fr') return `${h} h${m ? ` ${String(m).padStart(2, '0')}` : ''}`;
  return `${h} h${m ? ` ${m} min` : ''}`;
};
