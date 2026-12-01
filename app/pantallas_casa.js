/* Su casa: la escena que se toca, la barra de acciones del cuarto, deslizar entre cuartos y el modo Decorar. */
(function (root) {
  'use strict';
  const BB = root.BB, { T, N } = BB.I, U = BB.UI, { el, boton, botonI } = U, E = BB.ECO, L = BB.L, P = BB.P, A = BB.app, ui = A.ui;
  const W = 160, H = 192, CRECE = 1.6;
  // en pantallas altas el cuarto crece: las filas de más se reparten entre pared (arriba) y piso (abajo)
  const reparte = hh => { const x = Math.max(0, hh - H), ar = Math.round(x * .5); return { arriba: ar, abajo: x - ar }; };
  const sucio = s => { const v = s.casa.suciedad; return v > 70 ? 3 : v > 45 ? 2 : v > 20 ? 1 : 0; };
  const datos = s => ({ vista: ui.vista, tipo: 'estudio', pared: s.casa.pared, piso: s.casa.piso, ventana: s.casa.ventana, muebles: s.casa.muebles, pos: s.casa.pos, suciedad: Math.floor(s.casa.suciedad / 5) * 5 });

  /* ---------- lo que hace en casa ---------- */
  function haz(k) {
    const s = A.s;
    if (k === 'dormir') return duerme();
    if (k === 'salir') { if (s.lugar !== 'casa') { P.viaja('casa'); return; } A.tab('ciudad'); return; }
    if (k === 'mas') return U.hoja(T('z_mas'), () => opcionesDe(['dormir', 'siesta', 'descansar', 'cocinar', 'hornearSola', 'serie', 'yoga', 'diario', 'banarse', 'skincare', 'limpiar', 'salir']));
    P.actua(T('act_' + k), k, q => L.actividad(q, k));
  }
  const sub = (k, s) => ({ dormir: () => T('b_dormir_d'), limpiar: () => T('b_sucia_' + sucio(s)), salir: () => T('b_salir_d'), mas: () => '' }[k]?.() ?? T('horas', { n: E.actividades[k].horas }));
  const puede = (k, s) => s.lugar === 'casa' && (['dormir', 'salir', 'mas'].includes(k) || P.puedeHacer(q => L.actividad(q, k)));
  // botones grandes con iconito, para las hojas
  const opcionesDe = l => el('div', 'acciones', l.map(k => { const s = A.s, b = boton('', () => { U.cierraHoja(); haz(k); }, 'bt grandota', { k: 'a' + k, no: !puede(k, s) }); b.append(U.icono(k === 'mas' ? 'mas' : k, 3), el('span', 'crece', el('b', '', T('act_' + k)), el('small', '', sub(k, s)))); return b; }));
  // (parte 8) cada cuarto con 4 botones como mucho (con «Invitar»), para que la barra no brinque a 320 px
  const BARRA = { cuarto: ['dormir', 'siesta', 'descansar', 'limpiar'], sala: ['descansar', 'serie', 'limpiar'], comedor: ['cocinar', 'diario', 'limpiar'], vestidor: ['yoga', 'limpiar'], cocina: ['cocinar', 'hornearSola', 'limpiar'], entrada: ['salir', 'limpiar'], bano: ['banarse', 'skincare', 'limpiar'] };
  // (parte 6 y 7) la hoja «Hacer algo juntas»: todas las cosas que pueden hacer, en botones grandes (en casa y en la ciudad)
  P.horasDe = k => k === 'excursion' ? E.gente.pareja.excursion.horas : E.gente.salidaHoras;
  P.hojaJuntas = (ico, hazla) => U.hoja(T('g_juntas'), () => { const G = BB.GENTE, s = A.s; return el('div', 'acciones', G.lista(s).map(k => { const b = boton('', () => { U.cierraHoja(); hazla(k); }, 'bt grandota', { k: 'sal' + k }); b.append(U.icono(ico(k), 3), el('span', 'crece', el('b', '', T('act_' + k)), el('small', '', T('horas', { n: P.horasDe(k) })))); return b; })); });
  function barra(s) {
    if (s.lugar !== 'casa') return U.barraAcc(U.accion('casa', T('ir_casa'), T('aqui') + ': ' + T('l_' + s.lugar), () => P.viaja('casa'), { k: 'avolver', cls: 'larga fuerte' }));
    // (parte 6) con invitadas (o mamá de visita): lo que pueden hacer juntas; con muchas cosas (con su novia), en una hoja
    const G = BB.GENTE, PA = BB.PAREJA; if (BB.FAMILIA) BB.FAMILIA.recibe(s); const c = G.con(s), am = s.conQuien, acts = c.length ? G.lista(s) : [];
    const ico = k => BB.ICONOS['sal_' + k] ? 'sal_' + k : k, hazla = k => P.salida(k, T('act_' + k), ico(k), () => P.platica());
    const hoja = () => P.hojaJuntas(ico, hazla);
    const nv = PA && PA.novia(s), gn = nv && s.gente[nv];
    const visita = (acts.length > 4 ? [U.accion('juntas', T('g_juntas'), '', hoja, { k: 'juntas' })] : acts.map(k => U.accion(ico(k), T('act_' + k), T('horas', { n: P.horasDe(k) }), () => hazla(k), { k: 'sal' + k })))
      .concat(gn && c.includes(nv) && gn.salio === s.dia ? [U.accion('corazon', T('p_besito'), '', () => P.hace(PA.besito(A.s)), { k: 'pBesito' })] : [])
      .concat(P.extrasCasa ? P.extrasCasa(s) : [])
      .concat(c.length ? [U.accion('abrazo', T('p_carinitos'), '', P.carinitos, { k: 'carinitos' })] : [])
      .concat((s.hora < E.gente.casaHasta || (nv && !c.includes(nv))) && G.cuenta(s) < E.gente.grupoMax && ui.vista !== 'cuarto' ? [U.accion('invitar', T('g_invitar_corto'), '', P.invitar, { k: 'invitar', nombre: T('g_invitar') })] : []);
    const b = U.barraAcc(visita.concat((BARRA[ui.vista] || ['limpiar']).map(k => U.accion(k, T('b_' + k), sub(k, s), () => haz(k), { k: 'a' + k, no: !puede(k, s), cls: k === 'dormir' && s.hora >= 21 ? 'fuerte' : '' }))));
    if (b.children.length > 5) b.classList.add('dos'); return b; // con mamá de visita, dos renglones para que nada se corte
  }

  /* ---------- la escena ---------- */
  const TOCA = {
    cama: ['dormir', () => U.hoja(T('z_cama'), () => opcionesDe(['dormir', 'siesta', 'descansar']))],
    cocina: ['cocinar', () => haz('cocinar')],
    regadera: ['banarse', () => U.hoja(T('z_regadera'), () => opcionesDe(['banarse', 'skincare']))],
    laptop: ['serie', () => haz('serie')], tiradero: ['limpiar', () => haz('limpiar')], puerta: ['salir', () => haz('salir')], ella: ['ropa', () => verla()],
  };
  const verla = P.verla = () => { ui.ella = 'ropa'; A.tab('ella'); };
  const cosa = (k, s) => k === 'ella' ? T('z_ella', { nombre: s.nombre }) : T('z_' + k);
  function escena(s) {
    const noche = L.esNoche(s), o = datos(s), aqui = s.lugar === 'casa', entra = ui.desliza; ui.desliza = 0;
    const pinta = (e, hh) => {
      const c = { ...o, noche, ella: aqui, sinElla: true, ...reparte(hh) }, ar = c.arriba, r = [U.escena('casa' + JSON.stringify(c), () => BB.DEPA.casa(c), e)];
      if (aqui) {
        const f = U.figura({ ...L.vista(s), sinSombra: true }, e, noche); f.style.left = (50 + (BB.DEPA.DX[o.vista] || 0) + U.CORTE[0]) * e + 'px'; f.style.top = (ar + 183 - BB.ELLA.SUELO) * e + 'px'; r.push(f);
        // (parte 6) sus invitadas (o mamá de visita) a su lado; con 3, más juntitas para que quepan
        const G = BB.GENTE, ac = G.acompana(s), quienes = G.con(s).concat(ac ? [ac] : []), X = quienes.length >= 4 ? [74, 26, 2, 98] : quienes.length >= 3 ? [82, 18, -14] : [88, 12]; // (novia sin límites) con 4, todas juntitas
        quienes.slice(0, 4).forEach((id, i) => { const m = U.figura({ ...G.vista(s, id), sinSombra: true }, e, noche); m.style.left = (X[i] + (BB.DEPA.DX[o.vista] || 0) + U.CORTE[0]) * e + 'px'; m.style.top = f.style.top; m.dataset.k = id === 'mama' ? 'mama' : id === ac ? 'acompana' : 'invitada' + (i ? i + 1 : ''); m.dataset.quien = id; m.setAttribute('aria-label', G.nombre(id)); r.push(m);
          // después de un abrazo, un corazoncito sobre ella (también mamá y Margit)
          const gk = G.estado(s, id); if (gk && gk.abrazo === s.dia) { const c = U.icono('corazon', e * .7); c.classList.add('corazon', 'abrazo'); c.dataset.k = 'abrazado' + id; c.setAttribute('aria-hidden', 'true'); c.style.left = (X[i] + (BB.DEPA.DX[o.vista] || 0) + U.CORTE[0] + 23) * e + 'px'; c.style.top = (ar + 18) * e + 'px'; r.push(c); } });
        for (const z of BB.DEPA.toca({ ...o, ella: true }).map(z => ({ ...z, y: z.y + ar }))) r.push(U.toca(z, e, W, hh, { ico: TOCA[z.k][0], nombre: cosa(z.k, s), fn: TOCA[z.k][1], cls: z.k === 'ella' ? 'sobre-ella' : '' }));
      }
      return r;
    };
    return BB.DEPA ? U.escena2(W, H, pinta, { pasa, entra, crece: CRECE }) : P.con('depa', 320, 384, () => { setTimeout(() => A.dibuja()); return el('div', 'hueco'); });
  }
  // cambiar de cuarto: al final vuelve a empezar
  const pasa = P.pasaCuarto = d => { const l = Object.keys(BB.VISTAS), i = (l.indexOf(ui.vista) + d + l.length) % l.length; ui.vista = l[i]; ui.desliza = d; ui.decoSel = null; A.dibuja(); };
  // linea: lo que va debajo del nombre (si no hay, los puntitos); mas: botones; al final la flecha siguiente
  function cuartos(nombre, linea, ...mas) {
    const l = Object.keys(BB.VISTAS), i = l.indexOf(ui.vista), n = N(BB.VISTAS[ui.vista]), c = el('div', 'cuarto-nom crece', el('b', '', nombre || n), linea ? el('small', '', linea) : el('span', 'puntos', l.map((k, j) => el('i', j === i ? 'on' : '')))); c.setAttribute('role', 'status'); c.setAttribute('aria-label', T('cuarto_n', { cuarto: n, n: i + 1, t: l.length }));
    return el('div', 'fila nav', boton(U.icono('flechaI', 3), () => pasa(-1), 'redondo', { nombre: T('cuarto_antes'), k: 'antes' }), c, boton(U.icono('flechaD', 3), () => pasa(1), 'redondo', { nombre: T('cuarto_sig'), k: 'sig' }), ...mas);
  }
  P.casa = () => {
    const s = A.s;
    if (ui.decorar) return decorar(s);
    return el('div', 'hoja cuadro', barra(s), escena(s), P.acompanaNota ? P.acompanaNota(s) : null, cuartos(null, null, botonI('decorar', T('deco_boton'), () => { ui.decorar = true; ui.decoSel = null; A.dibuja(true); }, 'bt', { k: 'decorar' })));
  };

  /* ---------- decorar: todos los muebles, todas las paredes y todos los pisos ---------- */
  function decorar(s) {
    const o = { ...datos(s), suciedad: 0, noche: false }, tab = ui.decoTab, acc = (k, t) => U.accion(k, T(t), '', () => { ui.decoTab = k; A.dibuja(); }, { on: tab === k, k: 'd' + k });
    const cab = U.barraAcc(acc('muebles', 'deco_muebles'), acc('pared', 'deco_pared'), acc('piso', 'deco_piso'), acc('ventana', 'deco_ventana'), acc('estilos', 'deco_estilos'), U.accion('listo', T('ok'), '', () => { ui.decorar = false; ui.decoSel = null; A.dibuja(true); }, { k: 'dlisto', cls: 'fuerte listo', nombre: T('ok') }));
    const ent = ui.desliza; ui.desliza = 0;
    const cuadro = BB.DEPA ? U.escena2(W, H, (e, hh) => { const c = { ...o, ...reparte(hh) }; return [U.escena('casa' + JSON.stringify(c), () => BB.DEPA.casa(c), e), ...(tab === 'muebles' ? BB.DEPA.movibles(c).map(k => agarra(k, c, e, s, hh)) : [])]; }, { entra: ent, crece: CRECE }) : P.con('depa', 320, 384, () => { setTimeout(() => A.dibuja()); return el('div', 'hueco'); });
    return el('div', 'hoja cuadro decorando', cab, cuadro, ...(tab === 'muebles' ? charola(s, o) : tab === 'estilos' ? estilos(s) : pinturas(s, tab)));
  }
  const nombreDe = (k, s) => s.casa.muebles[k] ? N(BB.MUEBLES[s.casa.muebles[k]]) : N(BB.LUGARES_MUEBLE[k]);
  const suPos = (s, k) => s.casa.pos[k] || [0, 0];
  // un mueble que se agarra: se arrastra con el dedo, o se mueve con las flechas del teclado
  // o trae arriba (las filas de más de pared): la pieza se dibuja y se toca esas filas más abajo
  function agarra(k, o, e, s, hh) {
    const q = BB.DEPA.pieza(k, o), ar = o.arriba, b = U.toca({ ...q, y: q.y + ar, k: 'm' + k }, e, W, hh, { nombre: T('deco_mover', { cosa: nombreDe(k, s) }), fn: () => { if (ui.decoSel !== k) { ui.decoSel = k; A.dibuja(); } }, cls: 'agarra' + (ui.decoSel === k ? ' on' : '') }), a = BB.ACOMODO[k];
    b.dataset.k = 'mv' + k; let id = null, x0, y0, p0, flota = null, mov = false, fin = null;
    const corta = (v, r) => Math.max(r[0], Math.min(r[1], v));
    b.addEventListener('pointerdown', ev => { if (!ev.isPrimary || U.ocupada) return; id = ev.pointerId; x0 = ev.clientX; y0 = ev.clientY; p0 = suPos(s, k); mov = false; fin = p0; try { b.setPointerCapture(id); } catch (x) { /* ya se fue el dedo */ } });
    b.addEventListener('pointermove', ev => {
      if (ev.pointerId !== id) return; const dx = (ev.clientX - x0) / e, dy = (ev.clientY - y0) / e;
      if (!mov) { if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return; mov = true; const caja = b.parentElement, fondo = caja.querySelector('canvas.px'), sin = BB.DEPA.casa({ ...o, sin: k }); sin.alCanvas(fondo); flota = U.lienzo(q.capa, e); flota.classList.add('cosa', 'flota'); flota.style.left = q.x * e + 'px'; flota.style.top = (q.y + ar) * e + 'px'; fondo.after(flota); caja.classList.add('moviendo'); }
      fin = [corta(Math.round(p0[0] + dx), a.x), corta(Math.round(p0[1] + dy), a.y)]; const tx = (fin[0] - p0[0]) * e, ty = (fin[1] - p0[1]) * e; flota.style.transform = b.style.transform = `translate(${tx}px,${ty}px)`;
    });
    const suelta = ev => { if (ev.pointerId !== id) return; id = null; if (!mov) return; ui.decoSel = k; U.olvida('casa' + JSON.stringify(o)); P.hace(L.acomodar(s, k, fin[0], fin[1])); };
    b.addEventListener('pointerup', suelta); b.addEventListener('pointercancel', suelta);
    b.addEventListener('keydown', ev => { const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] }[ev.key]; if (!d) return; ev.preventDefault(); const p = suPos(s, k); ui.decoSel = k; P.hace(L.acomodar(s, k, p[0] + d[0], p[1] + d[1])); });
    return b;
  }
  // la charola: todos los muebles de este cuarto; tocar uno lo pone (o lo guarda si ya estaba)
  const LUGARES = () => Object.keys(BB.LUGARES_MUEBLE);
  function charola(s, o) {
    const k = ui.decoSel, mov = BB.DEPA ? BB.DEPA.movibles(o) : [], sel = mov.includes(k) ? k : null, lug = LUGARES();
    const ids = Object.keys(BB.MUEBLES).filter(id => [ui.vista, 'todas'].includes(BB.MUEBLES[id].vista)).sort((a, b) => lug.indexOf(BB.MUEBLES[a].lugar) - lug.indexOf(BB.MUEBLES[b].lugar));
    const nav = sel ? cuartos(nombreDe(sel, s), s.casa.muebles[sel] ? null : T('deco_base'), suPos(s, sel).some(v => v) ? botonI('regresar', T('deco_lugar'), () => P.hace(L.acomodar(s, sel, 0, 0)), 'bt chico', { k: 'dlugar' }) : null, s.casa.muebles[sel] ? botonI('quitar', T('deco_guardar'), () => { const id = s.casa.muebles[sel]; ui.decoSel = null; P.hace(L.ponerMueble(s, id)); }, 'bt chico', { k: 'dguardar' }) : null) : cuartos(null, T(ids.length ? 'deco_hint' : 'deco_nada'));
    const tira = el('div', 'charola', ids.map(id => { const m = BB.MUEBLES[id], on = s.casa.muebles[m.lugar] === id; return P.mosaico('mueble', id, '', { on, k: 'm' + id, sub: on ? '✓' : N(BB.LUGARES_MUEBLE[m.lugar]), fn: () => { ui.decoSel = on ? null : m.lugar; P.hace(L.ponerMueble(s, id)); } }); })); tira.dataset.sx = 'charola' + ui.vista;
    return [nav, tira];
  }
  // estilos de cuarto: los de este cuarto, cada uno con su miniatura; tocar uno pregunta y lo pone
  function estilos(s) {
    if (ui.vista === 'entrada') return fachadas(s);
    const E = BB.ESTILOS || {}, ids = Object.keys(E).filter(id => E[id].vista === ui.vista);
    const dib = id => P.con('depa', 80, 64, () => U.miniatura('estilo' + id, 160, 128, .5, () => BB.DEPA.casa({ tipo: 'estudio', ...E[id], noche: false }).recorte(0, 40, 160, 128)));
    const pon = id => U.confirma(T('estilo_seguro', { estilo: N(E[id]) }), T('estilo_poner'), () => P.hace(L.estilo(s, id)));
    const t = ids.length ? el('div', 'charola', ids.map(id => P.opcion(N(E[id]), dib(id), false, () => pon(id), 'est' + id))) : el('p', 'grande', T('estilo_ninguno'));
    if (ids.length) t.dataset.sx = 'estilos' + ui.vista;
    return [cuartos(null, ids.length ? T('estilo_n', { n: ids.length }) : null), t];
  }
  // en la entrada, los estilos son de la casa por fuera: cómo se ve en el mapa de la ciudad
  function fachadas(s) {
    const F = BB.FACHADAS, ahora = s.casa.fachada || 'depa';
    const dib = id => P.con('ciudad', 54, 76, () => U.miniatura('fachada' + id, 54, 76, 1, () => BB.CIUDAD.fachada(id)));
    const t = el('div', 'charola', Object.keys(F).map(id => P.opcion(N(F[id]), dib(id), ahora === id, () => P.hace(L.pintar(s, 'fachada', id)), 'fach' + id))); t.dataset.sx = 'fachadas';
    return [cuartos(null, T('fachada_n', { casa: N(F[ahora]) })), t];
  }
  function pinturas(s, que) {
    const c = s.casa, D = { pared: BB.PAREDES, piso: BB.PISOS, ventana: BB.VENTANAS }[que], ahora = c[que] || 'ciudad';
    const dib = id => P.con('depa', 60, 48, () => U.miniatura(que + id, 30, 24, 2, () => que === 'ventana' ? BB.DEPA.casa({ tipo: 'estudio', vista: 'cuarto', pared: 'gris', piso: 'claro', ventana: id, muebles: {} }).recorte(39, 36, 30, 24) : BB.DEPA.casa({ tipo: 'estudio', vista: 'cocina', pared: que === 'pared' ? id : 'gris', piso: que === 'piso' ? id : 'claro', muebles: {} }).recorte(62, que === 'pared' ? 84 : 142, 30, 24)));
    const t = el('div', 'charola', Object.keys(D).map(id => P.opcion(N(D[id]), dib(id), ahora === id, () => P.hace(L.pintar(s, que, id)), que + id))); t.dataset.sx = 'pint' + que;
    return [cuartos(null, N(D[ahora])), t];
  }

  /* ---------- dormir ---------- */
  function duerme() {
    const s = A.s; if (s.lugar !== 'casa') { U.aviso(T('e_en_casa')); return; }
    U.haciendo(T('act_dormir'), null, () => P.hace(L.dormir(s), r => U.aviso(T('du_buenos') + ' · ' + T('du_dia', { n: s.dia }) + (r.juntas ? ' · ' + T('du_juntas', { nombre: BB.GENTE.nombre(r.juntas) }) : ''))), 'dormir', 'noche', BB.animaDe ? BB.animaDe('dormir') : null);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
