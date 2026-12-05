import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Fase 2 parte 18: maquillaje nuevo (9 sombras, 3 delineados, 2 pestañas, 3 rubores, 6 labiales, degradado y gloss con brillitos, 4 detalles y 7 looks)';

const NUEVO = {
  SOMBRAS: ['lila', 'celeste', 'menta', 'dorado', 'perla', 'frutos', 'champana', 'humo', 'coral'],
  DELINEADOS: ['flotante', 'color', 'perrito'], PESTANAS_MK: ['rizadas', 'muneca'], RUBORES: ['lavanda', 'bronce', 'frambuesa'],
  LABIALES: ['fresa', 'ciruela', 'terracota', 'lila', 'chicle', 'canela'], ACABADOS_LABIO: ['ombre', 'glitter'],
  MK_EXTRAS: ['destellos', 'pecasPintadas', 'corazon', 'iluminador'], MK_LOOKS: ['rosaDiario', 'fiesta', 'atardecer', 'sonador', 'noche', 'fresco', 'otono'],
};
const TOTAL = { SOMBRAS: 12, DELINEADOS: 6, PESTANAS_MK: 6, RUBORES: 8, LABIALES: 14, ACABADOS_LABIO: 4, MK_EXTRAS: 12, MK_LOOKS: 8 };
const INTIMO = /bes[oa]|besito|kiss|sexy|\bcama\b|\bbed\b|lengua|tongue/i;
// cada grupo del maquillaje -> la llave que usa s.ap.mk
const LLAVE = { SOMBRAS: 'sombra', DELINEADOS: 'delineado', PESTANAS_MK: 'pestanas', RUBORES: 'rubor', LABIALES: 'labios' };

export default async function () {
  const BB = await cargar(), L = BB.L, E = BB.ELLA, o = { ...BB.APARIENCIA, ropa: {}, aretes: false };
  const falta = Object.entries(NUEVO).flatMap(([g, ids]) => ids.filter(id => !BB[g][id]).map(id => g + '.' + id));
  const cuenta = Object.keys(TOTAL).filter(g => Object.keys(BB[g]).length < TOTAL[g]).map(g => g + ': ' + Object.keys(BB[g]).length);
  revisa(!falta.length && !cuenta.length, 'hay 12 sombras, 6 delineados, 6 pestañas, 8 rubores, 14 labiales, 4 acabados, 12 detalles y 8 looks', [...falta, ...cuenta]);
  revisa(NUEVO.SOMBRAS.filter(id => BB.SOMBRAS[id] && BB.SOMBRAS[id].brilla).length >= 3, 'algunas sombras nuevas brillan (glitter y shimmer)');

  // nombres en español e inglés, sin repetir dentro de su grupo, sin marcas, dinero ni nada íntimo
  const todos = Object.entries(NUEVO).flatMap(([g, ids]) => ids.filter(id => BB[g][id]).map(id => BB[g][id]));
  const malN = todos.filter(d => !/\S{3}/.test(d.nombre) || !/\S{3}/.test(d.en) || DINERO.test(d.nombre + ' ' + d.en) || INTIMO.test(d.nombre + ' ' + d.en) || MARCAS.some(m => (d.nombre + ' ' + d.en).toLowerCase().includes(m))).map(d => d.nombre);
  const rep = D => Object.keys(D).filter((id, i, l) => l.findIndex(j => D[j].nombre.toLowerCase() === D[id].nombre.toLowerCase() || D[j].en.toLowerCase() === D[id].en.toLowerCase()) !== i);
  const repetidos = Object.keys(NUEVO).flatMap(g => rep(BB[g]).map(id => g + '.' + id));
  revisa(!malN.length && !repetidos.length, 'nombres en español e inglés, sin repetir, sin marcas, dinero ni nada íntimo', [...malN, ...repetidos]);

  // cada cosa nueva se ve de cerca y de lejos, en las 4 complexiones
  const conLabio = a => ({ labios: 'rosado', acabado: a });
  const casos = [
    ...Object.entries(LLAVE).flatMap(([g, k]) => NUEVO[g].map(v => [k + ' ' + v, k === 'labios' ? { labios: v, acabado: 'gloss' } : { [k]: v }])),
    ...NUEVO.ACABADOS_LABIO.map(a => ['acabado ' + a, conLabio(a)]),
    ...NUEVO.MK_EXTRAS.map(k => [k, { [k]: true }]),
    ...NUEVO.MK_LOOKS.map(id => ['look ' + id, BB.MK_LOOKS[id].mk]),
  ];
  const sin = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) {
    const b = { ...o, cuerpo, mk: {} }, c0 = BB.CERCA.cara(b), l0 = E.figura(b);
    for (const [n, mk] of casos) {
      // los acabados se comparan contra el mismo labial con gloss y con mate (sin labial no hay acabado)
      const bases = n.startsWith('acabado ') ? [conLabio('gloss'), conLabio('mate')].map(m => ({ ...b, mk: m })).map(x => [BB.CERCA.cara(x), E.figura(x)]) : [[c0, l0]];
      const c = BB.CERCA.cara({ ...b, mk }), l = E.figura({ ...b, mk });
      for (const [bc, bl] of bases) { if (iguales(c, bc)) sin.push(n + ' de cerca ' + cuerpo); if (iguales(l, bl)) sin.push(n + ' de lejos ' + cuerpo); }
    }
  }
  revisa(!sin.length, 'cada sombra, delineado, pestaña, rubor, labial, acabado, detalle y look nuevo se ve de cerca y de lejos en las 4 complexiones', sin.slice(0, 10));

  // ninguno se ve igual a otro: los nuevos entre sí, y cada grupo completo (viejos y nuevos) entre sí
  const caras = casos.map(([, mk]) => BB.CERCA.cara({ ...o, mk })), igual = [];
  for (let i = 0; i < casos.length; i++) for (let j = i + 1; j < casos.length; j++) if (iguales(caras[i], caras[j])) igual.push(casos[i][0] + ' = ' + casos[j][0]);
  const grupos = [...Object.entries(LLAVE).map(([g, k]) => [g, Object.keys(BB[g]).map(v => k === 'labios' ? { labios: v, acabado: 'gloss' } : { [k]: v })]),
    ['ACABADOS_LABIO', Object.keys(BB.ACABADOS_LABIO).map(conLabio)], ['MK_EXTRAS', Object.keys(BB.MK_EXTRAS).map(k => ({ [k]: true }))], ['MK_LOOKS', Object.keys(BB.MK_LOOKS).map(id => BB.MK_LOOKS[id].mk)]];
  for (const [g, mks] of grupos) { const r = mks.map(mk => BB.CERCA.cara({ ...o, mk })); for (let i = 0; i < r.length; i++) for (let j = 0; j < i; j++) if (iguales(r[i], r[j])) igual.push(g + ' ' + JSON.stringify(mks[i]) + ' = ' + JSON.stringify(mks[j])); }
  revisa(!igual.length, 'ninguno se ve igual a otro (ni a los de antes de su grupo)', igual);

  // todo junto funciona en las 10 pieles y las 3 estaturas, sin tronar
  const extras = Object.fromEntries(Object.keys(BB.MK_EXTRAS).map(k => [k, true]));
  const combos = [{ ...extras, brillo: true, glow: true, sombra: 'dorado', delineado: 'color', pestanas: 'muneca', rubor: 'bronce', labios: 'ciruela', acabado: 'glitter' },
    { ...extras, sombra: 'humo', delineado: 'flotante', pestanas: 'rizadas', rubor: 'lavanda', labios: 'fresa', acabado: 'ombre' },
    { ...extras, sombra: 'perla', delineado: 'perrito', labios: 'chicle', acabado: 'ombre' }, ...Object.values(BB.MK_LOOKS).map(lk => lk.mk)];
  const roto = []; for (const piel of Object.keys(BB.PIELES)) for (const estatura of [-5, 0, 5]) for (const mk of combos) try { E.figura({ ...o, piel, estatura, mk }); BB.CERCA.cara({ ...o, piel, estatura, mk }); E.figura({ ...o, piel, estatura, mk, ojos: 'cerrados' }); } catch (e) { roto.push(piel + ' ' + estatura + ': ' + e.message); }
  revisa(!roto.length, 'todo junto funciona en las 10 pieles y las 3 estaturas', roto.slice(0, 5));

  // se ponen con un toque; los acabados nuevos también
  const s = L.nueva(), mal = [];
  for (const [g, k] of Object.entries(LLAVE)) for (const v of NUEVO[g]) { L.ponerMk(s, k, v); if (s.ap.mk[k] !== v) mal.push(k + ' ' + v); }
  for (const a of NUEVO.ACABADOS_LABIO) { L.ponerMk(s, 'acabado', a); if (s.ap.mk.acabado !== a) mal.push('acabado ' + a); }
  for (const k of NUEVO.MK_EXTRAS) { L.ponerMk(s, k, true); if (s.ap.mk[k] !== true) mal.push(k); }
  revisa(!mal.length && NUEVO.MK_EXTRAS.every(k => s.ap.mk[k]), 'cada opción nueva se pone con un toque y los detalles se juntan', mal);

  // cada look se pone de un toque y solo usa opciones que existen
  const VALE = { sombra: BB.SOMBRAS, delineado: BB.DELINEADOS, pestanas: BB.PESTANAS_MK, rubor: BB.RUBORES, labios: BB.LABIALES, acabado: BB.ACABADOS_LABIO };
  const malLk = [];
  for (const id of Object.keys(BB.MK_LOOKS)) {
    const mk = BB.MK_LOOKS[id].mk;
    for (const [k, v] of Object.entries(mk)) if (VALE[k] ? !VALE[k][v] : !(BB.MK_EXTRAS[k] || k === 'brillo' || k === 'glow') || v !== true) malLk.push(id + '.' + k);
    if (mk.labios && !mk.acabado) malLk.push(id + ' sin acabado');
    if (!L.lookMk(s, id).ok || JSON.stringify(s.ap.mk) !== JSON.stringify(mk)) malLk.push(id + ' no se pone');
  }
  revisa(!malLk.length, 'los 8 looks se ponen de un toque y cada llave existe', malLk);
  const nuevosEnLooks = Object.entries(NUEVO).filter(([g]) => g !== 'MK_LOOKS').flatMap(([g, ids]) => ids.filter(id => !Object.values(BB.MK_LOOKS).some(lk => g === 'MK_EXTRAS' ? lk.mk[id] : g === 'ACABADOS_LABIO' ? lk.mk.acabado === id : lk.mk[LLAVE[g]] === id)).map(id => g + '.' + id));
  revisa(nuevosEnLooks.length <= 14, 'los looks usan muchas de las opciones nuevas', nuevosEnLooks);
  L.lookMk(s, 'fiesta'); L.guardaMk(s); L.dormir(s); revisa(!Object.keys(s.ap.mk).length, 'en la noche se desmaquilla');
  L.poneMkLook(s); revisa(s.ap.mk.acabado === 'glitter' && s.ap.mk.destellos, 'y el look guardado (con lo nuevo) vuelve con un toque');
}
