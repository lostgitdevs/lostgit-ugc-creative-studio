/**
 * Original vector artwork for the six spec advertisements.
 * One source feeds both DOM thumbnails (as data URIs) and the 3D hero textures.
 */
type Art = { ink: string; sub: string; body: string };

const W = 540;
const H = 960;

const art: Record<string, Art> = {
  "keep-it-simple": {
    ink: "#2A1A10",
    sub: "#6B4A36",
    body: `
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F1E1CF"/><stop offset="1" stop-color="#C9A084"/></linearGradient>
<linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8C4A1C"/><stop offset=".45" stop-color="#E2A261"/><stop offset="1" stop-color="#9A5421"/></linearGradient>
<linearGradient id="cap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0C0C0D"/><stop offset=".5" stop-color="#3A3A3D"/><stop offset="1" stop-color="#0C0C0D"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<circle cx="390" cy="330" r="250" fill="#F8EEE2" opacity=".55"/>
<rect x="0" y="690" width="${W}" height="270" fill="#B88A6C" opacity=".55"/>
<ellipse cx="270" cy="700" rx="170" ry="22" fill="#5C3A26" opacity=".35"/>
<rect x="246" y="150" width="48" height="74" rx="22" fill="#141415"/>
<rect x="232" y="214" width="76" height="92" rx="8" fill="url(#cap)"/>
<rect x="232" y="232" width="76" height="3" fill="#000" opacity=".4"/><rect x="232" y="252" width="76" height="3" fill="#000" opacity=".4"/><rect x="232" y="272" width="76" height="3" fill="#000" opacity=".4"/>
<rect x="240" y="304" width="60" height="30" fill="#7A3F17"/>
<path d="M176 370q0-40 40-40h108q40 0 40 40v290q0 40-40 40H216q-40 0-40-40z" fill="url(#gl)"/>
<rect x="266" y="330" width="8" height="250" rx="4" fill="#F7DDB9" opacity=".45"/>
<rect x="176" y="450" width="188" height="150" fill="#F7F3EA"/>
<rect x="200" y="480" width="90" height="8" fill="#2A1A10"/><rect x="200" y="500" width="140" height="4" fill="#2A1A10" opacity=".5"/><rect x="200" y="512" width="110" height="4" fill="#2A1A10" opacity=".5"/><circle cx="330" cy="566" r="12" fill="none" stroke="#2A1A10" stroke-width="2"/>
<rect x="192" y="350" width="14" height="320" rx="7" fill="#fff" opacity=".35"/>
<path d="M430 520q22 34 0 52q-22-18 0-52z" fill="#D98F45"/><circle cx="424" cy="552" r="4" fill="#fff" opacity=".7"/>`,
  },
  "everyday-audio": {
    ink: "#F7F7F2",
    sub: "#92949B",
    body: `
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24272D"/><stop offset="1" stop-color="#0A0B0D"/></linearGradient>
<linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#C9CAC4"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<circle cx="270" cy="430" r="230" fill="none" stroke="#D6FF55" stroke-width="2"/>
<circle cx="270" cy="430" r="170" fill="none" stroke="#D6FF55" stroke-width="1" opacity=".4"/>
<path d="M60 210c60-50 90 60 150 10s70 50 20 80s-120-20-90 50" fill="none" stroke="#4A4D55" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="270" cy="655" rx="150" ry="16" fill="#000" opacity=".6"/>
<path d="M150 380q0-60 60-60h120q60 0 60 60v8H150z" fill="url(#cs)" transform="rotate(-14 150 388)"/>
<path d="M150 408h240v150q0 80-80 80h-80q-80 0-80-80z" fill="url(#cs)"/>
<rect x="150" y="408" width="240" height="26" fill="#0E0F11"/>
<g fill="#F4F4EF"><rect x="198" y="330" width="34" height="96" rx="17"/><circle cx="215" cy="326" r="27"/><rect x="308" y="330" width="34" height="96" rx="17"/><circle cx="325" cy="326" r="27"/></g>
<circle cx="215" cy="322" r="9" fill="#1A1B1F"/><circle cx="325" cy="322" r="9" fill="#1A1B1F"/>
<circle cx="270" cy="500" r="6" fill="#D6FF55"/>
<rect x="166" y="440" width="10" height="170" rx="5" fill="#fff" opacity=".7"/>`,
  },
  "make-an-impression": {
    ink: "#F4E3BE",
    sub: "#B89B63",
    body: `
<defs>
<radialGradient id="bg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#6B4A16"/><stop offset=".45" stop-color="#22170A"/><stop offset="1" stop-color="#050403"/></radialGradient>
<linearGradient id="lq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6D58A"/><stop offset=".5" stop-color="#C98A2B"/><stop offset="1" stop-color="#7A4A10"/></linearGradient>
<linearGradient id="cp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3B2A0C"/><stop offset=".5" stop-color="#F3D48C"/><stop offset="1" stop-color="#3B2A0C"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<path d="M0 720h540v240H0z" fill="#000" opacity=".55"/>
<ellipse cx="270" cy="722" rx="190" ry="14" fill="#E9B85A" opacity=".25"/>
<rect x="228" y="232" width="84" height="96" rx="6" fill="url(#cp)"/>
<rect x="246" y="326" width="48" height="34" fill="#C9A45A"/>
<rect x="150" y="358" width="240" height="362" rx="14" fill="#1A1206" stroke="#F3D48C" stroke-opacity=".5" stroke-width="2"/>
<rect x="168" y="420" width="204" height="282" rx="6" fill="url(#lq)"/>
<rect x="168" y="420" width="204" height="282" rx="6" fill="#000" opacity=".12"/>
<rect x="180" y="372" width="12" height="330" rx="6" fill="#fff" opacity=".35"/>
<rect x="222" y="520" width="96" height="96" fill="none" stroke="#1A1206" stroke-width="3"/>
<rect x="240" y="560" width="60" height="5" fill="#1A1206"/><rect x="252" y="574" width="36" height="3" fill="#1A1206"/>
<g fill="#F6D58A"><circle cx="380" cy="230" r="3"/><circle cx="410" cy="200" r="2"/><circle cx="430" cy="244" r="4" opacity=".6"/><circle cx="455" cy="180" r="2.5" opacity=".7"/><circle cx="470" cy="226" r="1.8"/><circle cx="398" cy="160" r="1.6" opacity=".6"/><circle cx="445" cy="140" r="2" opacity=".4"/><circle cx="490" cy="170" r="3" opacity=".3"/></g>`,
  },
  "organize-your-day": {
    ink: "#101114",
    sub: "#5C5E66",
    body: `
<rect width="${W}" height="${H}" fill="#F1F1EA"/>
<g transform="rotate(-8 110 190)"><rect x="50" y="130" width="130" height="130" fill="#D6FF55"/><rect x="68" y="160" width="80" height="6" fill="#101114" opacity=".6"/><rect x="68" y="178" width="60" height="6" fill="#101114" opacity=".6"/></g>
<g transform="rotate(7 420 170)"><rect x="350" y="100" width="130" height="130" fill="#FFD9A8"/><rect x="368" y="130" width="84" height="6" fill="#101114" opacity=".6"/><rect x="368" y="148" width="50" height="6" fill="#101114" opacity=".6"/></g>
<g transform="rotate(-3 270 250)"><rect x="210" y="190" width="120" height="120" fill="#fff" stroke="#D8D8D0"/><rect x="226" y="218" width="70" height="6" fill="#101114" opacity=".6"/></g>
<rect x="60" y="350" width="420" height="400" rx="18" fill="#101114"/>
<circle cx="88" cy="378" r="6" fill="#2B2D33"/><circle cx="108" cy="378" r="6" fill="#2B2D33"/><circle cx="128" cy="378" r="6" fill="#2B2D33"/>
<rect x="88" y="410" width="120" height="14" rx="3" fill="#F7F7F2"/><rect x="88" y="434" width="70" height="6" rx="3" fill="#92949B"/>
<g>
<rect x="88" y="470" width="364" height="56" rx="8" fill="#1A1B1F"/><rect x="104" y="486" width="24" height="24" rx="6" fill="#D6FF55"/><path d="M110 498l5 5l9-10" fill="none" stroke="#101114" stroke-width="3"/><rect x="144" y="493" width="170" height="8" rx="4" fill="#F7F7F2"/><rect x="392" y="490" width="44" height="16" rx="8" fill="#D6FF55"/>
<rect x="88" y="538" width="364" height="56" rx="8" fill="#1A1B1F"/><rect x="104" y="554" width="24" height="24" rx="6" fill="#D6FF55"/><path d="M110 566l5 5l9-10" fill="none" stroke="#101114" stroke-width="3"/><rect x="144" y="561" width="130" height="8" rx="4" fill="#F7F7F2"/>
<rect x="88" y="606" width="364" height="56" rx="8" fill="#1A1B1F"/><rect x="104" y="622" width="24" height="24" rx="6" fill="none" stroke="#92949B" stroke-width="2"/><rect x="144" y="629" width="190" height="8" rx="4" fill="#92949B"/>
<rect x="88" y="682" width="364" height="8" rx="4" fill="#2B2D33"/><rect x="88" y="682" width="240" height="8" rx="4" fill="#D6FF55"/>
</g>`,
  },
  "ready-for-your-routine": {
    ink: "#F7F7F2",
    sub: "#B9D8CF",
    body: `
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2A45C"/><stop offset=".45" stop-color="#C96A3A"/><stop offset=".46" stop-color="#17463F"/><stop offset="1" stop-color="#0B2622"/></linearGradient>
<linearGradient id="bt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C9CEC8"/><stop offset=".4" stop-color="#FFFFFF"/><stop offset="1" stop-color="#A9AFA8"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<circle cx="400" cy="250" r="110" fill="#FFE2B0" opacity=".9"/>
<path d="M0 440l90-70l80 50l110-90l120 80l140-60v90H0z" fill="#17463F"/>
<ellipse cx="270" cy="775" rx="130" ry="16" fill="#000" opacity=".45"/>
<path d="M236 180h68v40h-68z" fill="#101114"/>
<path d="M226 150q44-60 88 0" fill="none" stroke="#D6FF55" stroke-width="14" stroke-linecap="round"/>
<rect x="214" y="214" width="112" height="60" rx="12" fill="#D6FF55"/>
<path d="M200 300q0-28 28-28h84q28 0 28 28v440q0 34-34 34h-72q-34 0-34-34z" fill="url(#bt)"/>
<rect x="200" y="470" width="140" height="130" fill="#17463F"/>
<rect x="222" y="500" width="60" height="8" fill="#D6FF55"/><rect x="222" y="520" width="96" height="4" fill="#F7F7F2" opacity=".7"/><rect x="222" y="532" width="70" height="4" fill="#F7F7F2" opacity=".7"/>
<rect x="214" y="300" width="12" height="440" rx="6" fill="#fff" opacity=".8"/>
<g fill="#fff" opacity=".8"><circle cx="366" cy="420" r="5"/><circle cx="380" cy="470" r="3"/><circle cx="360" cy="520" r="4"/></g>`,
  },
  "upgrade-your-workspace": {
    ink: "#17181B",
    sub: "#5A564F",
    body: `
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4DDD0"/><stop offset="1" stop-color="#C4B9A6"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<g stroke="#B5A992" stroke-width="2" opacity=".6"><path d="M0 180h540M0 420h540M0 660h540"/></g>
<rect x="50" y="250" width="440" height="430" rx="22" fill="#1E1F23"/>
<rect x="150" y="120" width="240" height="96" rx="10" fill="#2B2D33"/><rect x="170" y="136" width="200" height="64" rx="4" fill="#0C0D0F"/><rect x="250" y="216" width="40" height="34" fill="#2B2D33"/>
<rect x="84" y="430" width="270" height="110" rx="12" fill="#F2F0EA"/>
<g fill="#CFCBC1">${Array.from({ length: 3 }, (_, r) => Array.from({ length: 11 }, (_, c) => `<rect x="${96 + c * 23}" y="${442 + r * 24}" width="18" height="18" rx="3"/>`).join("")).join("")}<rect x="150" y="514" width="130" height="18" rx="3"/></g>
<rect x="96" y="442" width="18" height="18" rx="3" fill="#D6FF55"/>
<rect x="384" y="424" width="62" height="104" rx="31" fill="#F2F0EA"/><rect x="412" y="440" width="6" height="24" rx="3" fill="#CFCBC1"/>
<rect x="84" y="300" width="120" height="80" rx="8" fill="#2B2D33"/><rect x="96" y="312" width="96" height="6" fill="#92949B"/><rect x="96" y="326" width="60" height="6" fill="#92949B"/>
<circle cx="412" cy="330" r="46" fill="#3F6B4A"/><circle cx="412" cy="330" r="22" fill="#2C4E36"/><path d="M412 284q20 30 0 46q-20-16 0-46z" fill="#5B9469"/>
<path d="M270 250v-34" stroke="#101114" stroke-width="5"/>
<path d="M354 600c40 0 30 50 70 50h66" fill="none" stroke="#D6FF55" stroke-width="4" stroke-linecap="round"/>
<circle cx="354" cy="600" r="7" fill="#D6FF55"/>
<rect x="70" y="740" width="160" height="110" fill="#F7F7F2" transform="rotate(-5 150 795)"/>`,
  },
};

const titles: Record<string, [string, string]> = {
  "keep-it-simple": ["KEEP IT SIMPLE", "Skincare · UGC"],
  "everyday-audio": ["EVERYDAY AUDIO", "Electronics · UGC"],
  "make-an-impression": ["MAKE AN IMPRESSION", "Fragrance · Commercial"],
  "organize-your-day": ["ORGANIZE YOUR DAY", "SaaS · Motion"],
  "ready-for-your-routine": ["READY FOR YOUR ROUTINE", "Fitness · UGC"],
  "upgrade-your-workspace": ["UPGRADE YOUR WORKSPACE", "Workspace · Demo"],
};

export const artSlugs = Object.keys(art);

export function adArtSvg(slug: string, withText = false): string {
  const a = art[slug] ?? art["keep-it-simple"]!;
  const t = titles[slug] ?? ["", ""];
  const text = withText
    ? `<g font-family="Helvetica Neue,Helvetica,Arial,sans-serif" fill="${a.ink}">
<text x="36" y="62" font-size="15" letter-spacing="3" font-weight="700">SPEC CONCEPT</text>
<text x="36" y="868" font-size="34" font-weight="800" letter-spacing="-1">${t[0]}</text>
<text x="36" y="902" font-size="17" fill="${a.sub}" letter-spacing="1">${t[1]}</text>
<rect x="36" y="924" width="468" height="3" fill="${a.ink}" opacity=".25"/><rect x="36" y="924" width="150" height="3" fill="${a.ink}"/></g>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${a.body}${text}</svg>`;
}

const cache = new Map<string, string>();
export function adArtUri(slug: string, withText = false): string {
  const key = `${slug}:${withText}`;
  let uri = cache.get(key);
  if (!uri) {
    uri = `data:image/svg+xml;utf8,${encodeURIComponent(adArtSvg(slug, withText))}`;
    cache.set(key, uri);
  }
  return uri;
}

export function artInk(slug: string): { ink: string; sub: string } {
  const a = art[slug] ?? art["keep-it-simple"]!;
  return { ink: a.ink, sub: a.sub };
}
