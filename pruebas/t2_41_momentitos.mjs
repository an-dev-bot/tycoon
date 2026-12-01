import { cargar, revisa } from './comun.mjs';
import { MOMENTOS } from './t2_39_parte7_charla.mjs';
export const titulo = 'Fase 2 parte 7: momentitos con su novia en cualquier lugar (recargarse en su hombro, selfie, audífonos, notita de amor, baile lento): una vez al día cada uno, suben el cariño y ella contesta';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, T = BB.TEXTOS;
  if (!PA.momento) { revisa(false, 'existe PAREJA.momento'); return; }
  const con = (sem, estado = 'novias') => { const s = L.nueva({}, 'Mía', sem); s.hora = 10; L.ir(s, 'cafe'); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; s.dia = 30;
    Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado, carino: 60, desde: 1 }); G.invitar(s, 'liesel'); return s; };
  const err = r => !r.ok && !!T.es[r.error] && !!T.en[r.error];
  // 1. cada momentito: sube el cariño y ella contesta; una vez al día
  { const s = con(4101), c0 = s.gente.liesel.carino, r = PA.momento(s, 'liesel', 'hombro'), r2 = PA.momento(s, 'liesel', 'hombro');
    revisa(r.ok && r.dice && r.dice.es && r.dice.en && s.gente.liesel.carino > c0, 'recargarse en su hombro: sube el cariño y ella dice algo', r);
    revisa(r2.ok, 'el mismo momentito otra vez (parte 7: cuenta un poco menos)', r2);
    revisa(MOMENTOS.filter(k => k !== 'hombro').every(k => PA.momento(s, 'liesel', k).ok), 'los otros momentitos sí, ese mismo día');
    s.dia++; revisa(PA.momento(s, 'liesel', 'hombro').ok, 'al día siguiente, otra vez'); }
  // 2. la selfie queda en Fotos con ella; la notita, ella le contesta por mensaje
  { const s = con(4102), n0 = s.fotos.length; PA.momento(s, 'liesel', 'selfie');
    revisa(s.fotos.length === n0 + 1 && s.fotos[0].quien === 'liesel' && s.fotos[0].con, 'la selfie queda en Fotos, juntas');
    const m0 = BB.TEL.mensajes(s, 'liesel').length; PA.momento(s, 'liesel', 'notita');
    revisa(BB.TEL.mensajes(s, 'liesel').length === m0 + 1, 'la notita de amor: ella le contesta por mensaje'); }
  // 3. también con quien sale; no con amigas ni si no está
  { const s = con(4103, 'saliendo'); revisa(PA.momento(s, 'liesel', 'baile').ok, 'con quien sale también');
    s.gente.amelie.conocida = true; revisa(err(PA.momento(s, 'amelie', 'baile')), 'con una amiga (no es su novia) no');
    const x = con(4104); x.conQuien = null; x.tambien = []; revisa(err(PA.momento(x, 'liesel', 'baile')), 'si no está con ella, no'); }
  // 4. nunca baja nada y todo tiene nombre
  { const falta = MOMENTOS.filter(k => !T.es['p_m_' + k] || !T.en['p_m_' + k]); revisa(!falta.length && T.es.p_momentitos && T.en.p_momentitos, 'cada momentito tiene su botón en los dos idiomas', falta); }
}
