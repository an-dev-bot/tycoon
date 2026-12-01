import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Revisión de la parte 6: con su novia que vive con ella, las amigas siguen con una salida al día; mamá tiene su visita; al volver de días fuera está con ella; nunca se queda fuera del grupo, de la fiesta ni de una invitación; «muy tarde» no cuenta como hecho';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, F = BB.FAMILIA;
  const vive = (sem, extra) => { const s = L.nueva({}, 'Mía', sem); s.hora = 12; s.lugar = 'casa'; s.conQuien = null; s.tambien = []; s.platica = null; s.dia = 30;
    Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 80, desde: 1, vive: true }, extra || {}); PA.llegaConmigo(s); return s; };
  // 1. su novia + Amélie: Amélie solo una salida al día
  { const s = vive(3801); s.gente.amelie.conocida = true; G.invitar(s, 'amelie'); const n0 = s.gente.amelie.nivel;
    const a = G.salir(s, 'peli'); s.platica = null; const b = G.salir(s, 'teCasa'); s.platica = null;
    revisa(a.ok && b.ok, 'con su novia y Amélie: varias cosas juntas el mismo día (parte 7)', { a, b, n: [n0, s.gente.amelie.nivel] }); }
  // 2. mamá de visita con su novia en casa: su plática de visita
  { const s = vive(3802); s.familia.visita = { dia: s.dia, hecho: false }; s.hora = 12; F.recibe(s); const k = G.lista(s)[0], r = G.salir(s, k);
    revisa(r.ok && s.platica && s.platica.clave === 'mama.visita' && s.familia.visita.hecho, 'mamá de visita con ella y su novia: platican de su visita', { con: G.con(s), k, p: s.platica && s.platica.clave }); }
  // 3. volver después de días fuera: despierta con ella
  { const s = vive(3803), ahora = Date.now(); s.ajustes.ausente = 'auto'; s.ultimaVez = ahora - 10 * 3600000; const r = L.ausente(s, ahora);
    revisa(r.dias >= 1 && G.con(s).includes('liesel'), 'al volver de días fuera, su novia está con ella', { r, con: G.con(s) }); }
  // 4. Amélie va primero, su novia segunda; después de salir, invitar a Giulia no deja fuera a su novia
  { const s = vive(3804); L.ir(s, 'cafe'); s.platica = null; s.gente.amelie.conocida = true; s.gente.giulia.conocida = true; s.conQuien = 'amelie'; s.tambien = ['liesel'];
    G.salir(s, G.lista(s)[0]); s.platica = null; const r = G.invitar(s, 'giulia');
    revisa(r.ok && G.con(s).includes('giulia') && G.con(s).includes('liesel'), 'invitar a Giulia después de salir: su novia sigue ahí', G.con(s)); }
  // 5. «muy tarde» no cuenta como hecho
  { const s = vive(3805); s.gente.amelie.conocida = true; s.conQuien = 'liesel'; s.tambien = ['amelie']; s.hora = 23; const r = G.salir(s, 'peli');
    revisa(!r.ok && r.error === 'e_tarde' && !G.yaHizo(s, 'liesel', 'peli'), 'a las 23 h con una amiga en casa: «muy tarde», y la peli no queda como hecha', r);
    const x = vive(3806); x.conQuien = 'liesel'; x.tambien = []; x.hora = 23; revisa(G.salir(x, 'peli').ok, 'a solas con su novia, a cualquier hora (novia sin límites)'); }
  // 7. a su novia se le puede volver a invitar aunque ya hicieron algo hoy
  { const s = vive(3806); G.salir(s, 'peli'); s.platica = null; s.conQuien = null; s.tambien = []; const r = G.invitar(s, 'liesel');
    revisa(r.ok && G.con(s).includes('liesel') && G.puedeInvitar(s, 'liesel'), 'invitar otra vez a su novia (ya hicieron algo hoy)', r); }
  // 8. su fiesta de cumpleaños: su novia llega aunque ya hicieron algo hoy
  { const s = vive(3807); G.salir(s, 'cafeManana' === G.lista(s)[0] ? 'cafeManana' : 'peli'); s.platica = null; s.hora = 12; s.conQuien = null; s.tambien = []; s.familia.fiesta = { dia: s.dia, hecho: false };
    L.ir(s, BB.ECO.familia ? BB.ECO.familia.cumple.fiesta : 'cafe');
    revisa(G.con(s).includes('liesel'), 'en su fiesta de cumpleaños está su novia', G.con(s)); }
  // 6. en pantalla: «vente a mi casa» estando en casa se queda en la casa (no abre el mapa)
  const N = await abrir();
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=11,BB.app.s.gente.amelie.conocida=true,BB.L.ir(BB.app.s,'casa'),BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('casa'),1)`); await espera(200);
    await N.js("(BB.P.viaja('casa',q=>BB.GENTE.invitarA(q,'amelie','casa')),1)"); await espera(400);
    revisa(await N.js("BB.app.ui.tab==='casa'&&BB.app.s.conQuien==='amelie'&&!BB.app.ui.mapa"), 'invitar a casa estando en casa: se queda en la casa con Amélie', await N.js("({tab:BB.app.ui.tab,mapa:BB.app.ui.mapa,con:BB.app.s.conQuien})"));
    revisa(!N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
