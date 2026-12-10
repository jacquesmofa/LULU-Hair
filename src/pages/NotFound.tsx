import { Link } from 'react-router-dom';
import Braid from '../components/Braid';
import { Crown } from '../components/Logo';
import { useLang } from '../lib/i18n';

export default function NotFound() {
  const { t, to } = useLang();
  return (
    <section className="marble-bg flex min-h-[80vh] flex-col justify-center pt-20">
      <div className="wrap py-20 text-center">
        <Crown className="mx-auto h-10 w-16" id="nf" />
        <p className="mt-6 font-display text-8xl text-royal">404</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] text-ink">{t.notfound.title}</h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-mauve">{t.notfound.text}</p>
        <Link to={to('home')} className="btn-royal mt-10">{t.notfound.cta}</Link>
      </div>
      <Braid />
    </section>
  );
}
