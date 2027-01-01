// Ilustraciones: los productos se muestran siempre como empaques, nunca como objetos explícitos.
let serie = 0;
const oscuro = h => ['#4a0526', '#e3126f'].includes(h);

function motivo(m, c, x, y, w, h) {
  const r = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  if (m === 'olas') return r(9, i => { const Y = y + i * h / 7; return `<path d="M${x} ${Y}q${w / 8} ${-h / 7} ${w / 4} 0t${w / 4} 0t${w / 4} 0t${w / 4} 0" fill="none" stroke="${c}" stroke-width="${h / 18}"/>`; });
  if (m === 'circulos') return r(5, i => `<circle cx="${x + w * .75}" cy="${y + h * .72}" r="${w * (.16 + i * .19)}" fill="none" stroke="${c}" stroke-width="${w * .07}"/>`);
  if (m === 'arcos') return r(4, i => `<path d="M${x + w * (.08 + i * .11)} ${y + h}V${y + h * (.52 + i * .1)}a${w * (.42 - i * .11)} ${w * (.42 - i * .11)} 0 0 1 ${w * (.84 - i * .22)} 0V${y + h}" fill="none" stroke="${c}" stroke-width="${w * .055}"/>`);
  if (m === 'gotas') return r(12, i => { const X = x + w * (.2 + (i % 3) * .3), Y = y + h * (.14 + (i / 3 | 0) * .25), s = w * .075; return `<path d="M${X} ${Y - s * 1.7}q${s * 1.9} ${s * 2.6} 0 ${s * 3}q${-s * 1.9} ${-s * .4} 0 ${-s * 3}" fill="${c}"/>`; });
  if (m === 'rayas') return r(9, i => `<path d="M${x - h + i * (w + h) / 7} ${y + h}l${h} ${-h}" stroke="${c}" stroke-width="${w * .07}"/>`);
  return `<circle cx="${x + w * .36}" cy="${y + h * .68}" r="${w * .32}" fill="${c}"/><circle cx="${x + w * .66}" cy="${y + h * .68}" r="${w * .32}" fill="none" stroke="${c}" stroke-width="${w * .06}"/>`;
}

// Dibuja un empaque dentro de un cuadro de 200 × 200, apoyado en y = 180
function pieza(p) {
  const id = 'k' + ++serie, [a, b] = p.c, tinta = oscuro(a) ? '#ffe3ee' : '#4a0526';
  const nom = (x, y, s) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Caprasimo,serif" font-size="${s}" fill="${tinta}">${p.n}</text>`;
  const placa = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${a}"/>`;
  const clip = forma => `<clipPath id="${id}">${forma}</clipPath>`;
  const sombra = `<ellipse cx="108" cy="181" rx="78" ry="8" fill="#4a0526" opacity=".2"/>`;
  if (p.f === 'caja') return `${sombra}${clip('<rect x="42" y="42" width="98" height="138"/>')}
    <path d="M140 42l22-14v138l-22 14z" fill="${a}"/><path d="M140 42l22-14v138l-22 14z" fill="#4a0526" opacity=".28"/>
    <path d="M42 42l22-14h98l-22 14z" fill="${a}"/><path d="M42 42l22-14h98l-22 14z" fill="#fff" opacity=".35"/>
    <g clip-path="url(#${id})"><rect x="42" y="42" width="98" height="138" fill="${a}"/>${motivo(p.m, b, 42, 84, 98, 96)}${placa(42, 42, 98, 42)}</g>${nom(91, 72, p.n.length > 5 ? 23 : 28)}`;
  if (p.f === 'botella') return `${sombra}${clip('<path d="M62 84q0-20 20-22h36q20 2 20 22v82q0 14-14 14H76q-14 0-14-14z"/>')}
    <rect x="80" y="22" width="40" height="34" rx="4" fill="${b}"/><path d="M108 22h8q4 0 4 4v26q0 4-4 4h-8z" fill="#4a0526" opacity=".2"/><rect x="84" y="55" width="32" height="8" fill="${a}"/><rect x="84" y="55" width="32" height="8" fill="#4a0526" opacity=".3"/>
    <g clip-path="url(#${id})"><rect x="60" y="60" width="80" height="122" fill="${a}"/>${motivo(p.m, b, 62, 122, 76, 58)}${placa(60, 60, 80, 60)}<rect x="122" y="60" width="18" height="122" fill="#4a0526" opacity=".16"/><rect x="69" y="74" width="5" height="92" rx="2.5" fill="#fff" opacity=".5"/></g>${nom(99, 106, p.n.length > 5 ? 19 : 24)}`;
  if (p.f === 'lata') return `${sombra}${clip('<path d="M28 104v54a72 22 0 0 0 144 0v-54z"/>')}
    <g clip-path="url(#${id})"><rect x="28" y="96" width="144" height="88" fill="${a}"/>${motivo(p.m, b, 28, 116, 144, 66)}<rect x="146" y="96" width="26" height="88" fill="#4a0526" opacity=".18"/></g>
    <path d="M28 92v14a72 22 0 0 0 144 0V92z" fill="${a}"/><path d="M28 92v14a72 22 0 0 0 144 0V92z" fill="#4a0526" opacity=".25"/>
    <ellipse cx="100" cy="92" rx="72" ry="22" fill="${a}"/><ellipse cx="100" cy="92" rx="72" ry="22" fill="#fff" opacity=".16"/><ellipse cx="100" cy="92" rx="62" ry="17" fill="none" stroke="${b}" stroke-width="2"/>${nom(100, 101, 25)}`;
  return `${sombra}${clip('<path d="M46 62q54 12 108 0l10 104q0 14-14 14H50q-14 0-14-14z"/>')}
    <path d="M52 62q-2-18 8-28q40 10 80 0q10 10 8 28q-48 12-96 0z" fill="${a}"/><path d="M52 62q-2-18 8-28q40 10 80 0q10 10 8 28q-48 12-96 0z" fill="#fff" opacity=".22"/>
    <g clip-path="url(#${id})"><rect x="34" y="58" width="134" height="124" fill="${a}"/>${motivo(p.m, b, 36, 118, 128, 64)}${placa(34, 58, 134, 60)}<path d="M150 58h20v124h-14z" fill="#4a0526" opacity=".18"/></g>
    <path d="M50 62q50 12 100 0" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round"/><path d="M146 63q14 12 6 34" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round"/>${nom(100, 105, 28)}`;
}

const arte = p => `<svg viewBox="0 0 200 200" aria-hidden="true">${pieza(p)}</svg>`;

function bodegon() {
  const P = id => PRODUCTOS.find(p => p.id === id), en = (id, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${pieza(P(id))}</g>`;
  return `<svg viewBox="0 0 640 560" aria-hidden="true">
    <defs><linearGradient id="sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4a2b"/><stop offset="1" stop-color="#ff6f8f"/></linearGradient>
    <linearGradient id="tar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd3e4"/><stop offset="1" stop-color="#ff9fc7"/></linearGradient></defs>
    <circle cx="330" cy="235" r="215" fill="url(#sol)"/>
    <path d="M60 560V400a120 26 0 0 1 240 0v160z" fill="url(#tar)"/><ellipse cx="180" cy="400" rx="120" ry="26" fill="#ffe9f2"/>
    <path d="M250 560V330a135 28 0 0 1 270 0v230z" fill="url(#tar)"/><ellipse cx="385" cy="330" rx="135" ry="28" fill="#ffe9f2"/>
    ${en('duo', 250, 22, 1.72)}${en('agua', 368, 122, 1.18)}${en('ola', 48, 158, 1.36)}
    <path d="M320 560v-74a160 30 0 0 1 320 0v74z" fill="#e3126f"/><ellipse cx="480" cy="486" rx="160" ry="30" fill="#f5468f"/>
    ${en('fino', 400, 306, 1.05)}${en('nube', 176, 370, .98)}
  </svg>`;
}

const paquete = `<svg viewBox="0 0 520 420" role="img" aria-label="Caja de cartón lisa con una etiqueta de envío neutra">
  <ellipse cx="270" cy="384" rx="230" ry="20" fill="#4a0526" opacity=".22"/>
  <path d="M50 130l90-70h330l-70 70z" fill="#e2b48c"/><path d="M400 130l70-70v240l-70 82z" fill="#a8734a"/><path d="M50 130h350v252H50z" fill="#cd9668"/>
  <path d="M200 130l72-70h48l-66 70z" fill="#f0d0ad"/><path d="M200 130h54v46l-9-7-9 7-9-7-9 7-9-7-9 7z" fill="#ecc8a2"/>
  <rect x="84" y="206" width="236" height="142" rx="4" fill="#fff"/>
  <g font-family="Figtree,sans-serif" fill="#33211a"><text x="102" y="234" font-size="14">Para</text><text id="etq-t" x="102" y="262" font-size="22" font-weight="700">Alex R.</text><text x="102" y="290" font-size="14">De: IW Comercio</text></g>
  <g fill="#33211a">${[3, 2, 5, 2, 3, 6, 2, 4, 2, 5, 3, 2, 6, 2, 3, 5, 2, 4, 3, 2, 5, 3].map((w, i, l) => `<rect x="${102 + l.slice(0, i).reduce((a, b) => a + b + 5, 0)}" y="304" width="${w}" height="30"/>`).join('')}</g>
</svg>`;
