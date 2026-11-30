import fs from 'node:fs';
import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2, arreglos de la revisión: partidas viejas, álbum, foto juntas, textos repetidos, vestir a la amiga y la plática';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO.gente;
  // una partida de antes (sin amigas), en el día 20: no le escriben «te extraño» la primera noche
  { const s = L.nueva({}, 'Mía', 61); s.dia = 20; delete s.gente; delete s.conQuien; delete s.platica; const x = BB.G.abrir(JSON.stringify(s));
    const n0 = x.gente.amelie.nivel; L.dormir(x);
    revisa(x.gente.amelie.contacto >= 20 && x.gente.amelie.nivel === n0 && !x.mensajes.some(m => /^g_extrano_/.test(m.llave)), 'una partida vieja empieza a contar desde su día, no desde el día 1', [x.gente.amelie.contacto, x.gente.amelie.nivel]); }
  // cada salida queda en el álbum con un iconito que existe (si no, Momentos se rompe)
  const acts = Object.values(E.actividades).flat();
  revisa(acts.every(a => BB.ICONOS['sal_' + a]), 'cada salida tiene su iconito en Momentos', acts.filter(a => !BB.ICONOS['sal_' + a]));
  // ningún texto repetido (el segundo tapa al primero)
  const rep = ['es', 'en'].flatMap(l => { const v = {}, r = []; for (const m of fs.readFileSync(new URL(`../datos/textos_${l}.js`, import.meta.url), 'utf8').matchAll(/^\s{4}(\w+):/gm)) { if (v[m[1]]) r.push(l + ':' + m[1]); v[m[1]] = 1; } return r; });
  revisa(!rep.length, 'ningún texto está repetido', rep);
  // la foto juntas: la amiga sale en la foto
  { const s = L.nueva({}, 'Mía', 62); L.ir(s, 'parque'); s.hora = 11; G.invitar(s, 'giulia'); G.salir(s, 'fotoJuntas'); const f = s.fotos[0];
    const pinta = o => BB.CIUDAD.lugar('parque', { ella: f.vista, ...o }).d.join();
    revisa(f.con && f.con.ropa && pinta({ amiga: f.con }) !== pinta({}), 'la foto juntas guarda cómo se veía la amiga y la dibuja'); }

  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes(); await N.js(`(BB.app.idioma('es'),window.P=${PARTIDA},1)`);
    const pon = (lugar, h = 11) => N.js(`(BB.UI.cierraHoja(),BB.app.s=BB.L.copia(window.P),BB.app.s.lugar='${lugar}',BB.app.s.hora=${h},BB.app.ui.mapa=false,BB.app.tab('ciudad'),1)`);
    // vestir a la amiga, aunque antes se haya dibujado el clóset de ella
    await N.js("(BB.app.s=BB.L.copia(window.P),BB.app.s.lugar='probador',BB.app.s.hora=11,BB.app.ui.mapa=false,BB.app.tab('ella'),BB.UI.hoja('x',()=>BB.P.ropa()),1)"); await espera(250);
    await N.js("(BB.UI.cierraHoja(),BB.app.tab('ciudad'),1)"); await espera(150); await clic('invitar'); await espera(100); await clic('invgiulia'); await espera(150);
    const suya = await N.js('JSON.stringify(BB.app.s.ropa)');
    await clic('vestirla'); await espera(250);
    await N.js("(document.querySelector('.velo [data-k=\"catencima\"]')||{click(){}}).click(),1"); await espera(200);
    const k = await N.js("(()=>{const b=[...document.querySelectorAll('.velo [data-k^=\"r\"]')].find(b=>b.classList.contains('mosaico')||b.querySelector('.mini'));if(!b)return null;b.click();return b.dataset.k;})()"); await espera(200);
    revisa(k && await N.js(`!!BB.app.s.gente.giulia.look && JSON.stringify(BB.app.s.ropa)===${JSON.stringify(suya)}`), 'en modo vestir, tocar una prenda se la pone a la amiga (no a ella)', k);
    // al cerrar, el clóset de ella vuelve a ser el de ella
    await clic('cierraHoja'); await espera(150); await clic('tella'); await espera(250);
    const k2 = await N.js("(()=>{const b=[...document.querySelectorAll('[data-k^=\"r\"]')].find(b=>b.querySelector('.mini')&&!b.classList.contains('on'));if(!b)return null;b.click();return b.dataset.k;})()"); await espera(200);
    revisa(k2 && await N.js(`JSON.stringify(BB.app.s.ropa)!==${JSON.stringify(suya)}`), 'después, tocarse a ella abre su propio clóset', k2);
    // armarle un look: al cerrar el clóset, empieza la plática
    await pon('probador'); await espera(150); await clic('invitar'); await espera(100); await clic('invgiulia'); await espera(150); await clic('salvestir'); await espera(250);
    await clic('cierraHoja'); await espera(300);
    revisa(await hay('.platica'), 'después de armarle el look, platican');
    // la plática se recorre sola hasta lo nuevo: las respuestas siempre se ven
    await pon('cafe'); await espera(150); await clic('invitar'); await espera(100); await clic('invamelie'); await espera(150); await clic('saltomar'); await espera(250);
    const vis = [];
    while (await hay('.platica [data-k^="resp"]') && vis.length < 6) { vis.push(await N.js("(()=>{const r=document.querySelector('.platica [data-k=\"resp0\"]').getBoundingClientRect();return r.bottom<=innerHeight+1&&r.top>=0;})()")); await clic('resp0'); await espera(150); }
    vis.push(await N.js("(()=>{const b=document.querySelector('[data-k=\"cierraPlatica\"]');if(!b)return false;const r=b.getBoundingClientRect();return r.bottom<=innerHeight+1&&r.top>=0;})()"));
    revisa(vis.length >= 4 && vis.every(Boolean), 'a 375×667 la respuesta y el «Listo» siempre quedan a la vista', vis);
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
