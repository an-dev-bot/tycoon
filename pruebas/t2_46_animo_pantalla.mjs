import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Ánimo suave y novia sin límites, en pantalla: el mensajito del detallito; su novia con 3 amigas en el café y en casa (todas se ven y caben a 375 px); dormir juntas';

export default async function () {
  const BB = await cargar(), T = BB.TEXTOS;
  const N = await abrir();
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.tutorial=0,BB.app.s.dia=3,BB.app.s.hora=10,BB.app.s.lugar='casa',BB.app.s.usosHoy={v_parque:1},BB.app.s.familia.evento=null,BB.ECO.animo.suceso.prob=1,BB.app.tab('casa'),BB.app.dibuja(true),1)`); await espera(200);
    await N.js("(BB.P.viaja('parque'),1)");
    let txt = ''; for (let i = 0; i < 40 && !txt; i++) { await espera(150); txt = await N.js("(document.getElementById('aviso').classList.contains('ver')&&BB.app.s.lugar==='parque')?document.getElementById('aviso').textContent:''"); }
    const ks = Object.keys(BB.ECO.animo.suceso.lista).map(k => T.es['su_' + k]);
    revisa(ks.includes(txt), 'llegando al parque: su mensajito amable', txt);
    const an = await N.js("(()=>{const a=document.getElementById('aviso').getBoundingClientRect();return a.right<=innerWidth+1&&a.left>=-1&&document.documentElement.scrollWidth<=innerWidth+1;})()");
    revisa(an, 'el mensajito cabe a 375 px'); await N.foto('capturas/animo_suceso.png');
    // su novia (vive con ella) y 3 amigas: en el café y en casa, las cinco se ven
    const prep = "BB.app.s.tutorial=0,BB.app.s.dia=40,BB.app.s.familia.evento=null,BB.ECO.animo.suceso.prob=0,Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:70,tope:70,nivelVisto:3,estado:'novias',carino:60,desde:1,vive:true}),['amelie','giulia','freja'].forEach(k=>Object.assign(BB.app.s.gente[k],{conocida:true,nivel:60,tope:60,nivelVisto:2,novia:null})),BB.app.s.lugar='casa',BB.app.s.hora=10,BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.PAREJA.llegaConmigo(BB.app.s),";
    const grupo = lugar => N.js(`(BB.app.s=${PARTIDA},${prep}${lugar === 'casa' ? '' : `BB.L.ir(BB.app.s,'${lugar}'),`}BB.app.s.platica=null,['amelie','giulia','freja'].forEach(k=>BB.GENTE.invitar(BB.app.s,k)),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.ui.vista='sala',BB.app.tab('${lugar === 'casa' ? 'casa' : 'ciudad'}'),BB.app.dibuja(true),BB.GENTE.con(BB.app.s).length)`);
    const cuantas = () => N.js("(()=>{const f=[...document.querySelectorAll('[data-quien]')].map(x=>x.getBoundingClientRect());return {n:f.length,dentro:f.every(r=>r.width>0),ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
    revisa(await grupo('cafe') === 4, 'en el café: su novia y 3 amigas');
    await espera(300); const c1 = await cuantas(); revisa(c1.n === 4 && c1.dentro && c1.ancho, 'las cinco se ven en el café y cabe a 375 px', c1); await N.js("(document.getElementById('aviso').classList.remove('ver'),1)"); await N.foto('capturas/novia_grupo_cafe.png');
    revisa(await grupo('casa') === 4, 'en casa: su novia y 3 amigas');
    await espera(300); const c2 = await cuantas(); revisa(c2.n === 4 && c2.dentro && c2.ancho, 'las cinco se ven en casa y cabe a 375 px', c2); await N.foto('capturas/novia_grupo_casa.png');
    // dormir juntas: el aviso de buenos días lo dice
    await N.js("(BB.app.s.conQuien='liesel',BB.app.s.tambien=[],BB.app.s.hora=23,BB.app.ui.vista='cuarto',BB.app.dibuja(true),1)"); await espera(200);
    await N.js("(document.querySelector('[data-k=adormir]').click(),1)");
    let du = ''; for (let i = 0; i < 40 && !du.includes('Liesel'); i++) { await espera(150); du = await N.js("document.getElementById('aviso').textContent"); }
    revisa(du.includes(T.es.du_juntas.replace('{nombre}', 'Liesel')), 'al despertar: «se quedaron dormidas abrazaditas»', du);
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
