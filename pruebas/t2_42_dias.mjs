import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 7: días especiales con su novia: cita sorpresa que ella prepara, excursión de un día (lago, montaña, costa) y cita de aniversario';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, T = BB.TEXTOS, Z = BB.ECO.gente.pareja;
  const novia = (sem, extra) => { const s = L.nueva({}, 'Mía', sem); s.dia = 30; s.lugar = 'casa'; s.hora = 8; s.conQuien = null; s.tambien = []; s.platica = null;
    Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 60, desde: 1 }, extra || {}); return s; };
  // 1. la cita sorpresa: a veces le avisa en la mañana; ese día, al llegar ahí, ella aparece y la primera opción es la sorpresa
  { let s = null; for (let sem = 4200; sem < 4300 && !s; sem++) { const x = novia(sem); x.hora = 23; L.dormir(x); if (x.gente.liesel.sorpresa) s = x; }
    revisa(!!s, 'a veces le prepara una cita sorpresa');
    if (s) { const sp = s.gente.liesel.sorpresa, aviso = BB.TEL.mensajes(s, 'liesel').find(m => m.t && m.t.es.includes(T.es['en_lugar_' + sp.lugar]));
      revisa(Z.sorpresa.lugares.includes(sp.lugar) && aviso && aviso.t && aviso.t.es.includes(T.es['en_lugar_' + sp.lugar]) && !aviso.t.es.includes('{lugar}'), 'le avisa en la mañana dónde', { sp, t: aviso && aviso.t });
      s.platica = null; s.conQuien = null; s.tambien = []; s.hora = 11; s.familia.evento = null; L.ir(s, sp.lugar); s.platica = null;
      revisa(s.conQuien === 'liesel' && G.lista(s).slice(0, 2).includes('sorpresa'), 'al llegar, ahí está ella y la sorpresa es lo primero', { con: G.con(s), l: G.lista(s) });
      const c0 = s.gente.liesel.carino, r = G.salir(s, 'sorpresa');
      revisa(r.ok && s.platica && s.platica.clave === 'liesel.sorpresa' && s.album[0].k === 'sal_sorpresa' && s.gente.liesel.carino - c0 > Z.citaSube, 'la sorpresa: su plática, recuerdo y mucho cariño', { r, d: s.gente.liesel.carino - c0 });
      s.platica = null; revisa(!G.lista(s).includes('sorpresa'), 'y ya no se repite'); } }
  { let n = 0; for (let sem = 4300; sem < 4340; sem++) { const x = novia(sem, { desde: 28 }); x.hora = 23; L.dormir(x); if (x.gente.liesel.sorpresa) n++; } revisa(n === 0, 'recién novias, todavía no hay sorpresas', n); }
  // 2. la excursión: en casa con su novia temprano; 8 horas; rota el destino; una cada 7 días
  { const s = novia(4401); PA.llegaConmigo(s); G.invitar(s, 'liesel');
    revisa(G.lista(s).includes('excursion'), 'en casa temprano con su novia: «Excursión de un día»', G.lista(s));
    const r = G.salir(s, 'excursion'), d1 = s.album[0].k;
    revisa(r.ok && s.hora === 16 && /^excursion_(lago|montana|costa)$/.test(d1) && s.platica.clave === 'novia.' + d1.replace('_', '.') && T.es['al_' + d1] && BB.ICONOS[d1], 'una excursión de 8 horas: recuerdo del lugar y su plática', { r, h: s.hora, d1, c: s.platica && s.platica.clave });
    s.platica = null; s.dia += 1; s.hora = 8; revisa(G.lista(s).includes('excursion'), 'la siguiente, cuando quiera (novia sin límites)');
    s.dia += Z.excursion.cada; s.hora = 8; G.salir(s, 'excursion'); revisa(s.album[0].k !== d1, 'la siguiente va a otro lugar', [d1, s.album[0].k]);
    const x = novia(4402); x.hora = 12; G.invitar(x, 'liesel'); revisa(!G.lista(x).includes('excursion'), 'a mediodía ya no da tiempo'); }
  // 3. la cita de aniversario
  { const s = novia(4501, { desde: 30 }); s.dia = 29 + Z.aniversario; s.hora = 23; L.dormir(s); s.platica = null; s.hora = 10; L.ir(s, 'cafe'); s.platica = null; s.conQuien = null; s.tambien = []; G.invitar(s, 'liesel');
    revisa(G.lista(s)[0] === 'aniversario', 'el día del aniversario, con ella, la cita de aniversario es lo primero', G.lista(s));
    const c0 = s.gente.liesel.carino, r = G.salir(s, 'aniversario');
    revisa(r.ok && s.platica.clave === 'novia.aniversarioCita' && s.album[0].k === 'sal_aniversario' && s.gente.liesel.carino - c0 > Z.citaSube, 'cita de aniversario: su plática, recuerdo y mucho cariño', { r, d: s.gente.liesel.carino - c0 });
    s.platica = null; s.dia++; revisa(!G.lista(s).includes('aniversario'), 'al día siguiente ya no'); }
  // 4. todo tiene su nombre
  { const k = ['act_sorpresa', 'al_sal_sorpresa', 'act_excursion', 'act_aniversario', 'al_sal_aniversario', 'al_excursion_lago', 'al_excursion_montana', 'al_excursion_costa', 'fo_nosotras'].filter(x => !T.es[x] || !T.en[x]);
    revisa(!k.length && ['sal_sorpresa', 'sal_excursion', 'sal_aniversario'].every(x => BB.ICONOS[x]), 'nombres, recuerdos e iconitos en los dos idiomas', k); }
}
