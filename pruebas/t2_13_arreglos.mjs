import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 2, arreglos de la revisión: plan e invitación juntos, plan donde ya está, mensajes por hilo, Mensajes y plática por teléfono en pantalla';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, TEL = BB.TEL, E = BB.ECO;
  // 1. plan de Giulia al parque + invitar a Amélie al parque: nadie sale dos veces
  { const s = L.nueva({}, 'Mía', 131); s.hora = 10; s.grupo.plan = { lugar: 'parque', dia: s.dia, quien: 'giulia' }; const a = s.gente.amelie.nivel;
    G.invitarA(s, 'amelie', 'parque'); G.salir(s, 'pasearJuntas');
    revisa(s.conQuien && s.tambien.length === 1 && s.conQuien !== s.tambien[0] && [s.conQuien, ...s.tambien].sort().join() === 'amelie,giulia' && s.gente.amelie.nivel - a < 2 * E.gente.salida, 'plan e invitación el mismo día: están Giulia y Amélie, una vez cada una', [s.conQuien, s.tambien]); }
  // 4a. aceptar un plan estando ya en ese lugar: llegan
  { const s = L.nueva({}, 'Mía', 132); s.hora = 10; L.ir(s, 'parque'); s.conQuien = null; s.platica = null; s.grupo.pend = { tipo: 'plan', quien: 'giulia', lugar: 'parque' }; G.respondeGrupo(s, 0);
    revisa(s.conQuien === 'giulia' && s.tambien.join() === 'amelie', 'si acepta un plan donde ya está, las amigas llegan', [s.conQuien, s.tambien]); }
  // 4b. quien propuso ya salió hoy: llega la que sí puede y nadie se queda atorada
  { const s = L.nueva({}, 'Mía', 133); s.hora = 10; s.gente.giulia.salio = s.dia; s.grupo.plan = { lugar: 'parque', dia: s.dia, quien: 'giulia' }; L.ir(s, 'parque');
    revisa(s.conQuien === 'giulia' && s.tambien.join() === 'amelie' && G.salir(s, 'pasearJuntas').ok, 'aunque Giulia ya salió hoy, llegan las dos y pueden hacer algo juntas (parte 7)', [s.conQuien, s.tambien]); }
  // 5. el tope de mensajes es por hilo: platicar mucho no borra a la mentora
  { const s = L.nueva({}, 'Mía', 134);
    for (let d = 0; d < 40; d++) { s.hora = 10; for (const id of ['amelie', 'giulia']) { if (G.platicaTel(s, id).ok) while (s.platica) G.responde(s, 0); } L.dormir(s); }
    revisa(TEL.mensajes(s, 'mentora').some(m => m.llave === 'm_bienvenida') && TEL.mensajes(s, 'amelie').length <= E.mensajesHilo && s.mensajes.length <= E.mensajesMax, 'después de 40 días platicando, la bienvenida de la mentora sigue ahí y cada hilo tiene su tope', [TEL.mensajes(s, 'amelie').length, s.mensajes.length]); }

  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=10,BB.app.s.lugar='casa',BB.app.s.platica=null,BB.app.s.conQuien=null,BB.app.ui.appTel=null,BB.app.ui.hilo=null,BB.app.tab('telefono'),1)`); await espera(200);
    // 2. salir de un hilo por otra pestaña y volver a Mensajes: se ve la lista
    await clic('appmensajes'); await espera(150); await clic('hiloamelie'); await espera(150);
    await N.js("(BB.app.tab('ciudad'),1)"); await espera(150); await N.js("(BB.app.tab('telefono'),BB.app.ui.appTel=null,BB.app.dibuja(true),1)"); await espera(150); await clic('appmensajes'); await espera(200);
    revisa(await hay('[data-k="hilogiulia"]') && !(await hay('[data-k="telPlaticar"]')), 'al volver a abrir Mensajes se ve la lista, no el último hilo');
    // 3. una plática por teléfono no se abre como hoja en la ciudad
    await N.js("(BB.app.s.lugar='cafe',BB.app.ui.mapa=false,1)"); await clic('hiloamelie'); await espera(150); await clic('telPlaticar'); await espera(150);
    await N.js("(BB.app.tab('ciudad'),1)"); await espera(300);
    revisa(!(await hay('.velo .platica')) && await N.js('BB.app.s.platica&&BB.app.s.platica.tel'), 'la plática por teléfono sigue en el teléfono: en la ciudad no sale la hoja de plática');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
