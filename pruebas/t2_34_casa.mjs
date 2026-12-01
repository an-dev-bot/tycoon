import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 6: invitar a casa (amigas, su novia, mamá; Ilona no), lo que hacen en casa según con quién y la hora, y al dormir se van';

export const CASA_AMIGAS = ['peli', 'cocinarJuntas', 'teCasa', 'unasCasa', 'hornearAmigas'];
export const CASA_PAREJA = ['cenaCasa', 'estrellas', 'peli', 'cocinarJuntas', 'hornear', 'maraton', 'fuerte', 'cafeManana', 'plantas'];

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, T = BB.TEXTOS;
  const enCasa = (sem, hora = 12) => { const s = L.nueva({}, 'Mía', sem); s.hora = hora; s.lugar = 'casa'; s.conQuien = null; s.tambien = []; s.platica = null; return s; };
  // 1. a casa se invita a sus amigas, a mamá y a su novia; a Ilona no
  { const s = enCasa(1601); const r = G.invitar(s, 'amelie');
    revisa(r.ok && s.conQuien === 'amelie', 'invitar a Amélie a su casa', r);
    revisa(G.invitar(s, 'mama').ok && G.invitar(s, 'giulia').ok && G.con(s).length === 3 && !G.invitar(s, 'mentora').ok, 'hasta 3: Amélie, mamá y Giulia; a Ilona no se le invita'); }
  { const s = enCasa(1602, 22.5); const r = G.invitar(s, 'amelie');
    revisa(!r.ok && T.es[r.error] && T.en[r.error], 'muy tarde (después de las 22 h) ya no viene nadie', r); }
  // 2. qué hacen en casa
  { const s = enCasa(1603); G.invitar(s, 'amelie');
    revisa(JSON.stringify(G.lista(s)) === JSON.stringify(CASA_AMIGAS), 'con amigas: peli, cocinar, té, uñas y hornear galletas', G.lista(s));
    const s2 = enCasa(1604); G.invitar(s2, 'mama'); revisa(JSON.stringify(G.lista(s2)) === JSON.stringify(BB.ECO.gente.familia.casa), 'con mamá sola: lo de su visita (té y cocinar)', G.lista(s2));
    const nov = h => { const x = enCasa(1605, h); Object.assign(x.gente.liesel, { conocida: true, nivel: 70, estado: 'novias', carino: 70, desde: 1 }); G.invitar(x, 'liesel'); return G.lista(x); };
    const m = nov(12), n = nov(20), d = nov(9);
    revisa(['cenaCasa', 'hornear', 'maraton', 'fuerte', 'plantas', 'peli', 'cocinarJuntas'].every(k => m.includes(k)) && !m.includes('estrellas') && !m.includes('cafeManana'), 'a solas con su novia a mediodía: cita en casa y cosas juntas', m);
    revisa(n.includes('estrellas') && !n.includes('cafeManana') && d.includes('cafeManana') && !d.includes('estrellas'), 'las estrellas en la noche, el café de la mañana temprano', { n, d }); }
  // 3. hacer algo juntas en casa: sube la amistad, mueve el reloj, queda en el álbum y luego platican de cosas de casa
  { const s = enCasa(1606); G.invitar(s, 'amelie'); const n0 = s.gente.amelie.nivel, h0 = s.hora, r = G.salir(s, 'peli');
    revisa(r.ok && s.gente.amelie.nivel > n0 && s.hora === h0 + BB.ECO.gente.salidaHoras && s.album[0].k === 'sal_peli', 'noche de peli con Amélie en casa', { r, k: s.album[0].k });
    G.platica(s, 'amelie'); revisa(s.platica && s.platica.armada && s.platica.armada.lugar === 'casa', 'después platican de cosas de casa'); }
  // 4. con su novia: cita en casa y besito
  { const s = enCasa(1607, 20); Object.assign(s.gente.liesel, { conocida: true, nivel: 70, nivelVisto: 3, estado: 'novias', carino: 70, desde: 1 }); G.invitar(s, 'liesel');
    revisa(G.salir(s, 'estrellas').ok && PA.besito(s).ok, 'ver las estrellas con su novia en casa, y besito'); }
  // 5. todo tiene su nombre e iconito
  { const todas = [...new Set([...CASA_AMIGAS, ...CASA_PAREJA])], falta = todas.filter(k => !T.es['act_' + k] || !T.en['act_' + k] || !T.es['al_sal_' + k] || !T.en['al_sal_' + k] || !BB.ICONOS['sal_' + k]);
    revisa(!falta.length && T.es.g_juntas && T.en.g_juntas, 'cada cosa de casa tiene nombre, recuerdo e iconito en los dos idiomas', falta); }
  // 6. al dormir se van a sus casas; desde el teléfono también se invita a casa
  { const s = enCasa(1608); G.invitar(s, 'amelie'); L.dormir(s); revisa(s.conQuien === null && !s.tambien.length, 'al dormir, sus invitadas se van');
    const s2 = L.nueva({}, 'Mía', 1609); s2.hora = 11; L.ir(s2, 'cafe'); s2.conQuien = null; const r = G.invitarA(s2, 'amelie', 'casa');
    revisa(r.ok && s2.lugar === 'casa' && s2.conQuien === 'amelie', 'desde el teléfono: «vente a mi casa»', r); }
}
