/* La app Mensajes: la lista de conversaciones y cada hilo (globos de chat). Desde el hilo de una amiga se platica
   eligiendo respuestas y se la invita a salir; en el grupo se contesta lo que llegó. */
(function (root) {
  'use strict';
  const BB = root.BB, { T } = BB.I, U = BB.UI, { el, boton, botonI, nota } = U, L = BB.L, P = BB.P, A = BB.app, ui = A.ui, G = BB.GENTE, TEL = BB.TEL, doc = root.document;
  const LUGARES = ['casa', 'cafe', 'parque', 'probador', 'salon', 'panaderia', 'floreria', 'biblioteca', 'estudio', 'cine', 'centro', 'arcade', 'playa']; // (parte 6) también a su casa
  const nombre = de => BB.PERSONAS[de] ? BB.GENTE.nombre(de) : T('de_' + de);
  const corta = (x, n) => x.length > n ? x.slice(0, n - 1) + '…' : x;
  // la lista: un botón por conversación, con la última línea y cuántos sin leer
  function lista(s) {
    return el('div', 'hilos', TEL.hilos(s).map(h => {
      const b = boton('', () => { ui.hilo = h.de; A.dibuja(true); }, 'bt hilo', { k: 'hilo' + h.de });
      b.append(el('span', 'crece', el('b', '', nombre(h.de), BB.PERSONAS[h.de] ? el('i', 'etiqueta', G.etiqueta(s, h.de)) : null), el('small', '', h.ultimo ? corta(TEL.texto(h.ultimo), 70) : T('tel_sin_mensajes'))));
      if (h.sinLeer) b.append(el('em', 'num', String(h.sinLeer)));
      return b;
    }));
  }
  // un globo: los de ella a la derecha; en el grupo dice quién habla; una foto se ve como su figurita
  function globo(s, de, m) {
    const quien = m.quien || (m.yo ? null : de), cls = m.yo ? 'de-ella' : BB.PERSONAS[quien] ? 'de-amiga' : 'de-' + de;
    const arriba = m.yo ? null : el('small', '', (de === 'grupo' ? nombre(quien) + ' · ' : '') + T('dia', { n: m.dia }));
    const foto = m.foto && BB.PERSONAS[m.quien] ? el('div', 'fig', U.figura({ ...G.vista(s, m.quien), colorSombra: '#e6cdb4' }, 1)) : null;
    return el('div', 'globo ' + cls, arriba, foto, el('p', '', TEL.texto(m)));
  }
  // invitar desde el hilo: elige el lugar, camina y la amiga llega
  const invitar = id => U.hoja(T('tel_invitar_t', { nombre: nombre(id) }), () => el('div', 'acciones', LUGARES.map(l => boton(T('l_' + l), () => { U.cierraHoja(); P.viaja(l, q => G.invitarA(q, id, l)); }, 'bt grandota', { k: 'invA' + l }))));
  // con quien sale o su novia: sus regalitos y terminar (con cariño, quedan como amigas)
  function pareja(s, de) {
    const PA = BB.PAREJA, g = s.gente[de]; if (!PA || !PA.es(de) || !g) return null; const l = BB.I.cual(), rg = BB.PLATICAS.piezas.pareja.regalos[de];
    const regalitos = g.regalos && g.regalos.length ? el('div', 'regalitos', el('b', '', T('p_regalitos')), el('ul', '', g.regalos.map(i => el('li', '', rg[i].nombre[l] || rg[i].nombre.es)))) : null;
    const termina = PA.enCita(s, de) ? boton(T('p_terminar'), () => U.hoja(T('p_terminar_t', { nombre: nombre(de) }), () => el('div', 'acciones', boton(T('p_terminar_si'), () => { U.cierraHoja(); P.hace(PA.terminar(A.s, de)); }, 'bt grandota', { k: 'pTerminarSi' }), boton(T('p_terminar_no'), () => U.cierraHoja(), 'bt grandota', { k: 'pTerminarNo' }))), 'bt ancho', { k: 'pTerminar' }) : null;
    return regalitos || termina ? el('div', 'pareja', regalitos, termina) : null;
  }
  function hilo(s, de) {
    TEL.lee(s, de);
    const p = s.platica, amiga = !!(s.gente && s.gente[de]), conmigo = p && p.tel && p.id === de, pend = de === 'grupo' && s.grupo && s.grupo.pend, ms = TEL.mensajes(s, de);
    let abajo = null;
    if (conmigo) abajo = el('div', 'respuestas', G.texto(s).opciones.map((o, i) => boton(o.texto, () => { G.responde(A.s, i); A.cambio(); }, 'bt respuesta' + (o.tono === 'coqueta' ? ' coqueta' : ''), { k: 'tresp' + i })));
    else if (pend) { const op = BB.PLATICAS.piezas.grupo.op[pend.tipo]; abajo = el('div', 'respuestas', ['dulce', 'chistosa', 'tranquila'].map((t, i) => boton(op[t][BB.I.cual()] || op[t].es, () => P.hace(G.respondeGrupo(A.s, i)), 'bt respuesta', { k: 'gresp' + i }))); }
    else if (amiga) abajo = el('div', '', el('div', 'fila', boton(T('tel_platicar'), () => P.hace(G.platicaTel(A.s, de)), 'bt fuerte crece', { k: 'telPlaticar' }), G.invitable(de) ? boton(T('tel_invitar'), () => invitar(de), 'bt crece', { k: 'telInvitar', no: !G.puedeInvitar(s, de) }) : null), pareja(s, de));
    setTimeout(() => { const c = doc.querySelector('.chat'); if (c && c.lastElementChild) c.lastElementChild.scrollIntoView({ block: 'end' }); });
    return [botonI('regresar', T('tel_hilos'), () => { ui.hilo = null; A.dibuja(true); }, 'bt', { k: 'hilos' }), el('h2', '', nombre(de), BB.PERSONAS[de] ? el('small', 'etiqueta', G.etiqueta(s, de)) : null),
      el('div', 'chat', ms.length ? ms.map(m => globo(s, de, m)) : nota(T('tel_sin_mensajes')), abajo)];
  }
  P.mensajes = s => ui.hilo ? hilo(s, ui.hilo) : lista(s);
})(typeof globalThis !== 'undefined' ? globalThis : this);
