import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 16 en pantalla: la playa abajo de todo, su escena con el mar y el castillo de arena, ella y sus amigas en traje de baño, sus botones (sola, con amigas y con su novia), invitar ahí por mensaje; todo cabe a 375 px';

export default async function () {
  await cargar();
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1||/\\b(b|act|al|l|z)_[a-zA-Z]/.test(b.textContent)))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  const en = (extra = '') => N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.tutorial=0,BB.app.s.dia=30,BB.app.s.hora=9,BB.app.s.familia.evento=null,BB.ECO.animo.suceso.prob=0,BB.app.s.gente.amelie.conocida=true,BB.L.ir(BB.app.s,'playa'),BB.app.s.hora=11,BB.app.s.platica=null,BB.app.s.conQuien=null,BB.app.s.tambien=[],${extra}BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('ciudad'),BB.app.dibuja(true),1)`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    // 1. en el mapa: la playa se ve y se toca
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.tutorial=0,BB.app.s.lugar='casa',BB.app.ui.mapa=true,BB.app.tab('ciudad'),BB.app.dibuja(true),1)`); await espera(300);
    await N.js("(document.querySelector('[data-k=\"lplaya\"]')?.scrollIntoView({block:'center'}),1)"); await espera(100);
    const m0 = await N.js("(()=>{const b=document.querySelector('[data-k=\"lplaya\"]');if(!b)return null;const r=b.getBoundingClientRect();return {w:r.width,h:r.height,toca:b.contains(document.elementFromPoint(r.left+r.width/2,r.bottom-8)),n:document.querySelectorAll('.lugar').length};})()");
    revisa(m0 && m0.w >= 43.9 && m0.h >= 43.9 && m0.toca && m0.n === 13, 'en el mapa: la playa, de buen tamaño y se toca', m0); await N.foto('capturas/f2p16_mapa.png');
    const sc = await N.js("(()=>{const m=document.querySelector('.escena.mapa');return {alto:m.scrollHeight,ve:m.clientHeight,y:getComputedStyle(m).overflowY}})()");
    revisa(sc.alto > sc.ve + 40 && /auto|scroll/.test(sc.y), 'el mapa es más largo que la pantalla y se desliza', sc);
    await clic('lplaya'); await espera(900);
    revisa(await N.js("BB.app.s.lugar==='playa'"), 'tocarla: camina hasta la playa');
    await N.js("(BB.app.ui.mapa=true,BB.app.tab('ciudad'),BB.app.dibuja(true),1)"); await espera(300);
    const v = await N.js("(()=>{const m=document.querySelector('.escena.mapa').getBoundingClientRect(),c=document.querySelector('.escena.mapa .camina').getBoundingClientRect();return {m:[m.top,m.bottom],c:[c.top,c.bottom]}})()");
    revisa(v.c[0] >= v.m[0] - 1 && v.c[1] <= v.m[1] + 1, 'si está en la playa, el mapa se abre donde está ella', v); await N.foto('capturas/f2p16_mapa_abajo.png');
    // 2. adentro: sus botones y lo que se toca
    await en(); await espera(300);
    const ks = ['anadar', 'acastilloArena', 'aconchitas'], ok = await Promise.all(ks.map(k => hay(`[data-k="${k}"]`))), m1 = await mide();
    revisa(ok.every(Boolean) && !m1.m.length && m1.ancho, 'adentro: nadar, castillo de arena, buscar conchitas; y cabe a 375 px', { ok, m1 });
    revisa(await hay('[data-k="tmar"]') && await hay('[data-k="tcastillo"]'), 'en la escena se tocan el mar y el castillo de arena');
    revisa(await N.js("document.querySelectorAll('[data-look=\"playa\"]').length===1"), 'ella está en traje de baño con su kimono'); await N.foto('capturas/f2p16_adentro.png');
    const h1 = await N.js('BB.app.s.hora'); await clic('tmar'); await espera(300); revisa(await N.js(`BB.app.s.hora>${h1}&&BB.app.s.album[0].k==='nadar'`), 'tocar el mar: se mete a nadar'); await en(); await espera(250);
    const h0 = await N.js('BB.app.s.hora'); await clic('tcastillo'); await espera(300); revisa(await N.js(`BB.app.s.hora>${h0}&&BB.app.s.album[0].k==='castilloArena'`), 'tocar el castillo: hace su castillo de arena');
    // 3. la animación buscando conchitas
    await en(); await espera(250); await N.js('window.BB_RAPIDO_MS=900'); await clic('aconchitas'); await espera(250);
    const d = await N.js("({figs:document.querySelectorAll('.fig.anima').length,cosas:document.querySelectorAll('.cosa-anima').length})"); revisa(d.figs === 1 && d.cosas >= 2, 'buscando conchitas: se queda quietita y le salen brillitos', d);
    await espera(1000); await N.js('window.BB_RAPIDO_MS=0');
    // 4. con Amélie: voleibol y brincar olas, las dos en traje de baño; luego platican
    await en("BB.GENTE.invitar(BB.app.s,'amelie'),"); await espera(250); if (await hay('[data-k="juntas"]')) { await clic('juntas'); await espera(250); }
    revisa(await hay('[data-k="salvoleibolJuntas"]') && await hay('[data-k="salolasJuntas"]'), 'con Amélie: voleibol y brincar olas');
    revisa(await N.js("document.querySelectorAll('[data-look=\"playa\"]').length===2"), 'Amélie también está en traje de baño');
    const m2 = await mide(); revisa(!m2.m.length && m2.ancho, 'con Amélie todo cabe a 375 px', m2);
    await clic('salvoleibolJuntas'); await espera(400); revisa(await hay('[data-k="resp0"]'), 'después, platican'); await N.foto('capturas/f2p16_amelie.png');
    // 5. con su novia: las citas de la playa
    await en("Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:70,tope:70,nivelVisto:3,estado:'novias',carino:70,desde:1}),BB.GENTE.invitar(BB.app.s,'liesel'),"); await espera(250); if (await hay('[data-k="juntas"]')) { await clic('juntas'); await espera(250); }
    revisa(await hay('[data-k="salorillaDos"]') && await hay('[data-k="salcastilloDos"]'), 'con su novia: caminar por la orilla y un castillo para dos'); await N.foto('capturas/f2p16_novia.png');
    // 6. invitar a la playa desde los mensajes
    await en("BB.L.mensaje(BB.app.s,'amelie',null,null,{t:{es:'¡Hola!',en:'Hi!'}}),"); await N.js("(BB.app.s.lugar='casa',BB.app.ui.appTel=null,BB.app.ui.hilo=null,BB.app.tab('telefono'),1)"); await espera(200);
    await clic('appmensajes'); await espera(200); await clic('hiloamelie'); await espera(200); await clic('telInvitar'); await espera(200);
    revisa(await hay('[data-k="invAplaya"]'), 'al invitar por mensaje se puede escoger la playa'); await clic('invAplaya'); await espera(900);
    revisa(await N.js("BB.app.s.lugar==='playa'&&BB.app.s.conQuien==='amelie'"), 'invitarla a la playa: van las dos');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
