import { cargar, revisa } from './comun.mjs';
import { PAREJAS } from './t2_14_candidatas.mjs';
export const titulo = 'Fase 2 parte 4: salidas en grupo (ella invita una por una, hasta 3: novia, mamá y amigas); en grupo son cosas de amigas, el besito sí, y celos solo de otra candidata';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, Z = BB.ECO.gente.pareja, PZ = BB.PLATICAS.piezas.pareja;
  if (!G.con) { revisa(false, 'existe G.con (con quién está ahora)'); return; }
  const nueva = (sem, lugar) => { const s = L.nueva({}, 'Mía', sem); for (const id of ['freja', 'kasia', ...PAREJAS]) Object.assign(s.gente[id], { conocida: true, nivel: 40, tope: 40, nivelVisto: 3 });
    Object.assign(s.gente.liesel, { estado: 'novias', carino: 50, desde: s.dia, contacto: s.dia, beso: 0 }); s.hora = 10; L.ir(s, lugar || 'cafe'); s.conQuien = null; s.tambien = []; s.platica = null; return s; };
  const celosos = s => BB.TEL.mensajes(s, 'liesel').filter(m => m.t && Object.values(PZ.celos).flat().some(x => x.es === m.t.es)).length;
  // invitar una por una, hasta 3
  { const s = nueva(501);
    for (const id of ['amelie', 'mama', 'liesel']) G.invitar(s, id);
    revisa(G.con(s).join() === 'amelie,mama,liesel' && s.conQuien === 'amelie', 'invita a Amélie, a mamá y a su novia, una por una: llegan las tres', G.con(s));
    const r0 = G.invitar(s, 'giulia'), r = G.invitar(s, 'freja'), r2 = G.invitar(s, 'amelie');
    revisa(r0.ok && !r.ok && r.error === 'e_grupo_lleno' && BB.TEXTOS.es.e_grupo_lleno && BB.TEXTOS.en.e_grupo_lleno && r2.ok && G.con(s).length === 4, 'su novia no cuenta: con 3 más ya no cabe nadie (aviso amable) y volver a invitar a una que ya está no la repite', r);
    // en grupo: cosas de amigas, no de cita
    revisa(G.salir(L.copia(s), 'cena').ok, 'con su novia en el grupo, también sus citas (novia sin límites)');
    const n0 = G.con(s).map(id => s.gente[id].nivel), c0 = s.gente.liesel.carino, r3 = G.salir(s, 'tomar');
    revisa(r3.ok && G.con(s).every((id, i) => s.gente[id].salio === s.dia && s.gente[id].nivel > n0[i]), 'toman algo las cuatro: sube la amistad con todas', n0);
    revisa(s.gente.liesel.carino === c0 + Z.grupoSube && s.gente.liesel.celos !== s.dia && celosos(s) === 0, 'con su novia en el grupo: un poquito de cariño y nada de celos', s.gente.liesel.carino);
    revisa(s.album[0].quien === 'amelie' && JSON.stringify(s.album[0].con) === '["mama","liesel","giulia"]', 'el álbum guarda quiénes fueron', s.album[0]);
    revisa(PA.besito(s).ok, 'el besito también se puede en grupo');
    L.ir(s, 'parque'); revisa(s.conQuien === null && Array.isArray(s.tambien) && !s.tambien.length, 'al irse a otro lugar, el grupo se despide'); }
  // celos: solo si viene otra con la que ya tuvo citas (parte 5)
  { const s = nueva(502); s.gente.saskia.citas = 1; G.invitar(s, 'amelie'); G.invitar(s, 'saskia'); const c = s.gente.liesel.carino; G.salir(s, 'tomar');
    revisa(celosos(s) === 1 && s.gente.liesel.carino === c - Z.celos, 'con Saskia en el grupo (ya tuvieron citas), su novia tiene celos tiernos', s.gente.liesel.carino); }
  { const s = nueva(503); G.invitar(s, 'amelie'); G.invitar(s, 'mama'); const c = s.gente.liesel.carino; G.salir(s, 'tomar');
    revisa(celosos(s) === 0 && s.gente.liesel.carino === c, 'con amigas y mamá no hay celos'); }
  // a solas con su novia sigue siendo cita
  { const s = nueva(504); G.invitar(s, 'liesel'); revisa(G.salir(s, 'cena').ok, 'a solas con su novia, la cena sí es cita'); }
  // foto de grupo en el parque
  { const s = nueva(505, 'parque'); for (const id of ['amelie', 'giulia', 'mama']) G.invitar(s, id); G.salir(s, 'fotoJuntas'); const f = s.fotos[0];
    revisa(f && f.con && f.con2 && f.con3, 'la foto de grupo guarda a las cuatro');
    let ok = true; try { BB.CIUDAD.lugar('parque', { ella: f.vista, amiga: f.con, amiga2: f.con2, amiga3: f.con3 }); } catch (e) { ok = false; }
    revisa(ok, 'la foto de las cuatro se dibuja'); }
  // el evento de Ilona: no se invita a nadie más
  { const s = nueva(506); s.conQuien = 'mentora'; const r = G.invitar(s, 'amelie'); revisa(!r.ok && r.error === 'e_evento' && BB.TEXTOS.en.e_evento, 'durante el evento de Ilona no se invita a nadie', r); }
}
