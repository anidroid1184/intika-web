{
const $ = id => document.getElementById(id);
const pesos = n => '$' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const llano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem('intika-' + k)) ?? d; } catch { return d; } };
const graba = (k, v) => { try { localStorage.setItem('intika-' + k, JSON.stringify(v)); } catch {} };
const prod = id => PRODUCTOS.find(p => p.id === id);

/* Edad */
const entra = () => { $('edad').hidden = true; $('sitio').inert = false; document.body.classList.remove('quieto'); };
if (lee('edad', false)) entra(); else document.body.classList.add('quieto');
$('edad-si').onclick = () => { graba('edad', true); entra(); };
$('edad-no').onclick = () => { $('edad-pregunta').hidden = true; $('edad-fuera').hidden = false; };
$('edad-error').onclick = () => { $('edad-pregunta').hidden = false; $('edad-fuera').hidden = true; };

/* Salida rápida: tapa la tienda al instante */
const titulo = document.title;
const tapar = si => {
  if (si) document.querySelectorAll('dialog[open]').forEach(d => d.close());
  $('tapadera').hidden = !si; $('sitio').inert = si; document.title = si ? 'Lista del mercado' : titulo;
  document.body.classList.toggle('quieto', si); if (si) $('volver').focus();
};
$('salir').onclick = () => tapar(true);
$('volver').onclick = () => tapar(false);

/* Ventanas */
document.querySelectorAll('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('.cerrar')) d.close(); }));
const abre = d => { if (!d.open) d.showModal(); d.scrollTop = 0; };
let reloj;
const avisa = (txt, accion, fn) => {
  const a = $('aviso'); a.textContent = txt; clearTimeout(reloj);
  if (accion) { const b = document.createElement('button'); b.className = 'liga'; b.textContent = accion; b.onclick = () => { a.textContent = ''; fn(); }; a.append(b); }
  reloj = setTimeout(() => a.textContent = '', 5000);
};

/* Catálogo */
let cat = 'Todo', nec = '';
const tarjeta = p => `<article><button class="foto" data-ver="${p.id}" aria-label="Ver ${p.n}, ${p.t}">${arte(p)}</button><h3>${p.n}</h3><p>${p.t}</p><div class="pago"><b>${pesos(p.p)}</b><button class="btn chico" ${p.tallas ? `data-ver="${p.id}">Ver tallas` : `data-mas="${p.id}" aria-label="Agregar ${p.n}">Agregar`}</button></div></article>`;
const texto = p => llano([p.n, p.t, p.cat, p.d, p.mat, p.uso, ...p.info, ...p.tags.map(t => NECESIDADES[t].join(' ')), p.ruido === 1 || p.ruido === 2 ? 'silencioso' : ''].join(' '));
function pinta() {
  const q = llano($('q').value.trim()).split(/\s+/), o = $('orden').value;
  const l = PRODUCTOS.filter(p => (cat === 'Todo' || p.cat === cat) && (!nec || p.tags.includes(nec)) && q.every(w => texto(p).includes(w)));
  if (o === 'baja') l.sort((a, b) => a.p - b.p);
  if (o === 'alta') l.sort((a, b) => b.p - a.p);
  if (o === 'ruido') l.sort((a, b) => (a.ruido || 0) - (b.ruido || 0));
  $('cats').innerHTML = CATS.map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  const filtro = nec || cat !== 'Todo' || $('q').value;
  $('estado').innerHTML = `<span>${l.length} ${l.length === 1 ? 'producto' : 'productos'}${nec ? ` para: <b>${NECESIDADES[nec][0]}</b>` : ''}</span>${filtro ? '<button class="liga" id="quitar">Quitar filtros</button>' : ''}`;
  $('rejilla').innerHTML = l.map(tarjeta).join('') || '<p class="vacio">No encontramos nada con esos filtros. Quita alguno o prueba otra palabra.</p>';
}
$('q').oninput = $('orden').onchange = pinta;
$('cats').onclick = e => { const b = e.target.closest('[data-cat]'); if (b) { cat = b.dataset.cat; pinta(); } };
$('estado').onclick = e => { if (e.target.id === 'quitar') { cat = 'Todo'; nec = ''; $('q').value = ''; pinta(); } };
$('necesidades').innerHTML = Object.entries(NECESIDADES).map(([k, [a, b]]) => `<button data-nec="${k}"><strong>${a}</strong><span>${b}</span><i>${PRODUCTOS.filter(p => p.tags.includes(k)).length} productos</i></button>`).join('');
$('necesidades').onclick = e => { const b = e.target.closest('[data-nec]'); if (b) { nec = b.dataset.nec; cat = 'Todo'; $('q').value = ''; pinta(); $('tienda').scrollIntoView(); } };

/* Ficha */
function ficha(id) {
  const p = prod(id), nivel = ['', 'casi no se oye', 'como un susurro', 'como una conversación baja', 'se oye en el cuarto', 'fuerte'];
  $('d-prod').innerHTML = `<button class="cerrar" aria-label="Cerrar">×</button><div class="ficha"><div class="foto">${arte(p)}</div><div>
    <h2>${p.n}</h2><p><b>${p.t}</b></p><p>${p.d}</p>
    ${p.ruido ? `<div class="ruido"><span>Ruido: ${nivel[p.ruido]}</span>${[1, 2, 3, 4, 5].map(i => `<i class="${i <= p.ruido ? 'on' : ''}"></i>`).join('')}</div>` : ''}
    <ul><li>${p.mat}</li>${p.info.map(i => `<li>${i}</li>`).join('')}</ul>
    <p class="uso"><b>Para usarlo bien.</b> ${p.uso}</p>
    ${p.tallas ? `<div><label for="talla">Talla</label><select id="talla">${p.tallas.map(t => `<option>${t}</option>`).join('')}</select></div>` : ''}
    <p class="precio">${pesos(p.p)}</p><button class="btn todo" data-mas="${p.id}" data-ficha="1">Agregar a la bolsa</button></div></div>`;
  $('d-test').close(); abre($('d-prod'));
}

/* Bolsa */
let bolsa = lee('bolsa', []).filter(l => prod(l.id));
const suma = () => bolsa.reduce((s, l) => s + prod(l.id).p * l.c, 0);
function guarda() {
  graba('bolsa', bolsa);
  $('cuenta').textContent = bolsa.reduce((s, l) => s + l.c, 0);
  $('lineas').innerHTML = bolsa.length ? bolsa.map((l, i) => { const p = prod(l.id); return `<div class="linea">${arte(p)}<div><b>${p.n}</b>${l.t ? `, talla ${esc(l.t)}` : ''}<br>${pesos(p.p * l.c)}</div><div class="cant"><button data-q="${i},-1" aria-label="Quitar uno de ${p.n}">−</button><b>${l.c}</b><button data-q="${i},1" aria-label="Sumar uno de ${p.n}">+</button></div></div>`; }).join('') +
    `<p class="total"><span>Total</span><span>${pesos(suma())}</span></p>${$('pedido').hidden ? '<button class="btn todo" id="seguir">Continuar</button>' : ''}` : '<p class="intro">Todavía no hay nada aquí.</p><div class="fila"><button class="btn" id="a-tienda">Ver la tienda</button></div>';
  if (!bolsa.length) $('pedido').hidden = true;
}
function agrega(id, t = '') {
  const l = bolsa.find(l => l.id === id && (l.t || '') === t);
  l ? l.c++ : bolsa.push({ id, t, c: 1 });
  guarda(); avisa(`${prod(id).n} está en tu bolsa`, 'Ver bolsa', verBolsa);
}
function verBolsa() { $('listo').hidden = true; $('lineas').hidden = false; $('pedido').hidden = true; $('bolsa-t').textContent = 'Tu bolsa'; guarda(); abre($('d-bolsa')); }
$('abrir-bolsa').onclick = verBolsa;
$('lineas').onclick = e => {
  const q = e.target.closest('[data-q]');
  if (q) { const [i, d] = q.dataset.q.split(',').map(Number); bolsa[i].c += d; if (!bolsa[i].c) bolsa.splice(i, 1); guarda(); $('lineas').querySelector(`[data-q="${i},${d}"]`)?.focus(); }
  if (e.target.id === 'a-tienda') { $('d-bolsa').close(); $('tienda').scrollIntoView(); }
  if (e.target.id === 'seguir') { $('pedido').hidden = false; if (!$('p-etq').value) $('p-etq').value = $('etq').value; guarda(); $('p-nombre').focus(); }
};
$('pedido').onsubmit = e => {
  e.preventDefault();
  const [n, et, ent, tot] = [$('p-nombre').value, $('p-etq').value, $('p-ent').value, suma()];
  bolsa = []; $('pedido').reset(); $('pedido').hidden = true; guarda();
  $('lineas').hidden = true; $('listo').hidden = false; $('bolsa-t').textContent = 'Pedido de prueba listo';
  $('listo').innerHTML = `<p>Gracias, ${esc(n)}. Así se vería tu confirmación.</p><dl><div><dt>Etiqueta</dt><dd>${esc(et)}</dd></div><div><dt>Remitente</dt><dd>IW Comercio</dd></div><div><dt>Entrega</dt><dd>${esc(ent)}</dd></div><div><dt>Total</dt><dd>${pesos(tot)}</dd></div></dl><p class="nota">Es un prototipo: no se cobró nada ni se enviará ningún paquete.</p>`;
  $('d-bolsa').scrollTop = 0;
};
document.addEventListener('click', e => {
  const v = e.target.closest('[data-ver]'), m = e.target.closest('[data-mas]');
  if (v) ficha(v.dataset.ver);
  if (m) { agrega(m.dataset.mas, m.dataset.ficha && $('talla') ? $('talla').value : ''); if (m.dataset.ficha) $('d-prod').close(); }
});

/* Test */
let paso = 0, resp = {};
function test() {
  if (paso < TEST.length) {
    const t = TEST[paso];
    $('test').innerHTML = `<p>Pregunta ${paso + 1} de ${TEST.length}</p><h3>${t.q}</h3><div class="opc">${Object.entries(t.o).map(([k, v]) => `<button data-r="${k}">${v}</button>`).join('')}</div>${paso ? '<button class="liga" data-atras>Volver</button>' : ''}`;
  } else {
    const pts = p => (p.cat === resp.busca ? 6 : 0) + (resp.con && p.con.includes(resp.con) ? 2 : 0) + (resp.importa === 'silencio' ? (p.ruido || 0) < 2 : resp.importa && p.tags.includes(resp.importa) ? 1 : 0) * 3;
    const l = PRODUCTOS.map(p => [pts(p), p]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
    $('test').innerHTML = `<h3>Empieza por aquí</h3><div class="res">${l.map(tarjeta).join('')}</div><button class="liga" data-otra>Responder de nuevo</button>`;
  }
}
$('test').onclick = e => {
  const b = e.target.closest('[data-r]');
  if (b) { resp[TEST[paso].k] = b.dataset.r; paso++; test(); }
  if ('atras' in e.target.dataset) { paso--; test(); }
  if ('otra' in e.target.dataset) { paso = 0; resp = {}; test(); }
};
$('abrir-test').onclick = () => { paso = 0; resp = {}; test(); abre($('d-test')); };

/* Guía de lubricantes */
let lub = 'aceite', mat = 'latex';
function guia() {
  const ch = (o, s) => Object.entries(o).map(([k, v]) => `<button data-k="${k}" aria-pressed="${k === s}">${v}</button>`).join('');
  $('g-lub').innerHTML = ch(LUBS, lub); $('g-mat').innerHTML = ch(MATS, mat);
  const [r, x] = REGLAS[lub][mat], v = $('veredicto'); v.className = r;
  v.innerHTML = `<strong>${{ si: 'Sí', no: 'No', ojo: 'Con cuidado' }[r]}</strong><p>${x}</p>`;
}
$('g-lub').onclick = e => { if (e.target.dataset.k) { lub = e.target.dataset.k; guia(); } };
$('g-mat').onclick = e => { if (e.target.dataset.k) { mat = e.target.dataset.k; guia(); } };

/* Caja */
$('caja').innerHTML = paquete;
$('etq').oninput = () => $('etq-t').textContent = $('etq').value.trim() || 'Alex R.';

$('bodegon').innerHTML = bodegon();
pinta(); guia(); guarda();
}
