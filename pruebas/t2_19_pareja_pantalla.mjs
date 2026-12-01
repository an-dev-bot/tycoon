import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 3 en pantalla: invitarla a una cita, cenar, pedirle ser novia, el besito con su corazón, sus regalitos y terminar con cariño';

export default async function () {
  const BB = await cargar(), T = BB.TEXTOS;
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const contesta = async () => { let n = 0; while (await hay('[data-k^="resp"]') && n < 6) { await clic('resp0'); await espera(120); n++; } if (await hay('[data-k="cierraPlatica"]')) { await clic('cierraPlatica'); await espera(150); } return n; };
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=10,BB.app.s.platica=null,Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:55,tope:55,nivelVisto:3}),BB.L.ir(BB.app.s,'cafe'),BB.app.s.conQuien='liesel',BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('ciudad'),1)`); await espera(400);
    revisa(await hay('[data-k="pCita"]') && !(await hay('[data-k="pPedir"]')), 'con Liesel en el café (amistad 55) se puede invitarla a una cita');
    await clic('pCita'); await espera(250); const n1 = await contesta();
    revisa(n1 === 3 && await N.js("BB.app.s.gente.liesel.estado==='saliendo'") && await hay('[data-k="juntas"]') && !(await hay('[data-k="saltomar"]')), 'la primera cita se platica y luego hay cosas de cita (cena), no de amigas', n1);
    const m1 = await mide(); revisa(!m1.m.length && m1.ancho, 'la escena de la cita cabe a 375 px con botones de 44 px', m1);
    await clic('juntas'); await espera(200); await clic('salcena'); await espera(250); await contesta();
    await N.js("(BB.app.s.gente.liesel.carino=60,BB.app.dibuja(true),1)"); await espera(200);
    revisa(await hay('[data-k="pPedir"]'), 'saliendo, se le puede pedir ser novia');
    await clic('pPedir'); await espera(250); await contesta(); await espera(200);
    revisa(await N.js("BB.app.s.gente.liesel.estado==='novias'") && await hay('[data-k="corazon"]'), 'dice que sí: son novias y en la escena hay un corazón entre las dos');
    const pos = await N.js("(()=>{const r=k=>document.querySelector('[data-k=\"'+k+'\"]').getBoundingClientRect();const a=r('amiga'),c=r('corazon');const f=[...document.querySelectorAll('.escena canvas, .escena .fig, .escena [class*=fig]')];return {cx:c.left+c.width/2,ax:a.left,cy:c.bottom,ay:a.top+a.height*.15};})()");
    revisa(pos.cx < pos.ax + 40 && pos.cy <= pos.ay + 20, 'el corazón está arriba, entre las dos', pos);
    await N.js("(BB.app.idioma('en'),BB.app.dibuja(true),1)"); await espera(200); await clic('juntas'); await espera(200);
    const txt = await N.js('document.body.innerText'); await N.js('(BB.UI.cierraHoja(),1)');
    revisa(txt.includes(T.en.act_cena) && !txt.includes(T.es.act_cena), 'en inglés las cosas de cita se leen en inglés');
    await N.js("(BB.app.idioma('es'),BB.app.s.gente.liesel.regalos=[0],BB.app.ui.appTel=null,BB.app.ui.hilo=null,BB.app.tab('telefono'),1)"); await espera(200);
    await clic('appmensajes'); await espera(150); await clic('hiloliesel'); await espera(200);
    const hilo = await N.js("(document.querySelector('.regalitos')||{}).innerText||''");
    revisa(hilo.includes(BB.PLATICAS.piezas.pareja.regalos.liesel[0].nombre.es) && await hay('[data-k="pTerminar"]'), 'en su hilo: «Sus regalitos» y el botón para terminar', hilo.slice(0, 80));
    const m2 = await mide(); revisa(!m2.m.length && m2.ancho, 'el hilo cabe a 375 px con botones de 44 px', m2);
    await clic('pTerminar'); await espera(200); await clic('pTerminarSi'); await espera(200);
    revisa(await N.js("BB.app.s.gente.liesel.estado==='amigas'") && !(await hay('[data-k="pTerminar"]')), 'terminar pide confirmar y quedan como amigas');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
