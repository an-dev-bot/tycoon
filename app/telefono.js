/* Mensajes por persona: cada mensaje vive en s.mensajes (el más nuevo primero) y su hilo es m.de
   (mentora, sistema, cada amiga, grupo). Aquí no hay pantalla: solo cómo se agrupan, se leen y se escriben. */
(function (root) {
  'use strict';
  const BB = root.BB;
  // los hilos: primero los que tienen mensajes (el más nuevo arriba); luego las amigas que conoce sin mensajes; el grupo al último
  function hilos(s) {
    const orden = [], n = {}, conocidas = BB.GENTE ? BB.GENTE.conocidas(s) : [];
    for (const m of s.mensajes) { if (!(m.de in n)) { n[m.de] = 0; orden.push(m.de); } if (!m.leido) n[m.de]++; }
    for (const id of conocidas) if (!(id in n)) { n[id] = 0; orden.push(id); }
    if (BB.GENTE && BB.GENTE.grupo(s).length >= 2 && !('grupo' in n)) { n.grupo = 0; orden.push('grupo'); }
    return orden.map(de => ({ de, ultimo: s.mensajes.find(m => m.de === de) || null, sinLeer: n[de] }));
  }
  const mensajes = (s, de) => s.mensajes.filter(m => m.de === de).reverse();
  function lee(s, de) { for (const m of s.mensajes) if (m.de === de) m.leido = true; }
  const sinLeer = s => s.mensajes.filter(m => !m.leido).length;
  // el texto de un mensaje en un idioma: una línea guardada en los dos idiomas, o una llave de textos
  function texto(m, lengua) {
    const l = lengua || BB.I.cual(); if (m.t) return m.t[l] || m.t.es;
    if (l === BB.I.cual()) return BB.I.T(m.llave, m.datos);
    const t = BB.TEXTOS[l][m.llave]; if (t === undefined) return m.llave;
    return m.datos ? t.replace(/\{(\w+)\}/g, (x, k) => m.datos[k] === undefined ? x : m.datos[k]) : t;
  }
  BB.TEL = { hilos, mensajes, lee, sinLeer, texto };
})(typeof globalThis !== 'undefined' ? globalThis : this);
