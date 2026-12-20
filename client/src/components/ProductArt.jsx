const ICONS = {
  headphones: (
    <>
      <path d="M6 15v-3a6 6 0 0 1 12 0v3" />
      <rect x="3.2" y="13.5" width="4.3" height="7" rx="2.1" />
      <rect x="16.5" y="13.5" width="4.3" height="7" rx="2.1" />
    </>
  ),
  watch: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="3" />
      <path d="M9.4 7V4.2h5.2V7M9.4 17v2.8h5.2V17" />
      <path d="M12 10.2v2.4l1.7 1" />
    </>
  ),
  laptop: (
    <>
      <rect x="4.5" y="6" width="15" height="9.6" rx="1.6" />
      <path d="M2.4 19h19.2" />
    </>
  ),
  phone: (
    <>
      <rect x="7.4" y="3" width="9.2" height="18" rx="2.6" />
      <path d="M10.8 18.2h2.4" />
    </>
  ),
  gamepad: (
    <>
      <path d="M7.6 9h8.8a4 4 0 0 1 4 4v.8a3 3 0 0 1-5.3 1.9L14.4 15H9.6l-.7.7A3 3 0 0 1 3.6 13.8V13a4 4 0 0 1 4-4z" />
      <path d="M7.6 11.6h2.2M8.7 10.5v2.2" />
      <circle cx="16" cy="11.9" r="0.9" />
    </>
  ),
  home: (
    <>
      <path d="M4.2 11.4 12 5.2l7.8 6.2" />
      <path d="M6.4 10.6V19h11.2v-8.4" />
      <path d="M10.2 19v-4.6h3.6V19" />
    </>
  )
};

const ICON_FOR_CATEGORY = {
  audio: 'headphones',
  wearables: 'watch',
  computing: 'laptop',
  mobile: 'phone',
  gaming: 'gamepad',
  'smart-home': 'home'
};

export default function ProductArt({ hue = 210, category, icon, label = '', className = '', compact = false }) {
  const glyph = ICONS[icon || ICON_FOR_CATEGORY[category] || 'headphones'];
  const gid = `g${hue}${category || icon || ''}`;
  return (
    <svg
      className={`art ${className}`}
      viewBox="0 0 200 200"
      role="img"
      aria-label={label || 'Product illustration'}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue} 72% 58%)`} />
          <stop offset="55%" stopColor={`hsl(${hue + 24} 66% 44%)`} />
          <stop offset="100%" stopColor={`hsl(${hue + 46} 60% 26%)`} />
        </linearGradient>
        <radialGradient id={`${gid}-glow`} cx="50%" cy="34%" r="62%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.42)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      <rect width="200" height="200" rx={compact ? 18 : 26} fill={`url(#${gid})`} />
      <rect width="200" height="200" rx={compact ? 18 : 26} fill={`url(#${gid}-glow)`} />
      {!compact && (
        <g stroke="rgba(255,255,255,0.16)" strokeWidth="0.7">
          <path d="M0 140h200M0 60h200M60 0v200M140 0v200" />
          <circle cx="140" cy="60" r="34" fill="none" />
        </g>
      )}
      <g
        transform={compact ? 'translate(40 40) scale(5)' : 'translate(52 52) scale(4)'}
        fill="none"
        stroke="rgba(255,255,255,0.94)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyph}
      </g>
    </svg>
  );
}
