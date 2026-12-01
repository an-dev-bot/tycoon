import { cargar, revisa } from './comun.mjs';
import { PAREJAS } from './t2_14_candidatas.mjs';
export const titulo = 'Fase 2 parte 4: cumpleaños con el año del juego (60 días): el de cada persona (aviso, pastel y canción, su plática y regalarle un look) y el de ella (felicitaciones y fiesta sorpresa en el café)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, F = BB.FAMILIA, P = BB.PERSONAS, PZ = BB.PLATICAS.piezas, E2 = BB.PLATICAS.escritas;
  if (!F || !F.proximos) { revisa(false, 'existen los cumpleaños (FAMILIA.proximos)'); return; }
  const cumples = Object.values(P).map(p => p.cumple);
  revisa(cumples.every(c => c >= 2 && c <= 60) && new Set(cumples).size === cumples.length, 'cada persona cumple un día distinto del año del juego (2 a 60)');
  const noche = s => { s.lugar = 'casa'; s.conQuien = null; s.tambien = []; s.platica = null; for (const id of G.conocidas(s)) s.gente[id].contacto = s.dia; L.dormir(s); };
  const hasta = (s, d) => { while (s.dia < d) noche(s); };
  // el cumpleaños de Amélie (día 9): aviso en el grupo, pastel y su plática; al otro día ya no
  { const s = L.nueva({}, 'Mía', 801); hasta(s, 9);
    const av = s.mensajes.filter(m => m.de === 'grupo' && m.t && m.t.es.includes('Amélie') && m.cumple);
    revisa(av.length === 1 && av[0].dia === 9, 'el día del cumpleaños de Amélie el grupo se lo recuerda (una vez)', av.length);
    s.hora = 10; L.ir(s, 'cafe'); s.conQuien = null; s.tambien = []; s.platica = null; G.invitar(s, 'amelie');
    revisa(G.lista(s).includes('pastel'), 'con Amélie en su cumpleaños se puede hacer pastel y canción');
    const r = G.salir(s, 'pastel');
    revisa(r.ok && s.platica && s.platica.clave === 'amelie.cumple' && s.platica.id === 'amelie' && s.album[0].k === 'pastel', 'pastel y canción: su plática de cumpleaños y queda en el álbum', r);
    while (s.platica) G.responde(s, 0);
    const g = F.regalo(s, 'amelie');
    revisa(g.ok && BB.TEL.mensajes(s, 'amelie').some(m => m.t && Object.values(PZ.graciasRegalo).flat().some(x => x.es === m.t.es)) && !F.regalo(s, 'amelie').ok, 'le regala un look armado por ella y Amélie le da las gracias (una vez)');
    noche(s); s.hora = 10; L.ir(s, 'cafe'); s.conQuien = null; s.platica = null; G.invitar(s, 'amelie');
    revisa(!G.lista(s).includes('pastel'), 'al otro día ya no hay pastel'); }
  // el cumpleaños de mamá: aviso por sistema (no es del grupo)
  { const s = L.nueva({}, 'Mía', 802); hasta(s, P.mama.cumple);
    revisa(s.mensajes.some(m => m.de === 'sistema' && m.cumple && m.t && m.t.es.includes('Mamá') && m.t.en.includes('Mom')), 'el cumpleaños de mamá llega como aviso, con su nombre en cada idioma'); }
  // el cumpleaños de ella (día 61): felicitaciones y fiesta sorpresa
  { const s = L.nueva({}, 'Mía', 803); for (const id of ['freja', 'kasia', 'liesel']) Object.assign(s.gente[id], { conocida: true, nivel: 40, tope: 40, nivelVisto: 3 });
    Object.assign(s.gente.liesel, { estado: 'novias', carino: 60, desde: 1 }); s.gente.kasia.nivel = 70;
    hasta(s, 60); for (const id of G.conocidas(s)) s.gente[id].carino = s.gente[id].carino || 0; s.gente.liesel.carino = 80; s.gente.liesel.contacto = s.dia; noche(s);
    revisa(F.suCumple(s) && s.dia === 61, 'el día 61 es su cumpleaños');
    const fel = Object.values(PZ.felicita).flat(), quien = G.conocidas(s).filter(id => BB.TEL.mensajes(s, id).some(m => m.dia === 61 && m.t && fel.some(x => x.es === m.t.es)));
    revisa(quien.length === G.conocidas(s).length, 'todas las que conoce la felicitan esa mañana', { quien, todas: G.conocidas(s) });
    s.hora = 11; L.ir(s, 'cafe');
    revisa(G.con(s).length === 3 && G.con(s).includes('liesel') && G.con(s).includes('mama') && G.con(s).includes('kasia') && G.lista(s).join() === 'fiesta', 'en el café la esperan su novia, mamá y su mejor amiga: ¡sorpresa!', G.con(s));
    const a0 = s.animo, r = G.salir(s, 'fiesta');
    revisa(r.ok && s.album[0].k === 'fiesta' && s.platica && s.platica.clave === 'fiesta' && s.animo > a0, 'sopla las velas: queda en el álbum, sube el ánimo y platican', r);
    while (s.platica) G.responde(s, 0);
    L.ir(s, 'parque'); L.ir(s, 'cafe'); revisa(G.con(s).length === 0, 'la fiesta pasa una vez'); }
  // con la app cerrada sobre su cumpleaños: nada atrasado
  { const s = L.nueva({}, 'Mía', 804); hasta(s, 59); const n0 = s.mensajes.length; s.ajustes.ausente = 'auto'; s.ultimaVez = Date.now() - 100 * 3600e3; L.ausente(s, Date.now());
    const fel = Object.values(PZ.felicita).flat(), nuevos = s.mensajes.slice(0, s.mensajes.length - n0);
    revisa(s.dia === 62 && !nuevos.some(m => m.cumple || (m.t && fel.some(x => x.es === m.t.es))), 'con la app cerrada sobre su cumpleaños (vuelve el 62) no llegan felicitaciones ni avisos atrasados', s.dia);
    s.hora = 11; L.ir(s, 'cafe'); revisa(G.con(s).length === 0, 'y no hay fiesta de un día que no vio');
    noche(s); revisa(!s.mensajes.some(m => m.dia === 63 && m.t && fel.some(x => x.es === m.t.es)), 'al otro día tampoco llegan atrasadas'); }
  // próximos cumpleaños (cruzando el año)
  { const s = L.nueva({}, 'Mía', 805); s.dia = 59; const p = F.proximos(s, 30), am = p.find(x => x.id === 'amelie'), ella = p.find(x => x.id === 'ella');
    revisa(am && am.faltan === 10 && ella && ella.faltan === 2 && p.every((x, i) => !i || x.faltan >= p[i - 1].faltan) && !p.some(x => x.id === 'freja'), 'próximos cumpleaños: ordenados, cruzan el año y solo de las que conoce', p.slice(0, 4)); }
  // por teléfono, el cumpleaños de Ilona
  { const s = L.nueva({}, 'Mía', 806); hasta(s, P.mentora.cumple); s.hora = 12; const r = G.platicaTel(s, 'mentora');
    revisa(r.ok && s.platica.clave === 'mentora.cumple', 'el día de su cumpleaños, la plática por teléfono con Ilona es la de su cumpleaños'); }
  // las pláticas escritas están completas
  const claves = [...['amelie', 'giulia', 'freja', 'kasia', ...PAREJAS, 'mama', 'mentora'].map(id => id + '.cumple'), 'fiesta'];
  const malas = claves.filter(k => { const e = E2[k]; return !e || e.pasos.length < 3 || !e.pasos.every(p => p.dice.es && p.dice.en && p.opciones.length === 3 && p.opciones.every(o => o.es && o.en && o.responde.es && o.responde.en)); });
  revisa(!malas.length, 'cada plática de cumpleaños (y la de la fiesta) está completa en los dos idiomas', malas);
  revisa(['act_pastel', 'act_fiesta', 'al_pastel', 'al_fiesta', 'al_regaloCumple', 'g_regalo_look', 'cal_cumples', 'cal_tu_cumple'].every(k => BB.TEXTOS.es[k] && BB.TEXTOS.en[k]) && BB.ICONOS.pastel, 'los textos y el icono del pastel existen');
}
