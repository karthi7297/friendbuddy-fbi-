const INK = '#1B1035';

export function Scribble({ color = '#FF2E88' }: { color?: string }) {
  return (
    <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true">
      <path d="M3 13C35 5 78 4 112 7c35 3 62 8 85 3" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

export function SuspectFace({ variant = 'a' }: { variant?: 'a' | 'b' }) {
  const a = variant === 'a';
  return (
    <svg viewBox="0 0 60 60" role="img" aria-label={a ? 'Cartoon suspect one' : 'Cartoon suspect two'}>
      <rect width="60" height="60" fill={a ? '#D8C7FF' : '#FFC9DE'} />
      <circle cx="30" cy="34" r="20" fill={a ? '#FFD3A4' : '#E8AE7B'} stroke={INK} strokeWidth="2" />
      {a ? (
        <path d="M10 30c0-14 9-21 20-21s20 7 20 21c-6-8-12-9-20-8-8-1-14 0-20 8Z" fill="#3B2466" stroke={INK} strokeWidth="1.5" />
      ) : (
        <path d="M9 28c3-3 6-3 9-6 3 4 7 2 11-2 4 5 9 3 13 7l6 5c-4-15-14-21-25-21S12 17 9 28Z" fill="#20143F" stroke={INK} strokeWidth="1.5" />
      )}
      <circle cx="23" cy="33" r="4.2" fill="#fff" stroke={INK} strokeWidth="1.4" />
      <circle cx="38" cy="33" r="4.2" fill="#fff" stroke={INK} strokeWidth="1.4" />
      <circle cx={a ? 25 : 24} cy="34" r="1.8" fill={INK} />
      <circle cx={a ? 40 : 39} cy="34" r="1.8" fill={INK} />
      <path d={a ? 'M24 23l7-2' : 'M34 22l7 2'} stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d={a ? 'M24 46c4 3 9 3 13-1' : 'M25 45c4-2 8-2 12 2'} fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="17" cy="40" r="2.6" fill="#FF6FA8" opacity=".55" />
      <circle cx="44" cy="40" r="2.6" fill="#FF6FA8" opacity=".55" />
    </svg>
  );
}

export function VerdictBurst() {
  const pts = Array.from({ length: 26 }, (_, i) => {
    const angle = (i / 26) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 155 : 118;
    return `${170 + Math.cos(angle) * r},${80 + Math.sin(angle) * r}`;
  }).join(' ');
  return (
    <svg className="verdict-burst" viewBox="0 0 340 160" aria-hidden="true">
      <polygon points={pts} fill="#CFFF3E" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}

export function SuspectBoard() {
  return (
    <svg viewBox="0 0 520 430" role="img" aria-label="Two cartoon suspects pinned to a detective evidence board">
      <g transform="rotate(-4 260 215)">
        <rect x="14" y="24" width="492" height="382" rx="18" fill="#7C3AED" stroke={INK} strokeWidth="5" />
        <path d="M14 70h492" stroke={INK} strokeWidth="4" />
        <circle cx="46" cy="47" r="7" fill="#FF2E88" stroke={INK} strokeWidth="2" />
        <circle cx="70" cy="47" r="7" fill="#CFFF3E" stroke={INK} strokeWidth="2" />
        <text x="92" y="55" fontFamily="Permanent Marker, cursive" fontSize="20" fill="#FFF6E5">case board / do not touch</text>
      </g>

      <g transform="rotate(-10 140 205)">
        <rect x="34" y="86" width="214" height="252" rx="6" fill="#FFFDF7" stroke={INK} strokeWidth="4" />
        <rect x="49" y="101" width="184" height="164" fill="#25D9F5" stroke={INK} strokeWidth="3" />
        <circle cx="141" cy="180" r="50" fill="#FFD3A4" stroke={INK} strokeWidth="3" />
        <path d="M91 170c0-30 20-45 50-45s50 15 50 45c-13-17-28-18-50-16-22-2-37-1-50 16Z" fill="#3B2466" stroke={INK} strokeWidth="2" />
        <circle cx="123" cy="176" r="11" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <circle cx="160" cy="176" r="11" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <circle cx="127" cy="179" r="4" fill={INK} />
        <circle cx="164" cy="179" r="4" fill={INK} />
        <path d="M125 205c9 8 22 8 32-2" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <circle cx="105" cy="194" r="5" fill="#FF6FA8" opacity=".6" />
        <circle cx="178" cy="194" r="5" fill="#FF6FA8" opacity=".6" />
        <text x="141" y="302" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="17" fill={INK}>SUSPECT 01</text>
        <rect x="122" y="75" width="72" height="22" fill="#FFF6E5" opacity=".8" stroke={INK} strokeWidth="1.5" />
      </g>

      <g transform="rotate(9 386 220)">
        <rect x="282" y="106" width="214" height="252" rx="6" fill="#FFFDF7" stroke={INK} strokeWidth="4" />
        <rect x="297" y="121" width="184" height="164" fill="#FF7A1A" stroke={INK} strokeWidth="3" />
        <circle cx="389" cy="200" r="50" fill="#E8AE7B" stroke={INK} strokeWidth="3" />
        <path d="M337 193c3-5 8-5 12-10 5 6 12 2 18-3 7 8 15 3 21 9l9 8c-6-24-20-33-37-33s-31 9-37 33l14-4Z" fill="#20143F" stroke={INK} strokeWidth="2" />
        <path d="M361 195l16-3M402 192l16 3" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M365 207h18M396 207h18" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        <ellipse cx="389" cy="226" rx="9" ry="11" fill="#fff" stroke={INK} strokeWidth="2.5" />
        <circle cx="349" cy="215" r="5" fill="#FF6FA8" opacity=".6" />
        <circle cx="429" cy="215" r="5" fill="#FF6FA8" opacity=".6" />
        <text x="389" y="322" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="17" fill={INK}>SUSPECT 02</text>
        <rect x="370" y="95" width="72" height="22" fill="#FFF6E5" opacity=".8" stroke={INK} strokeWidth="1.5" />
      </g>

      <g>
        <path d="M302 278l58 62" stroke={INK} strokeWidth="18" strokeLinecap="round" />
        <path d="M302 278l58 62" stroke="#FF2E88" strokeWidth="10" strokeLinecap="round" />
        <circle cx="264" cy="238" r="62" fill="#FFFDF7" fillOpacity=".55" stroke={INK} strokeWidth="6" />
        <circle cx="264" cy="238" r="54" fill="none" stroke="#CFFF3E" strokeWidth="5" />
        <text x="264" y="262" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="82" fill="#FF2E88" stroke={INK} strokeWidth="2" paintOrder="stroke">?</text>
      </g>

      <text x="496" y="382" textAnchor="end" fontFamily="Permanent Marker, cursive" fontSize="23" fill="#CFFF3E" stroke={INK} strokeWidth="1.5" paintOrder="stroke">exhibit A</text>
    </svg>
  );
}
