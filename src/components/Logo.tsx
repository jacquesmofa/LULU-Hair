/** Lulu Hair wordmark: a small gold crown over the "Lulu Hair" script, as on her salon wall. Stands in until the original logo file arrives. */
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

export default function Logo({ light = false, small = false }: { light?: boolean; small?: boolean }) {
  return (
    <span className="relative inline-flex flex-col items-start leading-none">
      <Crown className={`absolute ${small ? '-top-2.5 left-[1.55rem] h-3 w-5' : '-top-3 left-[1.9rem] h-3.5 w-6'}`} id={light ? 'crl' : 'crd'} />
      <span className={`font-script ${small ? 'text-[2.1rem]' : 'text-[2.6rem]'} ${light ? 'text-porcelain' : 'text-royal'}`} style={{ WebkitTextStroke: light ? '0.6px #FCFAF7' : '0.7px #5B2D8E' }}>
        Lulu Hair
      </span>
    </span>
  );
}
