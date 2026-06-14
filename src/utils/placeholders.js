// SVG-based kid-friendly illustrations generator to serve as high-quality placeholders
// Themes: magic, animal, space, bedtime, adventure

const getMagicSVG = (idx) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
  <defs>
    <linearGradient id="magic-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCE4EC"/>
      <stop offset="100%" stop-color="#F8BBD0"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#magic-grad)" rx="20"/>
  <!-- Castle -->
  <rect x="150" y="140" width="100" height="100" fill="#E1BEE7" rx="5"/>
  <rect x="180" y="180" width="40" height="60" fill="#BA68C8" rx="20"/>
  <polygon points="130,140 160,140 145,80" fill="#CE93D8"/>
  <polygon points="240,140 270,140 255,80" fill="#CE93D8"/>
  <rect x="135" y="140" width="20" height="70" fill="#D1C4E9"/>
  <rect x="245" y="140" width="20" height="70" fill="#D1C4E9"/>
  <polygon points="170,140 230,140 200,90" fill="#BA68C8"/>
  <!-- Stars -->
  <path d="M200 40 L203 48 L212 48 L205 53 L207 62 L200 56 L193 62 L195 53 L188 48 L197 48 Z" fill="#FFF176"/>
  <path d="M80 80 L82 85 L88 85 L83 89 L85 95 L80 91 L75 95 L77 89 L72 85 L78 85 Z" fill="#FFF176"/>
  <path d="M320 100 L322 105 L328 105 L323 109 L325 115 L320 111 L315 115 L317 109 L312 105 L318 105 Z" fill="#FFF176"/>
  <!-- Clouds -->
  <circle cx="60" cy="240" r="30" fill="#FFFFFF" opacity="0.9"/>
  <circle cx="95" cy="245" r="25" fill="#FFFFFF" opacity="0.9"/>
  <circle cx="340" cy="230" r="35" fill="#FFFFFF" opacity="0.9"/>
  <circle cx="310" cy="240" r="25" fill="#FFFFFF" opacity="0.9"/>
  <!-- Extra cute details (slide-specific) -->
  <circle cx="200" cy="15" r="4" fill="#FFF"/>
  <text x="200" y="270" font-family="'Fredoka', sans-serif" font-size="16" fill="#880E4F" font-weight="bold" text-anchor="middle">Slide ${idx}</text>
</svg>
`;

const getAnimalSVG = (idx) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
  <defs>
    <linearGradient id="animal-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E8F5E9"/>
      <stop offset="100%" stop-color="#C8E6C9"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#animal-grad)" rx="20"/>
  <!-- Tree -->
  <rect x="50" y="150" width="30" height="110" fill="#8D6E63" rx="5"/>
  <circle cx="65" cy="130" r="50" fill="#81C784"/>
  <circle cx="95" cy="140" r="40" fill="#66BB6A"/>
  <!-- Teddy Bear Face -->
  <circle cx="200" cy="170" r="60" fill="#A1887F"/>
  <!-- Ears -->
  <circle cx="150" cy="120" r="22" fill="#A1887F"/>
  <circle cx="150" cy="120" r="12" fill="#FFCDD2"/>
  <circle cx="250" cy="120" r="22" fill="#A1887F"/>
  <circle cx="250" cy="120" r="12" fill="#FFCDD2"/>
  <!-- Eyes -->
  <circle cx="180" cy="155" r="8" fill="#3E2723"/>
  <circle cx="182" cy="153" r="3" fill="#FFFFFF"/>
  <circle cx="220" cy="155" r="8" fill="#3E2723"/>
  <circle cx="222" cy="153" r="3" fill="#FFFFFF"/>
  <!-- Muzzle -->
  <ellipse cx="200" cy="185" rx="22" ry="16" fill="#D7CCC8"/>
  <polygon points="192,178 208,178 200,186" fill="#3E2723" rx="2"/>
  <!-- Smile -->
  <path d="M192 192 Q200 200 208 192" stroke="#3E2723" stroke-width="3" fill="none" stroke-linecap="round"/>
  <!-- Grass -->
  <path d="M 0,260 Q 50,240 100,260 T 200,260 T 300,260 T 400,260 L 400,300 L 0,300 Z" fill="#4CAF50"/>
  <text x="200" y="275" font-family="'Fredoka', sans-serif" font-size="16" fill="#1B5E20" font-weight="bold" text-anchor="middle">Slide ${idx}</text>
</svg>
`;

const getSpaceSVG = (idx) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
  <defs>
    <linearGradient id="space-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E1F5FE"/>
      <stop offset="100%" stop-color="#B3E5FC"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#space-grad)" rx="20"/>
  <!-- Planet -->
  <circle cx="80" cy="90" r="40" fill="#FFB74D"/>
  <ellipse cx="80" cy="90" rx="60" ry="12" fill="none" stroke="#FFA726" stroke-width="8" transform="rotate(-15, 80, 90)"/>
  <!-- Rocket -->
  <g transform="translate(190, 70) rotate(25)">
    <!-- Flame -->
    <path d="M-10,90 L10,90 Q0,120 -10,90" fill="#FF7043"/>
    <path d="M-5,90 L5,90 Q0,105 -5,90" fill="#FFCA28"/>
    <!-- Body -->
    <path d="M-20,80 C-20,30 0,0 0,0 C0,0 20,30 20,80 Z" fill="#E53935"/>
    <path d="M-20,40 L20,40 L20,80 L-20,80 Z" fill="#ECEFF1"/>
    <!-- Fins -->
    <path d="M-20,60 L-35,85 L-20,80 Z" fill="#C62828"/>
    <path d="M20,60 L35,85 L20,80 Z" fill="#C62828"/>
    <!-- Window -->
    <circle cx="0" cy="40" r="10" fill="#29B6F6" stroke="#B0BEC5" stroke-width="3"/>
  </g>
  <!-- Stars -->
  <circle cx="300" cy="60" r="3" fill="#FFF"/>
  <circle cx="340" cy="180" r="4" fill="#FFF"/>
  <circle cx="150" cy="220" r="2" fill="#FFF"/>
  <!-- Moon ground -->
  <path d="M 0,250 Q 100,230 200,260 T 400,240 L 400,300 L 0,300 Z" fill="#B0BEC5"/>
  <circle cx="130" cy="270" r="10" fill="#90A4AE"/>
  <circle cx="280" cy="275" r="7" fill="#90A4AE"/>
  <text x="200" y="285" font-family="'Fredoka', sans-serif" font-size="16" fill="#01579B" font-weight="bold" text-anchor="middle">Slide ${idx}</text>
</svg>
`;

const getBedtimeSVG = (idx) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
  <defs>
    <linearGradient id="bedtime-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EDE7F6"/>
      <stop offset="100%" stop-color="#D1C4E9"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#bedtime-grad)" rx="20"/>
  <!-- Sleeping Moon -->
  <path d="M 230,80 A 60,60 0 1,0 230,200 A 45,45 0 1,1 230,80 Z" fill="#FFF59D"/>
  <!-- Moon Face (Closed Eye) -->
  <path d="M 160,135 Q 165,142 170,135" stroke="#795548" stroke-width="3" fill="none" stroke-linecap="round"/>
  <!-- Sleeping Cap -->
  <path d="M 185,92 C 180,80 165,75 150,85 C 140,92 135,105 145,115" stroke="#B39DDB" stroke-width="6" fill="none" stroke-linecap="round"/>
  <circle cx="145" cy="115" r="8" fill="#FFF"/>
  <!-- Clouds -->
  <path d="M30,220 Q 60,190 90,220 T 150,220 L 150,270 L 30,270 Z" fill="#FFF" opacity="0.8"/>
  <path d="M250,230 Q 280,200 310,230 T 370,230 L 370,280 L 250,280 Z" fill="#FFF" opacity="0.8"/>
  <!-- Stars -->
  <path d="M70 60 L72 63 L77 63 L73 66 L75 70 L70 67 L65 70 L67 66 L63 63 L68 63 Z" fill="#FFF59D"/>
  <path d="M310 70 L312 73 L317 73 L313 76 L315 80 L310 77 L305 80 L307 76 L303 73 L308 73 Z" fill="#FFF59D"/>
  <path d="M120 180 L121 182 L124 182 L122 184 L123 187 L120 185 L117 187 L118 184 L116 182 L119 182 Z" fill="#FFF59D"/>
  <text x="200" y="275" font-family="'Fredoka', sans-serif" font-size="16" fill="#311B92" font-weight="bold" text-anchor="middle">Slide ${idx}</text>
</svg>
`;

const getAdventureSVG = (idx) => `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
  <defs>
    <linearGradient id="adv-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0F2F1"/>
      <stop offset="100%" stop-color="#B2DFDB"/>
    </linearGradient>
  </defs>
  <rect width="400" height="300" fill="url(#adv-grad)" rx="20"/>
  <!-- Mountains -->
  <polygon points="60,260 160,110 260,260" fill="#80CBC4"/>
  <polygon points="120,260 200,150 280,260" fill="#4DB6AC"/>
  <polygon points="200,260 300,100 400,260" fill="#26A69A"/>
  <!-- Snowy peaks -->
  <polygon points="160,110 148,128 160,135 172,128" fill="#FFF"/>
  <polygon points="300,100 285,124 300,132 315,124" fill="#FFF"/>
  <!-- Hot Air Balloon -->
  <g transform="translate(110, 60)">
    <!-- Balloon -->
    <ellipse cx="0" cy="0" rx="25" ry="30" fill="#FF7043"/>
    <!-- Stripes -->
    <path d="M-15,-20 Q0,-30 15,-20" stroke="#FFF" stroke-width="4" fill="none"/>
    <path d="M-22,0 Q0,-10 22,0" stroke="#FFF" stroke-width="4" fill="none"/>
    <path d="M-18,18 Q0,10 18,18" stroke="#FFF" stroke-width="4" fill="none"/>
    <!-- Basket -->
    <rect x="-8" y="42" width="16" height="12" fill="#8D6E63" rx="2"/>
    <!-- Ropes -->
    <line x1="-5" y1="30" x2="-5" y2="42" stroke="#3E2723" stroke-width="1.5"/>
    <line x1="5" y1="30" x2="5" y2="42" stroke="#3E2723" stroke-width="1.5"/>
  </g>
  <!-- Sun -->
  <circle cx="330" cy="50" r="25" fill="#FFEB3B"/>
  <!-- Path -->
  <path d="M 230,260 Q 240,220 280,200 T 320,150" stroke="#FFD54F" stroke-width="8" fill="none" stroke-linecap="round"/>
  <!-- Ground -->
  <rect x="0" y="250" width="400" height="50" fill="#00796B"/>
  <text x="200" y="285" font-family="'Fredoka', sans-serif" font-size="16" fill="#004D40" font-weight="bold" text-anchor="middle">Slide ${idx}</text>
</svg>
`;

export const getPlaceholderImage = (theme = 'magic', idx = 1) => {
  let svgContent = '';
  const cleanTheme = theme.toLowerCase();
  
  if (cleanTheme.includes('magic') || cleanTheme.includes('fantasy')) {
    svgContent = getMagicSVG(idx);
  } else if (cleanTheme.includes('animal') || cleanTheme.includes('friend')) {
    svgContent = getAnimalSVG(idx);
  } else if (cleanTheme.includes('space') || cleanTheme.includes('science')) {
    svgContent = getSpaceSVG(idx);
  } else if (cleanTheme.includes('bedtime') || cleanTheme.includes('night') || cleanTheme.includes('sleep')) {
    svgContent = getBedtimeSVG(idx);
  } else {
    svgContent = getAdventureSVG(idx);
  }

  // Base64 encode for secure HTML injection inside img tags
  const base64 = btoa(unescape(encodeURIComponent(svgContent.trim())));
  return `data:image/svg+xml;base64,${base64}`;
};
