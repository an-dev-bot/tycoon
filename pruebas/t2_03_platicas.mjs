import { cargar, revisa } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Fase 2: pláticas donde ella elige qué responder (las importantes escritas a mano, las de diario armadas con piezas)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PL = BB.PLATICAS, P = BB.PERSONAS, E = BB.ECO.gente;
  const AM = ['amelie', 'giulia', 'freja', 'kasia'], LUG = ['cafe', 'parque', 'probador', 'salon'], TONOS = Object.keys(BB.TONOS);
  revisa(PL && PL.escritas && PL.piezas && PL.bromas, 'existen las pláticas escritas, las piezas y las bromas internas');
  if (!PL) return;
  // las escritas que de verdad pueden salir: conocerse (las que no se conocen al empezar) y cada nivel que todavía le falta
  const deben = AM.flatMap(id => [...(P[id].conoce !== 'inicio' ? ['conocer'] : []), ...[1, 2, 3].filter(n => n > G.rango(P[id].conoce === 'inicio' ? E.inicial : E.conocer.nivel)).map(n => 'nivel' + n)].map(k => id + '.' + k));
  const faltan = deben.filter(k => !PL.escritas[k]);
  revisa(!faltan.length, `las ${deben.length} pláticas escritas a mano (conocerse y subir de nivel con cada una)`, faltan);
  const ok2 = t => t && /\S{2}/.test(t.es) && /\S{2}/.test(t.en) && !DINERO.test(t.es + ' ' + t.en) && !MARCAS.some(m => (t.es + ' ' + t.en).toLowerCase().includes(m));
  const malE = [];
  for (const k in PL.escritas) { const p = PL.escritas[k]; const corta = /.todavia$|^novia.discute$/.test(k); if (!(p.pasos.length >= (corta ? 2 : 3) && p.pasos.length <= 4)) malE.push(k + ' pasos'); p.pasos.forEach((x, i) => { if (!ok2(x.dice) || !(x.opciones.length >= 2 && x.opciones.length <= 3)) malE.push(k + ' ' + i); for (const o of x.opciones) if (!TONOS.includes(o.tono) || !ok2(o) || !ok2(o.responde) || (o.broma && !ok2(PL.bromas[o.broma]))) malE.push(k + ' ' + i + ' opción'); }); }
  revisa(!malE.length, 'cada escrita: 3 o 4 pasos, 2 o 3 respuestas con su tono, todo en español e inglés, sin dinero ni marcas', malE);
  const pz = PL.piezas, listas = [...TONOS.map(t => ['saludo ' + t, pz.saludo[t]]), ...TONOS.flatMap(t => [['reacción ' + t + ' gusta', pz.reaccion[t].gusta], ['reacción ' + t + ' otra', pz.reaccion[t].otra]]), ...LUG.map(l => ['tema ' + l, pz.tema[l]])];
  const cortas = listas.filter(([, l]) => !l || l.length < 6).map(([n]) => n);
  const malP = listas.flatMap(([n, l]) => (l || []).filter(x => x.dice ? !ok2(x.dice) || !TONOS.every(t => ok2(x.op[t])) : !ok2(x)).map(() => n));
  revisa(!cortas.length && !malP.length && LUG.every(l => pz.tema[l].length >= 8), 'piezas de diario: al menos 6 saludos y reacciones por tono y 8 temas por lugar, en los dos idiomas', [...cortas, ...malP]);

  // recorrer todas las respuestas de todas las escritas: nunca baja; la de su tono sube más
  const nueva = () => { const s = L.nueva({}, 'Mía', 31); s.lugar = 'cafe'; for (const id of AM) Object.assign(s.gente[id], { conocida: true }); return s; };
  const baja = [], tonoNo = [];
  for (const k in PL.escritas) {
    const [id0] = k.split('.'), id = P[id0] ? id0 : 'liesel', pasos = PL.escritas[k].pasos; // las compartidas (novia.*) las dice su novia
    for (let i = 0; i < pasos[0].opciones.length; i++) {
      const s = nueva(), antes = s.gente[id].nivel; s.platica = { id, clave: k, paso: 0 };
      for (let p = 0; p < pasos.length; p++) { const r = G.responde(s, Math.min(i, pasos[p].opciones.length - 1)); if (!r.ok) baja.push(k + ' no respondió'); }
      if (s.gente[id].nivel < antes) baja.push(k + ' opción ' + i);
    }
  }
  revisa(!baja.length, 'ninguna respuesta de ninguna plática escrita baja la amistad', baja);
  { const a = nueva(), b = nueva(); a.platica = { id: 'freja', clave: 'freja.conocer', paso: 0 }; b.platica = { id: 'freja', clave: 'freja.conocer', paso: 0 };
    const pasos = PL.escritas['freja.conocer'].pasos; for (const x of pasos) { const fav = x.opciones.findIndex(o => P.freja.tonos.includes(o.tono)), otra = x.opciones.findIndex(o => !P.freja.tonos.includes(o.tono)); G.responde(a, fav < 0 ? 0 : fav); G.responde(b, otra < 0 ? 0 : otra); }
    revisa(a.gente.freja.nivel > b.gente.freja.nivel, 'la respuesta con el tono que le gusta a cada una sube un poquito más'); }
  // la plática termina sola y se cierra
  { const s = nueva(); G.platica(s, 'amelie'); let n = 0, r; do { r = G.responde(s, 0); n++; } while (r.ok && !r.fin && n < 10); revisa(r.fin && s.platica === null && n >= 3 && n <= 4, 'una plática de diario tiene 3 o 4 intercambios y se cierra al final', n); }
  revisa(G.responde(nueva(), 0).ok === false, 'responder sin plática abierta no truena');
  // subir de nivel: la siguiente plática es la escrita de ese nivel, una sola vez
  { const s = nueva(); s.gente.amelie.nivel = 52; const p = G.platica(s, 'amelie'); revisa(p.clave === 'amelie.nivel2', 'al llegar a buenas amigas, su siguiente plática es la escrita de ese nivel', p);
    let r; do { r = G.responde(s, 0); } while (!r.fin); const q = G.platica(s, 'amelie'); revisa(!q.clave && s.gente.amelie.nivelVisto === 2, 'y ya no se repite: la que sigue es de diario'); }
  // bromas internas: nacen en una escrita y luego salen en las de diario
  { const s = nueva(), k = Object.keys(PL.escritas).find(c => PL.escritas[c].pasos.some(x => x.opciones.some(o => o.broma))), [id] = k.split('.'); s.platica = { id, clave: k, paso: 0 };
    let broma = null; for (const x of PL.escritas[k].pasos) { const i = Math.max(0, x.opciones.findIndex(o => o.broma)), r = G.responde(s, i); if (r.broma) broma = r.broma; }
    revisa(broma && s.gente[id].bromas.some(b => b.k === broma), 'una respuesta puede dejar una broma interna guardada', k);
    let sale = false; for (let i = 0; i < 12 && !sale; i++) { G.platica(s, id); const t = G.texto(s, 'es'); sale = t.dice.includes(PL.bromas[broma].es); let r; do { r = G.responde(s, 0); } while (!r.fin); }
    revisa(sale, 'y luego sale en sus pláticas de diario («¿te acuerdas…?»)'); }
  // cambiar de idioma a media plática
  { const s = nueva(); G.platica(s, 'giulia'); const es = G.texto(s, 'es'); G.responde(s, 1); const en = G.texto(s, 'en'), en0 = (() => { const c = L.copia(s); c.platica.paso = 0; return G.texto(c, 'en'); })();
    revisa(JSON.stringify(s.platica).match(/[áéíóúñ¿¡]/) === null && en.dice && en.opciones.length === 3 && en0.dice !== es.dice && en.opciones.every(o => o.texto && o.tono), 'a media plática se puede cambiar de idioma: guarda llaves, no textos'); }
  // las de diario no se repiten seguidas
  { const s = nueva(); let prev = '', rep = 0; for (let i = 0; i < 50; i++) { G.platica(s, 'amelie'); const k = JSON.stringify(s.platica.armada); if (k === prev) rep++; prev = k; s.platica = null; } revisa(!rep, '50 pláticas de diario seguidas en el café: nunca la misma dos veces seguidas', rep); }
  // las opciones de las de diario: una de cada tono
  { const s = nueva(); G.platica(s, 'kasia'); const t = G.texto(s, 'en'); revisa(t.opciones.map(o => o.tono).sort().join() === [...TONOS].sort().join(), 'en las de diario siempre hay una respuesta dulce, una chistosa y una tranquila'); }
}
