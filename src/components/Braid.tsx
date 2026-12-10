import { useEffect, useRef } from 'react';

/**
 * Signature: a three-strand braid that weaves itself across the page when it comes into view.
 * Three waves a third of a turn apart, in violet, gold and lilac.
 */
const W = 1200;
const wave = (phase: number, amp = 9, period = 60, y = 14) => {
  let d = '';
  for (let x = 0; x <= W; x += 6) {
    const yy = y + amp * Math.sin(((x / period) * 2 * Math.PI) + phase);
    d += `${x === 0 ? 'M' : 'L'}${x} ${yy.toFixed(1)}`;
  }
  return d;
};
const P = [wave(0), wave((2 * Math.PI) / 3), wave((4 * Math.PI) / 3)];

export default function Braid({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) return el.classList.add('play');
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (el.classList.add('play'), io.disconnect()), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const colors = dark ? ['#8E5CD0', '#CFA65E', '#E4D7F1'] : ['#5B2D8E', '#CFA65E', '#C9B3E3'];
  return (
    <svg ref={ref} viewBox={`0 0 ${W} 28`} preserveAspectRatio="none" className={`braid block h-7 w-full ${className}`} aria-hidden="true">
      {P.map((d, i) => (
        <path key={i} d={d} stroke={colors[i]} strokeWidth={i === 1 ? 3.2 : 2.6} />
      ))}
    </svg>
  );
}
