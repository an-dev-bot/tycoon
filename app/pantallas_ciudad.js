/* Su ciudad: el mapa (se toca un lugar y ella camina directo adentro) y cada lugar por dentro, que también se toca.
   Ir a un lugar mueve el reloj, le sube el ánimo y deja un momento en su álbum. */
(function (root) {
  'use strict';
  const BB = root.BB, { T, N } = BB.I, U = BB.UI, { el, boton, botonI } = U, E = BB.ECO, L = BB.L, P = BB.P, A = BB.app, ui = A.ui, doc = root.document;
  const MW = 160, MH = 200, LW = 160, LH = 184;
  const cargando = (w, h) => P.con('ciudad', w, h, () => { setTimeout(() => A.dibuja()); return el('div', 'hueco'); });
  const sitio = (p, c, e) => { c.style.left = Math.round(p[0] - 7.5) * e + 'px'; c.style.top = Math.round(p[1] - 32) * e + 'px'; };
  const pasos = v => [0, 1, 2, 3].map(i => U.aLienzo(BB.CIUDAD.caminante(v, i)));

  /* ---------- caminar ---------- */
  function camina(de, a, luego) {
    const caja = doc.querySelector('.escena.mapa .encima'); if (!caja || U.ocupada) return luego();
    U.ocupada = true; U.cierraHoja();
    const e = caja._e, s = A.s, cuadros = pasos(L.vista(s)), c = caja.querySelector('.camina'), freno = el('div', 'freno'), pts = BB.CIUDAD.camino(de, a), lar = []; let total = 0;
    freno.setAttribute('role', 'status'); freno.setAttribute('aria-label', T('camina')); doc.body.append(freno); caja.classList.add('andando');
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lar.push(d); total += d; }
    const ms = root.BB_RAPIDO ? 10 : U.menosMov.matches ? 600 : Math.max(900, Math.min(1700, total * 9)), x = c.getContext('2d'), t0 = performance.now();
    const fin = () => { U.ocupada = false; freno.remove(); caja.classList.remove('andando'); luego(); };
    const cuadro = t => {
      const f = Math.min(1, (t - t0) / ms); let r = f * total, i = 0; while (i < lar.length - 1 && r > lar[i]) { r -= lar[i]; i++; } const k = lar[i] ? Math.min(1, r / lar[i]) : 1, A0 = pts[i], B0 = pts[i + 1];
      if (U.menosMov.matches) { sitio(f < .5 ? pts[0] : pts[pts.length - 1], c, e); } else { x.clearRect(0, 0, c.width, c.height); x.drawImage(cuadros[Math.floor(f * total / 5) & 3], 0, 0); sitio([A0[0] + (B0[0] - A0[0]) * k, A0[1] + (B0[1] - A0[1]) * k], c, e); }
      if (f < 1 && c.isConnected) requestAnimationFrame(cuadro); else fin();
    };
    requestAnimationFrame(cuadro);
  }
  // ir a un lugar: se revisa que se pueda, se ve el mapa, camina y entra
  P.viaja = (lugar, fn) => {
    const s = A.s, de = s.lugar, hazlo = fn || (q => L.ir(q, lugar)); if (U.ocupada) return; const r = hazlo(L.copia(s)); if (!r.ok) { U.aviso(T(r.error)); return; }
    if (fn && s.lugar === lugar) { P.hace(fn(s), () => { ui.mapa = false; ui.tab = 'ciudad'; }); return; }
    const llega = () => P.hace(hazlo(A.s), q => { ui.mapa = false; if (lugar === 'casa') { ui.tab = 'casa'; ui.decorar = false; } else { ui.tab = 'ciudad'; if (q.nueva) U.aviso(T('al_visita_' + lugar)); } });
    if (!BB.CIUDAD) { P.actua(T('act_viaje'), 'ciudad', hazlo, () => { ui.mapa = false; ui.tab = lugar === 'casa' ? 'casa' : 'ciudad'; }); return; }
    if (!doc.querySelector('.escena.mapa .encima')) { ui.tab = 'ciudad'; ui.mapa = true; A.dibuja(true); }
    camina(de, lugar, llega);
  };
  P.ciudad = () => {
    const s = A.s, noche = L.esNoche(s);
    if (s.lugar !== 'casa' && !ui.mapa) return lugar(s, noche);
    const entra = id => { if (s.lugar !== id) return P.viaja(id); if (id === 'casa') A.tab('casa'); else { ui.mapa = false; A.dibuja(true); } };
    const mapa = BB.CIUDAD ? U.escena2(MW, MH, e => {
      const r = [U.escena('mapa' + noche + (s.casa.fachada || '') + (s.casa.ambiente || ''), () => BB.CIUDAD.mapa({ noche, fachada: s.casa.fachada, ambiente: s.casa.ambiente }), e)];
      for (const id in BB.CIUDAD.LUGARES) { const q = BB.CIUDAD.LUGARES[id], b = U.toca({ k: id, x: q.x - 2, y: q.y - 4, w: q.w + 4, h: q.h + 10 }, e, MW, MH, { nombre: T('l_' + id), fn: () => entra(id), cls: 'lugar' + (s.lugar === id ? ' on' : '') }); b.dataset.k = 'l' + id; b.append(el('span', '', T('l_' + id))); r.push(b); }
      const c = doc.createElement('canvas'); c.width = 15; c.height = 34; c.className = 'px cosa camina'; c.style.width = 15 * e + 'px'; c.style.height = 34 * e + 'px'; c.setAttribute('aria-hidden', 'true'); c.getContext('2d').drawImage(pasos(L.vista(s))[0], 0, 0); const p = BB.CIUDAD.camino(s.lugar, s.lugar)[0]; sitio(p, c, e); r.push(c);
      return r;
    }) : cargando(320, 400);
    if (BB.CIUDAD) { mapa.classList.add('mapa'); const m = mapa._mide; mapa._mide = () => { m(); const c = mapa.firstElementChild; if (c) c._e = parseFloat(c.style.width) / MW; }; }
    return el('div', 'hoja cuadro', el('div', 'fila nav', el('b', 'crece', T('aqui') + ': ' + T('l_' + s.lugar)), s.lugar !== 'casa' ? botonI('regresar', T('ver_lugar'), () => { ui.mapa = false; A.dibuja(true); }, 'bt', { k: 'verlugar' }) : el('small', '', T('viaje_h'))), mapa,
      BB.AMBIENTES ? el('div', 'chips ambientes', Object.keys(BB.AMBIENTES).map(id => boton(N(BB.AMBIENTES[id]), () => P.hace(L.pintar(s, 'ambiente', id)), 'chip', { on: (s.casa.ambiente || 'normal') === id, k: 'amb' + id }))) : null);
  };

  /* ---------- adentro de cada lugar: cada uno tiene sus actividades ---------- */
  const QUE = { cafe: ['cafe', 'desayunoCafe', 'escribir'], parque: ['pasear', 'picnic', 'leer'], probador: ['probarse'], salon: ['consentirse'] };
  const hazlo = k => P.actua(T('act_' + k), k, q => L.actividad(q, k));
  const salon = k => { ui.pruebaUnas = false; U.hoja(T('salon_' + k), () => P[k](), { alta: true }); };
  const ropa = () => U.hoja(T('z_ropa'), () => P.ropa(), { alta: true });
  const grandota = (k, fn) => { const b = boton('', () => { U.cierraHoja(); fn(); }, 'bt grandota', { k: 'm' + k, no: !P.puedeHacer(q => L.actividad(q, k)) }); b.append(U.icono(k, 3), el('span', 'crece', el('b', '', T('act_' + k)), el('small', '', T('horas', { n: E.actividades[k].horas })))); return b; };
  const menu = () => U.hoja(T('z_menu'), () => el('div', 'acciones', ['cafe', 'desayunoCafe'].map(k => grandota(k, () => hazlo(k)))));
  const TOCA = { menu: ['cafe', menu], laptop: ['escribir', () => hazlo('escribir')], banca: ['leer', () => hazlo('leer')], fuente: ['pasear', () => hazlo('pasear')], ropa: ['ropa', ropa], espejo: ['probarse', () => hazlo('probarse')], pelo: ['pelo', () => salon('pelo')], unas: ['unas', () => salon('unas')], ella: ['ropa', () => P.verla()] };
  function barra(s, id) {
    const ac = k => U.accion(k, T('act_' + k), T('horas', { n: E.actividades[k].horas }), () => hazlo(k), { k: 'a' + k, no: !P.puedeHacer(q => L.actividad(q, k)) });
    const extra = id === 'salon' ? ['pelo', 'unas'].map(k => U.accion(k, T('salon_' + k), '', () => salon(k), { k: 's' + k })) : id === 'probador' ? [U.accion('ropa', T('z_ropa'), '', ropa, { k: 'verropa' })] : [];
    // con una amiga: lo que pueden hacer juntas aquí; sin nadie: invitar a alguien
    const ICO = { tomar: 'cafe', vestir: 'ropa', unasJuntas: 'unas', pasearJuntas: 'pasear', fotoJuntas: 'fotos', cena: 'cafe', postre: 'desayunoCafe', flores: 'flores', atardecer: 'pasear', picnicCita: 'picnic', fotoCita: 'fotos', spa: 'consentirse', aJuego: 'ropa' }, am = s.conQuien;
    // con quien sale o su novia: cosas de cita, y los pasos de pareja (invitarla a una cita, pedirle ser novia, el besito)
    const PA = BB.PAREJA, ga = am && s.gente[am], cita = !!(PA && PA.enCita(s, am)), despues = k => k === 'vestir' ? P.vestirla(am) : k === 'aJuego' ? P.aJuego() : P.platica();
    const pareja = ga && PA && PA.es(am) ? [
      ga.estado === 'amigas' && ga.nivel >= E.gente.pareja.cita && !PA.novia(s) ? U.accion('corazon', T('p_cita'), '', () => P.hace(PA.cita(A.s, am), () => P.platica()), { k: 'pCita' }) : null,
      ga.estado === 'saliendo' ? U.accion('corazon', T('p_pedir'), '', () => P.hace(PA.pedir(A.s, am), () => P.platica()), { k: 'pPedir', no: ga.pidio === s.dia }) : null,
      ga.estado === 'novias' && ga.salio === s.dia && ga.beso !== s.dia ? U.accion('corazon', T('p_besito'), '', () => P.hace(PA.besito(A.s)), { k: 'pBesito' }) : null,
    ].filter(Boolean) : [];
    const juntas = am ? (((cita ? E.gente.pareja.citas : E.gente.actividades)[id]) || []).map(k => U.accion(ICO[k], T('act_' + k), T('horas', { n: E.gente.salidaHoras }), () => P.hace(BB.GENTE.salir(A.s, k), () => despues(k)), { k: 'sal' + k, no: A.s.gente[am].salio === A.s.dia }))
      .concat(id === 'probador' ? [U.accion('ropa', T('g_vestirla', { nombre: BB.PERSONAS[am].nombre }), '', () => P.vestirla(am), { k: 'vestirla' })] : []).concat(pareja)
      : [U.accion('invitar', T('g_invitar'), '', P.invitar, { k: 'invitar' })];
    // con muchas cosas (las de cita), la barra baja a dos renglones para que nada se corte a media palabra
    const b = U.barraAcc((QUE[id] || []).map(ac), juntas.concat(extra)); if (b.children.length > 5) b.classList.add('dos'); return b;
  }
  function lugar(s, noche) {
    // el besito: con su novia, ese día, las dos cerquita y un corazón arriba
    const bz = !!(s.conQuien && !s.conTambien && BB.PAREJA && BB.PAREJA.novia(s) === s.conQuien && s.gente[s.conQuien].beso === s.dia);
    const id = s.lugar, esc = BB.CIUDAD ? U.escena2(LW, LH, e => {
      const r = [U.escena('lugar' + id + noche, () => BB.CIUDAD.lugar(id, { noche }), e)], f = U.figura({ ...L.vista(s), colorSombra: id === 'parque' ? '#8fb894' : '#c9a98f' }, e); f.style.left = ((s.conTambien ? 12 : bz ? 24 : s.conQuien ? 18 : 40) + U.CORTE[0]) * e + 'px'; f.style.top = (179 - BB.ELLA.SUELO) * e + 'px'; r.push(f);
      if (s.conQuien) { const g = U.figura({ ...BB.GENTE.vista(s, s.conQuien), colorSombra: id === 'parque' ? '#8fb894' : '#c9a98f' }, e); g.style.left = ((s.conTambien ? 50 : bz ? 50 : 62) + U.CORTE[0]) * e + 'px'; g.style.top = f.style.top; g.dataset.k = 'amiga'; g.setAttribute('aria-label', BB.PERSONAS[s.conQuien].nombre); r.push(g); }
      if (bz) { const c = U.icono('corazon', e); c.classList.add('corazon'); c.dataset.k = 'corazon'; c.setAttribute('aria-hidden', 'true'); c.style.left = (38 + U.CORTE[0] + 21) * e + 'px'; c.style.top = 24 * e + 'px'; r.push(c); }
      if (s.conQuien && s.conTambien) { const g = U.figura({ ...BB.GENTE.vista(s, s.conTambien), colorSombra: id === 'parque' ? '#8fb894' : '#c9a98f' }, e); g.style.left = (88 + U.CORTE[0]) * e + 'px'; g.style.top = f.style.top; g.dataset.k = 'amiga2'; g.setAttribute('aria-label', BB.PERSONAS[s.conTambien].nombre); r.push(g); }
      for (const z0 of BB.CIUDAD.toca(id)) { const z = z0.k === 'ella' && s.conQuien ? { ...z0, x: z0.x - (s.conTambien ? 28 : bz ? 16 : 22) } : z0; r.push(U.toca(z, e, LW, LH, { ico: TOCA[z.k][0], nombre: z.k === 'ella' ? T('z_ella', { nombre: s.nombre }) : T('z_' + z.k), fn: TOCA[z.k][1], cls: z.k === 'ella' ? 'sobre-ella' : '' })); }
      return r;
    }) : cargando(320, 368);
    P.abrePlatica();
    return el('div', 'hoja cuadro', barra(s, id), esc, el('div', 'fila nav', el('b', 'crece', T('l_' + id)), botonI('mapa', T('ver_mapa_c'), () => { ui.mapa = true; A.dibuja(true); }, 'bt', { nombre: T('ver_mapa'), k: 'vermapa' }), botonI('casa', T('ir_casa_c'), () => P.viaja('casa'), 'bt', { nombre: T('ir_casa'), k: 'ircasa' })));
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
