/* Su ciudad: el mapa (se toca un lugar y ella camina directo adentro) y cada lugar por dentro, que también se toca.
   Ir a un lugar mueve el reloj, le sube el ánimo y deja un momento en su álbum. */
(function (root) {
  'use strict';
  const BB = root.BB, { T, N } = BB.I, U = BB.UI, { el, boton, botonI } = U, E = BB.ECO, L = BB.L, P = BB.P, A = BB.app, ui = A.ui, doc = root.document;
  // (parte 10) el mapa es más alto que la pantalla: se ve del tamaño de antes (200 de alto) y lo demás se desliza
  const MW = 160, VH = 200, LW = 160, LH = 184; let MH = 286;
  const sigue = (caja, y) => { const m = caja && caja.parentElement; if (m && m.scrollHeight > m.clientHeight + 1) m.scrollTop = Math.max(0, y * caja._e - m.clientHeight / 2); };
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
      if (U.menosMov.matches) { sitio(f < .5 ? pts[0] : pts[pts.length - 1], c, e); } else { x.clearRect(0, 0, c.width, c.height); x.drawImage(cuadros[Math.floor(f * total / 5) & 3], 0, 0); sitio([A0[0] + (B0[0] - A0[0]) * k, A0[1] + (B0[1] - A0[1]) * k], c, e); sigue(caja, A0[1] + (B0[1] - A0[1]) * k); }
      if (f < 1 && c.isConnected) requestAnimationFrame(cuadro); else fin();
    };
    requestAnimationFrame(cuadro);
  }
  // ir a un lugar: se revisa que se pueda, se ve el mapa, camina y entra
  P.viaja = (lugar, fn) => {
    const s = A.s, de = s.lugar, hazlo = fn || (q => L.ir(q, lugar)); if (U.ocupada) return; const r = hazlo(L.copia(s)); if (!r.ok) { U.aviso(T(r.error)); return; }
    if (fn && s.lugar === lugar) { P.hace(fn(s), () => { ui.mapa = false; ui.tab = lugar === 'casa' ? 'casa' : 'ciudad'; }); return; }
    const llega = () => P.hace(hazlo(A.s), q => { ui.mapa = false; if (lugar === 'casa') { ui.tab = 'casa'; ui.decorar = false; } else { ui.tab = 'ciudad'; if (q.nueva) U.aviso(T('al_visita_' + lugar)); } if (q.suceso) U.aviso(T('su_' + q.suceso)); });
    if (!BB.CIUDAD) { P.actua(T('act_viaje'), 'ciudad', hazlo, () => { ui.mapa = false; ui.tab = lugar === 'casa' ? 'casa' : 'ciudad'; }); return; }
    if (!doc.querySelector('.escena.mapa .encima')) { ui.tab = 'ciudad'; ui.mapa = true; A.dibuja(true); }
    camina(de, lugar, llega);
  };
  P.ciudad = () => {
    const s = A.s, noche = L.esNoche(s); if (BB.CIUDAD) MH = BB.CIUDAD.H;
    if (s.lugar !== 'casa' && !ui.mapa) return lugar(s, noche);
    const entra = id => { if (s.lugar !== id) return P.viaja(id); if (id === 'casa') A.tab('casa'); else { ui.mapa = false; A.dibuja(true); } };
    const mapa = BB.CIUDAD ? U.escena2(MW, MH, e => {
      const r = [U.escena('mapa' + noche + (s.casa.fachada || '') + (s.casa.ambiente || ''), () => BB.CIUDAD.mapa({ noche, fachada: s.casa.fachada, ambiente: s.casa.ambiente }), e)];
      for (const id in BB.CIUDAD.LUGARES) { const q = BB.CIUDAD.LUGARES[id], b = U.toca({ k: id, x: q.x - 2, y: q.y - 4, w: q.w + 4, h: q.h + 10 }, e, MW, MH, { nombre: T('l_' + id), fn: () => entra(id), cls: 'lugar' + (s.lugar === id ? ' on' : '') }); b.dataset.k = 'l' + id; b.append(el('span', '', T('l_' + id))); r.push(b); }
      const c = doc.createElement('canvas'); c.width = 15; c.height = 34; c.className = 'px cosa camina'; c.style.width = 15 * e + 'px'; c.style.height = 34 * e + 'px'; c.setAttribute('aria-hidden', 'true'); c.getContext('2d').drawImage(pasos(L.vista(s))[0], 0, 0); const p = BB.CIUDAD.camino(s.lugar, s.lugar)[0]; sitio(p, c, e); r.push(c);
      return r;
    }, { vista: VH }) : cargando(320, 400);
    if (BB.CIUDAD) { mapa.classList.add('mapa'); const m = mapa._mide; let ya = false; mapa._mide = () => { m(); const c = mapa.firstElementChild; if (c) { c._e = parseFloat(c.style.width) / MW; if (!ya) { ya = true; sigue(c, BB.CIUDAD.camino(s.lugar, s.lugar)[0][1] - 20); } } }; }
    return el('div', 'hoja cuadro', el('div', 'fila nav', el('b', 'crece', T('aqui') + ': ' + T('l_' + s.lugar)), s.lugar !== 'casa' ? botonI('regresar', T('ver_lugar'), () => { ui.mapa = false; A.dibuja(true); }, 'bt', { k: 'verlugar' }) : el('small', '', T('viaje_h'))), mapa,
      BB.AMBIENTES ? el('div', 'chips ambientes', Object.keys(BB.AMBIENTES).map(id => boton(N(BB.AMBIENTES[id]), () => P.hace(L.pintar(s, 'ambiente', id)), 'chip', { on: (s.casa.ambiente || 'normal') === id, k: 'amb' + id }))) : null);
  };

  /* ---------- adentro de cada lugar: cada uno tiene sus actividades ---------- */
  const QUE = { cafe: ['cafe', 'desayunoCafe', 'escribir', 'arteLatte', 'verGente'], parque: ['pasear', 'picnic', 'leer', 'columpios', 'papalote', 'alimentarPatos'], probador: ['probarse', 'pasarela'], salon: ['consentirse', 'mascarilla', 'trenza'], panaderia: ['desayunoPan', 'decorarCupcake', 'olerPan'], floreria: ['armarRamo', 'coronaFlores', 'olerFlores'], biblioteca: ['leerNovela', 'buscarLibro', 'poesia'], estudio: ['pintarCuadro', 'dibujarBoceto', 'ceramica'], cine: ['verPelicula', 'verCartelera', 'palomitas'], centro: ['verAparadores', 'helado', 'escaleras'], arcade: ['jugarMaquinitas', 'garra', 'fotoCabina'], playa: ['nadar', 'castilloArena', 'conchitas'] };
  // (parte 9) sola pero acompañada: si la cosa tiene sus temas, quien está con ella le platica de eso
  const hazlo = k => { const q = A.s.conQuien, ta = (BB.PLATICAS.piezas.temaAct || {})[k]; P.actua(T('act_' + k), k, x => L.actividad(x, k), q && q !== 'mentora' && ta ? () => { BB.GENTE.platica(A.s, q, { act: k }); P.platica(); } : undefined); };
  const salon = k => { ui.pruebaUnas = false; U.hoja(T('salon_' + k), () => P[k](), { alta: true }); };
  const ropa = () => U.hoja(T('z_ropa'), () => P.ropa(), { alta: true });
  // (parte 17) el perchero de lo que llegó esta semana
  const nov = () => { A.ui.selNov = null; U.hoja(T('z_novedades'), () => P.novedades(), { alta: true }); };
  const grandota = (k, fn) => { const b = boton('', () => { U.cierraHoja(); fn(); }, 'bt grandota', { k: 'm' + k, no: !P.puedeHacer(q => L.actividad(q, k)) }); b.append(U.icono(k, 3), el('span', 'crece', el('b', '', T('act_' + k)), el('small', '', T('horas', { n: E.actividades[k].horas })))); return b; };
  const menu = () => U.hoja(T('z_menu'), () => el('div', 'acciones', ['cafe', 'desayunoCafe'].map(k => grandota(k, () => hazlo(k)))));
  // (parte 9) en la panadería: la vitrina (pan dulce o un cupcake para decorar) y el horno (oler el pan)
  const vitrina = () => U.hoja(T('z_vitrina'), () => el('div', 'acciones', ['desayunoPan', 'decorarCupcake'].map(k => grandota(k, () => hazlo(k)))));
  const cubetas = () => U.hoja(T('z_cubetas'), () => el('div', 'acciones', ['armarRamo', 'coronaFlores'].map(k => grandota(k, () => hazlo(k)))));
  const estante = () => U.hoja(T('z_estante'), () => el('div', 'acciones', ['leerNovela', 'buscarLibro'].map(k => grandota(k, () => hazlo(k)))));
  const caballete = () => U.hoja(T('z_caballete'), () => el('div', 'acciones', ['pintarCuadro', 'dibujarBoceto'].map(k => grandota(k, () => hazlo(k)))));
  const sala = () => U.hoja(T('z_sala'), () => el('div', 'acciones', ['verPelicula', 'verCartelera'].map(k => grandota(k, () => hazlo(k)))));
  const TOCA = { mar: ['nadar', () => hazlo('nadar')], castillo: ['castilloArena', () => hazlo('castilloArena')], garra: ['garra', () => hazlo('garra')], cabina: ['fotoCabina', () => hazlo('fotoCabina')], aparador: ['verAparadores', () => hazlo('verAparadores')], heladeria: ['helado', () => hazlo('helado')], sala: ['verPelicula', sala], maquina: ['palomitas', () => hazlo('palomitas')], caballete: ['pintarCuadro', caballete], torno: ['ceramica', () => hazlo('ceramica')], estante: ['buscarLibro', estante], sillon: ['poesia', () => hazlo('poesia')], cubetas: ['armarRamo', cubetas], mostrador: ['olerFlores', () => hazlo('olerFlores')], vitrina: ['desayunoPan', vitrina], horno: ['olerPan', () => hazlo('olerPan')], menu: ['cafe', menu], laptop: ['escribir', () => hazlo('escribir')], banca: ['leer', () => hazlo('leer')], fuente: ['pasear', () => hazlo('pasear')], ropa: ['ropa', ropa], espejo: ['probarse', () => hazlo('probarse')], pelo: ['pelo', () => salon('pelo')], unas: ['unas', () => salon('unas')], ella: ['ropa', () => P.verla()] };
  function barra(s, id) {
    const ac = k => U.accion(k, T('act_' + k), T('horas', { n: E.actividades[k].horas }), () => hazlo(k), { k: 'a' + k, no: !P.puedeHacer(q => L.actividad(q, k)) });
    const extra = id === 'salon' ? ['pelo', 'unas'].map(k => U.accion(k, T('salon_' + k), '', () => salon(k), { k: 's' + k })) : id === 'probador' ? [U.accion('ropa', T('z_ropa'), '', ropa, { k: 'verropa' })].concat(L.novedades(s) ? [U.accion('novedades', T('z_novedades'), L.novedades(s).piezas.length ? T('nov_quedan', { n: L.novedades(s).piezas.length }) : '', nov, { k: 'vernov' })] : []) : [];
    // con una amiga: lo que pueden hacer juntas aquí; sin nadie: invitar a alguien
    const ICO = { tomar: 'cafe', vestir: 'ropa', unasJuntas: 'unas', pasearJuntas: 'pasear', fotoJuntas: 'fotos', cena: 'cafe', postre: 'desayunoCafe', flores: 'flores', atardecer: 'pasear', picnicCita: 'picnic', fotoCita: 'fotos', spa: 'consentirse', aJuego: 'ropa', pastel: 'pastel', fiesta: 'pastel' }, am = s.conQuien;
    // con quien sale o su novia: cosas de cita, y los pasos de pareja (invitarla a una cita, pedirle ser novia, el besito)
    const PA = BB.PAREJA, G = BB.GENTE, ga = am && s.gente[am], todas = G.con(s), solas = todas.length === 1, cita = solas && !!(PA && PA.enCita(s, am)), nv = PA && PA.novia(s), gn = nv && s.gente[nv], despues = k => k === 'vestir' ? P.vestirla(am) : k === 'aJuego' ? P.aJuego() : P.platica();
    const pareja = ga && PA ? [
      solas && PA.libre(s, am) && ga.estado === 'amigas' && ga.nivel >= E.gente.pareja.cita && !PA.novia(s) ? U.accion('corazon', T('p_cita'), '', () => P.hace(PA.cita(A.s, am), () => P.platica()), { k: 'pCita' }) : null,
      solas && PA.es(am) && ga.estado === 'saliendo' ? U.accion('corazon', T('p_pedir'), '', () => P.hace(PA.pedir(A.s, am), () => P.platica()), { k: 'pPedir', no: ga.pidio === s.dia }) : null,
      gn && todas.includes(nv) ? U.accion('corazon', T('p_besito'), '', () => P.hace(PA.besito(A.s)), { k: 'pBesito' }) : null,
      // (parte 5) cariñitos: abrazo, algo bonito y de la mano, en una hoja para que la barra no crezca
      U.accion('abrazo', T('p_carinitos'), '', P.carinitos, { k: 'carinitos' }),
      P.botonMudarse(s),
    ].filter(Boolean) : [];
    // después del pastel de cumpleaños: regalarle un look armado por ella (una vez al año)
    const F = BB.FAMILIA, fa = s.familia || {}, regaloDe = F && todas.find(q => fa.pastel && fa.pastel[q] === F.anio(s) && !(fa.regalo && fa.regalo[q] === F.anio(s)));
    const EV = { salon: 'consentirse', cafe: 'leer', probador: 'probarse', parque: 'pasear' }, nom = k => T(k === 'evento' ? 'act_evento_' + id : 'act_' + k);
    const acts = am ? G.lista(s) : [], icoDe = k => k === 'evento' ? EV[id] : ICO[k] || (BB.ICONOS['sal_' + k] ? 'sal_' + k : k), hazla = k => P.salida(k, nom(k), icoDe(k), () => despues(k));
    // (parte 7) con muchas citas, un solo botón «Hacer algo juntas» abre la hoja
    const juntas = am ? (acts.length > 4 ? [U.accion('juntas', T('g_juntas'), '', () => P.hojaJuntas(icoDe, hazla), { k: 'juntas' })] : acts.map(k => U.accion(icoDe(k), nom(k), T('horas', { n: P.horasDe(k) }), () => hazla(k), { k: 'sal' + k })))
      .concat(regaloDe ? [U.accion('ropa', T('g_regalo_look'), '', () => P.hace(F.regalo(A.s, regaloDe), () => P.vestirla(regaloDe)), { k: 'regaloLook' })] : [])
      .concat(id === 'probador' && am !== 'mentora' ? [U.accion('ropa', T('g_vestirla', { nombre: BB.GENTE.nombre(am) }), '', () => P.vestirla(am), { k: 'vestirla' })] : []).concat(pareja)
      : [];
    // invitar a alguien (una por una, hasta 3); con Ilona en su evento, no
    if (G.cuenta(s) < E.gente.grupoMax && am !== 'mentora') juntas.push(U.accion('invitar', T('g_invitar'), '', P.invitar, { k: 'invitar' }));
    // con muchas cosas (las de cita), la barra baja a dos renglones para que nada se corte a media palabra
    // (parte 8) con muchas cosas para hacer sola, 3 a la vista y las demás en «Más»; con alguien, las de sola van todas en «Más»
    const sol = QUE[id] || [], directas = am ? [] : sol.length > 4 ? sol.slice(0, 3) : sol, resto = sol.filter(k => !directas.includes(k));
    const masB = resto.length ? [U.accion('mas', T('b_mas_aqui'), '', () => U.hoja(T('z_mas_aqui'), () => el('div', 'acciones', resto.map(k => { const q = boton('', () => { U.cierraHoja(); hazlo(k); }, 'bt grandota', { k: 'a' + k, no: !P.puedeHacer(x => L.actividad(x, k)) }); q.append(U.icono(k, 3), el('span', 'crece', el('b', '', T('act_' + k)), el('small', '', T('horas', { n: E.actividades[k].horas })))); return q; }))), { k: 'amas' })] : [];
    const b = U.barraAcc(directas.map(ac).concat(masB), juntas.concat(extra)); if (b.children.length > 5) b.classList.add('dos'); return b;
  }
  // (parte 6) pedirle a su novia que vivan juntas: aparece cuando ya pasó un tiempo de novias
  P.botonMudarse = s => { const PA = BB.PAREJA, nv = PA && PA.novia(s), g = nv && s.gente[nv]; if (!g || g.vive || !BB.GENTE.con(s).includes(nv)) return null;
    // antes de tiempo: apagado y con los días que faltan, para que sepa cuándo
    const falta = E.gente.pareja.mudanza.dias - (s.dia - g.desde);
    if (falta > 0) return U.accion('casa', T('p_mudarse'), T(falta === 1 ? 'p_mudarse_falta1' : 'p_mudarse_faltan', { n: falta }), () => {}, { k: 'pMudarse', no: true });
    return U.accion('casa', T('p_mudarse'), '', () => P.hace(PA.mudarse(A.s), () => P.platica()), { k: 'pMudarse', no: g.pidioMudanza === s.dia }); };
  P.extrasCasa = s => [P.botonMudarse(s)].filter(Boolean);
  // los cariñitos con cada una que está con ella; su reacción sale como aviso, en su voz
  const reacciona = (id, r) => U.aviso(T('p_reacciona', { nombre: BB.GENTE.nombre(id), dice: r.dice[BB.I.cual()] }));
  P.carinitos = () => U.hoja(T('p_carinitos'), () => {
    const s = A.s, G = BB.GENTE, PA = BB.PAREJA, hoy = s.dia;
    const ac = G.acompana(s), filas = G.con(s).concat(ac ? [ac] : []).map(id => el('div', 'linea carinito', el('span', 'crece', el('b', '', G.nombre(id))), el('div', 'fila',
      boton(T('p_abrazo'), () => { U.cierraHoja(); P.hace(G.abrazo(A.s, id), r => reacciona(id, r)); }, 'bt', { k: 'abrazo' + id }),
      boton(T('p_piropo'), () => U.hoja(T('p_piropo_t', { nombre: G.nombre(id) }), () => el('div', 'acciones', G.PIROPOS.map(q => boton(T('p_piropo_' + q), () => { U.cierraHoja(); P.hace(G.piropo(A.s, id, q), r => U.aviso(T('p_reacciona', { nombre: T('p_tu'), dice: r.digo[BB.I.cual()] }) + ' ' + T('p_reacciona', { nombre: G.nombre(id), dice: r.dice[BB.I.cual()] }))); }, 'bt grandota', { k: 'piropo' + q })))), 'bt', { k: 'piropo' + id, no: G.estado(s, id).piropo === hoy }))));
    const m = PA && G.con(s).find(k => PA.enCita(s, k)), mano = m && (s.gente[m].estado === 'novias' || s.gente[m].salio === hoy) && PA.manos(s) !== m ? boton(T('p_mano', { nombre: G.nombre(m) }), () => { U.cierraHoja(); P.hace(PA.mano(A.s)); }, 'bt fuerte ancho', { k: 'pMano' }) : null;
    // (parte 7) momentitos con ella: cada uno una vez al día
    const gm = m && s.gente[m], mom = gm && PA.momento ? [el('h3', 'momentitos', T('p_momentitos', { nombre: G.nombre(m) })), el('div', 'fila envuelve momentitos', PA.MOMENTOS.map(k => boton(T('p_m_' + k), () => { U.cierraHoja(); P.hace(PA.momento(A.s, m, k), r => reacciona(m, r)); }, 'bt', { k: 'm' + k })))] : [];
    return el('div', 'acciones', filas, mano, ...mom);
  });
  // quién vino con su pareja y lo que le dice al verla
  function acompanaNota(s) {
    const G = BB.GENTE, ac = G.acompana && G.acompana(s), sal = ac && G.saludo(s); if (!ac) return null;
    return el('p', 'acompana-nota', (s.acompana.de === 'mama' ? T('g_acompana_mama', { nombre: G.nombre(ac) }) : T('g_acompana', { nombre: G.nombre(ac), de: G.nombre(s.acompana.de) })) + (sal ? ' ' + T('p_reacciona', { nombre: G.nombre(ac), dice: sal[BB.I.cual()] }) : ''));
  }
  P.acompanaNota = acompanaNota;
  function lugar(s, noche) {
    // el besito: con su novia, ese día, las dos cerquita y un corazón arriba
    // con quién está (hasta 3) y dónde va cada una; con el besito, ella y su novia juntitas (26 px) y las demás a los lados
    const con = BB.GENTE.con(s), nv = BB.PAREJA && BB.PAREJA.novia(s), bz = !!(nv && con.includes(nv) && s.gente[nv].beso === s.dia), mn = BB.PAREJA && BB.PAREJA.manos ? BB.PAREJA.manos(s) : null;
    // (parte 5) de la mano: también juntitas, con quien sale o su novia a su lado
    const junto = bz ? nv : mn, orden = junto ? [junto, ...con.filter(k => k !== junto)] : con, n = orden.length;
    // (parte 5) la novia de una que vino con ella: va al final, junto a su pareja
    const ac = BB.GENTE.acompana ? BB.GENTE.acompana(s) : null, n2 = n + (ac ? 1 : 0);
    // (novia sin límites) con su novia y 3 amigas (o más) van más juntitas, repartidas a lo ancho
    const reparte = (k, a, b) => Array.from({ length: k }, (_, i) => Math.round(a + (b - a) * i / Math.max(1, k - 1)));
    const X = junto ? [[24, 50], [12, 38, 88], [-20, 6, 50, 92]][n2 - 1] || [-26, 0, ...reparte(n2 - 1, 34, 100)] : [[40], [18, 62], [12, 50, 88], [-20, 18, 56, 94]][n2] || reparte(n2 + 1, -26, 100);
    const id = s.lugar, esc = BB.CIUDAD ? U.escena2(LW, LH, e => {
      const sombra = id === 'parque' ? '#8fb894' : '#c9a98f', r = [U.escena('lugar' + id + noche, () => BB.CIUDAD.lugar(id, { noche }), e)], pl = (v, i) => id === 'playa' ? BB.CIUDAD.dePlaya(v, i) : v, look = g => { if (id === 'playa') g.dataset.look = 'playa'; return g; }, f = look(U.figura({ ...pl(L.vista(s), 0), colorSombra: sombra }, e)); f.style.left = (X[0] + U.CORTE[0]) * e + 'px'; f.style.top = (179 - BB.ELLA.SUELO) * e + 'px'; r.push(f);
      orden.forEach((k, i) => { const g = look(U.figura({ ...pl(BB.GENTE.vista(s, k), i + 1), colorSombra: sombra }, e)); g.style.left = (X[i + 1] + U.CORTE[0]) * e + 'px'; g.style.top = f.style.top; g.dataset.k = 'amiga' + (i ? i + 1 : ''); g.dataset.quien = k; g.setAttribute('aria-label', BB.GENTE.nombre(k)); r.push(g); });
      if (ac) { const g = look(U.figura({ ...pl(BB.GENTE.vista(s, ac), n + 1), colorSombra: sombra }, e)); g.style.left = (X[n + 1] + U.CORTE[0]) * e + 'px'; g.style.top = f.style.top; g.dataset.k = 'acompana'; g.dataset.quien = ac; g.setAttribute('aria-label', BB.GENTE.nombre(ac)); r.push(g); }
      // de la mano: un corazoncito entre las dos, a la altura de las manos
      if (mn) { const c = U.icono('corazon', e * .6); c.classList.add('corazon', 'mano'); c.dataset.k = 'mano'; c.setAttribute('aria-hidden', 'true'); c.style.left = ((X[0] + X[1]) / 2 + U.CORTE[0] + 23) * e + 'px'; c.style.top = (179 - BB.ELLA.SUELO + BB.ELLA.H * .5) * e + 'px'; r.push(c); }
      // después de un abrazo, un corazoncito sobre ella
      [...orden, ...(ac ? [ac] : [])].forEach((k, i) => { const gk = BB.GENTE.estado(s, k); if (gk && gk.abrazo === s.dia) { const c = U.icono('corazon', e * .7); c.classList.add('corazon', 'abrazo'); c.dataset.k = 'abrazado' + k; c.setAttribute('aria-hidden', 'true'); c.style.left = (X[i + 1] + U.CORTE[0] + 23) * e + 'px'; c.style.top = 14 * e + 'px'; r.push(c); } });
      if (bz) { const c = U.icono('corazon', e); c.classList.add('corazon'); c.dataset.k = 'corazon'; c.setAttribute('aria-hidden', 'true'); c.style.left = ((X[0] + X[1]) / 2 + 1 + U.CORTE[0] + 21) * e + 'px'; c.style.top = 24 * e + 'px'; r.push(c); }
      if (BB.FAMILIA && BB.FAMILIA.fiestaAqui(s)) { const c = U.icono('pastel', e * 3), cx = n > 1 ? (X[1] + X[2]) / 2 + 41 : LW / 2; c.classList.add('corazon'); c.dataset.k = 'pastel'; c.setAttribute('aria-hidden', 'true'); c.style.left = (cx - 13.5) * e + 'px'; c.style.top = (LH - 26) * e + 'px'; r.push(c); }
      for (const z0 of BB.CIUDAD.toca(id)) { const z = z0.k === 'ella' && n ? { ...z0, x: z0.x - (40 - X[0]) } : z0; r.push(U.toca(z, e, LW, LH, { ico: TOCA[z.k][0], nombre: z.k === 'ella' ? T('z_ella', { nombre: s.nombre }) : T('z_' + z.k), fn: TOCA[z.k][1], cls: z.k === 'ella' ? 'sobre-ella' : '' })); }
      return r;
    }) : cargando(320, 368);
    P.abrePlatica();
    return el('div', 'hoja cuadro', barra(s, id), esc, acompanaNota(s), el('div', 'fila nav', el('b', 'crece', T('l_' + id)), botonI('mapa', T('ver_mapa_c'), () => { ui.mapa = true; A.dibuja(true); }, 'bt', { nombre: T('ver_mapa'), k: 'vermapa' }), botonI('casa', T('ir_casa_c'), () => P.viaja('casa'), 'bt', { nombre: T('ir_casa'), k: 'ircasa' })));
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
