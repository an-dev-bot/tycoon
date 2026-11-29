/* Idiomas: T('llave', datos) escribe un texto; N(objeto) da el nombre de un dato. */
(function (root) {
  'use strict';
  const BB = root.BB; let idioma = 'es';
  const N = d => d ? (idioma === 'en' ? d.en || d.nombre : d.nombre) : '';
  function cosa(d) { return d.mueble ? N(BB.MUEBLES[d.mueble]) : BB.CATALOGO[d.id] ? N(BB.CATALOGO[d.id]) : ''; }
  function T(llave, datos) {
    const t = BB.TEXTOS[idioma][llave]; if (t === undefined) return llave; if (!datos) return t;
    return t.replace(/\{(\w+)\}/g, (m, k) => k === 'cosa' && datos.cosa === undefined ? cosa(datos) : datos[k] === undefined ? m : datos[k]);
  }
  function hora(h) { const x = ((h % 24) + 24) % 24, hh = Math.floor(x), m = Math.round((x - hh) * 60); return (hh % 12 || 12) + ':' + String(m).padStart(2, '0') + ' ' + T(hh < 12 ? 'am' : 'pm'); }
  const diaSem = dia => T('dias_sem').split(',')[BB.L.semana(dia)];
  BB.I = { T, N, hora, diaSem, pon(i) { idioma = BB.TEXTOS[i] ? i : 'es'; }, cual: () => idioma, delSistema: () => (root.navigator && /^es/i.test(root.navigator.language || 'es')) || !root.navigator ? 'es' : 'en' };
})(typeof globalThis !== 'undefined' ? globalThis : this);
