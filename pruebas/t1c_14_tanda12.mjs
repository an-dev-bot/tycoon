import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 12 del catálogo: maquillaje (sombra de ojos, detalles de un toque, labiales y rubor nuevos, look natural sonrojado)';

export default async function () {
  const BB = await cargar(), L = BB.L, E = BB.ELLA, o = { ...BB.APARIENCIA, ropa: {}, aretes: false };
  // las de esta tanda (después llegaron más: aquí se revisan solo estas)
  const pick = (D, ids) => Object.fromEntries(ids.filter(k => D[k]).map(k => [k, D[k]]));
  const X = pick(BB.MK_EXTRAS, ['nariz', 'narizBrillo', 'lagrimal', 'gemas', 'pestAbajo', 'delinAbajo', 'cejasArriba', 'perfilado']), S = pick(BB.SOMBRAS, ['rosa', 'cafe', 'durazno']), LK = BB.MK_LOOKS;
  revisa(Object.keys(S).length === 3 && Object.keys(X).length === 8 && Object.keys(BB.SOMBRAS).length >= 3 && Object.keys(BB.MK_EXTRAS).length >= 8 && LK.sonrojado && BB.LABIALES.durazno && BB.LABIALES.rojo && BB.RUBORES.durazno,
    '3 sombras, 8 detalles, 2 labiales (durazno y rojo), rubor durazno y el look natural sonrojado');
  const todos = [...Object.values(S), ...Object.values(X), ...Object.values(LK), BB.LABIALES.durazno, BB.LABIALES.rojo, BB.RUBORES.durazno];
  const malN = todos.filter(d => !/\S{3}/.test(d.nombre) || !/\S{3}/.test(d.en) || DINERO.test(d.nombre + ' ' + d.en) || MARCAS.some(m => (d.nombre + ' ' + d.en).toLowerCase().includes(m))).map(d => d.nombre);
  const rep = D => Object.keys(D).filter((id, i, l) => l.findIndex(j => D[j].nombre.toLowerCase() === D[id].nombre.toLowerCase() || D[j].en.toLowerCase() === D[id].en.toLowerCase()) !== i);
  revisa(!malN.length && ![X, S, BB.LABIALES, BB.RUBORES].some(D => rep(D).length), 'nombres en español e inglés, sin repetir, sin marcas ni dinero', malN);

  // cada cosa nueva se ve de cerca y de lejos, en las 4 complexiones, y no es igual a otra
  const casos = [...Object.keys(S).map(v => ['sombra', { sombra: v }]), ...Object.keys(X).map(k => [k, { [k]: true }]), ['labio durazno', { labios: 'durazno', acabado: 'gloss' }], ['labio rojo', { labios: 'rojo', acabado: 'gloss' }], ['rubor durazno', { rubor: 'durazno' }], ['look sonrojado', LK.sonrojado.mk]];
  const sin = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) {
    const b = { ...o, cuerpo, mk: {} }, c0 = BB.CERCA.cara(b), l0 = E.figura(b);
    for (const [n, mk] of casos) { if (iguales(BB.CERCA.cara({ ...b, mk }), c0)) sin.push(n + ' de cerca ' + cuerpo); if (iguales(E.figura({ ...b, mk }), l0)) sin.push(n + ' de lejos ' + cuerpo); }
  }
  revisa(!sin.length, 'cada sombra, detalle, labial y rubor nuevo se ve de cerca y de lejos en las 4 complexiones', sin.slice(0, 8));
  const caras = casos.map(([, mk]) => BB.CERCA.cara({ ...o, mk })), igual = [];
  for (let i = 0; i < casos.length; i++) for (let j = i + 1; j < casos.length; j++) if (iguales(caras[i], caras[j])) igual.push(casos[i][0] + ' = ' + casos[j][0]);
  revisa(!igual.length, 'ninguno se ve igual a otro', igual);
  // y se ve con las 10 pieles y las 3 estaturas sin tronar
  const roto = []; for (const piel of Object.keys(BB.PIELES)) for (const estatura of [-5, 0, 5]) try { const mk = Object.fromEntries(Object.keys(X).map(k => [k, true])); E.figura({ ...o, piel, estatura, mk: { ...mk, sombra: 'durazno', labios: 'rojo', delineado: 'alado' } }); BB.CERCA.cara({ ...o, piel, mk }); } catch (e) { roto.push(piel + ' ' + estatura + ': ' + e.message); }
  revisa(!roto.length, 'todo junto funciona en las 10 pieles y las 3 estaturas', roto);

  // se ponen y se quitan con un toque, gratis, y los detalles se combinan entre sí
  const s = L.nueva(), mal = [];
  for (const v of Object.keys(S)) { L.ponerMk(s, 'sombra', v); if (s.ap.mk.sombra !== v) mal.push('sombra ' + v); }
  for (const k of Object.keys(X)) { L.ponerMk(s, k, true); if (s.ap.mk[k] !== true) mal.push(k); }
  revisa(!mal.length && Object.keys(X).every(k => s.ap.mk[k]) && s.ap.mk.sombra === 'durazno', 'cada sombra y cada detalle se pone con un toque y se juntan', mal);
  L.ponerMk(s, 'gemas', true); L.ponerMk(s, 'sombra', 'durazno');
  revisa(!s.ap.mk.gemas && !s.ap.mk.sombra && s.ap.mk.lagrimal, 'otro toque quita solo ese');
  revisa(L.lookMk(s, 'sonrojado').ok && s.ap.mk.rubor === 'durazno' && s.ap.mk.labios === 'nude' && s.ap.mk.nariz && !s.ap.mk.lagrimal, 'el look natural sonrojado se pone de un toque (rubor, rímel, labio nude y nariz)');
  L.guardaMk(s); L.dormir(s); revisa(!Object.keys(s.ap.mk).length, 'en la noche se desmaquilla');
  L.poneMkLook(s); revisa(s.ap.mk.nariz && s.ap.mk.rubor === 'durazno', 'y su look guardado vuelve con un toque');
}
