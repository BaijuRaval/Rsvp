// Original artwork drawn in code.
export function Mandala({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true" fill="none" stroke="currentColor">
      {[34, 62, 90].map((r) => <circle key={r} r={r} strokeWidth="0.6" />)}
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 22.5})`}>
          <path d="M0-36C11-46 11-56 0-61C-11-56-11-46 0-36Z" />
          <path d="M0-64C14-72 10-84 0-89C-10-84-14-72 0-64Z" />
          <circle cy="-95" r="2" fill="currentColor" />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 0C9-10 9-24 0-32C-9-24-9-10 0 0Z" />)}
    </svg>
  );
}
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
  const ear = 'M70 84C46 58 14 62 12 92c-2 28 18 50 42 48 12-1 20-7 24-14C68 116 64 98 70 84Z';
  const inner = 'M64 90C48 74 25 76 23 94c-1 18 13 33 30 32 7 0 13-4 16-8-7-8-9-18-5-28Z';
  return (
    <svg className={className} viewBox="0 0 200 210" role="img" aria-label="Lord Ganesha">
      <circle cx="100" cy="86" r="80" fill="#f7d58a" opacity=".28" />
      <circle cx="100" cy="86" r="74" fill="none" stroke="#b8862f" strokeWidth="1.5" strokeDasharray="1 7" strokeLinecap="round" />
      {[0, 1].map((s) => (
        <g key={s} transform={s ? 'translate(200 0) scale(-1 1)' : undefined}>
          <path d={ear} fill="#e9967a" stroke="#8a1c2b" strokeWidth="3" />
          <path d={inner} fill="#f6c3ae" />
        </g>
      ))}
      <path d="M68 92c0-24 14-36 32-36s32 12 32 36c0 16-6 26-12 32H80c-6-6-12-16-12-32Z" fill="#f2ad8f" stroke="#8a1c2b" strokeWidth="3" />
      <path d="M68 66 74 38l13 13 13-33 13 33 13-13 6 28c-20-9-44-9-64 0Z" fill="#e0ad3f" stroke="#8a1c2b" strokeWidth="3" strokeLinejoin="round" />
      <path d="M68 68c20-10 44-10 64 0" fill="none" stroke="#8a1c2b" strokeWidth="6" />
      <circle cx="100" cy="18" r="5" fill="#a51d2d" /><circle cx="100" cy="50" r="5" fill="#a51d2d" />
      <path d="M93 75c2 12 12 12 14 0M100 72v14" fill="none" stroke="#a51d2d" strokeWidth="3" strokeLinecap="round" />
      <path d="M76 94q8-7 16 0M108 94q8-7 16 0" fill="none" stroke="#3b1a12" strokeWidth="3" strokeLinecap="round" />
      <path d="M82 120q-12 14-24 12 8 12 28 0Z" fill="#fff8ea" stroke="#8a1c2b" strokeWidth="2" />
      <path d="M118 120q6 6 13 6-4 7-15 2Z" fill="#fff8ea" stroke="#8a1c2b" strokeWidth="2" />
      <path d="M86 104c0 26-4 36 0 52 5 22 30 30 45 16 10-10 6-26-7-25-9 1-11 11-4 15-5 6-16 3-19-8-4-15 13-23 13-50Z" fill="#f2ad8f" stroke="#8a1c2b" strokeWidth="3" strokeLinejoin="round" />
      <path d="M88 122q12 5 24 0M87 134q10 5 20 1M87 146q9 4 17 1" fill="none" stroke="#c4735a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="140" cy="158" r="9" fill="#e0ad3f" stroke="#8a1c2b" strokeWidth="2" />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} transform={`translate(100 192) rotate(${(i - 5) * 16})`} d="M0 0C9-8 8-19 0-25-8-19-9-8 0 0Z" fill={i % 2 ? '#e77d8e' : '#c9465f'} />
      ))}
      <path d="M45 194q55 18 110 0" fill="none" stroke="#b8862f" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function Couple({ only }: { only?: 'bride' | 'groom' }) {
  const view = only === 'groom' ? '45 68 120 120' : only === 'bride' ? '135 82 120 120' : '0 0 300 300';
  return (
    <svg className="couple-art" viewBox={view} role="img" aria-label={only ? `Illustration of the ${only}` : 'Illustration of the bride and groom under a mandap'}>
      <rect width="300" height="300" fill="#fbe8d8" />
      {!only && (<>
      <path d="M28 300V128C28 70 80 62 96 40c14 16 40-4 54-22 14 18 40 38 54 22 16 22 68 30 68 88v172" fill="#fff6e6" stroke="#b8862f" strokeWidth="5" />
      {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={30 + i * 20} cy={22 + 14 * Math.sin((i / 12) * Math.PI * 3) ** 2} r="7" fill={i % 2 ? '#f29b2c' : '#f6c431'} />)}
      </>)}
      {only !== 'bride' && <g>
        <path d="M62 300c2-90 14-138 43-138s41 48 43 138Z" fill="#f3e2bd" stroke="#b8862f" strokeWidth="2" />
        <path d="M84 168c6 40 30 70 52 90" fill="none" stroke="#9d1f34" strokeWidth="13" />
        <circle cx="105" cy="128" r="30" fill="#c98d68" />
        <path d="M73 118c0-30 17-42 32-42s32 12 32 42c-18-11-46-11-64 0Z" fill="#9d1f34" />
        <path d="M75 112q30-14 60 0M82 98q23-12 46 0" fill="none" stroke="#e0ad3f" strokeWidth="3" />
        <path d="M105 92c-8-14-4-24 8-34 0 14 2 24-8 34Z" fill="#e0ad3f" />
        <path d="M91 129q5 5 10 0M111 129q5 5 10 0M95 144q10 8 20 0" fill="none" stroke="#3b1a12" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M86 160c-8 40 4 70 19 70s27-30 19-70" fill="none" stroke="#c9465f" strokeWidth="7" strokeDasharray="1 8" strokeLinecap="round" />
      </g>}
      {only !== 'groom' && <g>
        <path d="M146 300c6-76 20-124 49-124s45 48 55 124Z" fill="#b3203a" stroke="#e0ad3f" strokeWidth="3" />
        <path d="M168 112c-20 18-24 70-18 100 14-20 16-40 18-56Zm54 0c20 18 24 70 18 100-14-20-16-40-18-56Z" fill="#c9465f" />
        <circle cx="195" cy="141" r="28" fill="#d39a76" />
        <path d="M164 146c-5-34 10-50 31-50s36 16 31 50c-6-22-20-31-31-33-11 2-25 11-31 33Z" fill="#2a1410" />
        <path d="M164 134c-4-30 12-44 31-44s35 14 31 44" fill="none" stroke="#c9465f" strokeWidth="10" />
        <circle cx="195" cy="122" r="5" fill="#e0ad3f" /><path d="M195 96v22" stroke="#e0ad3f" strokeWidth="2" /><circle cx="195" cy="133" r="2.5" fill="#a51d2d" />
        <path d="M182 142q5 5 10 0M199 142q5 5 10 0M187 156q8 6 16 0" fill="none" stroke="#3b1a12" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="167" cy="154" r="4" fill="#e0ad3f" /><circle cx="223" cy="154" r="4" fill="#e0ad3f" />
        <path d="M178 176q17 24 34 0M172 182q23 46 46 0" fill="none" stroke="#e0ad3f" strokeWidth="4" />
        <path d="M157 265q38 14 80 0" fill="none" stroke="#e0ad3f" strokeWidth="5" strokeDasharray="4 6" />
      </g>}
    </svg>
  );
}

export function Diya() {
  return (
    <svg className="diya" viewBox="0 0 60 60" aria-hidden="true">
      <path className="flame" d="M30 4c12 14 10 24 0 27-10-3-12-13 0-27Z" fill="#f59a23" />
      <path d="M30 17c5 7 4 11 0 13-4-2-5-6 0-13Z" fill="#ffe27a" />
      <path d="M6 33h48c-2 14-12 21-24 21S8 47 6 33Z" fill="#a8432a" stroke="#b8862f" strokeWidth="2" />
      <path d="M14 42q16 8 32 0" fill="none" stroke="#f6c431" strokeWidth="2" strokeDasharray="2 4" />
    </svg>
  );
}
