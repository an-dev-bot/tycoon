import { cargar, revisa } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { AMIGAS } from './t2_27_charla.mjs';
export const titulo = 'Fase 2 parte 7: lo que dicen en los momentitos, la sorpresa de cada una, sus notitas, la excursión y el aniversario, en los dos idiomas';

export const MOMENTOS = ['hombro', 'selfie', 'audifonos', 'notita', 'baile'];
export default async function () {
  const BB = await cargar(), PL = BB.PLATICAS, pz = PL.piezas.pareja || {}, E2 = PL.escritas, TONOS = ['dulce', 'chistosa', 'tranquila'];
  const t = x => !!(x && typeof x.es === 'string' && x.es.trim() && typeof x.en === 'string' && x.en.trim());
  const porTono = (x, n, f = t) => !!x && TONOS.every(k => Array.isArray(x[k]) && x[k].length >= n && x[k].every(f));
  const escrita = k => { const e = E2[k]; return !!(e && e.pasos.length >= 3 && e.pasos.every(p => t(p.dice) && p.opciones.length === 3 && p.opciones.every(o => o.es && o.en && t(o.responde)))); };
  const mal = [], pide = (ok, que) => { if (!ok) mal.push(que); };
  for (const k of MOMENTOS) pide(porTono((pz.momento || {})[k], 4), 'momento ' + k);
  pide(porTono(pz.sorpresaAviso, 4, x => t(x) && x.es.includes('{lugar}') && x.en.includes('{lugar}')), 'sorpresaAviso (con {lugar})');
  pide(porTono(pz.notitas, 6), 'notitas'); pide(porTono(pz.notitaResponde, 4), 'notitaResponde');
  for (const d of ['lago', 'montana', 'costa']) pide(escrita('novia.excursion.' + d), 'novia.excursion.' + d);
  pide(escrita('novia.aniversarioCita'), 'novia.aniversarioCita');
  for (const id of AMIGAS) pide(escrita(id + '.sorpresa'), id + '.sorpresa');
  revisa(!mal.length, 'todo lo de la parte 7 está completo en los dos idiomas', mal);
  const textos = [], junta = (x, d) => { if (!x) return; if (typeof x === 'string') textos.push([d, x]); else if (Array.isArray(x)) x.forEach((y, i) => junta(y, d + '.' + i)); else if (typeof x === 'object') for (const [k, v] of Object.entries(x)) junta(v, d + '.' + k); };
  for (const k of ['momento', 'sorpresaAviso', 'notitas', 'notitaResponde']) junta(pz[k], k);
  for (const k of ['novia.excursion.lago', 'novia.excursion.montana', 'novia.excursion.costa', 'novia.aniversarioCita', ...AMIGAS.map(id => id + '.sorpresa')]) junta(E2[k], k);
  const ID = /^(dulce|chistosa|tranquila|[a-z]+)$/;
  const conDinero = textos.filter(([, x]) => !ID.test(x) && DINERO.test(x)).map(([d, x]) => d + ': ' + x.match(DINERO)[0]);
  revisa(!conDinero.length, 'nada habla de dinero', conDinero.slice(0, 6));
  const conMarca = textos.filter(([, x]) => MARCAS.some(m => x.toLowerCase().includes(m))).map(([d, x]) => d + ': ' + MARCAS.find(m => x.toLowerCase().includes(m)));
  revisa(!conMarca.length, 'ninguna marca (ni dentro de otra palabra)', conMarca.slice(0, 6));
  revisa(!textos.some(([, x]) => x.includes("'")), 'el apóstrofo es el curvo (’)', textos.filter(([, x]) => x.includes("'")).map(([d]) => d).slice(0, 6));
  const INTIMO = /\b(bes[oa]s?|besar|besarte|besarnos|kiss(es|ing)?|cama|bed|sexy|desnud|naked|lengua|tongue|caricia|caress)\b/i, sin = x => x.replace(/(a )?(sweet )?(little|tiny) kiss(es)?/gi, '');
  const intimo = textos.filter(([, x]) => INTIMO.test(sin(x))).map(([d, x]) => d + ': ' + sin(x).match(INTIMO)[0]);
  revisa(!intimo.length, 'nada más íntimo que el besito', intimo.slice(0, 6));
  revisa(!textos.some(([d, x]) => /^(giulia|kasia)\.sorpresa/.test(d) && /Elke|Maren/.test(x)), 'en su sorpresa, Giulia y Kasia no hablan de su ex');
}
