import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 4 en pantalla: grupo de 4, besito en grupo, mamá en casa, el evento de Ilona, la fiesta sorpresa, los cumpleaños en el calendario y «Mom» en inglés';

export default async function () {
  const BB = await cargar(), T = BB.TEXTOS;
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const contesta = async () => { let n = 0; while (await hay('[data-k^="resp"]') && n < 6) { await clic('resp0'); await espera(120); n++; } if (await hay('[data-k="cierraPlatica"]')) { await clic('cierraPlatica'); await espera(150); } return n; };
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  // cada figura de la escena: su centro queda dentro de la escena
  const dentro = () => N.js("(()=>{const e=document.querySelector('.escena').getBoundingClientRect();return [...document.querySelectorAll('.escena [data-k^=\"amiga\"]')].map(g=>{const r=g.getBoundingClientRect(),c=r.left+r.width/2;return c>e.left+8&&c<e.right-8;});})()");
  const en = (lugar, extra) => N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=11,${extra || ''}BB.L.ir(BB.app.s,'${lugar}'),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.ui.vista='sala',BB.app.tab('${lugar === 'casa' ? 'casa' : 'ciudad'}'),1)`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    // 1. grupo de 4: invita a tres, una por una
    await en('cafe', "BB.app.s.gente.mama.conocida=true,"); await N.js('(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.app.dibuja(true),1)'); await espera(300);
    for (const id of ['amelie', 'giulia', 'mama']) { await clic('invitar'); await espera(200); await clic('inv' + id); await espera(250); await contesta(); }
    const d1 = await dentro();
    revisa(await hay('[data-k="amiga"]') && await hay('[data-k="amiga2"]') && await hay('[data-k="amiga3"]') && d1.length === 3 && d1.every(Boolean) && !(await hay('[data-k="invitar"]')), 'grupo de 4 en el café: tres figuras dentro de la escena y ya no hay «Invitar»', d1);
    const m1 = await mide(); revisa(!m1.m.length && m1.ancho, 'el grupo cabe a 375 px con botones de 44 px', m1);
    // 2. besito con su novia en el grupo
    await en('cafe', "Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:70,tope:70,nivelVisto:3,estado:'novias',carino:70,desde:1}),");
    await N.js("(BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'liesel'),BB.GENTE.invitar(BB.app.s,'giulia'),BB.app.s.platica=null,BB.app.dibuja(true),1)"); await espera(250);
    await clic('juntas'); await espera(250); await clic('saltomar'); await espera(250); await contesta();
    revisa(await hay('[data-k="pBesito"]'), 'con su novia en el grupo, después de salir juntas hay besito');
    await clic('pBesito'); await espera(250);
    const pos = await N.js("(()=>{const r=k=>document.querySelector('[data-k=\"'+k+'\"]').getBoundingClientRect();const a=r('amiga'),c=r('corazon');return {cx:c.left+c.width/2,ax:a.left,quien:document.querySelector('[data-k=\"amiga\"]').dataset.quien};})()");
    revisa(pos.quien === 'liesel' && pos.cx < pos.ax + 40, 'el corazón queda entre ella y su novia (su novia a su lado)', pos);
    // 3. mamá en casa
    await en('casa', "BB.app.s.familia.visita={dia:BB.app.s.dia,hecho:false},"); await espera(300);
    revisa(await hay('[data-k="mama"]') && await hay('[data-k="salte"]'), 'mamá en casa: se ve y está su barra (tomar té)');
    // 4. el evento de Ilona
    await en('salon', "BB.app.s.familia.evento={lugar:'salon',dia:BB.app.s.dia,hecho:false},"); await espera(300);
    revisa(await N.js("BB.app.s.conQuien==='mentora'") && await hay('[data-k="salevento"]') && await hay('[data-k="amiga"]'), 'el evento de Ilona: su figura y el botón del evento');
    // 5. la fiesta sorpresa del día 61
    await en('cafe', "BB.app.s.dia=61,BB.app.s.gente.mama.conocida=true,BB.app.s.familia.fiesta={dia:61,hecho:false,aqui:false},"); await espera(300);
    const d5 = await dentro();
    revisa(await hay('[data-k="pastel"]') && await hay('[data-k="salfiesta"]') && d5.length === 3 && d5.every(Boolean), 'la fiesta: el pastel en la escena, tres figuras y el botón de soplar las velas', d5);
    await clic('salfiesta'); await espera(250); const n5 = await contesta();
    revisa(n5 === 3 && !(await hay('[data-k="pastel"]')), 'sopla las velas, platican y el pastel ya se fue', n5);
    // 6. el calendario con los cumpleaños
    await N.js("(BB.app.ui.appTel=null,BB.app.tab('telefono'),1)"); await espera(200); await clic('appcalendario'); await espera(200);
    const cal = await N.js('document.body.innerText');
    revisa(cal.includes(T.es.cal_cumples) && await hay('.linea.cumple'), 'el calendario tiene la sección «Cumpleaños»');
    const m6 = await mide(); revisa(!m6.m.length && m6.ancho, 'el calendario cabe a 375 px', m6);
    // 7. en inglés: «Mom» en su hilo y en la lista de invitar
    await N.js("(BB.app.idioma('en'),BB.app.ui.appTel=null,BB.app.ui.hilo=null,BB.app.tab('telefono'),1)"); await espera(200); await clic('appmensajes'); await espera(200);
    const hilo = await N.js(`(document.querySelector('[data-k="hilomama"]')||{}).innerText||''`);
    await en('parque'); await N.js("(BB.app.idioma('en'),BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.app.dibuja(true),1)"); await espera(250); await clic('invitar'); await espera(200);
    const inv = await N.js(`(document.querySelector('[data-k="invmama"]')||{}).innerText||''`);
    revisa(hilo.includes('Mom') && inv.includes('Mom') && !hilo.includes('Mamá') && !inv.includes('Mamá'), 'en inglés se llama «Mom» en su hilo y en Invitar', { hilo: hilo.slice(0, 30), inv: inv.slice(0, 30) });
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
