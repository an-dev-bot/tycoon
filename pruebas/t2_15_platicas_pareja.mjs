import { cargar, revisa } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { PAREJAS } from './t2_14_candidatas.mjs';
export const titulo = 'Fase 2 parte 3: las pláticas de pareja escritas a mano (cita, novias, celos, aniversario) y sus mensajitos, tiernas y en los dos idiomas';

export const INTIMO = /sexy|sexual|cama juntas|desnud|naked|bed together|lencer|lingerie|mi cama|my bed|y de ti[.!]|craving[^.]*[.] and you|\bsex\b/i;
export const ACTS = ['cena', 'postre', 'flores', 'atardecer', 'picnicCita', 'fotoCita', 'spa', 'unasJuntas', 'aJuego', 'vestir'];

export default async function () {
  const BB = await cargar(), PL = BB.PLATICAS, E2 = PL.escritas, TONOS = ['dulce', 'chistosa', 'tranquila'];
  const bien = t => t && typeof t.es === 'string' && typeof t.en === 'string' && /\S{2}/.test(t.es) && /\S{2}/.test(t.en);
  const limpio = t => !DINERO.test(t.es + ' ' + t.en) && !MARCAS.some(m => (t.es + ' ' + t.en).toLowerCase().includes(m)) && !INTIMO.test(t.es + ' ' + t.en);
  // las escritas
  const quiero = [...PAREJAS.flatMap(id => [['cita', 3], ['si', 3], ['celos', 3], ['bajo', 3], ['aniversario', 3], ['todavia', 2]].map(([k, n]) => [id + '.' + k, n])), ['novia.discute', 2]];
  const mal = [];
  for (const [k, n] of quiero) {
    const p = E2[k]; if (!p) { mal.push(k + ' no existe'); continue; }
    if (p.pasos.length !== n) mal.push(k + ' pasos ' + p.pasos.length);
    p.pasos.forEach((x, i) => {
      if (!bien(x.dice) || !limpio(x.dice)) mal.push(k + ' ' + i + ' dice');
      if (x.opciones.length !== 3 || TONOS.some(t => !x.opciones.some(o => o.tono === t))) mal.push(k + ' ' + i + ' tonos');
      for (const o of x.opciones) if (!bien(o) || !bien(o.responde) || !limpio(o) || !limpio(o.responde) || (o.broma && !bien(PL.bromas[o.broma]))) mal.push(k + ' ' + i + ' ' + o.tono);
    });
  }
  revisa(!mal.length, `las ${quiero.length} pláticas de pareja: cada paso con 3 respuestas (dulce, chistosa, tranquila), todo en es/en, sin dinero, marcas ni nada íntimo`, mal);
  const texto = (k, l) => E2[k] ? E2[k].pasos.map(x => x.dice[l] + ' ' + x.opciones.map(o => o[l] + ' ' + o.responde[l]).join(' ')).join(' ') : '';
  revisa(PAREJAS.every(id => /bes(it)?o/i.test(texto(id + '.si', 'es')) && /kiss/i.test(texto(id + '.si', 'en'))), 'al hacerse novias hay un besito (en las dos lenguas)');
  revisa(PAREJAS.every(id => /todav[ií]a/i.test(texto(id + '.todavia', 'es')) && /encant/i.test(texto(id + '.todavia', 'es'))), '«todavía no, pero me encantas» cuando aún no');
  // los mensajitos
  const z = (PL.piezas && PL.piezas.pareja) || {}, malP = [];
  const lista = (nombre, l, n) => { if (!Array.isArray(l) || l.length < n) malP.push(nombre + ' faltan'); else l.forEach((x, i) => { if (!bien(x) || !limpio(x)) malP.push(nombre + ' ' + i); }); };
  for (const t of TONOS) {
    lista('celos.' + t, z.celos && z.celos[t], 3); lista('extrano.' + t, z.extrano && z.extrano[t], 2); lista('aniversario.' + t, z.aniversario && z.aniversario[t], 2);
    lista('regresa.' + t, z.regresa && z.regresa[t], 2); lista('bajo.' + t, z.bajo && z.bajo[t], 1); lista('favorito.' + t, z.favorito && z.favorito[t], 2);
    lista('buenos.dia.' + t, z.buenos && z.buenos[t] && z.buenos[t].dia, 4); lista('buenos.noche.' + t, z.buenos && z.buenos[t] && z.buenos[t].noche, 4);
    for (const r of ['encanta', 'todo', 'reacciona']) lista('nuevo.resp.' + r + '.' + t, z.nuevo && z.nuevo.resp && z.nuevo.resp[r] && z.nuevo.resp[r][t], 2);
  }
  for (const k of ['encanta', 'antes', 'todo']) if (!z.nuevo || !bien(z.nuevo.op && z.nuevo.op[k])) malP.push('nuevo.op.' + k);
  for (const id of PAREJAS) {
    if (!bien(z.termina && z.termina[id])) malP.push('termina.' + id);
    const rg = z.regalos && z.regalos[id]; if (!Array.isArray(rg) || rg.length < 6) malP.push('regalos.' + id); else rg.forEach((r, i) => { if (!bien(r.nombre) || !bien(r.dice) || !limpio(r.nombre) || !limpio(r.dice)) malP.push('regalos.' + id + ' ' + i); });
  }
  for (const a of ACTS) lista('despuesCita.' + a, z.despuesCita && z.despuesCita[a], 2);
  if (z.favorito) for (const t of TONOS) for (const x of z.favorito[t] || []) if (!x.es.includes('{lugar}') || !x.en.includes('{lugar}')) malP.push('favorito sin {lugar}');
  revisa(!malP.length, 'los mensajitos de pareja (celos, te extraño, aniversario, buenos días, regalitos, después de cada cita, opinar de sus cambios) están completos y tiernos', malP);
  const celos = TONOS.flatMap(t => (z.celos || {})[t] || []);
  revisa(celos.length && celos.every(x => !/odio|grit|hate|yell|nunca más|never again/i.test(x.es + ' ' + x.en)), 'los celos son tiernos, sin pelea');
}
