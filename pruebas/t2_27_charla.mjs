import { cargar, revisa } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Fase 2 parte 5: lo que dice cada una (sus temas por lugar, sus reacciones, sus despedidas, abrazo, piropo, coqueta, citas de las amigas y las novias de ellas) completo en los dos idiomas';

export const AMIGAS = ['amelie', 'giulia', 'freja', 'kasia', 'liesel', 'saskia', 'alina'];
export const NUEVAS = ['amelie', 'giulia', 'freja', 'kasia'];   // las que ahora también se pueden enamorar
export const NOVIAS_DE = { margit: 'mama', solveig: 'mentora', elke: 'giulia', maren: 'kasia' };
const LUGARES = ['cafe', 'parque', 'probador', 'salon', 'telefono'];
const CITAS = ['cita', 'si', 'todavia', 'celos', 'bajo', 'aniversario'];

export default async function () {
  const BB = await cargar(), pz = BB.PLATICAS.piezas, E2 = BB.PLATICAS.escritas, P = BB.PERSONAS;
  const t = x => !!(x && typeof x.es === 'string' && x.es.trim() && typeof x.en === 'string' && x.en.trim());
  const tema = x => !!(x && t(x.dice) && x.op && ['dulce', 'chistosa', 'tranquila'].every(k => t(x.op[k])));
  const lista = (l, n, f = t) => Array.isArray(l) && l.length >= n && l.every(f);
  const escrita = k => { const e = E2[k]; return !!(e && e.pasos.length >= 3 && e.pasos.every(p => t(p.dice) && p.opciones.length === 3 && p.opciones.every(o => o.es && o.en && t(o.responde)))); };
  const mal = [];
  const pide = (ok, que) => { if (!ok) mal.push(que); };
  for (const id of AMIGAS) {
    for (const l of LUGARES) pide(lista(((pz.temaDe || {})[id] || {})[l], 6, tema), id + ': 6 temas en ' + l);
    const r = (pz.reaccionDe || {})[id] || {}; pide(lista(r.gusta, 8) && lista(r.otra, 8), id + ': reacciones (8 y 8)');
    pide(lista((pz.despuesDe || {})[id], 6), id + ': 6 despuesDe'); pide(lista((pz.extranoDe || {})[id], 6), id + ': 6 extranoDe');
    pide(lista((pz.abrazoDe || {})[id], 4), id + ': 4 abrazoDe'); pide(lista((pz.piropoDe || {})[id], 4), id + ': 4 piropoDe');
    pide(lista((pz.coquetaDe || {})[id], 6), id + ': 6 coquetaDe');
  }
  for (const id of NUEVAS) {
    for (const k of CITAS) pide(escrita(id + '.' + k), id + '.' + k);
    pide(t((pz.pareja.termina || {})[id]), id + ': termina');
    pide(lista((pz.pareja.regalos || {})[id], 5, x => t(x.nombre) && t(x.dice)), id + ': 5 regalos');
  }
  for (const [nv, de] of Object.entries(NOVIAS_DE)) {
    const p = P[nv]; pide(p && p.tipo === 'novia_de' && p.de === de && p.nombre && p.ap && p.looks && p.looks.length >= 1, nv + ': persona (tipo novia_de, de, ap, looks)');
    pide(lista((pz.temaNovia || {})[de], 3, x => tema(x) && x.dice.es.includes(p ? p.nombre : '?') && x.dice.en.includes(p ? p.nombre : '?')), de + ': 3 temas que hablan de ' + nv);
    pide(lista((pz.saludoDe || {})[nv], 3), nv + ': 3 saludos'); pide(lista((pz.abrazoDe || {})[nv], 2), nv + ': 2 abrazoDe'); pide(lista((pz.piropoDe || {})[nv], 2), nv + ': 2 piropoDe');
  }
  for (const id of ['mama', 'mentora']) {
    const r = (pz.reaccionDe || {})[id] || {}; pide(lista(r.gusta, 8) && lista(r.otra, 8), id + ': reacciones');
    for (const k of ['despuesDe', 'extranoDe']) pide(lista((pz[k] || {})[id], 6), id + ': 6 ' + k);
    for (const k of ['abrazoDe', 'piropoDe']) pide(lista((pz[k] || {})[id], 4), id + ': 4 ' + k);
  }
  pide(lista(((pz.temaDe || {}).mentora || {}).telefono, 8, tema), 'mentora: 8 temas por teléfono');
  pide(lista(pz.coqueta, 12), '12 frases coquetas');
  pide(lista(pz.piropo && pz.piropo.look, 3) && lista(pz.piropo && pz.piropo.risa, 3) && lista(pz.piropo && pz.piropo.forma, 3), 'piropos: 3 de su look, 3 de su risa, 3 de su forma de ser');
  pide(escrita('kasia.soltera'), 'kasia.soltera');
  revisa(!mal.length, 'todo lo que dice cada una está completo en los dos idiomas', mal.slice(0, 12));

  // sin dinero, sin marcas, apóstrofo curvo y sin nada más íntimo que un besito
  const textos = []; const junta = (x, donde) => { if (!x) return; if (typeof x === 'string') textos.push([donde, x]); else if (Array.isArray(x)) x.forEach((y, i) => junta(y, donde + '.' + i)); else if (typeof x === 'object') for (const [k, v] of Object.entries(x)) junta(v, donde + '.' + k); };
  for (const k of ['temaDe', 'reaccionDe', 'despuesDe', 'extranoDe', 'abrazoDe', 'piropoDe', 'coquetaDe', 'temaNovia', 'coqueta', 'piropo', 'saludoDe']) junta(pz[k], k);
  junta(pz.pareja.termina, 'termina'); junta(pz.pareja.regalos, 'regalos');
  for (const id of NUEVAS) for (const k of CITAS) junta(E2[id + '.' + k], id + '.' + k); junta(E2['kasia.soltera'], 'kasia.soltera');
  const ID = /^(dulce|chistosa|tranquila|[a-z]+)$/;
  const conDinero = textos.filter(([, x]) => !ID.test(x) && DINERO.test(x)).map(([d, x]) => d + ': ' + x.match(DINERO)[0]);
  revisa(!conDinero.length, 'nada habla de dinero', conDinero.slice(0, 6));
  const conMarca = textos.filter(([, x]) => MARCAS.some(m => new RegExp('(^|[^a-záéíóúñ])' + m.replace(/[&.]/g, '\\$&') + '([^a-záéíóúñ]|$)', 'i').test(x))).map(([d]) => d);
  revisa(!conMarca.length, 'ninguna marca', conMarca.slice(0, 6));
  const recta = textos.filter(([, x]) => x.includes("'")).map(([d]) => d);
  revisa(!recta.length, 'el apóstrofo es el curvo (’)', recta.slice(0, 6));
  const INTIMO = /\b(bes[oa]s?|besar|besarte|besarnos|kiss(es|ing)?|cama|bed|sexy|desnud|naked|lengua|tongue|caricia|caress)\b/i;
  const sinBesito = x => x.replace(/(a )?(sweet )?(little|tiny) kiss(es)?/gi, ''); // «besito» en inglés sí
  const intimo = textos.filter(([, x]) => INTIMO.test(sinBesito(x))).map(([d, x]) => d + ': ' + sinBesito(x).match(INTIMO)[0]);
  revisa(!intimo.length, 'nada más íntimo que el besito (sin «beso», «cama», etc.)', intimo.slice(0, 6));
}
