import fs from "node:fs";
import path from "node:path";

const cars = JSON.parse(fs.readFileSync("src/data/cars.json", "utf-8"));
const outDir = path.resolve("public/assets/cars");
fs.mkdirSync(outDir, { recursive: true });

const COLOR_PALETTES = {
  "pearl white": { base: "#e2e8f0", light: "#ffffff", dark: "#94a3b8", rim: "#d1d5db", glow: "rgba(255,255,255,0.4)" },
  "titanium silver": {
    base: "#94a3b8",
    light: "#e2e8f0",
    dark: "#475569",
    rim: "#e2e8f0",
    glow: "rgba(203,213,225,0.3)",
  },
  "graphite grey": {
    base: "#4b5563",
    light: "#9ca3af",
    dark: "#1f2937",
    rim: "#d1d5db",
    glow: "rgba(156,163,175,0.25)",
  },
  "nardo grey": { base: "#64748b", light: "#94a3b8", dark: "#334155", rim: "#cbd5e1", glow: "rgba(148,163,184,0.25)" },
  "sonic grey": { base: "#6b7c96", light: "#a3b3cc", dark: "#384556", rim: "#dbeafe", glow: "rgba(163,179,204,0.3)" },
  "obsidian black": {
    base: "#1e2229",
    light: "#3f4756",
    dark: "#0b0d10",
    rim: "#94a3b8",
    glow: "rgba(100,116,139,0.2)",
  },
  "racing red": { base: "#b91c1c", light: "#ef4444", dark: "#7f1d1d", rim: "#e2e8f0", glow: "rgba(239,68,68,0.35)" },
  "deep blue pearl": {
    base: "#1e3a8a",
    light: "#3b82f6",
    dark: "#0f172a",
    rim: "#93c5fd",
    glow: "rgba(59,130,246,0.35)",
  },
  "emerald green": {
    base: "#065f46",
    light: "#10b981",
    dark: "#022c22",
    rim: "#6ee7b7",
    glow: "rgba(16,185,129,0.35)",
  },
  "mocha brown": { base: "#78350f", light: "#d97706", dark: "#3d1a04", rim: "#fcd34d", glow: "rgba(217,119,6,0.3)" },
};

function getPalette(colorName) {
  const norm = (colorName || "").toLowerCase().trim();
  for (const [k, v] of Object.entries(COLOR_PALETTES)) {
    if (norm.includes(k) || k.includes(norm)) return v;
  }
  return COLOR_PALETTES["titanium silver"];
}

function generateCarSvg(car) {
  const p = getPalette(car.exterior_color);
  const body = (car.body_type || "sedan").toLowerCase();
  const year = car.year;
  const make = car.make.toUpperCase();
  const model = car.model.toUpperCase();

  let bodyPath = "";
  let cabinPath = "";
  let windowPath = "";
  let accentLines = "";
  let wheelFrontX = 220;
  let wheelRearX = 580;
  const wheelY = 360;
  const wheelR = 48;

  if (body === "suv") {
    bodyPath = `M 80,345 C 90,320 120,310 160,305 L 240,295 L 310,210 L 560,200 L 670,230 C 710,250 730,280 740,345 C 740,360 730,370 710,370 L 640,370 A 55,55 0 0,0 520,370 L 280,370 A 55,55 0 0,0 160,370 L 95,370 C 80,370 75,360 80,345 Z`;
    cabinPath = `M 320,215 L 550,205 L 655,235 L 650,295 L 255,295 Z`;
    windowPath = `M 330,222 L 460,217 L 460,288 L 270,288 Z M 475,216 L 550,212 L 635,240 L 630,288 L 475,288 Z`;
    accentLines = `
      <path d="M 330,196 L 610,192" stroke="#64748b" stroke-width="4" stroke-linecap="round" />
      <path d="M 360,196 L 360,208 M 580,193 L 580,205" stroke="#64748b" stroke-width="3" />
      <path d="M 170,318 L 700,318" stroke="${p.light}" stroke-width="2" opacity="0.6" />
      <path d="M 120,340 L 720,340" stroke="${p.dark}" stroke-width="1.5" opacity="0.8" />
    `;
  } else if (body === "coupe") {
    bodyPath = `M 70,350 C 85,325 130,310 180,305 L 290,285 L 380,215 L 520,215 L 680,290 C 725,305 745,330 740,355 C 735,368 720,370 705,370 L 640,370 A 55,55 0 0,0 520,370 L 280,370 A 55,55 0 0,0 160,370 L 85,370 C 70,370 65,360 70,350 Z`;
    cabinPath = `M 385,222 L 515,222 L 660,292 L 300,292 Z`;
    windowPath = `M 395,228 L 505,228 L 630,286 L 315,286 Z`;
    accentLines = `
      <path d="M 680,288 L 730,295" stroke="${p.light}" stroke-width="3" stroke-linecap="round" />
      <path d="M 190,312 L 670,312" stroke="${p.light}" stroke-width="2" opacity="0.7" />
      <path d="M 330,335 L 500,335" stroke="${p.dark}" stroke-width="2" opacity="0.9" />
    `;
  } else if (body === "wagon") {
    bodyPath = `M 75,348 C 90,322 130,310 170,305 L 270,295 L 340,225 L 610,220 L 685,260 C 720,280 735,310 735,350 C 735,365 725,370 705,370 L 640,370 A 55,55 0 0,0 520,370 L 280,370 A 55,55 0 0,0 160,370 L 90,370 C 75,370 70,360 75,348 Z`;
    cabinPath = `M 345,230 L 605,225 L 675,265 L 670,295 L 280,295 Z`;
    windowPath = `M 355,236 L 460,233 L 460,288 L 295,288 Z M 475,232 L 560,230 L 560,288 L 475,288 Z M 575,230 L 605,230 L 660,265 L 655,288 L 575,288 Z`;
    accentLines = `
      <path d="M 350,217 L 620,214" stroke="#64748b" stroke-width="3.5" stroke-linecap="round" />
      <path d="M 180,315 L 700,315" stroke="${p.light}" stroke-width="2" opacity="0.6" />
    `;
  } else if (body === "hatchback") {
    bodyPath = `M 85,348 C 100,325 140,312 180,308 L 270,295 L 330,230 L 540,225 L 630,265 C 660,290 680,320 680,352 C 680,365 670,370 650,370 L 590,370 A 55,55 0 0,0 470,370 L 270,370 A 55,55 0 0,0 150,370 L 100,370 C 85,370 80,360 85,348 Z`;
    cabinPath = `M 335,235 L 535,230 L 620,270 L 615,295 L 280,295 Z`;
    windowPath = `M 345,241 L 445,238 L 445,288 L 295,288 Z M 460,237 L 530,234 L 605,270 L 600,288 L 460,288 Z`;
    accentLines = `
      <path d="M 535,225 L 565,225" stroke="${p.light}" stroke-width="3" stroke-linecap="round" />
      <path d="M 190,320 L 640,320" stroke="${p.light}" stroke-width="1.8" opacity="0.65" />
    `;
    wheelFrontX = 210;
    wheelRearX = 530;
  } else {
    bodyPath = `M 75,350 C 90,325 130,312 175,308 L 270,295 L 345,225 L 530,225 L 640,290 L 695,295 C 730,310 740,335 735,355 C 730,368 715,370 695,370 L 640,370 A 55,55 0 0,0 520,370 L 280,370 A 55,55 0 0,0 160,370 L 90,370 C 75,370 70,360 75,350 Z`;
    cabinPath = `M 350,230 L 525,230 L 630,292 L 280,292 Z`;
    windowPath = `M 360,236 L 450,236 L 450,286 L 295,286 Z M 465,236 L 520,236 L 610,286 L 465,286 Z`;
    accentLines = `
      <path d="M 180,315 L 700,315" stroke="${p.light}" stroke-width="2" opacity="0.6" />
      <path d="M 285,340 L 515,340" stroke="${p.dark}" stroke-width="1.5" opacity="0.8" />
    `;
  }

  const wheelSvg = (cx) => `
    <g transform="translate(${cx}, ${wheelY})">
      <circle cx="0" cy="0" r="${wheelR}" fill="#0f1115" stroke="#2a2e39" stroke-width="4" />
      <circle cx="0" cy="0" r="${wheelR - 10}" fill="#17191f" stroke="${p.rim}" stroke-width="2.5" />
      <circle cx="0" cy="0" r="${wheelR - 18}" fill="#333742" stroke="#474d5b" stroke-width="1" />
      <path d="M -8,-24 A 24,24 0 0,1 20,-12" stroke="#ef4444" stroke-width="5" stroke-linecap="round" fill="none" />
      <circle cx="0" cy="0" r="10" fill="#0b0d11" stroke="${p.rim}" stroke-width="2" />
      <circle cx="0" cy="0" r="4" fill="${p.light}" />
      <g stroke="${p.rim}" stroke-width="2.5" stroke-linecap="round">
        <line x1="0" y1="-8" x2="0" y2="-${wheelR - 12}" />
        <line x1="7.6" y1="-2.5" x2="${(wheelR - 12) * 0.95}" y2="-${(wheelR - 12) * 0.31}" />
        <line x1="4.7" y1="6.5" x2="${(wheelR - 12) * 0.59}" y2="${(wheelR - 12) * 0.81}" />
        <line x1="-4.7" y1="6.5" x2="-${(wheelR - 12) * 0.59}" y2="${(wheelR - 12) * 0.81}" />
        <line x1="-7.6" y1="-2.5" x2="-${(wheelR - 12) * 0.95}" y2="-${(wheelR - 12) * 0.31}" />
      </g>
    </g>
  `;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="100%" height="100%">
  <defs>
    <radialGradient id="bgGlow" cx="50%" cy="40%" r="65%">
      <stop offset="0%" stop-color="#242834" />
      <stop offset="60%" stop-color="#13151b" />
      <stop offset="100%" stop-color="#090a0d" />
    </radialGradient>
    <linearGradient id="floorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#181a22" />
      <stop offset="40%" stop-color="#0e1015" />
      <stop offset="100%" stop-color="#07080a" />
    </linearGradient>
    <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${p.light}" />
      <stop offset="35%" stop-color="${p.base}" />
      <stop offset="75%" stop-color="${p.dark}" />
      <stop offset="100%" stop-color="#0b0d10" />
    </linearGradient>
    <linearGradient id="specularGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="rgba(255,255,255,0)" />
      <stop offset="30%" stop-color="${p.glow}" />
      <stop offset="60%" stop-color="rgba(255,255,255,0.7)" />
      <stop offset="85%" stop-color="${p.glow}" />
      <stop offset="100%" stop-color="rgba(255,255,255,0)" />
    </linearGradient>
    <linearGradient id="glassGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#111827" stop-opacity="0.95" />
      <stop offset="60%" stop-color="#1f2937" stop-opacity="0.85" />
      <stop offset="100%" stop-color="#374151" stop-opacity="0.7" />
    </linearGradient>
    <linearGradient id="lightBeam" x1="100%" y1="50%" x2="0%" y2="50%">
      <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.8" />
      <stop offset="30%" stop-color="#93c5fd" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <filter id="blurShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="16" />
    </filter>
  </defs>

  <rect width="800" height="500" fill="url(#bgGlow)" />
  
  <g opacity="0.07" stroke="#ffffff" stroke-width="1">
    <line x1="0" y1="360" x2="800" y2="360" />
    <line x1="0" y1="410" x2="800" y2="410" />
    <line x1="0" y1="450" x2="800" y2="450" />
    <line x1="200" y1="360" x2="100" y2="500" />
    <line x1="400" y1="360" x2="400" y2="500" />
    <line x1="600" y1="360" x2="700" y2="500" />
  </g>

  <rect y="360" width="800" height="140" fill="url(#floorGrad)" opacity="0.85" />
  <ellipse cx="400" cy="375" rx="340" ry="24" fill="#000000" opacity="0.92" filter="url(#blurShadow)" />
  <ellipse cx="400" cy="372" rx="310" ry="12" fill="#000000" opacity="0.98" />

  <g transform="translate(48, 48)">
    <text x="0" y="0" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" font-weight="700" letter-spacing="3" fill="#94a3b8">${make}</text>
    <text x="0" y="26" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="800" letter-spacing="-0.5" fill="#f8fafc">${model}</text>
    <text x="0" y="48" font-family="'JetBrains Mono', ui-monospace, monospace" font-size="13" font-weight="500" fill="#cbd5e1">${year} · ${car.exterior_color.toUpperCase()} · ${car.body_type ? car.body_type.toUpperCase() : "EDITION"}</text>
  </g>

  <g transform="translate(700, 48)">
    <circle cx="0" cy="14" r="26" fill="#1e293b" stroke="#475569" stroke-width="2" />
    <text x="0" y="20" text-anchor="middle" font-family="'JetBrains Mono', monospace" font-size="15" font-weight="700" fill="#38bdf8">♥ ${car.longevity_score}</text>
  </g>

  <polygon points="120,325 0,310 0,380 120,345" fill="url(#lightBeam)" opacity="0.4" />

  <g id="car">
    <path d="${bodyPath}" fill="url(#bodyGrad)" stroke="#090a0d" stroke-width="2" />
    <path d="${cabinPath}" fill="#0f172a" />
    <path d="${windowPath}" fill="url(#glassGrad)" stroke="#1e293b" stroke-width="1.5" />
    <path d="${bodyPath}" fill="url(#specularGrad)" opacity="0.65" pointer-events="none" />
    <path d="M 85,330 C 95,322 115,322 125,325 L 120,342 C 100,342 90,338 85,330 Z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5" />
    <circle cx="102" cy="332" r="5" fill="#38bdf8" opacity="0.9" />
    <circle cx="102" cy="332" r="2.5" fill="#ffffff" />
    <path d="M 725,325 C 735,328 738,338 735,348 L 715,346 C 718,338 720,330 725,325 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5" />
    <line x1="720" y1="335" x2="734" y2="335" stroke="#fca5a5" stroke-width="2" />
    <line x1="380" y1="288" x2="380" y2="366" stroke="#0f172a" stroke-width="1.5" opacity="0.85" />
    <line x1="520" y1="288" x2="520" y2="366" stroke="#0f172a" stroke-width="1.5" opacity="0.85" />
    <rect x="395" y="308" width="24" height="5" rx="2" fill="#0f172a" stroke="${p.light}" stroke-width="0.75" />
    <rect x="535" y="308" width="24" height="5" rx="2" fill="#0f172a" stroke="${p.light}" stroke-width="0.75" />
    ${accentLines}
    ${wheelSvg(wheelFrontX)}
    ${wheelSvg(wheelRearX)}
  </g>

  <text x="48" y="468" font-family="'JetBrains Mono', monospace" font-size="12" font-weight="600" fill="#64748b" letter-spacing="1.5">TIMELESS REPAIR INTELLIGENCE · 200,000 KM BENCHMARK</text>
</svg>`;
}

const map = new Map();
for (const c of cars) {
  if (!map.has(c.image_url)) {
    map.set(c.image_url, c);
  }
}

console.log(`Generating ${map.size} car images in public/assets/cars/...`);
for (const [url, car] of map.entries()) {
  const filename = path.basename(url);
  const baseNoExt = filename.replace(/\.(jpg|png|svg)$/, "");
  const svg = generateCarSvg(car);
  fs.writeFileSync(path.join(outDir, `${baseNoExt}.svg`), svg, "utf-8");
  // SVG files render fine in <img> tags — no need for fake .jpg duplicates.
}
console.log("Done generating all car assets!");
