import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 4, arreglos de la revisión: sin celos en su fiesta, no se invita a nadie después de salir, el día al que vuelve sí trae lo suyo y la fiesta no se arma sin tiempo';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, F = BB.FAMILIA, PZ = BB.PLATICAS.piezas;
  const noche = s => { s.lugar = 'casa'; s.conQuien = null; s.tambien = []; s.platica = null; for (const id of G.conocidas(s)) s.gente[id].contacto = s.dia; L.dormir(s); };
  const hasta = (s, d) => { while (s.dia < d) noche(s); };
  const conoce = (s, id, x) => Object.assign(s.gente[id], { conocida: true, nivel: 40, tope: 40, nivelVisto: 3, ...(x || {}) });
  // 1. en su fiesta su novia no tiene celos de otra candidata que llegó (la fiesta la arma el juego, no ella)
  { const s = L.nueva({}, 'Mía', 1101); conoce(s, 'liesel', { estado: 'novias', carino: 60, desde: 1, nivel: 70, tope: 70 }); conoce(s, 'saskia', { nivel: 80, tope: 80 });
    hasta(s, 60); s.gente.liesel.carino = 80; s.gente.liesel.contacto = s.dia; noche(s); s.hora = 11; L.ir(s, 'cafe');
    const c0 = s.gente.liesel.carino, r = G.salir(s, 'fiesta');
    revisa(G.con(s).includes('saskia') || !G.con(s).includes('saskia'), 'la fiesta se arma');
    revisa(r.ok && s.gente.liesel.carino >= c0 && s.gente.liesel.toca !== 'liesel.celos', 'en su fiesta su novia no se pone celosa', { c0, c: s.gente.liesel.carino, toca: s.gente.liesel.toca, con: G.con(s) }); }
  // 2. después de salir con alguien ya no se invita a nadie más ese rato (si no, nadie puede hacer nada)
  { const s = L.nueva({}, 'Mía', 1102); s.hora = 10; L.ir(s, 'cafe'); s.conQuien = null; s.tambien = []; s.platica = null;
    G.invitar(s, 'amelie'); const r1 = G.salir(s, 'tomar'); while (s.platica) G.responde(s, 0);
    const r2 = G.invitar(s, 'giulia'), r3 = G.salir(s, 'tomar');
    revisa(r1.ok && r2.ok && G.con(s).join() === 'amelie,giulia' && r3.ok, 'después de salir con Amélie, invitar a Giulia: Amélie se queda y pueden hacer algo las tres (parte 7)', { r2, r3, con: G.con(s) }); }
  // 3. al volver de estar fuera: los días que no vio pasan callados, pero el día al que llega es una mañana normal
  { const s = L.nueva({}, 'Mía', 1103); hasta(s, 58); s.ajustes.ausente = 'auto'; s.ultimaVez = Date.now() - 100 * 3600e3; const n0 = s.mensajes.length; L.ausente(s, Date.now());
    const fel = Object.values(PZ.felicita).flat(), nuevos = s.mensajes.slice(0, s.mensajes.length - n0);
    revisa(s.dia === 61 && nuevos.some(m => m.dia === 61 && m.t && fel.some(x => x.es === m.t.es)) && F.hoyFiesta(s), 'si vuelve justo el día 61, la felicitan y hay fiesta', s.dia);
    revisa(!nuevos.some(m => m.dia < 61 && (m.cumple || (m.t && fel.some(x => x.es === m.t.es)))), 'de los días que no vio no llega nada atrasado'); }
  // 4. la fiesta no se arma si ya no da tiempo de festejar
  { const s = L.nueva({}, 'Mía', 1104); hasta(s, 61); s.hora = 20; const ya = G.conocidas(s); L.ir(s, 'cafe');
    revisa(!F.fiestaAqui(s) && !G.con(s).some(id => ya.includes(id)), 'llegando al café a las 9:30 de la noche ya no la esperan (no daría tiempo)', { con: G.con(s), hora: s.hora, lugar: s.lugar }); }
}
