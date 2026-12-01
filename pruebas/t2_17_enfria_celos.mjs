import { cargar, revisa } from './comun.mjs';
import { PAREJAS } from './t2_14_candidatas.mjs';
export const titulo = 'Fase 2 parte 3: el cariño se enfría sin verse (y vuelven a «saliendo» sin drama), celos tiernos una vez al día, aniversario y sus mensajitos de cada mañana';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, Z = BB.ECO.gente.pareja, PZ = BB.PLATICAS.piezas.pareja;
  if (!PA || !PA.dia) { revisa(false, 'existe PAREJA.dia'); return; }
  const noche = s => { s.lugar = 'casa'; s.conQuien = null; s.platica = null; L.dormir(s); };
  const nueva = (sem, cambios) => { const s = L.nueva({}, 'Mía', sem); s.hora = 10; for (const id of PAREJAS) Object.assign(s.gente[id], { conocida: true, nivel: 40, tope: 40 }); Object.assign(s.gente.liesel, { estado: 'novias', carino: 50, desde: s.dia, contacto: s.dia }, cambios || {}); return s; };
  const de = (s, lista) => BB.TEL.mensajes(s, 'liesel').filter(m => m.t && lista.some(x => x.es === m.t.es));
  const todos = o => Object.values(o).flat();
  // se enfría: a los 2 días le escribe, a los 7 llegan a 0 y vuelven a «saliendo»
  { const s = nueva(201), g = s.gente.liesel, d0 = s.dia, cada = [];
    for (let i = 0; i < 7; i++) { noche(s); cada.push(g.carino); }
    revisa(de(s, todos(PZ.extrano)).length === 1 && de(s, todos(PZ.extrano))[0].dia === d0 + 2, 'a los 2 días sin verse le escribe que la extraña (una vez)', cada);
    revisa(g.carino === 0 && g.estado === 'saliendo' && g.toca === 'liesel.bajo' && de(s, todos(PZ.bajo)).length === 1 && g.nivel >= BB.ECO.gente.enfria.piso, 'a los 7 días el cariño está en 0: vuelven a «saliendo», con una plática pendiente y un solo mensaje; la amistad no baja del piso', cada);
    noche(s); noche(s); revisa(de(s, todos(PZ.bajo)).length === 1 && g.estado === 'saliendo', 'después ya no llegan más mensajes tristes'); }
  // con la app cerrada también cuenta
  { const s = nueva(202), g = s.gente.liesel; s.ajustes.ausente = 'auto'; s.lugar = 'casa'; s.ultimaVez = Date.now() - 100 * 3600e3; L.ausente(s, Date.now());
    for (let i = 0; i < 4; i++) noche(s);
    revisa(g.carino === 0 && g.estado === 'saliendo', '3 días con la app cerrada y 4 noches: también llegan a 0', g.carino); }
  // celos
  { const s = nueva(203), g = s.gente.liesel; s.gente.saskia.citas = 1; /* (parte 5) celos solo de una con la que tuvo citas */ s.hora = 10; L.ir(s, 'cafe'); s.conQuien = 'saskia'; s.platica = null; G.salir(s, 'tomar');
    revisa(g.carino === 50 - Z.celos && g.celos === s.dia && g.toca === 'liesel.celos' && de(s, todos(PZ.celos)).length === 1, 'salir con Saskia teniendo novia: un mensajito celoso tierno y el cariño baja poquito', g.carino);
    PA.celos(s, 'saskia'); revisa(g.carino === 50 - Z.celos && de(s, todos(PZ.celos)).length === 1, 'una vez al día como máximo');
    noche(s); s.hora = 10; L.ir(s, 'parque'); s.conQuien = 'giulia'; s.platica = null; const c = g.carino; G.salir(s, 'pasearJuntas');
    revisa(g.carino === c && de(s, todos(PZ.celos)).length === 1, 'con sus amigas de siempre no hay celos'); }
  // aniversario
  { const s = nueva(204), g = s.gente.liesel; g.desde = s.dia - 29; noche(s);
    revisa(de(s, todos(PZ.aniversario)).length === 1 && g.toca === 'liesel.aniversario', 'a los 30 días: mensaje de aniversario');
    s.hora = 10; L.ir(s, 'cafe'); s.conQuien = 'liesel'; s.platica = null; const p = G.platica(s, 'liesel');
    revisa(p.clave === 'liesel.aniversario' && g.toca === null, 'la próxima plática en persona es la del aniversario'); }
  // por teléfono no se usa la pendiente
  { const s = nueva(205), g = s.gente.liesel; g.toca = 'liesel.celos'; const r = G.platicaTel(s, 'liesel');
    revisa(r.ok && s.platica.clave === null && g.toca === 'liesel.celos', 'por teléfono la plática pendiente se queda para cuando se vean'); }
  // buenos días, después de una cita y su lugar favorito
  { const s = nueva(206, { citas: 5, lugares: { cafe: 5 } }), g = s.gente.liesel, buenos = todos(PZ.buenos.dulce), porDia = {};
    for (let i = 0; i < 30; i++) { g.contacto = s.dia; noche(s); }
    for (const m of BB.TEL.mensajes(s, 'liesel')) if (m.t && buenos.some(x => x.es === m.t.es)) porDia[m.dia] = (porDia[m.dia] || 0) + 1;
    const n = Object.values(porDia).length, lugar = BB.TEXTOS.es.l_cafe;
    revisa(n >= 3 && Object.values(porDia).every(v => v === 1), 'siendo novias, algunos días llega un «buenos días» o «buenas noches» (nunca dos el mismo día)', porDia);
    revisa(BB.TEL.mensajes(s, 'liesel').some(m => m.t && m.t.es.includes(lugar)), 'a veces menciona su lugar favorito de citas');
    const antes = s.mensajes.length; s.ajustes.ausente = 'auto'; s.ultimaVez = Date.now() - 100 * 3600e3; L.ausente(s, Date.now());
    revisa(!s.mensajes.slice(0, s.mensajes.length - antes).some(m => m.de === 'liesel' && m.t && buenos.some(x => x.es === m.t.es)), 'con la app cerrada no llegan buenos días'); }
  { const s = nueva(207), g = s.gente.liesel; s.hora = 10; L.ir(s, 'cafe'); s.conQuien = 'liesel'; s.platica = null; G.salir(s, 'cena'); noche(s);
    revisa(de(s, PZ.despuesCita.cena).length === 1 && !BB.TEL.mensajes(s, 'liesel').some(m => /^g_despues_/.test(m.llave || '')), 'al otro día de una cena le escribe de la cena (y no el mensaje de amigas)'); }
}
