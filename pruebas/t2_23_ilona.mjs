import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 4: Ilona a veces la invita a un evento especial (noche de belleza, lectura de poesía, desfile chiquito, concierto en el parque)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, F = BB.FAMILIA, Z = BB.ECO.gente.familia, T = BB.TEXTOS, PZ = BB.PLATICAS.piezas;
  if (!F || !F.llegaEvento) { revisa(false, 'existe FAMILIA.llegaEvento'); return; }
  const LUGARES = ['salon', 'cafe', 'probador', 'parque'];
  const noche = s => { s.lugar = 'casa'; s.conQuien = null; s.platica = null; s.gente.mentora.contacto = s.dia; L.dormir(s); };
  const invitaciones = s => BB.TEL.mensajes(s, 'mentora').filter(m => m.t && LUGARES.some(l => (PZ.ilonaEvento[l] || []).some(x => m.t.es === x.es.replace('{lugar}', T.es['l_' + l]))));
  { const s = L.nueva({}, 'Mía', 701), dias = [];
    for (let i = 0; i < 60; i++) { noche(s); const v = s.familia.evento; if (v && v.dia === s.dia) dias.push([s.dia, v.lugar]); }
    const inv = invitaciones(s), sep = dias.every((d, i) => !i || d[0] - dias[i - 1][0] >= Z.eventoCada);
    revisa(dias.length >= 3 && dias[0][0] >= Z.eventoDesde && sep && inv.length === dias.length && inv.every((m, i) => m.dia === dias[i][0] && m.t.es.includes(T.es['l_' + dias[i][1]]) && m.t.en.includes(T.en['l_' + dias[i][1]])), 'Ilona invita a eventos, separados al menos 7 días, y su mensaje dice a dónde (en los dos idiomas)', dias);
    const antes = invitaciones(s).length; s.ajustes.ausente = 'auto'; s.ultimaVez = Date.now() - 100 * 3600e3; L.ausente(s, Date.now());
    revisa(invitaciones(s).length === antes, 'con la app cerrada no invita'); }
  const conEvento = (sem, lugar) => { const s = L.nueva({}, 'Mía', sem); s.dia = 12; s.hora = 11; s.familia.evento = { lugar, dia: 12, hecho: false }; return s; };
  const malos = [];
  for (const lugar of LUGARES) {
    const s = conEvento(702, lugar), otro = LUGARES.find(l => l !== lugar);
    L.ir(s, otro); if (s.conQuien === 'mentora') malos.push(lugar + ': llegó al lugar equivocado');
    L.ir(s, lugar); if (s.conQuien !== 'mentora') { malos.push(lugar + ': no llegó'); continue; }
    if (G.invitar(s, 'amelie').error !== 'e_evento' || G.salir(s, 'tomar').ok) malos.push(lugar + ': se pudo invitar o hacer otra cosa');
    const a0 = s.animo, r = G.salir(s, 'evento');
    if (!r.ok || !s.platica || s.platica.clave !== 'mentora.evento.' + lugar || s.album[0].k !== 'evento_' + lugar || !s.familia.evento.hecho || s.animo <= a0 - 0.001) malos.push(lugar + ': el evento');
    while (s.platica) G.responde(s, 0);
    L.ir(s, otro); L.ir(s, lugar); if (s.conQuien === 'mentora') malos.push(lugar + ': se repitió');
    if (!T.es['act_evento_' + lugar] || !T.en['act_evento_' + lugar] || !T.es['al_evento_' + lugar] || !T.en['al_evento_' + lugar]) malos.push(lugar + ': textos');
    const e = BB.PLATICAS.escritas['mentora.evento.' + lugar];
    if (!e || e.pasos.length < 3 || !e.pasos.every(p => p.dice.es && p.dice.en && p.opciones.length === 3 && p.opciones.every(o => o.es && o.en && o.responde.es && o.responde.en))) malos.push(lugar + ': plática');
  }
  revisa(!malos.length, 'en cada evento: Ilona está solo en ese lugar, no se invita a nadie más, el evento abre su plática escrita, sube el ánimo, queda en el álbum y no se repite', malos);
  { const s = conEvento(703, 'salon'); s.hora = 20.5; L.ir(s, 'salon'); revisa(s.conQuien !== 'mentora', 'después de las 8 de la noche ya no hay evento'); }

  // en pantalla: el botón del evento y no el de invitar
  const N = await abrir(), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=11,BB.app.s.platica=null,BB.app.s.familia.evento={lugar:'salon',dia:BB.app.s.dia,hecho:false},BB.L.ir(BB.app.s,'salon'),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('ciudad'),1)`); await espera(400);
    revisa(await N.js("BB.app.s.conQuien==='mentora'") && await hay('[data-k="salevento"]') && !(await hay('[data-k="invitar"]')) && await hay('[data-k="amiga"]'), 'en el salón está Ilona, con el botón del evento y sin «Invitar»');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
