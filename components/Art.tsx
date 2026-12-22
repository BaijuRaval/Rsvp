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
