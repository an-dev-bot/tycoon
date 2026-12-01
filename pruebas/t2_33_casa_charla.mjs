import { cargar, revisa } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { AMIGAS } from './t2_27_charla.mjs';
export const titulo = 'Fase 2 parte 6: lo que dicen en su casa (temas de casa de cada una y compartidos, mamá con 8 temas por lugar) y la plática de mudarse juntas, en los dos idiomas';

export default async function () {
  const BB = await cargar(), pz = BB.PLATICAS.piezas, E2 = BB.PLATICAS.escritas;
  const t = x => !!(x && typeof x.es === 'string' && x.es.trim() && typeof x.en === 'string' && x.en.trim());
  const tema = x => !!(x && t(x.dice) && x.op && ['dulce', 'chistosa', 'tranquila'].every(k => t(x.op[k])));
  const lista = (l, n, f = t) => Array.isArray(l) && l.length >= n && l.every(f);
  const escrita = k => { const e = E2[k]; return !!(e && e.pasos.length >= 3 && e.pasos.every(p => t(p.dice) && p.opciones.length === 3 && p.opciones.every(o => o.es && o.en && t(o.responde)))); };
  const mal = [], pide = (ok, que) => { if (!ok) mal.push(que); };
  pide(lista(pz.tema.casa, 8, tema), '8 temas compartidos en casa');
  for (const id of AMIGAS) { pide(lista(((pz.temaDe || {})[id] || {}).casa, 6, tema), id + ': 6 temas en casa'); pide(escrita(id + '.mudanza'), id + '.mudanza'); }
  for (const l of ['cafe', 'parque', 'probador', 'salon', 'telefono', 'casa']) pide(lista((pz.temaDe.mama || {})[l], 8, tema), 'mamá: 8 temas en ' + l);
  revisa(!mal.length, 'todo lo de casa y de mudarse está completo en los dos idiomas', mal.slice(0, 12));
  const textos = [], junta = (x, d) => { if (!x) return; if (typeof x === 'string') textos.push([d, x]); else if (Array.isArray(x)) x.forEach((y, i) => junta(y, d + '.' + i)); else if (typeof x === 'object') for (const [k, v] of Object.entries(x)) junta(v, d + '.' + k); };
  junta(pz.tema.casa, 'tema.casa'); for (const id of [...AMIGAS, 'mama']) junta((pz.temaDe[id] || {}), id); for (const id of AMIGAS) junta(E2[id + '.mudanza'], id + '.mudanza');
  const ID = /^(dulce|chistosa|tranquila|[a-z]+)$/;
  const conDinero = textos.filter(([, x]) => !ID.test(x) && DINERO.test(x)).map(([d, x]) => d + ': ' + x.match(DINERO)[0]);
  revisa(!conDinero.length, 'nada habla de dinero', conDinero.slice(0, 6));
  const conMarca = textos.filter(([, x]) => MARCAS.some(m => new RegExp('(^|[^a-záéíóúñ])' + m.replace(/[&.]/g, '\\$&') + '([^a-záéíóúñ]|$)', 'i').test(x))).map(([d]) => d);
  revisa(!conMarca.length, 'ninguna marca', conMarca.slice(0, 6));
  revisa(!textos.some(([, x]) => x.includes("'")), 'el apóstrofo es el curvo (’)', textos.filter(([, x]) => x.includes("'")).map(([d]) => d).slice(0, 6));
  const INTIMO = /\b(bes[oa]s?|besar|besarte|besarnos|kiss(es|ing)?|cama|bed|sexy|desnud|naked|lengua|tongue|caricia|caress)\b/i, sin = x => x.replace(/(a )?(sweet )?(little|tiny) kiss(es)?/gi, '');
  const intimo = textos.filter(([, x]) => INTIMO.test(sin(x))).map(([d, x]) => d + ': ' + sin(x).match(INTIMO)[0]);
  revisa(!intimo.length, 'nada más íntimo que el besito', intimo.slice(0, 6));
  const novia = textos.filter(([d, x]) => /^(giulia|kasia)\.mudanza/.test(d) && /Elke|Maren/.test(x)).map(([d]) => d);
  revisa(!novia.length, 'al mudarse, Giulia y Kasia no hablan de su ex', novia);
}
