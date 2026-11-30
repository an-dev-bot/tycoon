import fs from 'fs';
import path from 'path';
import { cargar, revisa, iguales, RAIZ } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Fase 2 parte 3: Liesel, Saskia y Alina existen, se conocen como cualquier amiga y no entran al chat de grupo';

export const PAREJAS = ['liesel', 'saskia', 'alina'];

export default async function () {
  const BB = await cargar(), P = BB.PERSONAS, L = BB.L, G = BB.GENTE;
  revisa(PAREJAS.every(id => P[id] && P[id].tipo === 'pareja'), 'están Liesel, Saskia y Alina como posibles parejas', PAREJAS.filter(id => !P[id]));
  if (!PAREJAS.every(id => P[id])) return;
  const nombres = { liesel: 'Liesel', saskia: 'Saskia', alina: 'Alina' };
  revisa(PAREJAS.every(id => P[id].nombre === nombres[id]), 'cada una con su nombre');
  const malT = PAREJAS.filter(id => { const d = P[id], t = d.nombre + ' ' + d.es + ' ' + d.en; return !/\S{3}/.test(d.es) || !/\S{3}/.test(d.en) || DINERO.test(t) || MARCAS.some(m => t.toLowerCase().includes(m)); });
  revisa(!malT.length, 'personalidad en español e inglés, sin dinero ni marcas', malT);
  const cumples = Object.values(P).map(p => p.cumple).filter(c => c !== undefined);
  revisa(PAREJAS.every(id => Number.isInteger(P[id].cumple) && P[id].cumple >= 1 && P[id].cumple <= 60) && new Set(cumples).size === cumples.length, 'cada una cumple un día distinto (de todas)', cumples);
  revisa(P.liesel.conoce === 'cafe' && P.saskia.conoce === 'parque' && P.alina.conoce === 'salon', 'a Liesel la conoce en el café, a Saskia en el parque y a Alina en el salón');
  revisa(PAREJAS.every(id => P[id].tonos.length && P[id].tonos.every(t => BB.TONOS[t])), 'a cada una le gusta un tono');
  // cara y cuerpo base, su pelo y su ropa existen, se dibujan distintas
  const base = Object.keys(BB.CARA_BASE), pisa = PAREJAS.filter(id => Object.keys(P[id].ap).some(k => base.includes(k)));
  revisa(!pisa.length, 'ninguna cambia la cara ni el cuerpo base en sus datos', pisa);
  const s0 = L.nueva({ piel: 'cacao', forma: 'ovalada' }, 'Mía', 9), V = Object.fromEntries(Object.keys(P).map(id => [id, G.vista(s0, id)]));
  revisa(PAREJAS.every(id => base.every(k => JSON.stringify(V[id][k]) === JSON.stringify(BB.CARA_BASE[k]))), 'dibujadas, tienen la cara y el cuerpo base');
  const D = { pelo: BB.PEINADOS, colorPelo: BB.PELOS_COLOR, luces: BB.LUCES, iris: BB.IRIS, pestanas: BB.PESTANAS, pecas: BB.PECAS, lunar: BB.LUNARES };
  const malAp = PAREJAS.flatMap(id => Object.keys(P[id].ap).filter(k => !D[k] || !D[k][P[id].ap[k]]).map(k => id + ' ' + k));
  const malRopa = PAREJAS.flatMap(id => P[id].looks.flatMap((lk, i) => Object.entries(lk).filter(([c, [pid, color]]) => !BB.CATALOGO[pid] || BB.CATALOGO[pid].capa !== c || !BB.CATALOGO[pid].colores.includes(color)).map(([c]) => id + ' look' + i + ' ' + c)));
  revisa(!malAp.length && !malRopa.length && PAREJAS.every(id => P[id].looks.length >= 2), 'su peinado, color y sus 2 looks existen en el juego', [...malAp, ...malRopa]);
  let roto = ''; const figs = {}; for (const id of Object.keys(P)) try { figs[id] = BB.ELLA.figura(V[id]); } catch (e) { roto = id + ': ' + e.message; }
  revisa(!roto, 'se dibujan', roto); if (roto) return;
  const igual = PAREJAS.flatMap(a => Object.keys(P).filter(b => b !== a && iguales(figs[a], figs[b])).map(b => a + ' = ' + b));
  revisa(!igual.length, 'cada una se ve distinta de todas las demás', igual);
  // en la partida
  revisa(PAREJAS.every(id => { const g = s0.gente[id]; return g && !g.conocida && g.estado === 'amigas' && g.carino === 0 && Array.isArray(g.regalos); }), 'en una partida nueva no se conocen, son «amigas» y el cariño está en 0');
  const sinEllas = L.copia(s0); for (const id of PAREJAS) delete sinEllas.gente[id];
  const viejas = { v2: fs.readFileSync(path.join(RAIZ, 'pruebas/partida_v2.json'), 'utf8'), v3: JSON.stringify(sinEllas) }, mal = [];
  for (const [k, txt] of Object.entries(viejas)) { const q = BB.G.abrir(txt); if (!q || !PAREJAS.every(id => q.gente[id] && q.gente[id].estado === 'amigas' && !q.gente[id].conocida)) mal.push(k); }
  revisa(!mal.length, 'las partidas viejas abren con las 3, sin conocerlas y sin novia', mal);
  // las escritas de conocerse y de cada nivel
  const E2 = BB.PLATICAS.escritas, faltan = PAREJAS.flatMap(id => ['conocer', 'nivel1', 'nivel2', 'nivel3'].filter(k => !E2[id + '.' + k]).map(k => id + '.' + k));
  revisa(!faltan.length, 'cada una tiene escritas sus pláticas de conocerse y de cada nivel de amistad', faltan);
  // conocerla en el café
  let vista = null; for (let sem = 1; sem < 40 && !vista; sem++) { const s = L.nueva({}, 'Mía', 400 + sem); s.dia = 2; if (G.aparece(s, 'cafe') === 'liesel') vista = s; }
  revisa(vista && vista.gente.liesel.conocida && vista.platica && vista.platica.clave === 'liesel.conocer', 'en el café, desde el día 2, a veces aparece Liesel y se presenta con su plática escrita');
  // el grupo es solo de amigas
  const s = L.nueva({}, 'Mía', 77); Object.assign(s.gente.liesel, { conocida: true, nivel: 40 });
  revisa(G.grupo && G.grupo(s).length === 2 && !G.grupo(s).includes('liesel') && G.conocidas(s).includes('liesel'), 'Liesel es conocida, pero el grupo sigue siendo de las amigas');
  for (let d = 0; d < 30; d++) { if (s.grupo.pend) G.respondeGrupo(s, 0); L.dormir(s); }
  const deEllas = s.mensajes.filter(m => m.de === 'grupo' && m.quien === 'liesel');
  revisa(!deEllas.length && BB.TEL.hilos(s).some(h => h.de === 'liesel'), 'en 30 días Liesel nunca escribe en el grupo, y sí tiene su propio hilo', deEllas.length);
  const pz = BB.ECO.gente.pareja;
  revisa(pz && pz.cita === 50 && pz.novia === 60 && pz.enfria.dias === 2 && pz.citas && pz.citas.cafe.includes('cena'), 'los números de la pareja están en datos/economia.js');
}
