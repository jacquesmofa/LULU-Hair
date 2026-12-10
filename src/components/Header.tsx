import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLang, type RouteKey } from '../lib/i18n';
import Logo from './Logo';

const NAV: RouteKey[] = ['services', 'gallery', 'about', 'care', 'contact'];

export default function Header() {
  const { t, to, switchTo, other } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 12);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const solid = scrolled || open;
  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${solid ? 'bg-porcelain/95 shadow-[0_10px_30px_-20px_rgba(35,19,47,.45)]' : 'bg-transparent'}`}>
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link to={to('home')} aria-label="Lulu Hair" className="pt-2"><Logo small /></Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {NAV.map((k) => (
              <NavLink key={k} to={to(k)} className="group relative py-2 text-[0.95rem] font-semibold text-ink/80 transition-colors hover:text-royal aria-[current=page]:text-royal">
                {t.nav[k]}
                <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-0 rounded bg-gold transition-all duration-300 group-hover:w-full group-aria-[current=page]:w-full" />
              </NavLink>
            ))}
            <Link to={switchTo} hrefLang={other} lang={other} aria-label={t.meta.switchAria} className="flex h-10 w-10 items-center justify-center rounded-full border border-royal/25 text-xs font-bold tracking-wider text-royal transition-colors hover:border-royal hover:bg-royal hover:text-porcelain">
              {t.meta.switchShort}
            </Link>
            <Link to={to('book')} className="btn-royal !min-h-[44px] !px-6 text-sm">{t.nav.cta}</Link>
          </nav>
          <div className="flex items-center gap-2 lg:hidden">
            <Link to={switchTo} hrefLang={other} lang={other} aria-label={t.meta.switchAria} className="flex h-11 w-11 items-center justify-center rounded-full border border-royal/25 text-xs font-bold text-royal">{t.meta.switchShort}</Link>
            <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full bg-royal text-2xl text-porcelain" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.meta.closeMenu : t.meta.openMenu} onClick={() => setOpen((v) => !v)}>
              <i className={open ? 'ri-close-line' : 'ri-menu-4-line'} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="progress absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-royal via-gold to-royal" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      </header>
      <div id="mobile-menu" hidden={!open} className="marble-bg fixed inset-x-0 bottom-0 top-20 z-40 overflow-y-auto lg:hidden">
        <nav aria-label="Mobile" className="wrap flex flex-col py-6">
          {(['home', ...NAV, 'book'] as RouteKey[]).map((k, n) => (
            <NavLink key={k} to={to(k)} end className="flex items-baseline gap-4 border-b border-marble-line py-4 font-display text-[1.85rem] text-ink aria-[current=page]:text-royal">
              <span className="font-sans text-xs font-bold text-gold-deep">{String(n + 1).padStart(2, '0')}</span>
              {t.nav[k]}
            </NavLink>
          ))}
          <Link to={to('book')} className="btn-royal mt-8">{t.nav.cta} <i className="ri-calendar-check-line" aria-hidden="true" /></Link>
        </nav>
      </div>
    </>
  );
}
