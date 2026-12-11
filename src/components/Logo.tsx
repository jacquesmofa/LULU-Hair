import { photo } from '../lib/photo';
import site from '../content/site.json';

/** Lulu Hair wordmark: a small gold crown over the "Lulu Hair" script, as on her salon wall. Used as a small ornament; the real logo is below. */
export function Crown({ className = 'h-4 w-6', id = 'cr' }: { className?: string; id?: string }) {
  return (
    <svg viewBox="0 0 48 30" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4E3BC" />
          <stop offset=".5" stopColor="#CFA65E" />
          <stop offset="1" stopColor="#9C7533" />
        </linearGradient>
      </defs>
      <path d="M4 26h40l3-18-11 8L24 3 12 16 1 8z" fill={`url(#${id}-g)`} />
      <rect x="4" y="26" width="40" height="3" rx="1.5" fill={`url(#${id}-g)`} />
      <circle cx="24" cy="3" r="2.6" fill="#F4E3BC" />
      <circle cx="2" cy="8" r="2.2" fill="#F4E3BC" />
      <circle cx="46" cy="8" r="2.2" fill="#F4E3BC" />
    </svg>
  );
}

/** Lulu Hair's own logo (crowned profile over the "Lulu Hair" script). Header: wordmark only; footer: with "Braids • Wigs • Hair Extensions". */
export default function Logo({ light = false, small = false }: { light?: boolean; small?: boolean }) {
  const src = light ? '/brand/logo-light.svg' : small ? '/brand/logo-word.svg' : '/brand/logo.svg';
  return <img src={photo(src)} alt="Lulu Hair" width={light ? 182 : 124} height={light ? 92 : 55} className={light ? 'h-[5.75rem] w-auto' : small ? 'h-[3.3rem] w-auto md:h-[3.9rem]' : 'h-16 w-auto'} />;
}

/** "Belle Confiance Toujours", her handwritten slogan from the salon wall. */
export function Signature({ gold = false, className = 'h-28 w-auto' }: { gold?: boolean; className?: string }) {
  return <img src={photo(gold ? '/brand/signature-gold.svg' : '/brand/signature.svg')} alt={site.signature} width={195} height={240} loading="lazy" className={className} />;
}
