import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 en pantalla: invitar a una amiga, verlas juntas, hacer algo y platicar eligiendo respuestas';

export default async function () {
  await cargar();
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes(); await N.js(`(BB.app.idioma('es'),window.P=${PARTIDA},1)`);
    const pon = () => N.js("(BB.UI.cierraHoja(),BB.app.s=BB.L.copia(window.P),BB.app.s.lugar='cafe',BB.app.s.hora=11,BB.app.ui.mapa=false,BB.app.tab('ciudad'),1)");
    await pon(); await espera(150);
    revisa(await hay('[data-k="invitar"]') && !(await hay('[data-k="amiga"]')), 'en el café hay botón para invitar, y todavía está sola');
    await clic('invitar'); await espera(150);
    const lista = await N.js("[...document.querySelectorAll('[data-k^=\"inv\"]')].map(b=>b.dataset.k)");
    revisa(lista.includes('invamelie') && lista.includes('invgiulia') && !lista.includes('invfreja'), 'la lista de invitar muestra solo a las que ya conoce', lista);
    await clic('invamelie'); await espera(200);
    revisa(await hay('[data-k="amiga"]') && await N.js("BB.app.s.conQuien==='amelie'"), 'Amélie llega y se ven las dos juntas en el café');
    const n0 = await N.js('BB.app.s.gente.amelie.nivel');
    await clic('saltomar'); await espera(200);
    revisa(await hay('.platica'), 'al tomar algo juntas, empieza la plática');
    let pasos = 0; while (await hay('.platica [data-k^="resp"]') && pasos < 6) { await clic('resp0'); await espera(120); pasos++; }
    await N.js("(document.querySelector('[data-k=\"cierraPlatica\"]')||{click(){}}).click(),1"); await espera(120);
    revisa(pasos >= 3 && await N.js(`BB.app.s.gente.amelie.nivel>${n0}`) && await N.js('BB.app.s.platica===null'), 'ella contesta eligiendo, la plática termina y la amistad subió', pasos);
    // todo cabe en 375 px y los botones son de 44 px
    await pon(); await espera(100); await clic('invitar'); await espera(100); await clic('invgiulia'); await espera(150); await clic('saltomar'); await espera(150);
    const mide = await N.js("(()=>{const m=[];for(const b of document.querySelectorAll('.platica button,[data-k^=\"inv\"],[data-k=\"invitar\"]')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
    revisa(!mide.m.length && mide.ancho, 'a 375 px nada se sale y los botones miden 44 px o más', mide);
    // en inglés
    await N.js("(BB.app.idioma('en'),BB.app.dibuja(true),1)"); await espera(150);
    const txt = await N.js("(document.querySelector('.platica')||{}).innerText||''");
    revisa(/[a-z]/i.test(txt) && !/[¿¡ñ]/.test(txt), 'en inglés la plática sale en inglés', txt.slice(0, 120));
    await N.js("(BB.app.idioma('es'),1)");
    // vestir a la amiga en el probador
    await N.js("(BB.UI.cierraHoja(),BB.app.s=BB.L.copia(window.P),BB.app.s.lugar='probador',BB.app.s.hora=11,BB.app.ui.mapa=false,BB.app.tab('ciudad'),1)"); await espera(150);
    await clic('invitar'); await espera(100); await clic('invgiulia'); await espera(150); await clic('salvestir'); await espera(250);
    await N.js("(BB.UI.cierraHoja(),document.querySelectorAll('.velo').forEach(x=>x.remove()),BB.app.s.platica=null,1)");
    revisa(await N.js("!!BB.app.ui.vistiendo||!!document.querySelector('[data-k=\"vestirla\"]')"), 'en el probador hay modo para vestir a la amiga');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
