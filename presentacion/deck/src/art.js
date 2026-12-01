// Arte vectorial de Tonalli (SVG animable). Paleta del proyecto.
export const C = {
  guinda: '#7E0C20', fondo: '#940E2D', fresa: '#B2122F', ambar: '#D8791B',
  dorado: '#D6A430', ambarClaro: '#F2A33A', guayaba: '#B84A66', hoja: '#4C7A34',
  cafe: '#7A5A4D', cafeOscuro: '#3A1F1A', crema: '#FFF7EC', papel: '#FEF6EB',
};

export const strawberry = (s = 1) => `
<g transform="scale(${s})">
  <path d="M50 94 C18 72 8 46 20 30 C30 18 44 24 50 28 C56 24 70 18 80 30 C92 46 82 72 50 94Z" fill="${C.fresa}"/>
  <path d="M50 28 C40 10 26 16 28 24 C34 24 42 24 50 28Z M50 28 C60 10 74 16 72 24 C66 24 58 24 50 28Z M50 28 C48 14 52 8 50 4 C54 10 54 18 50 28Z" fill="${C.hoja}"/>
  ${[[34,44],[50,40],[66,44],[28,58],[44,58],[58,58],[72,58],[38,72],[52,72],[64,72],[50,84]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.2" ry="3.2" fill="${C.crema}" opacity=".85"/>`).join('')}
</g>`;

export const mango = (s = 1) => `
<g transform="scale(${s})">
  <path d="M30 86 C6 70 6 34 30 20 C54 8 84 22 90 52 C96 80 56 100 30 86Z" fill="${C.ambar}" transform="rotate(-18 50 50)"/>
  <ellipse cx="62" cy="62" rx="14" ry="22" fill="${C.fresa}" opacity=".55" transform="rotate(-18 50 50)"/>
  <path d="M52 18 C56 8 66 4 76 8 C70 18 62 20 52 18Z" fill="${C.hoja}"/>
  <path d="M52 18 L50 26" stroke="${C.cafe}" stroke-width="3" stroke-linecap="round"/>
</g>`;

export const guava = (s = 1) => `
<g transform="scale(${s})">
  <circle cx="50" cy="56" r="38" fill="#9DBE6A"/>
  <circle cx="50" cy="56" r="30" fill="${C.guayaba}"/>
  <circle cx="50" cy="56" r="16" fill="#E7A0B2"/>
  ${[[44,50],[56,50],[50,60],[42,62],[58,62],[50,46],[50,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="${C.crema}"/>`).join('')}
  <path d="M50 18 C40 4 24 8 22 14 C30 20 40 20 50 18Z M50 18 C60 4 76 8 78 14 C70 20 60 20 50 18Z" fill="${C.hoja}"/>
</g>`;

const fruits = { fresa: strawberry, mango, guayaba: guava };

// Frasco Tonalli. Cada frasco tiene clase .jar-<id> para animar partes (.lid, .lbl).
export function jar({ id, c1, c2, accent, es, ru, fruit, w = 300 }) {
  const fr = fruits[fruit](0.74);
  const seeds = Array.from({ length: 22 }, (_, i) => {
    const x = 40 + ((i * 53) % 220), y = 110 + ((i * 97) % 290);
    return `<ellipse cx="${x}" cy="${y}" rx="4" ry="2.6" fill="#fff" opacity=".18" transform="rotate(${i * 37} ${x} ${y})"/>`;
  }).join('');
  return `
<svg class="jar jar-${id}" viewBox="0 0 300 450" width="${w}" height="${w * 1.5}" overflow="visible">
  <defs>
    <linearGradient id="gb-${id}" x1="0" x2="1"><stop offset="0" stop-color="${c2}"/><stop offset=".3" stop-color="${c1}"/><stop offset=".72" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
    <linearGradient id="gl-${id}" x1="0" x2="1"><stop offset="0" stop-color="#9c7418"/><stop offset=".3" stop-color="#f1d37a"/><stop offset=".6" stop-color="${C.dorado}"/><stop offset="1" stop-color="#8a6512"/></linearGradient>
  </defs>
  <ellipse cx="150" cy="440" rx="130" ry="9" fill="#000" opacity=".28"/>
  <rect x="14" y="76" width="272" height="360" rx="76" fill="url(#gb-${id})"/>
  ${seeds}
  <rect x="34" y="104" width="20" height="296" rx="10" fill="#fff" opacity=".2"/>
  <rect class="lid" x="38" y="4" width="224" height="86" rx="14" fill="url(#gl-${id})"/>
  ${Array.from({length: 17}, (_, i) => `<rect x="${52 + i * 12}" y="10" width="2.4" height="74" fill="#6d4e0c" opacity=".22"/>`).join('')}
  <g class="lbl">
    <rect x="38" y="150" width="224" height="236" rx="10" fill="${C.papel}"/>
    <rect x="38" y="150" width="224" height="48" rx="10" fill="${accent}"/>
    <rect x="38" y="178" width="224" height="20" fill="${accent}"/>
    <text x="150" y="184" text-anchor="middle" font-family="Alegreya, serif" font-weight="800" font-size="30" fill="#fff" letter-spacing="2">TONALLI</text>
    <g transform="translate(100 206)">${fr}</g>
    <text x="150" y="335" text-anchor="middle" font-family="Alegreya, serif" font-weight="700" font-size="${es.length > 19 ? 17 : es.length > 16 ? 19 : 21}" fill="${accent}">${es}</text>
    <text x="150" y="362" text-anchor="middle" font-family="Golos Text, sans-serif" font-weight="500" font-size="17" fill="${C.cafe}">${ru}</text>
  </g>
</svg>`;
}

export const JARS = {
  fresa: { id: 'fresa', c1: '#D8203F', c2: '#7E0C20', accent: C.fresa, es: 'Mermelada de Fresa', ru: 'Джем клубничный', fruit: 'fresa' },
  mango: { id: 'mango', c1: '#F28A1E', c2: '#A5560E', accent: C.ambar, es: 'Mermelada de Mango', ru: 'Джем из манго', fruit: 'mango' },
  guayaba: { id: 'guayaba', c1: '#D8647F', c2: '#7E2C44', accent: C.guayaba, es: 'Mermelada de Guayaba', ru: 'Джем из гуявы', fruit: 'guayaba' },
};

// ---- formas del viajero en la línea de producción (viewBox 0 0 200 200) ----
export const forms = {
  crate: `<svg viewBox="0 0 200 200"><rect x="22" y="96" width="156" height="84" rx="8" fill="${C.cafe}"/><rect x="22" y="96" width="156" height="14" fill="#5a4036"/>
    <g transform="translate(34 40)">${strawberry(.62)}</g><g transform="translate(78 28)">${strawberry(.7)}</g><g transform="translate(120 42)">${strawberry(.6)}</g>
    <rect x="22" y="122" width="156" height="8" fill="#5a4036" opacity=".6"/></svg>`,
  pulp: `<svg viewBox="0 0 200 200"><path d="M24 90 H176 C176 150 150 182 100 182 C50 182 24 150 24 90Z" fill="${C.crema}"/><ellipse cx="100" cy="90" rx="76" ry="16" fill="${C.fresa}"/>
    <ellipse cx="100" cy="88" rx="62" ry="10" fill="#d93a55"/>${[[70,86],[96,90],[124,85],[84,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${C.crema}" opacity=".7"/>`).join('')}</svg>`,
  pot: `<svg viewBox="0 0 200 200"><path d="M26 80 H174 V150 C174 170 160 182 140 182 H60 C40 182 26 170 26 150Z" fill="#8a8a8a"/><path d="M26 80 H174 V96 H26Z" fill="#b9b9b9"/>
    <rect x="8" y="96" width="22" height="10" rx="5" fill="#8a8a8a"/><rect x="170" y="96" width="22" height="10" rx="5" fill="#8a8a8a"/>
    <ellipse cx="100" cy="80" rx="74" ry="14" fill="${C.fresa}"/><ellipse cx="100" cy="78" rx="60" ry="9" fill="#e0405a"/></svg>`,
  jar: `<svg viewBox="0 0 200 200"><rect x="52" y="44" width="96" height="30" rx="6" fill="${C.dorado}"/><rect x="40" y="66" width="120" height="124" rx="30" fill="${C.fresa}"/>
    <rect x="52" y="104" width="96" height="62" rx="5" fill="${C.papel}"/><rect x="52" y="104" width="96" height="16" fill="${C.fresa}"/><g transform="translate(86 124) scale(.28)">${strawberry(1)}</g></svg>`,
  box: `<svg viewBox="0 0 200 200"><path d="M24 70 L100 40 L176 70 V150 L100 182 L24 150Z" fill="#C9A06A"/><path d="M24 70 L100 100 L176 70" fill="none" stroke="#a37c48" stroke-width="3"/>
    <path d="M100 100 V182" stroke="#a37c48" stroke-width="3"/><path d="M24 70 L100 100 V182 L24 150Z" fill="#b88c55"/><rect x="62" y="116" width="34" height="22" rx="3" fill="${C.papel}" transform="skewY(14)"/>
    <text x="132" y="140" font-family="Alegreya,serif" font-weight="800" font-size="26" fill="${C.guinda}">12×</text></svg>`,
  pallet: `<svg viewBox="0 0 200 200"><rect x="14" y="160" width="172" height="12" fill="#8a6a45"/><rect x="22" y="172" width="22" height="14" fill="#8a6a45"/><rect x="89" y="172" width="22" height="14" fill="#8a6a45"/><rect x="156" y="172" width="22" height="14" fill="#8a6a45"/>
    ${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${22+c*52}" y="${110-r*48+0}" width="48" height="44" rx="3" fill="${r%2?'#b88c55':'#C9A06A'}" stroke="#a37c48" stroke-width="2"/>`).join('')).join('')}
    <path d="M18 60 H182" stroke="${C.crema}" stroke-width="3" opacity=".5"/></svg>`,
};

// Sello circular con texto
export function seal(id, top, mid, bottom, color) {
  return `<svg viewBox="0 0 300 300" class="seal" overflow="visible">
  <defs><path id="arc-${id}" d="M 40 150 A 110 110 0 0 1 260 150"/></defs>
  <circle cx="150" cy="150" r="140" fill="${C.crema}"/>
  <circle cx="150" cy="150" r="130" fill="none" stroke="${color}" stroke-width="6"/>
  <circle cx="150" cy="150" r="96" fill="none" stroke="${color}" stroke-width="2.5" stroke-dasharray="3 7" stroke-linecap="round"/>
  <text font-family="Golos Text,sans-serif" font-weight="700" font-size="21" letter-spacing="2.5" fill="${color}"><textPath href="#arc-${id}" startOffset="50%" text-anchor="middle">${top}</textPath></text>
  <text x="150" y="${bottom ? 160 : 172}" text-anchor="middle" font-family="Alegreya,serif" font-weight="800" font-size="${mid.length >= 7 ? 48 : 60}" fill="${color}">${mid}</text>
  ${bottom ? `<text x="150" y="210" text-anchor="middle" font-family="Golos Text,sans-serif" font-weight="600" font-size="21" letter-spacing="2" fill="${color}">${bottom}</text>` : ''}
</svg>`;
}
