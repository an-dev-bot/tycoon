import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Vivir juntas: antes de los 14 días el botón sale apagado y dice cuántos días faltan; al cumplirlos se prende';

export default async function () {
  await cargar();
  const N = await abrir(), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  // con su novia en la florería, día 30; «desde» dice cuántos días llevan de novias
  const con = (desde, idioma = 'es') => N.js(`(BB.app.idioma('${idioma}'),BB.app.s=${PARTIDA},BB.app.s.tutorial=0,BB.app.s.dia=30,BB.app.s.hora=9,BB.app.s.familia.evento=null,BB.ECO.animo.suceso.prob=0,BB.L.ir(BB.app.s,'floreria'),BB.app.s.hora=11,BB.app.s.platica=null,BB.app.s.conQuien=null,BB.app.s.tambien=[],Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:70,tope:70,nivelVisto:3,estado:'novias',carino:80,desde:${desde}}),BB.GENTE.invitar(BB.app.s,'liesel'),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('ciudad'),BB.app.dibuja(true),1)`);
  const boton = () => N.js("(()=>{const b=document.querySelector('[data-k=\"pMudarse\"]');return b&&{no:b.classList.contains('no'),txt:b.textContent}})()");
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await con(20); await espera(250); let b = await boton();
    revisa(b && b.no && /Faltan 4 días/.test(b.txt), 'a los 10 días: el botón sale apagado y dice «Faltan 4 días»', b);
    await N.foto('capturas/f2p13_mudarse_faltan.png');
    await N.js("(document.querySelector('[data-k=\"pMudarse\"]').click(),1)"); await espera(250);
    revisa(await N.js('BB.app.s.gente.liesel.vive!==true&&!BB.app.s.gente.liesel.pidioMudanza'), 'tocarlo apagado no hace nada');
    await con(17); await espera(250); b = await boton();
    revisa(b && b.no && /Falta 1 día/.test(b.txt), 'a los 13 días: «Falta 1 día»', b);
    await con(17, 'en'); await espera(250); b = await boton();
    revisa(b && b.no && /1 day to go/.test(b.txt), 'en inglés: «1 day to go»', b);
    await con(16); await espera(250); b = await boton();
    revisa(b && !b.no && !/Falta/.test(b.txt), 'a los 14 días: se prende y ya no dice días', b);
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
