// Toran and dividers are drawn in code; pictures live in /public/art.
export function Toran() {
  return (
    <div className="toran" aria-hidden="true">
      {Array.from({ length: 11 }, (_, i) => (
        <span key={i} style={{ animationDelay: `${i * -0.3}s` }}>
          {Array.from({ length: 3 + (i % 3) }, (_, j) => <i key={j} />)}
          <b />
        </span>
      ))}
    </div>
  );
}
export const Divider = () => <div className="divider" aria-hidden="true">❖</div>;

export function Ganesha({ className = 'ganesha' }: { className?: string }) {
  return <img className={className} src="/art/ganesha.webp" alt="Lord Ganesha" />;
}
export function Couple({ only }: { only?: 'bride' | 'groom' }) {
  return <img className="couple-art" src={`/art/${only ?? 'couple'}.webp`} alt={only ? `Illustration of the ${only}` : 'The bride and groom'} />;
}
export function Diya() {
  return <img className="diya" src="/art/diya.webp" alt="" />;
}
export function Swastik() {
  return (
    <svg className="swastik" viewBox="0 0 100 100" role="img" aria-label="Swastik">
      <path d="M50 16V84M16 50H84M50 16H82M84 50V82M50 84H18M16 50V18" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      {[[32, 32], [68, 32], [32, 68], [68, 68]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="currentColor" />)}
    </svg>
  );
}
