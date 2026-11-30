/* Sus amigas en pantalla: invitar a alguien al lugar donde está, y la plática con globos donde ella elige qué responder. */
(function (root) {
  'use strict';
  const BB = root.BB, { T } = BB.I, U = BB.UI, { el, boton } = U, P = BB.P, A = BB.app, ui = A.ui, G = BB.GENTE;
  const nombre = id => BB.PERSONAS[id].nombre;

  // a quién invita: las que ya conoce, con qué tan amigas son
  P.invitar = () => U.hoja(T('g_invitar_t'), () => {
    const s = A.s;
    return el('div', 'acciones invitar', G.conocidas(s).map(id => {
      const b = boton('', () => { U.cierraHoja(); P.hace(G.invitar(A.s, id)); }, 'bt grandota', { k: 'inv' + id, no: s.gente[id].salio === s.dia });
      b.append(el('span', 'crece', el('b', '', nombre(id)), el('small', '', T('g_rango_' + G.rango(s.gente[id].nivel)))));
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
  // al dibujar un lugar con una plática pendiente, se abre sola
  P.abrePlatica = () => { if (A.s.platica && !A.s.platica.tel && !root.document.querySelector('.velo')) setTimeout(() => { if (A.s.platica && !root.document.querySelector('.velo')) P.platica(); }); };
  // vestir a la amiga (en el probador): el mismo clóset, pero lo que toca se lo pone a ella
  P.vestirla = id => U.hoja(T('g_vestirla', { nombre: nombre(id) }), () => P.ropa(id), { alta: true, alCerrar: P.abrePlatica });
})(typeof globalThis !== 'undefined' ? globalThis : this);
