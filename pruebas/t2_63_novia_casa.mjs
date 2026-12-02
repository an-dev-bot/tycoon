import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Con su novia, en casa o donde sea: el besito y tomarse de la mano funcionan aunque hoy no hayan hecho nada juntas (con quien solo sale, primero salen)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA;
  // 1. la lógica: novia que vive con ella, en casa, recién despiertan (hoy no han hecho nada juntas)
  { const s = L.nueva({}, 'Mía', 6301); s.tutorial = 0; s.dia = 30; s.hora = 9; s.lugar = 'casa'; s.conQuien = null; s.tambien = [];
    Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 80, desde: 1, vive: true }); PA.llegaConmigo(s);
    revisa(G.con(s).includes('liesel') && s.gente.liesel.salio !== s.dia, 'en casa con su novia, sin haber hecho nada hoy', { con: G.con(s) });
    const b = PA.besito(s); revisa(b.ok && s.album[0].k === 'beso', 'el besito funciona', b);
    const m = PA.mano(s); revisa(m.ok && PA.manos(s) === 'liesel', 'tomarse de la mano funciona', m); }
  // 2. con quien solo sale: primero tienen que salir
  { const s = L.nueva({}, 'Mía', 6302); s.tutorial = 0; s.dia = 30; s.hora = 12; L.ir(s, 'cafe'); s.conQuien = null; s.tambien = []; s.platica = null;
    Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'saliendo', carino: 50 }); G.invitar(s, 'liesel');
    revisa(!PA.mano(s).ok, 'saliendo, sin haber salido hoy: todavía no se toman de la mano'); }
  // 3. en pantalla: en casa con su novia, el besito está y en «Cariñitos» está tomarse de la mano
  const N = await abrir(), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.tutorial=0,BB.app.s.dia=30,BB.app.s.hora=9,BB.app.s.familia.evento=null,BB.ECO.animo.suceso.prob=0,BB.app.s.lugar='casa',BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.app.s.platica=null,Object.assign(BB.app.s.gente.liesel,{conocida:true,nivel:70,tope:70,nivelVisto:3,estado:'novias',carino:80,desde:1,vive:true}),BB.PAREJA.llegaConmigo(BB.app.s),BB.app.tab('casa'),BB.app.dibuja(true),1)`); await espera(300);
    revisa(await hay('[data-k="pBesito"]'), 'en casa con su novia: está el besito'); await N.foto('capturas/f2p13_casa_novia.png');
    await N.js("(document.querySelector('[data-k=\"pBesito\"]').click(),1)"); await espera(300);
    revisa(await N.js("BB.app.s.album[0].k==='beso'"), 'tocar el besito: funciona');
    await N.js("(document.querySelector('[data-k=\"carinitos\"]').click(),1)"); await espera(250);
    revisa(await hay('[data-k="pMano"]'), 'en «Cariñitos»: tomarse de la mano');
    await N.js("(document.querySelector('[data-k=\"pMano\"]').click(),1)"); await espera(250);
    revisa(await N.js("BB.PAREJA.manos(BB.app.s)==='liesel'"), 'tocarlo: van de la mano');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
