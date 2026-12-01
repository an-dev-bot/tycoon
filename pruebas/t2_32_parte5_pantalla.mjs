import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 5 en pantalla: etiquetas en Mensajes, respuesta coqueta, cariñitos (abrazo y algo bonito), de la mano, Elke con Giulia y Margit con mamá; todo cabe a 375 px';

export default async function () {
  const BB = await cargar(), T = BB.TEXTOS;
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const contesta = async () => { let n = 0; while (await hay('[data-k^="resp"]') && n < 6) { await clic('resp0'); await espera(120); n++; } if (await hay('[data-k="cierraPlatica"]')) { await clic('cierraPlatica'); await espera(150); } return n; };
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  const en = (lugar, extra) => N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=11,${extra || ''}BB.L.ir(BB.app.s,'${lugar}'),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.ui.vista='sala',BB.app.tab('${lugar === 'casa' ? 'casa' : 'ciudad'}'),1)`);
  const foto = async n => { await N.js("(document.getElementById('aviso').classList.remove('ver'),1)"); await espera(350); await N.foto('capturas/f2p5_' + n + '.png'); };
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    // 1. Mensajes: bajo cada nombre, qué es para ella
    await en('cafe', "BB.L.mensaje(BB.app.s,'amelie',null,null,{t:{es:'¡Hola!',en:'Hi!'}}),BB.L.mensaje(BB.app.s,'mama',null,null,{t:{es:'Hija 💗',en:'Sweetie 💗'}}),");
    await N.js("(BB.app.ui.appTel=null,BB.app.ui.hilo=null,BB.app.tab('telefono'),1)"); await espera(200); await clic('appmensajes'); await espera(250);
    const et = await N.js(`({mama:(document.querySelector('[data-k="hilomama"] .etiqueta')||{}).innerText||'',amelie:(document.querySelector('[data-k="hiloamelie"] .etiqueta')||{}).innerText||''})`);
    revisa(et.mama === T.es.g_et_mama && et.amelie.endsWith('💗'), 'en Mensajes: «Tu mamá» y Amélie con su rango y corazoncito', et);
    const m1 = await mide(); revisa(!m1.m.length && m1.ancho, 'la lista de Mensajes cabe a 375 px', m1); await foto('mensajes');
    await clic('hiloamelie'); await espera(250);
    revisa(await N.js(`(document.querySelector('h2 .etiqueta')||{}).innerText||''`) === et.amelie, 'en su hilo, bajo su nombre, la misma etiqueta');
    // 2. la respuesta coqueta con Amélie
    await en('cafe'); await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.app.dibuja(true),1)"); await espera(250);
    await clic('invitar'); await espera(200); await clic('invamelie'); await espera(250); await clic('saltomar'); await espera(300);
    revisa(await hay('[data-k="resp3"].coqueta') && await hay('[data-k="resp2"]'), 'con Amélie hay una 4.ª respuesta coqueta (rosita)');
    const m2 = await mide(); revisa(!m2.m.length && m2.ancho, 'la plática con 4 respuestas cabe a 375 px', m2); await foto('coqueta');
    await clic('resp3'); await espera(200); await contesta();
    // 3. cariñitos: abrazo y algo bonito
    await clic('carinitos'); await espera(250);
    revisa(await hay('[data-k="abrazoamelie"]') && await hay('[data-k="piropoamelie"]'), 'Cariñitos: abrazo y algo bonito para Amélie');
    const m3 = await mide(); revisa(!m3.m.length && m3.ancho, 'la hoja de cariñitos cabe a 375 px', m3); await foto('carinitos');
    await clic('abrazoamelie'); await espera(300);
    revisa(await hay('[data-k="abrazadoamelie"]') && await N.js('BB.app.s.gente.amelie.abrazo===BB.app.s.dia'), 'después del abrazo, un corazoncito sobre Amélie');
    await clic('carinitos'); await espera(200); await clic('piropoamelie'); await espera(200);
    revisa(await hay('[data-k="piropolook"]') && await hay('[data-k="piropoforma"]'), 'algo bonito: su look, su risa o su forma de ser');
    await clic('piroporisa'); await espera(250); revisa(await N.js('BB.app.s.gente.amelie.piropo===BB.app.s.dia'), 'le dijo algo bonito de su risa');
    // 4. de la mano con su novia
    await en('parque', "Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:70,tope:70,nivelVisto:3,estado:'novias',carino:70,desde:1}),");
    await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'liesel'),BB.app.s.platica=null,BB.app.dibuja(true),1)"); await espera(250);
    await clic('juntas'); await espera(200); await clic('salatardecer'); await espera(250); await contesta(); await clic('carinitos'); await espera(200);
    revisa(await hay('[data-k="pMano"]'), 'después de salir, «De la mano con Liesel»'); await clic('pMano'); await espera(300);
    const pos = await N.js("(()=>{const r=k=>document.querySelector('[data-k=\"'+k+'\"]').getBoundingClientRect();const a=r('amiga'),m=r('mano');return {mx:m.left+m.width/2,al:a.left,ar:a.right};})()");
    revisa(pos.mx > pos.al - 30 && pos.mx < pos.ar, 'de la mano: juntitas y un corazoncito entre las dos', pos); await foto('mano');
    // 4b. a una amiga con novia no se le ofrece cita
    await en('cafe', "BB.app.s.gente.giulia.nivel=80,BB.app.s.gente.giulia.tope=80,BB.app.s.gente.giulia.nivelVisto=3,BB.app.s.gente.amelie.nivel=80,BB.app.s.gente.amelie.tope=80,BB.app.s.gente.amelie.nivelVisto=3,");
    await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'giulia'),BB.app.s.acompana=null,BB.app.s.platica=null,BB.app.dibuja(true),1)"); await espera(250);
    const sinCita = !(await hay('[data-k="pCita"]'));
    await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'amelie'),BB.app.s.platica=null,BB.app.dibuja(true),1)"); await espera(250);
    revisa(sinCita && await hay('[data-k="pCita"]'), 'a Giulia (con novia) no se le ofrece cita; a Amélie, su mejor amiga, sí');
    // 5. Giulia llega con Elke
    await en('cafe'); await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'giulia'),BB.GENTE.pon(BB.app.s,'elke','giulia'),BB.app.s.platica=null,BB.app.dibuja(true),1)"); await espera(300);
    const nota = await N.js(`(document.querySelector('.acompana-nota')||{}).innerText||''`);
    revisa(await hay('[data-k="acompana"][data-quien="elke"]') && nota.includes('Elke') && nota.includes('Giulia'), 'Elke se ve junto a Giulia y la saluda', nota);
    const m5 = await mide(); revisa(!m5.m.length && m5.ancho, 'con Elke todo cabe a 375 px', m5); await foto('elke');
    // 6. mamá llega con Margit
    await en('casa', "BB.app.s.familia.visita={dia:BB.app.s.dia,hecho:false,con:'margit'},"); await espera(350);
    revisa(await hay('[data-k="mama"]') && await hay('[data-k="acompana"][data-quien="margit"]') && await hay('[data-k="carinitos"]'), 'mamá en casa con Margit, y hay cariñitos');
    await foto('margit');
    // 7. en inglés
    await N.js("(BB.app.idioma('en'),BB.app.ui.appTel=null,BB.app.ui.hilo=null,BB.app.tab('telefono'),1)"); await espera(200); await clic('appmensajes'); await espera(200);
    revisa(await N.js(`(document.querySelector('[data-k="hilomama"] .etiqueta')||{}).innerText||''`) === T.en.g_et_mama, 'en inglés: «Your mom»');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
