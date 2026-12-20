const ICONS = {
  headphones: (
    <>
      <path d="M6 15v-3a6 6 0 0 1 12 0v3" />
      <rect x="3.2" y="13.5" width="4.3" height="7" rx="2.1" />
      <rect x="16.5" y="13.5" width="4.3" height="7" rx="2.1" />
    </>
  ),
  earbuds: (
    <>
      <path d="M8.4 8.6a3.1 3.1 0 1 1 3.4 4.6v5.2a1.5 1.5 0 0 1-3 0v-3" />
      <path d="M15.6 8.6a3.1 3.1 0 1 0-3.4 4.6v5.2a1.5 1.5 0 0 0 3 0v-3" />
    </>
  ),
  speaker: (
    <>
      <rect x="6.6" y="3.6" width="10.8" height="16.8" rx="2.6" />
      <circle cx="12" cy="14.4" r="3.1" />
      <circle cx="12" cy="7.6" r="1.5" />
    </>
  ),
  mic: (
    <>
      <rect x="9.2" y="3" width="5.6" height="10" rx="2.8" />
      <path d="M5.8 11.6a6.2 6.2 0 0 0 12.4 0M12 17.8V21M8.8 21h6.4" />
    </>
  ),
  watch: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="3" />
      <path d="M9.4 7V4.2h5.2V7M9.4 17v2.8h5.2V17" />
      <path d="M12 10.2v2.4l1.7 1" />
    </>
  ),
  band: (
    <>
      <path d="M8 6.6h8M8 17.4h8" />
      <rect x="5.4" y="8.4" width="13.2" height="7.2" rx="3.6" />
      <path d="M9.6 12h1.6M12.6 12h1.8" />
    </>
  ),
  ring: (
    <>
      <ellipse cx="12" cy="14.2" rx="5.4" ry="6" />
      <ellipse cx="12" cy="14.2" rx="3" ry="3.6" />
      <path d="M12 3.4v3" />
    </>
  ),
  laptop: (
    <>
      <rect x="4.5" y="6" width="15" height="9.6" rx="1.6" />
      <path d="M2.4 19h19.2" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="5.4" width="18" height="11" rx="1.8" />
      <path d="M12 16.4V20M8.4 20h7.2" />
    </>
  ),
  keyboard: (
    <>
      <rect x="2.4" y="7.6" width="19.2" height="9" rx="2" />
      <path d="M6 11h.01M9.2 11h.01M12.4 11h.01M15.6 11h.01M18.8 11h.01M8 14.2h8" />
    </>
  ),
  phone: (
    <>
      <rect x="7.4" y="3" width="9.2" height="18" rx="2.6" />
      <path d="M10.8 18.2h2.4" />
    </>
  ),
  tablet: (
    <>
      <rect x="5" y="3.4" width="14" height="17.2" rx="2.4" />
      <path d="M10.6 17.6h2.8" />
    </>
  ),
  gamepad: (
    <>
      <path d="M7.6 9h8.8a4 4 0 0 1 4 4v.8a3 3 0 0 1-5.3 1.9L14.4 15H9.6l-.7.7A3 3 0 0 1 3.6 13.8V13a4 4 0 0 1 4-4z" />
      <path d="M7.6 11.6h2.2M8.7 10.5v2.2" />
      <circle cx="16" cy="11.9" r="0.9" />
    </>
  ),
  handheld: (
    <>
      <rect x="4.4" y="6.4" width="15.2" height="11.2" rx="3" />
      <rect x="7" y="9" width="10" height="6" rx="1.4" />
      <circle cx="6.6" cy="12" r="0.8" />
      <circle cx="17.4" cy="12" r="0.8" />
    </>
  ),
  home: (
    <>
      <path d="M4.2 11.4 12 5.2l7.8 6.2" />
      <path d="M6.4 10.6V19h11.2v-8.4" />
      <path d="M10.2 19v-4.6h3.6V19" />
    </>
  ),
  bulb: (
    <>
      <path d="M12 3.4a5.6 5.6 0 0 1 3.4 10.1v2.1H8.6v-2.1A5.6 5.6 0 0 1 12 3.4z" />
      <path d="M9.6 18.4h4.8M10.4 20.6h3.2" />
    </>
  ),
  camera: (
    <>
      <rect x="3.4" y="7.6" width="17.2" height="11.4" rx="2.6" />
      <circle cx="12" cy="13.3" r="3.2" />
      <path d="M8.4 7.6l1.2-2.2h4.8l1.2 2.2" />
    </>
  )
};

export const CATEGORY_GLYPH = {
  audio: 'headphones',
  wearables: 'watch',
  computing: 'laptop',
  mobile: 'phone',
  gaming: 'gamepad',
  'smart-home': 'home'
};

const VARIANTS = {
  audio: ['headphones', 'earbuds', 'speaker', 'mic'],
  wearables: ['watch', 'band', 'ring'],
  computing: ['laptop', 'monitor', 'keyboard'],
  mobile: ['phone', 'tablet', 'earbuds'],
  gaming: ['gamepad', 'handheld', 'headphones'],
  'smart-home': ['home', 'bulb', 'camera']
};

function hash(text) {
  let h = 0;
  for (let i = 0; i < text.length; i += 1) h = (h * 31 + text.charCodeAt(i)) % 100000;
  return h;
}

export default function ProductArt({ hue = 200, category, icon, label = '', className = '', compact = false }) {
  const list = VARIANTS[category] || ['headphones'];
  const key = icon || list[hash(label || String(hue)) % list.length];
  const glyph = ICONS[key] || ICONS.headphones;
  const gid = `a${hue}${category || icon || ''}`;
  return (
    <svg className={`art ${className}`} viewBox="0 0 200 200" role="img" aria-label={label || 'Product image'} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={`hsl(${hue} 40% 95%)`} />
          <stop offset="100%" stopColor={`hsl(${hue + 18} 34% 87%)`} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" rx={compact ? 16 : 22} fill={`url(#${gid})`} />
      <circle cx="100" cy="96" r="66" fill="none" stroke="rgba(18,51,60,0.07)" strokeWidth="1" />
      <circle cx="100" cy="96" r="50" fill="rgba(255,255,255,0.45)" />
      <g
        transform={compact ? 'translate(44 44) scale(4.7)' : 'translate(54 52) scale(3.9)'}
        fill="none"
        stroke={`hsl(${hue} 34% 28%)`}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      >
        {glyph}
      </g>
    </svg>
  );
}
