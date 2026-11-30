import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Fase 2: las 4 amigas existen, con su personalidad y su look, y todas tienen la cara y el cuerpo base';

export const AMIGAS = ['amelie', 'giulia', 'freja', 'kasia'];

export default async function () {
  const BB = await cargar(), P = BB.PERSONAS || {}, L = BB.L;
  revisa(AMIGAS.every(id => P[id] && P[id].tipo === 'amiga'), 'están Amélie, Giulia, Freja y Kasia como amigas', AMIGAS.filter(id => !P[id]));
  if (!AMIGAS.every(id => P[id])) return;
  const nombres = { amelie: 'Amélie', giulia: 'Giulia', freja: 'Freja', kasia: 'Kasia' };
  revisa(AMIGAS.every(id => P[id].nombre === nombres[id]), 'cada una con su nombre (con acento donde lo lleva)');
  const malT = AMIGAS.filter(id => { const d = P[id], t = d.nombre + ' ' + d.es + ' ' + d.en; return !/\S{3}/.test(d.es) || !/\S{3}/.test(d.en) || DINERO.test(t) || MARCAS.some(m => t.toLowerCase().includes(m)); });
  revisa(!malT.length, 'personalidad en español e inglés, sin dinero ni marcas', malT);
  const cumples = AMIGAS.map(id => P[id].cumple);
  revisa(cumples.every(c => Number.isInteger(c) && c >= 1 && c <= 60) && new Set(cumples).size === 4, 'cada una cumple un día distinto del año del juego (1 a 60)', cumples);
  revisa(P.amelie.conoce === 'inicio' && P.giulia.conoce === 'inicio' && P.freja.conoce === 'parque' && P.kasia.conoce === 'probador', 'Amélie y Giulia ya la conocen; a Freja la conoce en el parque y a Kasia en el probador');
  revisa(BB.TONOS && ['dulce', 'chistosa', 'tranquila'].every(t => BB.TONOS[t] && BB.TONOS[t].nombre && BB.TONOS[t].en) && AMIGAS.every(id => P[id].tonos.length && P[id].tonos.every(t => BB.TONOS[t])), 'los tonos de plática (dulce, chistosa, tranquila) y a cada una le gusta alguno');
  // la cara y el cuerpo base no se pisan
  const base = Object.keys(BB.CARA_BASE), pisa = AMIGAS.filter(id => Object.keys(P[id].ap).some(k => base.includes(k)));
  revisa(!pisa.length, 'ninguna cambia la cara ni el cuerpo base en sus datos', pisa);
  const s = L.nueva({ piel: 'cacao', forma: 'ovalada' }, 'Mía', 9), V = Object.fromEntries(AMIGAS.map(id => [id, BB.GENTE.vista(s, id)]));
  const noBase = AMIGAS.filter(id => base.some(k => JSON.stringify(V[id][k]) !== JSON.stringify(BB.CARA_BASE[k])));
  revisa(!noBase.length, 'dibujadas, todas tienen la cara y el cuerpo base (aunque ella se haya hecho otra cara)', noBase);
  // su pelo y su ropa existen
  const D = { pelo: BB.PEINADOS, colorPelo: BB.PELOS_COLOR, luces: BB.LUCES, iris: BB.IRIS, pestanas: BB.PESTANAS, pecas: BB.PECAS, lunar: BB.LUNARES };
  const malAp = AMIGAS.flatMap(id => Object.keys(P[id].ap).filter(k => D[k] && !D[k][P[id].ap[k]]).map(k => id + ' ' + k));
  const malRopa = AMIGAS.flatMap(id => P[id].looks.flatMap((lk, i) => Object.entries(lk).filter(([c, [pid, color]]) => !BB.CATALOGO[pid] || BB.CATALOGO[pid].capa !== c || !BB.CATALOGO[pid].colores.includes(color)).map(([c]) => id + ' look' + i + ' ' + c)));
  revisa(!malAp.length && !malRopa.length && AMIGAS.every(id => P[id].looks.length >= 2), 'su peinado, color y sus 2 looks existen en el juego', [...malAp, ...malRopa]);
  // se dibujan, distintas entre ellas y de ella
  let roto = ''; const figs = {}; for (const id of AMIGAS) try { figs[id] = BB.ELLA.figura(V[id]); } catch (e) { roto = id + ': ' + e.message; }
  revisa(!roto, 'las 4 se dibujan', roto);
  if (roto) return;
  const yo = BB.ELLA.figura(L.vista(s)), igual = [];
  AMIGAS.forEach((a, i) => { if (iguales(figs[a], yo)) igual.push(a + ' = ella'); AMIGAS.slice(i + 1).forEach(b => { if (iguales(figs[a], figs[b])) igual.push(a + ' = ' + b); }); });
  revisa(!igual.length, 'cada una se ve distinta de las demás y de ella', igual);
  revisa(BB.ECO.gente && BB.ECO.gente.inicial === 30 && BB.ECO.gente.enfria.dias === 3 && BB.ECO.gente.lookDias === 3, 'los números de la amistad están en datos/economia.js');
}
