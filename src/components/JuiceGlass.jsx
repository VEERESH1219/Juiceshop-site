export default function JuiceGlass({ gradient = ["#ffe0b2", "#ff9a3c"], emoji = "🍊", size = 120, animated = true }) {
  const uid = `${gradient[0]}-${gradient[1]}`.replace(/[^a-zA-Z0-9]/g, "");
  const liquidId = `liquid-${uid}`;
  const glassId = `glass-${uid}`;
  const shineId = `shine-${uid}`;

  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 120 150" aria-hidden="true">
      <defs>
        <linearGradient id={liquidId} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={gradient[1]} stopOpacity="0.95" />
          <stop offset="55%" stopColor={gradient[1]} />
          <stop offset="100%" stopColor={gradient[0]} />
        </linearGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="18%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="82%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`clip-${uid}`}>
          <path d="M40 44 H80 L75.5 128 Q75 134 68 134 H52 Q45 134 44.5 128 Z" />
        </clipPath>
        <radialGradient id={`shadow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* contact shadow */}
      <ellipse cx="60" cy="138" rx="30" ry="6" fill={`url(#shadow-${uid})`} />

      {/* glass liquid fill (clipped to glass silhouette) */}
      <g clipPath={`url(#clip-${uid})`}>
        <rect x="38" y="56" width="44" height="80" fill={`url(#${liquidId})`} />
        {/* ice cubes */}
        <rect x="47" y="60" width="11" height="11" rx="2.5" fill="#fff" opacity="0.55" transform="rotate(-8 52 65)" />
        <rect x="62" y="68" width="9" height="9" rx="2" fill="#fff" opacity="0.4" transform="rotate(12 66 72)" />
        {/* rising bubbles */}
        {animated ? (
          <>
            <circle cx="52" cy="120" r="1.6" fill="#fff" opacity="0.7">
              <animate attributeName="cy" values="128;58" dur="3.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0" dur="3.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="64" cy="124" r="1.1" fill="#fff" opacity="0.6">
              <animate attributeName="cy" values="130;60" dur="2.6s" begin="0.6s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.6;0" dur="2.6s" begin="0.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="58" cy="118" r="1.3" fill="#fff" opacity="0.55">
              <animate attributeName="cy" values="126;56" dur="3.6s" begin="1.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.55;0" dur="3.6s" begin="1.2s" repeatCount="indefinite" />
            </circle>
          </>
        ) : null}
        {/* liquid surface shimmer */}
        <ellipse cx="60" cy="56" rx="22" ry="4" fill="#fff" opacity="0.25" />
      </g>

      {/* glass outline + glossy overlay */}
      <path
        d="M40 44 H80 L75.5 128 Q75 134 68 134 H52 Q45 134 44.5 128 Z"
        fill={`url(#${glassId})`}
        stroke="#ffffff"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />
      {/* diagonal shine streak */}
      <path d="M48 50 L54 50 L46 120 L41 120 Z" fill={`url(#${shineId})`} opacity="0.5" />
      {/* rim */}
      <rect x="39" y="41" width="42" height="7" rx="3.5" fill="#fff" opacity="0.7" />

      {/* straw */}
      <rect x="66" y="8" width="6" height="56" rx="3" fill="#fff" stroke="#00000012" transform="rotate(12 69 36)" />
      <rect x="66" y="8" width="6" height="18" rx="3" fill="#ff6b81" transform="rotate(12 69 17)" />

      {/* garnish */}
      <text x="58" y="24" fontSize="24" textAnchor="middle">
        {emoji}
      </text>
    </svg>
  );
}
