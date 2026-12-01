import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 en pantalla: Mensajes por persona, platicar por teléfono, el chat de grupo e invitar desde el hilo';

export default async function () {
  await cargar();
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('.hoja button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=10,BB.app.s.lugar='casa',BB.app.s.platica=null,BB.app.s.conQuien=null,BB.app.s.mensajes.forEach(m=>m.leido=true),BB.L.mensaje(BB.app.s,'mentora','m_bienvenida'),BB.L.mensaje(BB.app.s,'amelie','g_despues_dulce'),BB.app.ui.appTel=null,BB.app.tab('telefono'),1)`); await espera(200);
    await clic('appmensajes'); await espera(200);
    const hilos = await N.js("[...document.querySelectorAll('[data-k^=\"hilo\"]')].map(b=>b.dataset.k)");
    revisa(['hilomentora', 'hiloamelie', 'hilogiulia', 'hilogrupo'].every(k => hilos.includes(k)), 'Mensajes muestra un hilo por persona y el del grupo', hilos);
    revisa(await N.js("(document.querySelector('[data-k=\"hiloamelie\"] em')||{}).textContent==='1'"), 'el hilo de Amélie muestra 1 sin leer');
    const m1 = await mide(); revisa(!m1.m.length && m1.ancho, 'la lista cabe a 375 px con botones de 44 px', m1);
    await clic('hiloamelie'); await espera(200); await clic('hilos'); await espera(200);
    revisa(!(await hay('[data-k="hiloamelie"] em')) && await hay('[data-k="hilomentora"] em'), 'abrir el hilo de Amélie lo lee; el de la mentora sigue sin leer');
    // platicar por teléfono
    await clic('hiloamelie'); await espera(150); await clic('telPlaticar'); await espera(200);
    let n = 0; while (await hay('[data-k^="tresp"]') && n < 5) { await clic('tresp0'); await espera(150); n++; }
    revisa(n === 3 && await N.js("document.querySelectorAll('.chat .globo.de-ella').length>=3") && !(await N.js("document.querySelector('[data-k=\"telPlaticar\"]').classList.contains('no')")), 'platica por teléfono eligiendo respuestas; sus globos salen a la derecha y puede volver a platicar (parte 7)', n);
    const m2 = await mide(); revisa(!m2.m.length && m2.ancho, 'el hilo cabe a 375 px con botones de 44 px', m2);
    await N.js("(BB.app.idioma('en'),BB.app.dibuja(true),1)"); await espera(150);
    const txt = await N.js("(document.querySelector('.chat')||{}).innerText||''");
    revisa(/[a-z]/i.test(txt) && !/[¿¡ñ]/.test(txt), 'en inglés el hilo se lee en inglés', txt.slice(0, 100));
    await N.js("(BB.app.idioma('es'),1)");
    // el grupo
    await N.js("(BB.app.s.grupo.pend={tipo:'chisme',quien:'giulia'},BB.L.mensaje(BB.app.s,'grupo',null,null,{t:{es:'¡Hola!',en:'Hi!'},quien:'giulia',foto:true}),BB.app.ui.hilo=null,BB.app.dibuja(true),1)"); await espera(150);
    await clic('hilogrupo'); await espera(200);
    const f0 = await N.js("document.querySelectorAll('.chat .globo.de-ella').length"); const foto = await hay('.chat .globo canvas, .chat .globo .fig');
    await clic('gresp1'); await espera(200);
    revisa(foto && await N.js(`document.querySelectorAll('.chat .globo.de-ella').length===${f0}+1`) && await N.js('BB.app.s.grupo.pend===null'), 'en el grupo se ve la foto de la amiga y ella contesta eligiendo');
    // invitar desde el hilo
    await clic('hilos'); await espera(150); await clic('hilogiulia'); await espera(150); await clic('telInvitar'); await espera(200); await clic('invAparque'); await espera(900);
    revisa(await N.js("BB.app.s.lugar==='parque'&&BB.app.s.conQuien==='giulia'") && await hay('[data-k="amiga"]'), 'invitar a Giulia al parque desde su hilo: camina y Giulia está ahí');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
