/* El teléfono de ella y sus 5 apps: Mensajes, Calendario, Fotos (con su álbum de momentos), Notas y Ajustes. */
(function (root) {
  'use strict';
  const BB = root.BB, { T, N } = BB.I, U = BB.UI, { el, boton, botonI, nota, fila, chips } = U, L = BB.L, P = BB.P, A = BB.app, ui = A.ui;
  const APPS = ['mensajes', 'calendario', 'fotos', 'notas', 'ajustes'];
  P.telefono = () => {
    const s = A.s;
    if (ui.appTel) return el('div', 'hoja', fila(botonI('regresar', T('tab_telefono'), () => { ui.appTel = null; A.dibuja(true); }, 'bt', { k: 'volver' }), el('h1', 'crece', T('app_' + ui.appTel))), X[ui.appTel](s));
    const n = { mensajes: BB.TEL.sinLeer(s) };
    return el('div', 'hoja', el('div', 'telefono', APPS.map(k => { const b = boton('', () => { ui.appTel = k; if (k === 'mensajes') ui.hilo = null; A.dibuja(true); }, 'app', { k: 'app' + k }); b.append(el('span', 'ico', U.icono(k, 4)), el('span', '', T('app_' + k))); if (n[k]) b.append(el('em', '', String(n[k]))); return b; })));
  };
  const linea = (izq, der, cls) => el('div', 'linea ' + (cls || ''), el('span', 'crece', izq), der);
  // las fechas especiales que vienen (con el calendario de verdad)
  function proximas(hoy, cuantas) {
    const l = []; for (let i = 0; i < 370 && l.length < cuantas; i++) { const d = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + i); for (const f of BB.FECHAS) if (f.mes === d.getMonth() + 1 && f.dia === d.getDate()) l.push({ d, f, i }); }
    return l;
  }
  P.proximas = proximas;
  const X = {
    mensajes(s) { return P.mensajes(s); },
    calendario(s) {
      const hoy = new Date(), fecha = d => d.toLocaleDateString(BB.I.cual(), { day: 'numeric', month: 'short' });
      return [nota(T('cal_como')), proximas(hoy, 8).map(({ d, f, i }) => el('div', 'linea' + (i === 0 ? ' hoy' : ''), el('b', 'fecha', fecha(d)), el('span', 'crece', el('div', '', N(f)), el('small', '', i === 0 ? T('cal_hoy') : i === 1 ? T('cal_manana') : T('cal_faltan', { n: i }))))),
        BB.FAMILIA ? [el('h3', '', T('cal_cumples')), BB.FAMILIA.proximos(s, 5).map(({ id, faltan }) => el('div', 'linea cumple' + (faltan === 0 ? ' hoy' : ''), U.icono('pastel', 2), el('span', 'crece', el('div', '', id === 'ella' ? T('cal_tu_cumple') : BB.GENTE.nombre(id)), el('small', '', faltan === 0 ? T('cal_hoy') : faltan === 1 ? T('cal_manana') : T('cal_faltan', { n: faltan })))))] : []];
    },
    fotos(s) {
      // (parte 7) con novia, una pestaña «Nosotras»: días juntas, citas, aniversarios, sus fotos y recuerdos juntas
      const PA = BB.PAREJA, nv = PA && PA.novia(s), gn = nv && s.gente[nv]; if (ui.fotos === 'nosotras' && !gn) ui.fotos = 'fotos';
      const recuerdo = a => linea([T(a.k === 'visita' ? 'al_visita_' + a.lugar : 'al_' + a.k), el('small', '', T('dia', { n: a.dia }) + ' · ' + BB.I.hora(a.hora))], U.icono(a.k === 'visita' ? 'mapa' : a.k, 2));
      const polas = l => el('div', 'album', l.map(f => { const b = boton('', () => verFoto(f), 'polaroid', { nombre: T('dia', { n: f.dia }) }); b.append(P.con('depa', 128, 170, () => polaroid(f, 1)), el('small', '', T('dia', { n: f.dia }))); return b; }));
      const tabs = chips(['fotos', 'momentos', ...(gn ? ['nosotras'] : [])].map(k => P.chip(T('fo_' + k), ui.fotos === k, () => { ui.fotos = k; A.dibuja(); }, 'fo' + k)));
      if (ui.fotos === 'nosotras') { const z = BB.ECO.gente.pareja, d = Math.max(0, s.dia - (gn.desde || s.dia)), fo = s.fotos.filter(f => f.quien === nv), al = s.album.filter(a => a.quien === nv || (a.con || []).includes(nv));
        return [tabs, el('p', 'grande', BB.GENTE.nombre(nv) + ' 💗'), el('p', 'nos-datos', [T('fo_nos_dias', { n: d }), T('fo_nos_citas', { n: gn.citas || 0 }), T('fo_nos_aniv', { n: Math.floor(d / z.aniversario) })].join(' · ')),
          fo.length || al.length ? [fo.length ? [el('h3', '', T('fo_nos_fotos')), polas(fo)] : [], al.length ? [el('h3', '', T('fo_nos_recuerdos')), al.map(recuerdo)] : []] : nota(T('fo_nos_vacio'))]; }
      if (ui.fotos === 'momentos') return [tabs, el('p', 'grande', T('al_momentos', { n: s.momentos })), s.album.length ? s.album.map(a => linea([T(a.k === 'visita' ? 'al_visita_' + a.lugar : 'al_' + a.k), el('small', '', T('dia', { n: a.dia }) + ' · ' + BB.I.hora(a.hora))], U.icono(a.k === 'visita' ? 'mapa' : a.k, 2))) : nota(T('al_vacio'))];
      return [tabs, botonI('fotos', T('fo_tomar'), () => P.hace(L.foto(s), r => setTimeout(() => verFoto(r.foto))), 'bt fuerte ancho', { k: 'foto' }), s.fotos.length ? el('div', 'album', s.fotos.map(f => { const b = boton('', () => verFoto(f), 'polaroid', { nombre: T('dia', { n: f.dia }) }); b.append(P.con('depa', 128, 170, () => polaroid(f, 1)), el('small', '', T('dia', { n: f.dia }))); return b; })) : nota(T('fo_vacio'))];
    },
    notas(s) {
      const abre = n => { const t = el('textarea', 'texto'); t.rows = 8; t.maxLength = 2000; t.value = n ? n.texto : ''; t.placeholder = T('no_escribe'); t.setAttribute('aria-label', T('app_notas')); const v = U.ventana(T('app_notas'), t, fila(n ? boton(T('borrar'), () => { v.cerrar(); s.notas = s.notas.filter(x => x !== n); A.cambio(); }) : null, boton(T('guardar'), () => { v.cerrar(); if (t.value.trim()) P.hace(L.nota(s, t.value.trim(), n && n.n)); }, 'bt fuerte crece')), { opciones: 1 }); };
      return [botonI('notas', T('no_nueva'), () => abre(null), 'bt fuerte ancho'), s.notas.length ? s.notas.map(n => { const b = boton('', () => abre(n), 'nota-diario'); b.append(el('small', '', T('dia', { n: n.dia })), el('span', '', n.texto.slice(0, 140))); return b; }) : nota(T('no_vacio'))];
    },
    ajustes(s) {
      const a = s.ajustes, opc = (t, l, act, fn, d) => [el('h3', '', t), chips(l.map(([v, n]) => P.chip(n, v === act, () => { fn(v); A.cambio(); }, t + v))), d ? nota(d) : null];
      return [opc(T('aj_idioma'), [['es', T('idioma_es')], ['en', T('idioma_en')]], BB.I.cual(), v => A.idioma(v)), el('h3', '', T('aj_tema')), el('div', 'chips', BB.TEMA.TEMAS.map(k => boton([U.icono(k, 2), el('span', '', T('aj_tema_' + k))], () => { a.tema = k; BB.TEMA.pon(k); A.cambio(); }, 'chip ci', { on: a.tema === k, k: 'tema' + k }))), nota(T('aj_tema_d')), opc(T('aj_letra'), [0, 1, 2].map(i => [i, T('aj_letra_' + i)]), a.letra, v => { a.letra = v; A.letra(); }), opc(T('aj_ausente'), [['auto', T('aj_auto')], ['pausa', T('aj_pausa')]], a.ausente, v => { a.ausente = v; }, T('aj_auto_d')), opc(T('aj_anim'), [[true, T('aj_anim_si')], [false, T('aj_anim_no')]], a.animacion, v => { a.animacion = v; }, T('aj_anim_d')),
        el('h3', '', T('aj_partida')), fila(botonI('exportar', T('aj_exportar'), () => A.exportar(), 'bt crece'), botonI('importar', T('aj_importar'), () => U.confirma(T('aj_importar_seguro'), T('aj_importar'), () => A.importar()), 'bt crece')), botonI('quitar', T('aj_borrar'), () => U.confirma(T('aj_borrar1'), T('borrar'), () => U.confirma(T('aj_borrar2'), T('aj_borrar_si'), () => A.borrar())), 'bt ancho peligro', { k: 'borrar' })];
    },
  };
  // polaroid: ella en su lugar, recortada
  function capaFoto(f) {
    const W = 108, H = 132, cv = document.createElement('canvas'); cv.width = 128; cv.height = 170; const x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.fillStyle = '#fffaf5'; x.fillRect(0, 0, 128, 170);
    let esc, ox = 26, oy = 50;
    if (f.lugar === 'casa' || !BB.CIUDAD) { esc = U.aLienzo(BB.DEPA.casa({ ...(f.casa || { pared: 'gris', piso: 'gastado', muebles: {} }), noche: f.noche, ella: f.vista, amiga: f.con })); oy = 48; }
    else { esc = U.aLienzo(BB.CIUDAD.lugar(f.lugar, { noche: f.noche, ella: f.vista, amiga: f.con, amiga2: f.con2, amiga3: f.con3 })); oy = 8; ox = f.con3 ? 25 : f.con2 ? 36 : 26; }
    if (f.lugar === 'casa') oy = 20; x.drawImage(esc, ox, oy, W, H, 10, 10, W, H); x.strokeStyle = '#e6d6ea'; x.strokeRect(.5, .5, 127, 169); x.fillStyle = '#86698c'; x.font = '10px system-ui'; x.textAlign = 'center'; x.fillText(A.s.nombre + ' · ' + T('dia', { n: f.dia }), 64, 160);
    return cv;
  }
  const memo = new Map();
  function polaroid(f, esc) { const k = f.n + BB.I.cual() + !!BB.CIUDAD; if (!memo.has(k)) memo.set(k, capaFoto(f)); return U.copiaDe(memo.get(k), esc); }
  function verFoto(f) {
    U.parte('escenas').then(() => U.parte('depa', 'ciudad')).then(() => {
      const v = U.ventana(null, el('div', 'centro', polaroid(f, 2)), fila(boton(T('borrar'), () => { v.cerrar(); P.hace(L.borraFoto(A.s, f.n)); }), boton(T('fo_guardar'), () => { const c = capaFoto(f), g = document.createElement('canvas'); g.width = c.width * 6; g.height = c.height * 6; const x = g.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, g.width, g.height); g.toBlob(b => A.descarga(b, T('fo_nombre') + '-' + f.n + '.png', true), 'image/png'); }, 'bt fuerte crece')), { opciones: 1 });
    }).catch(() => {});
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
