const INK = '#1B1035';

export type ArtVariant = 'snake' | 'ghost' | 'drama' | 'money' | 'loyal' | 'chaos' | 'partner' | 'gossip';

const Star = ({ points = 12, r1 = 140, r2 = 118, fill = '#FFE14D' }: { points?: number; r1?: number; r2?: number; fill?: string }) => {
  const pts = Array.from({ length: points * 2 }, (_, i) => {
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? r1 : r2;
    return `${150 + Math.cos(a) * r},${150 + Math.sin(a) * r}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} stroke={INK} strokeWidth="5" strokeLinejoin="round" />;
};

export function ClassificationArt({ variant }: { variant: ArtVariant }) {
  if (variant === 'snake') {
    return (
      <svg viewBox="0 0 300 300" role="img" aria-label="Suspicious cartoon snake">
        <Star points={10} r1={142} r2={120} fill="#A8FF00" />
        <circle cx="150" cy="150" r="122" fill="#164A24" stroke={INK} strokeWidth="6" />
        <path d="M62 236c-14-56 52-38 74-76 22-38-6-62 40-74" fill="none" stroke="#0B3318" strokeWidth="40" strokeLinecap="round" />
        <path d="M62 230c-10-52 54-34 76-72 22-38-6-62 40-74" fill="none" stroke="#A8FF00" strokeWidth="30" strokeLinecap="round" />
        <ellipse cx="188" cy="88" rx="50" ry="39" fill="#CFFF3E" stroke={INK} strokeWidth="6" transform="rotate(-12 188 88)" />
        <circle cx="174" cy="82" r="9" fill="#fff" stroke={INK} strokeWidth="3" />
        <circle cx="209" cy="76" r="9" fill="#fff" stroke={INK} strokeWidth="3" />
        <circle cx="177" cy="83" r="3.5" fill={INK} />
        <circle cx="212" cy="77" r="3.5" fill={INK} />
        <path d="M178 105q14 9 28-2" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M205 104l24 8-22 7z" fill="#FF3D6E" stroke={INK} strokeWidth="3" />
        <path d="M229 119l14 6" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        <path d="M52 78l26-44 26 44z" fill="#FFE14D" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <text x="78" y="68" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="32" fill={INK}>!</text>
      </svg>
    );
  }

  if (variant === 'ghost') {
    return (
      <svg viewBox="0 0 300 300" role="img" aria-label="Floating cartoon ghost">
        <Star points={11} r1={142} r2={116} fill="#25D9F5" />
        <circle cx="150" cy="150" r="122" fill="#34215F" stroke={INK} strokeWidth="6" />
        <path d="M150 52c-45 0-73 34-73 82v108l25-20 24 20 24-20 24 20 24-20v-108c0-48-28-82-73-82z" fill="#FFF6E5" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <ellipse cx="124" cy="132" rx="12" ry="17" fill={INK} />
        <ellipse cx="176" cy="132" rx="12" ry="17" fill={INK} />
        <ellipse cx="150" cy="168" rx="11" ry="15" fill="#7C3AED" />
        <text x="150" y="218" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="30" fill="#7C3AED">last seen...</text>
        <path d="M42 120l8-18 8 18 18 8-18 8-8 18-8-18-18-8z" fill="#CFFF3E" stroke={INK} strokeWidth="3" />
        <path d="M250 168l6-14 6 14 14 6-14 6-6 14-6-14-14-6z" fill="#FF2E88" stroke={INK} strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 'drama') {
    return (
      <svg viewBox="0 0 300 300" role="img" aria-label="Dramatic theatre mask character">
        <Star points={14} r1={145} r2={110} fill="#FF2E88" />
        <circle cx="150" cy="150" r="120" fill="#4A0F35" stroke={INK} strokeWidth="6" />
        <path d="M150 40l16 30 34-8-8 34 30 16-30 16 8 34-34-8-16 30-16-30-34 8 8-34-30-16 30-16-8-34 34 8z" fill="#FFE14D" stroke={INK} strokeWidth="4" />
        <path d="M150 92c-32 0-54 24-54 58 0 36 24 62 54 62s54-26 54-62c0-34-22-58-54-58z" fill="#FFF6E5" stroke={INK} strokeWidth="6" />
        <path d="M108 138q16-14 32 0" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M160 138q16-14 32 0" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M132 186q18-22 36 0" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M150 150l-8 22h16z" fill="#FF2E88" stroke={INK} strokeWidth="3" />
        <path d="M104 178q-8 26 12 34" fill="none" stroke="#25D9F5" strokeWidth="6" strokeLinecap="round" />
        <path d="M198 178q8 26-12 34" fill="none" stroke="#25D9F5" strokeWidth="6" strokeLinecap="round" />
        <path d="M118 62l14-26 14 26" fill="none" stroke={INK} strokeWidth="5" />
      </svg>
    );
  }

  if (variant === 'money') {
    return (
      <svg viewBox="0 0 300 300" role="img" aria-label="Cartoon money bag character">
        <Star points={10} r1={142} r2={118} fill="#FFD400" />
        <circle cx="150" cy="150" r="122" fill="#14532D" stroke={INK} strokeWidth="6" />
        <path d="M92 112h116l18 118c2 18-12 30-30 30H104c-18 0-32-12-30-30z" fill="#D9A400" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M108 112l16-32h52l16 32z" fill="#FFE14D" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <text x="150" y="205" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="76" fill={INK}>₹</text>
        <ellipse cx="150" cy="248" rx="46" ry="10" fill="#0B3318" opacity=".5" />
        <circle cx="58" cy="90" r="26" fill="#FFE14D" stroke={INK} strokeWidth="5" />
        <text x="58" y="101" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="28" fill={INK}>₹</text>
        <circle cx="246" cy="116" r="20" fill="#FFE14D" stroke={INK} strokeWidth="5" />
        <text x="246" y="125" textAnchor="middle" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="800" fontSize="22" fill={INK}>₹</text>
        <path d="M40 160l24-10 24 10-24 10z" fill="#FFF6E5" stroke={INK} strokeWidth="4" />
        <path d="M212 178l24-10 24 10-24 10z" fill="#FFF6E5" stroke={INK} strokeWidth="4" />
      </svg>
    );
  }

  if (variant === 'loyal') {
    return (
      <svg viewBox="0 0 300 300" role="img" aria-label="Two happy friends with a heart">
        <Star points={12} r1={142} r2={116} fill="#CFFF3E" />
        <circle cx="150" cy="150" r="122" fill="#0E7C96" stroke={INK} strokeWidth="6" />
        <circle cx="100" cy="158" r="46" fill="#FFD3A4" stroke={INK} strokeWidth="5" />
        <path d="M54 150c0-28 20-44 46-44s46 16 46 44c-14-16-28-17-46-15-18-2-32-1-46 15z" fill="#3B2466" stroke={INK} strokeWidth="3" />
        <circle cx="86" cy="158" r="6" fill={INK} />
        <circle cx="114" cy="158" r="6" fill={INK} />
        <path d="M88 178q12 12 24 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <circle cx="202" cy="158" r="46" fill="#E8AE7B" stroke={INK} strokeWidth="5" />
        <path d="M156 150c0-28 20-44 46-44s46 16 46 44c-14-16-28-17-46-15-18-2-32-1-46 15z" fill="#20143F" stroke={INK} strokeWidth="3" />
        <circle cx="188" cy="158" r="6" fill={INK} />
        <circle cx="216" cy="158" r="6" fill={INK} />
        <path d="M190 178q12 12 24 0" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M150 106c-14-20-42-10-42 12 0 18 28 34 42 48 14-14 42-30 42-48 0-22-28-32-42-12z" fill="#FF2E88" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M150 48l7 16 17 2-13 12 4 17-15-9-15 9 4-17-13-12 17-2z" fill="#FFE14D" stroke={INK} strokeWidth="3" />
      </svg>
    );
  }

  if (variant === 'chaos') {
    return (
      <svg viewBox="0 0 300 300" role="img" aria-label="Chaotic energetic cartoon character">
        <Star points={13} r1={145} r2={104} fill="#FF7A1A" />
        <circle cx="150" cy="150" r="118" fill="#5B1B8A" stroke={INK} strokeWidth="6" />
        <path d="M150 58l16 34 36-20-10 38 40 6-32 24 30 28-40 4 8 40-36-20-12 36-16-34-36 20 10-38-40-6 32-24-30-28 40-4-8-40 36 20z" fill="#FFE14D" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <circle cx="150" cy="158" r="58" fill="#FFF6E5" stroke={INK} strokeWidth="6" />
        <circle cx="130" cy="148" r="11" fill="#fff" stroke={INK} strokeWidth="3" />
        <circle cx="170" cy="148" r="11" fill="#fff" stroke={INK} strokeWidth="3" />
        <circle cx="132" cy="151" r="4" fill="#FF2E88" />
        <circle cx="172" cy="151" r="4" fill="#FF2E88" />
        <path d="M126 180q24 24 48-4" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <path d="M40 110l18-12M250 90l-18 14M44 210l20 8M252 208l-20 10" stroke="#CFFF3E" strokeWidth="7" strokeLinecap="round" />
        <rect x="56" y="150" width="20" height="20" fill="#25D9F5" stroke={INK} strokeWidth="3" transform="rotate(20 66 160)" />
        <rect x="230" y="150" width="20" height="20" fill="#FF2E88" stroke={INK} strokeWidth="3" transform="rotate(-15 240 160)" />
      </svg>
    );
  }

  if (variant === 'partner') {
    return (
      <svg viewBox="0 0 300 300" role="img" aria-label="Two partners in crime">
        <Star points={10} r1={142} r2={116} fill="#00E0B8" />
        <circle cx="150" cy="150" r="122" fill="#0B4A50" stroke={INK} strokeWidth="6" />
        <path d="M62 242c0-52 18-86 48-86s48 34 48 86z" fill="#4A2B8A" stroke={INK} strokeWidth="5" />
        <circle cx="110" cy="132" r="34" fill="#FFD3A4" stroke={INK} strokeWidth="5" />
        <path d="M78 128c0-24 14-36 32-36s32 12 32 36c-10-12-20-12-32-10-12-2-22-2-32 10z" fill={INK} />
        <path d="M98 132h10M120 132h10" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <path d="M144 242c0-52 18-86 48-86s48 34 48 86z" fill="#8A2B5A" stroke={INK} strokeWidth="5" />
        <circle cx="192" cy="132" r="34" fill="#E8AE7B" stroke={INK} strokeWidth="5" />
        <path d="M160 128c0-24 14-36 32-36s32 12 32 36c-10-12-20-12-32-10-12-2-22-2-32 10z" fill={INK} />
        <path d="M180 132h10M202 132h10" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <circle cx="150" cy="208" r="26" fill="none" stroke="#FFE14D" strokeWidth="9" />
        <circle cx="150" cy="208" r="9" fill="#FFE14D" stroke={INK} strokeWidth="4" />
        <text x="150" y="66" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="28" fill="#FFE14D">02</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 300 300" role="img" aria-label="Cartoon megaphone spreading gossip">
      <Star points={11} r1={142} r2={114} fill="#FF5CA8" />
      <circle cx="150" cy="150" r="122" fill="#6A1450" stroke={INK} strokeWidth="6" />
      <path d="M62 132l92-42v104l-92-42z" fill="#FFE14D" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M154 118l44-22v74l-44-22z" fill="#FF5CA8" stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M198 112c24-12 34 44 0 56" fill="none" stroke="#FFF6E5" strokeWidth="8" strokeLinecap="round" />
      <circle cx="94" cy="196" r="26" fill="#FFF6E5" stroke={INK} strokeWidth="5" />
      <path d="M88 196h12M88 206q8-8 16 0" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M226 62h46v30l-20 2v18z" fill="#FFF6E5" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <text x="249" y="85" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="24" fill="#FF2E88">...</text>
      <path d="M30 96h34v26l-16 2v16z" fill="#FFF6E5" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <text x="47" y="116" textAnchor="middle" fontFamily="Permanent Marker, cursive" fontSize="20" fill="#7C3AED">👀</text>
    </svg>
  );
}
