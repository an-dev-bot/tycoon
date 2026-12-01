/* Sus amigas en pantalla: invitar a alguien al lugar donde está, y la plática con globos donde ella elige qué responder. */
(function (root) {
  'use strict';
  const BB = root.BB, { T } = BB.I, U = BB.UI, { el, boton } = U, P = BB.P, A = BB.app, ui = A.ui, G = BB.GENTE;
  const nombre = id => G.nombre(id);

  // a quién invita: las que ya conoce, con qué tan amigas son
  P.invitar = () => U.hoja(T('g_invitar_t'), () => {
    const s = A.s;
    return el('div', 'acciones invitar', G.conocidas(s).filter(id => G.invitable(id) && !G.con(s).includes(id)).map(id => {
      const b = boton('', () => { U.cierraHoja(); P.hace(G.invitar(A.s, id)); }, 'bt grandota', { k: 'inv' + id, no: s.gente[id].salio === s.dia });
      const PA = BB.PAREJA, est = PA && PA.enCita(s, id) ? T('p_estado_' + s.gente[id].estado) : T('g_rango_' + G.rango(s.gente[id].nivel));
      b.append(el('span', 'crece', el('b', '', nombre(id)), el('small', '', est)));
      return b;
    }));
  });

  // la plática: lo que se dijeron (globos) y las respuestas para elegir
  P.platica = () => {
    const s = A.s; if (!s.platica) return; const id = s.platica.id; ui.platLog = [];
    U.hoja(T('g_platica', { nombre: nombre(id) }), () => {
      const log = ui.platLog.map(m => el('p', 'globo ' + (m.ella ? 'de-ella' : 'de-amiga'), m.txt)), q = A.s.platica;
      if (!q) return el('div', 'platica', log, boton(T('g_listo'), () => U.cierraHoja(), 'bt fuerte ancho', { k: 'cierraPlatica' }));
      const t = G.texto(A.s);
      return el('div', 'platica', log, el('p', 'globo de-amiga', el('small', '', nombre(id)), t.dice), el('div', 'respuestas', t.opciones.map((o, i) => boton(o.texto, () => {
        ui.platLog.push({ txt: t.dice }, { ella: true, txt: o.texto }); const r = G.responde(A.s, i); if (r.ok) ui.platLog.push({ txt: r.responde }); A.cambio(); U.refrescaHoja(); const c = root.document.querySelector('.velo .cuerpo'); if (c) c.scrollTop = c.scrollHeight;
      }, 'bt respuesta', { k: 'resp' + i }))));
    }, { alta: true });
  };
  // vestirse a juego: elige el color y su cita se pone algo de ese color; luego platican
  const COLORES = { rosa: '#f6c3d2', noche: '#4a4257', blanco: '#fffaf5', crema: '#f7ecd9', cielo: '#bdd5ee', vino: '#9a3350' };
  P.aJuego = () => U.hoja(T('p_ajuego_t'), () => el('div', 'acciones', Object.entries(COLORES).map(([k, c]) => { const b = boton('', () => { U.cierraHoja(); P.hace(BB.PAREJA.aJuego(A.s, c), () => P.abrePlatica()); }, 'bt grandota', { k: 'aj' + k }); const m = el('span', 'muestra'); m.style.background = c; b.append(m, el('b', 'crece', T('p_col_' + k))); return b; })), { alCerrar: P.abrePlatica });
  // al dibujar un lugar con una plática pendiente, se abre sola
  P.abrePlatica = () => { if (A.s.platica && !A.s.platica.tel && !root.document.querySelector('.velo')) setTimeout(() => { if (A.s.platica && !root.document.querySelector('.velo')) P.platica(); }); };
  // vestir a la amiga (en el probador): el mismo clóset, pero lo que toca se lo pone a ella
  P.vestirla = id => U.hoja(T('g_vestirla', { nombre: nombre(id) }), () => P.ropa(id), { alta: true, alCerrar: P.abrePlatica });
})(typeof globalThis !== 'undefined' ? globalThis : this);
