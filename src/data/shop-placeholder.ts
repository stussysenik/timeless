/**
 * Generates an SVG placeholder for repair shops and dealerships
 * matching the Timeless / stussysenik design aesthetic.
 */
export function generateShopSvgPlaceholder(name: string, type: string, rating?: number | null): string {
  const safeName = (name || "Automotive Garage").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const typeLabel =
    type === "dealer"
      ? "CERTIFIED DEALER & SHOWROOM"
      : type === "parts"
        ? "AUTO PARTS & OEM SUPPLY"
        : "REPAIR & DIAGNOSTICS GARAGE";
  const initials =
    safeName
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("") || "AR";

  const ratingBadge = rating ? `★ ${rating.toFixed(1)}` : "GOOGLE VERIFIED";

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
  <defs>
    <radialGradient id="shopBg" cx="50%" cy="30%" r="75%">
      <stop offset="0%" stop-color="#1e2433" />
      <stop offset="60%" stop-color="#111319" />
      <stop offset="100%" stop-color="#08090c" />
    </radialGradient>
    <linearGradient id="gridGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.02" />
    </linearGradient>
    <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#2563eb" />
      <stop offset="100%" stop-color="#1d4ed8" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="12" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>

  <rect width="800" height="500" fill="url(#shopBg)" />

  <!-- Technical grid pattern -->
  <g stroke="url(#gridGrad)" stroke-width="1">
    <line x1="0" y1="100" x2="800" y2="100" />
    <line x1="0" y1="200" x2="800" y2="200" />
    <line x1="0" y1="300" x2="800" y2="300" />
    <line x1="0" y1="400" x2="800" y2="400" />
    <line x1="200" y1="0" x2="200" y2="500" />
    <line x1="400" y1="0" x2="400" y2="500" />
    <line x1="600" y1="0" x2="600" y2="500" />
  </g>

  <!-- Central architectural glyph -->
  <g transform="translate(400, 210)">
    <circle cx="0" cy="0" r="80" fill="#141923" stroke="#334155" stroke-width="2" />
    <circle cx="0" cy="0" r="68" fill="#0f172a" stroke="#1e293b" stroke-width="1.5" />
    
    <!-- Vector wrench / showroom tool icon -->
    <path d="M -24,-24 L -12,-36 C -5,-43 6,-43 13,-36 L 20,-29 C 27,-22 27,-11 20,-4 L 8,8 L 32,32 C 36,36 36,42 32,46 C 28,50 22,50 18,46 L -6,22 L -18,34 C -25,41 -36,41 -43,34 L -50,27 C -57,20 -57,9 -50,2 L -38,-10 Z" 
          fill="#38bdf8" opacity="0.85" />
    <circle cx="0" cy="0" r="16" fill="#0b0f19" stroke="#38bdf8" stroke-width="2" />

    <text x="0" y="6" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="14" font-weight="700" fill="#f8fafc">${initials}</text>
  </g>

  <!-- Top bar metadata -->
  <g transform="translate(48, 48)">
    <rect x="0" y="0" width="180" height="26" rx="4" fill="#1e293b" stroke="#334155" stroke-width="1" />
    <text x="12" y="17" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" letter-spacing="1.5" fill="#38bdf8">${typeLabel}</text>
  </g>

  <g transform="translate(752, 48)">
    <rect x="-140" y="0" width="140" height="26" rx="4" fill="#0f766e" opacity="0.9" />
    <text x="-70" y="17" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="11" font-weight="700" letter-spacing="1" fill="#ccfbf1">${ratingBadge}</text>
  </g>

  <!-- Bottom text block -->
  <g transform="translate(48, 400)">
    <text x="0" y="0" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#f8fafc" letter-spacing="-0.5">${safeName.slice(0, 36)}</text>
    <text x="0" y="28" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="500" fill="#94a3b8" letter-spacing="1">GOOGLE PLACES · VERIFIED PRAGUE AUTOMOTIVE NETWORK</text>
  </g>

  <!-- Bottom accent line -->
  <rect x="0" y="494" width="800" height="6" fill="#38bdf8" opacity="0.8" />
</svg>`;
}
