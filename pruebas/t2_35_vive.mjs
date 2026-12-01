import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 6: su novia se muda con ella (después de un tiempo y con cariño), y desde ahí va con ella a todos lados, hacen varias cosas al día y no se enfría';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, T = BB.TEXTOS, Z = BB.ECO.gente.pareja;
  if (!PA.mudarse || !PA.vive) { revisa(false, 'existen PAREJA.mudarse y PAREJA.vive'); return; }
  const novia = (sem, extra) => { const s = L.nueva({}, 'Mía', sem); s.hora = 12; s.lugar = 'casa'; s.conQuien = null; s.tambien = []; s.platica = null;
    Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 80, desde: 1 }, extra || {}); G.invitar(s, 'liesel'); return s; };
  const err = r => !r.ok && T.es[r.error] && T.en[r.error];
  // 1. cuándo se puede
  { const s = novia(1701); s.dia = 5; const r = PA.mudarse(s); revisa(err(r) && r.error === 'e_mudanza_pronto', 'muy pronto: todavía no (disfruten ser novias)', r); }
  { const s = novia(1702, { carino: 50 }); s.dia = 1 + Z.mudanza.dias; const r = PA.mudarse(s);
    revisa(err(r) && r.error === 'e_mudanza_aun' && s.gente.liesel.carino === 50 && !s.gente.liesel.vive, 'con poco cariño: «me encanta la idea, pero un poquito más de tiempo» (sin bajar nada)', r); }
  { const s = novia(1703); s.gente.liesel.estado = 'saliendo'; s.dia = 30; revisa(!PA.mudarse(s).ok, 'solo con su novia (no con quien sale)'); }
  // 2. se muda
  const s = novia(1704); s.dia = 1 + Z.mudanza.dias; const r = PA.mudarse(s);
  revisa(r.ok && s.gente.liesel.vive && PA.vive(s, 'liesel') && s.platica && s.platica.clave === 'liesel.mudanza' && s.album[0].k === 'mudanza' && T.es.al_mudanza, 'Liesel se muda con ella: plática de mudanza y recuerdo en el álbum', r);
  revisa(G.etiqueta(s, 'liesel') === T.es.g_et_vive, 'su etiqueta: viven juntas', G.etiqueta(s, 'liesel'));
  s.platica = null;
  // 3. va con ella a todos lados
  L.dormir(s); revisa(s.conQuien === 'liesel', 'al despertar, está con ella en casa');
  L.ir(s, 'cafe'); revisa(s.conQuien === 'liesel', 'al ir al café, va con ella');
  s.gente.amelie.conocida = true; revisa(G.invitar(s, 'amelie').ok && G.con(s).includes('liesel') && G.con(s).includes('amelie'), 'invita a Amélie y su novia sigue ahí');
  L.ir(s, 'parque'); s.platica = null; s.conQuien = 'liesel'; s.tambien = []; // (a solas; a veces en el parque conoce a alguien)
  // 4. varias cosas al día, cada una una vez
  revisa(G.salir(s, 'atardecer').ok && (s.platica = null, G.salir(s, 'atardecer').ok) && (s.platica = null, G.salir(s, 'picnicCita').ok), 'con su novia hacen varias cosas al día (y repiten las que quieran)');
  s.platica = null; revisa(G.yaHizo(s, 'liesel', 'atardecer') && !G.yaHizo(s, 'liesel', 'fotoCita'), 'el botón sabe qué ya hicieron hoy');
  // 5. no se enfría
  for (let d = 0; d < 8; d++) { s.lugar = 'casa'; s.platica = null; L.dormir(s); }
  revisa(s.gente.liesel.carino >= 80 - 1 && !BB.TEL.mensajes(s, 'liesel').some(m => /te extraño|miss you/i.test((m.t && m.t.es) || '')), 'viviendo juntas no se extrañan ni se enfría el cariño', s.gente.liesel.carino);
  // 6. el evento de Ilona es de Ilona
  { const x = novia(1705); x.dia = 30; Object.assign(x.gente.liesel, { vive: true }); x.familia.evento = { lugar: 'salon', dia: x.dia, hecho: false }; L.ir(x, 'salon');
    revisa(x.conQuien === 'mentora' && !G.con(x).includes('liesel'), 'al evento de Ilona va sola'); }
  // 7. si terminan, se muda con cariño
  { const x = novia(1706); Object.assign(x.gente.liesel, { vive: true }); x.dia = 30; PA.terminar(x, 'liesel'); x.platica = null; L.ir(x, 'cafe');
    revisa(!x.gente.liesel.vive && x.conQuien !== 'liesel', 'si terminan, ya no viven juntas'); }
}
