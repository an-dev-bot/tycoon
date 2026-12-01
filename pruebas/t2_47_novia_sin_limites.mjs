import { cargar, revisa } from './comun.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'Tu novia sin límites: vive contigo y hace todo contigo (no cuenta en el grupo, sin hora en casa, citas aunque haya amigas, besitos y excursión sin espera), y siestas y dormir juntas';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, T = BB.TEXTOS, Z = BB.ECO.gente.pareja, E = BB.ECO.gente;
  // su novia vive con ella; Amélie, Giulia, Freja y Kasia son sus amigas
  const casa = (sem, hora = 10, vive = true) => { const s = L.nueva({}, 'Mía', sem); s.tutorial = 0; s.dia = 40; s.lugar = 'casa'; s.hora = hora; s.conQuien = null; s.tambien = []; s.platica = null; s.familia.evento = null;
    Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 60, desde: 1, vive });
    for (const k of ['amelie', 'giulia', 'freja', 'kasia']) Object.assign(s.gente[k], { conocida: true, nivel: 60, tope: 60, nivelVisto: 2, novia: null });
    if (vive) PA.llegaConmigo(s); return s; };
  const ciudad = (sem, lugar = 'cafe') => { const s = casa(sem, 9); L.ir(s, lugar); s.platica = null; return s; };
  // 1. no cuenta en el grupo: con ella van 3 amigas más
  { const s = ciudad(4701); const r = ['amelie', 'giulia', 'freja'].map(k => G.invitar(s, k));
    revisa(r.every(x => x.ok) && G.con(s).length === 4 && G.con(s).includes('liesel'), 'con su novia, todavía caben 3 amigas', { r, con: G.con(s) });
    revisa(G.invitar(s, 'kasia').error === 'e_grupo_lleno', 'la cuarta amiga ya no cabe (el grupo de amigas sigue siendo de 3)');
    const x = ciudad(4702); x.conQuien = null; x.tambien = []; for (const k of ['amelie', 'giulia', 'freja']) G.invitar(x, k); L.ir(x, 'parque'); x.platica = null; for (const k of ['amelie', 'giulia', 'freja']) G.invitar(x, k);
    revisa(G.con(x).includes('liesel'), 'aunque el grupo esté lleno, su novia siempre va con ella', G.con(x)); }
  // 2. sin hora en casa con ella (las amigas, hasta las 22 h)
  { const s = casa(4703, 23.5), l = G.lista(s), k = l.find(a => a !== 'excursion');
    revisa(k && G.salir(s, k).ok, 'en casa a las 23:30, con su novia: algo juntas todavía', { l, k }); s.platica = null;
    revisa(G.invitar(s, 'amelie').error === 'e_tarde_casa', 'a las amigas, a casa solo hasta las 22 h');
    const n = casa(4704, 23, false); revisa(G.invitar(n, 'liesel').ok, 'a su novia (aunque no viva ahí) a cualquier hora'); }
  // 3. citas aunque haya amigas
  { const s = ciudad(4705); G.invitar(s, 'amelie'); const l = G.lista(s);
    revisa(l.includes('malteada') && l.includes('tomar'), 'con su novia y Amélie en el café: citas y cosas de amigas', l);
    const c0 = s.gente.liesel.carino, n0 = s.gente.amelie.nivel, r = G.salir(s, 'malteada');
    revisa(r.ok && s.gente.liesel.carino - c0 >= Z.citaSube - 1e-9 && s.gente.amelie.nivel > n0, 'la cita con amigas: a su novia le sube el cariño como cita, y la amistad con Amélie también', { d: s.gente.liesel.carino - c0 });
    revisa(s.album[0].k === 'sal_malteada' && s.album[0].quien === 'liesel' && (s.album[0].con || []).includes('amelie'), 'en el álbum: la cita con su novia, con Amélie ahí', s.album[0]);
    revisa(s.platica && s.platica.id === 'liesel', 'después de la cita platica con su novia'); s.platica = null;
    const h = casa(4706, 9); G.invitar(h, 'amelie'); revisa(G.lista(h).includes('excursion'), 'la excursión también con amigas', G.lista(h));
    revisa(PA.momento(s, 'liesel', 'baile').ok, 'momentitos también con amigas'); }
  // 4. besitos y excursión sin espera
  { const s = ciudad(4707); G.salir(s, G.lista(s)[0]); s.platica = null; const a = PA.besito(s), b = PA.besito(s);
    revisa(a.ok && b.ok, 'más de un besito al día', b); revisa(s.album.filter(x => x.k === 'beso' && x.dia === s.dia).length === 1, 'y en el álbum queda uno por día');
    const x = casa(4708, 8); G.salir(x, 'excursion'); x.platica = null; x.dia++; x.hora = 8; L.ir(x, 'cafe'); L.ir(x, 'casa'); x.hora = 8; x.platica = null;
    revisa(G.lista(x).includes('excursion'), 'al día siguiente, otra excursión si quiere', G.lista(x)); }
  // 5. siesta juntas y dormir juntas
  { const s = casa(4709, 14), c0 = s.gente.liesel.carino;
    revisa(G.lista(s).includes('siestaJuntas'), 'en casa con su novia: «Siesta juntas»', G.lista(s));
    revisa(G.salir(s, 'siestaJuntas').ok && s.gente.liesel.carino > c0 && s.album[0].k === 'sal_siestaJuntas', 'la siesta juntas: cariño y recuerdo'); s.platica = null;
    s.hora = 23; const c1 = s.gente.liesel.carino, r = L.dormir(s);
    revisa(r.ok && r.juntas === 'liesel' && s.gente.liesel.carino > c1 - Z.enfria.baja - 1e-9 && G.con(s).includes('liesel'), 'duermen juntas y despiertan juntas', r);
    const n = casa(4710, 20, false); G.invitar(n, 'liesel'); n.platica = null; revisa(L.dormir(n).juntas === 'liesel', 'si su novia está en casa con ella al dormir, también duermen juntas');
    const sola = casa(4711, 20, false); revisa(!L.dormir(sola).juntas, 'sin ella en casa, duerme sola'); }
  // 5b. baño de burbujas juntas: en casa, solo las dos; con amigas en casa, ni siesta ni baño juntas
  { const s = casa(4712, 15), c0 = s.gente.liesel.carino;
    revisa(G.lista(s).includes('banoJuntas') && G.salir(s, 'banoJuntas').ok && s.gente.liesel.carino > c0 && s.album[0].k === 'sal_banoJuntas', 'baño de burbujas juntas: cariño y recuerdo', G.lista(s)); s.platica = null;
    G.invitar(s, 'amelie'); const l = G.lista(s); revisa(!l.includes('banoJuntas') && !l.includes('siestaJuntas') && l.includes('cenaCasa'), 'con Amélie en casa: las otras citas sí, el baño y la siesta juntas no', l); }
  // 6. todo tiene su nombre y es tierno (nada de más)
  { const ks = ['act_siestaJuntas', 'al_sal_siestaJuntas', 'du_juntas', 'act_banoJuntas', 'al_sal_banoJuntas'], falta = ks.filter(k => !T.es[k] || !T.en[k]);
    revisa(!falta.length && BB.ICONOS.sal_siestaJuntas && BB.ICONOS.sal_banoJuntas, 'nombres, recuerdo, aviso e iconito en los dos idiomas', falta);
    const txt = ks.flatMap(k => [T.es[k], T.en[k]]).filter(Boolean), INTIMO = /cama|\bbed\b|sexy|desnud|naked|slept together|sleep together|ropa interior|underwear|toalla|towel|bikini|piel|skin|cuerpo|body/i;
    revisa(txt.every(x => !DINERO.test(x) && !MARCAS.some(m => x.toLowerCase().includes(m)) && !INTIMO.test(x)), 'sin dinero, sin marcas y sin nada íntimo', txt); }
}
