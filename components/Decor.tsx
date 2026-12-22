// Original decorations drawn in code.
function Bloom({ x, y, r, c }: { x: number; y: number; r: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-r * 0.62} rx={r * 0.5} ry={r * 0.66} fill={c} />)}
      <circle r={r * 0.42} fill="#f6c453" />
    </g>
  );
}
export function Corner({ at }: { at: 'tl' | 'tr' | 'bl' | 'br' }) {
  const leaf = 'M0 0C8-10 24-10 34 0C24 9 8 9 0 0Z';
  return (
    <svg className={`corner ${at}`} viewBox="0 0 100 100" aria-hidden="true">
      {[[34, 12, -8], [58, 9, 4], [12, 34, 98], [9, 58, 86], [30, 30, 45]].map(([x, y, a]) => <path key={`${x}-${y}`} d={leaf} transform={`translate(${x} ${y}) rotate(${a})`} fill="#6f9a5c" />)}
      <Bloom x={22} y={22} r={17} c="#e58a9a" />
      <Bloom x={50} y={16} r={10} c="#f08a2c" />
      <Bloom x={16} y={50} r={10} c="#f08a2c" />
      {[[70, 14], [80, 17], [89, 15], [14, 70], [17, 80], [15, 89]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" fill="#fff" stroke="#d9c9a0" />)}
    </svg>
  );
}
export const Corners = () => <>{(['tl', 'tr', 'bl', 'br'] as const).map((c) => <Corner key={c} at={c} />)}</>;

export function Ornament() {
  return (
    <svg className="ornament" viewBox="0 0 220 44" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 32H78M142 32H216" />
      <path d="M110 6C120 16 120 26 110 36C100 26 100 16 110 6ZM110 36C118 24 130 20 138 22C136 32 124 38 110 36ZM110 36C102 24 90 20 82 22C84 32 96 38 110 36Z" />
      <circle cx="70" cy="32" r="3" fill="currentColor" /><circle cx="150" cy="32" r="3" fill="currentColor" />
    </svg>
  );
}
export function Lantern({ className }: { className: string }) {
  return (
    <svg className={`lantern ${className}`} viewBox="0 0 40 120" aria-hidden="true">
      <path d="M20 0V34" stroke="#b8862f" strokeWidth="1.5" />
      <path d="M10 40H30L36 54V82L30 94H10L4 82V54Z" fill="#ffd27a" stroke="#a86e1c" strokeWidth="2.5" />
      <path d="M14 34H26L30 40H10ZM10 94H30L24 102H16Z" fill="#a86e1c" />
      <path d="M20 40V94M12 40Q6 67 12 94M28 40Q34 67 28 94" stroke="#a86e1c" fill="none" />
      <path d="M20 102V118" stroke="#c0392b" strokeWidth="3" />
    </svg>
  );
}
const art: Record<string, React.ReactNode> = {
  Haldi: (<><ellipse cx="100" cy="96" rx="62" ry="26" fill="#b8862f" /><ellipse cx="100" cy="88" rx="60" ry="17" fill="#f2b705" /><path d="M128 86L164 40" stroke="#8a5a0c" strokeWidth="9" strokeLinecap="round" /><Bloom x={34} y={108} r={16} c="#f08a2c" /><Bloom x={168} y={110} r={14} c="#f6a623" /><Bloom x={64} y={52} r={11} c="#f08a2c" /></>),
  Mehndi: (<g fill="none" stroke="#8a3b12" strokeWidth="3.5" strokeLinecap="round"><path d="M100 128C62 122 48 90 62 62C76 36 112 28 130 46C146 63 136 90 116 90C100 90 92 74 102 64C110 57 121 62 118 72" /><path d="M100 116C74 108 64 88 74 68C84 50 108 44 120 56" strokeDasharray="1 9" strokeWidth="6" /><Bloom x={146} y={108} r={14} c="#c2562f" /><Bloom x={50} y={40} r={11} c="#c2562f" /></g>),
  Sangeet: (<><path d="M52 62C80 50 120 50 148 62V108C120 120 80 120 52 108Z" fill="#a8433a" /><ellipse cx="52" cy="85" rx="11" ry="23" fill="#f4e2bd" stroke="#6b2b22" strokeWidth="3" /><ellipse cx="148" cy="85" rx="11" ry="23" fill="#f4e2bd" stroke="#6b2b22" strokeWidth="3" /><path d="M58 66L78 114L98 58L120 114L142 66" fill="none" stroke="#f6c453" strokeWidth="2.5" /><g fill="#8b0f1e" fontSize="30"><text x="40" y="40">♪</text><text x="140" y="34">♫</text><text x="96" y="30">♪</text></g></>),
};
export function EventArt({ name }: { name: string }) {
  const photo = ({ Wedding: '/art/mandap.webp', Reception: '/video/couple.jpg' } as Record<string, string>)[name];
  if (photo) return <img src={photo} alt={`${name} setting`} loading="lazy" />;
  return <svg viewBox="0 0 200 140" aria-hidden="true">{art[name] ?? <Bloom x={100} y={72} r={40} c="#e58a9a" />}</svg>;
}
