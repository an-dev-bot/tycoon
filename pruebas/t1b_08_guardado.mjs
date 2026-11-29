import fs from 'node:fs';
import path from 'node:path';
import { RAIZ, cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Guardado y migración: no se pierde nada de lo que ya tenía';
const FUERA = ['dinero', 'raciones', 'energia', 'hambre', 'cuentas', 'paquetes', 'ventas', 'ofertas', 'ofertasDia', 'bazar', 'movs', 'rep', 'hab', 'sabe', 'deudaVieja', 'propio'];
export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.G;
  const sinEco = s => FUERA.filter(k => k in s).concat(s.closet.some(p => 'pagado' in p) ? ['pagado'] : []);
  // versión 1
  const viejo = fs.readFileSync(path.join(RAIZ, 'pruebas', 'partida_v1.json'), 'utf8'), v = JSON.parse(viejo), s = G.abrir(viejo);
  revisa(v.version === 1 && s && s.version === L.VERSION, `una partida de la versión 1 abre en la ${L.VERSION}`); revisa(s.nombre === v.nombre && s.dia === v.dia && s.closet.length === v.closet.length && s.ap.pelo === v.ap.pelo, 'conserva nombre, día, ropa y apariencia');
  revisa(L.vista(s).ropa.encima.id === v.ropa.encima.id && s.unas.manos.color === v.unas.manos, 'trae puesta la misma ropa y las mismas uñas'); revisa(!sinEco(s).length && s.animo >= 30, 'sin nada de dinero ni energía, y con ánimo de 30 o más', sinEco(s));
  const uids = [...s.closet.map(p => p.uid), ...s.casa.tengo.map(t => t.uid)]; revisa(new Set(uids).size === uids.length && uids.every(u => u < s.uid), 'nada quedó repetido');
  let ok = true; for (let i = 0; i < 12; i++) { s.lugar = 'casa'; ok = ok && L.dormir(s).ok; } L.foto(s); L.poner(s, 'abrigo'); revisa(ok && s.dia === v.dia + 12, 'y se puede seguir jugando');
  // versión 2 (una partida real de la versión con dinero)
  const t2 = fs.readFileSync(path.join(RAIZ, 'pruebas', 'partida_v2.json'), 'utf8'), v2 = JSON.parse(t2), s2 = G.abrir(t2);
  const enCamino = (v2.paquetes || []).length;
  revisa(v2.version === 2 && 'dinero' in v2 && s2 && s2.version === L.VERSION, 'una partida real de la versión 2 (con dinero) abre en la nueva');
  revisa(s2.nombre === v2.nombre && s2.dia === v2.dia && s2.ap.pelo === v2.ap.pelo && s2.ap.colorPelo === v2.ap.colorPelo, 'conserva nombre, día y su pelo');
  revisa(v2.closet.every(p => s2.closet.some(q => q.uid === p.uid && q.id === p.id && q.color === p.color)) && s2.closet.length >= v2.closet.length, `conserva todo su clóset (${v2.closet.length} piezas${enCamino ? ' y lo que venía en camino' : ''})`, [v2.closet.length, s2.closet.length]);
  revisa(JSON.stringify(s2.looks) === JSON.stringify(v2.looks) && s2.looks.length > 0, `y sus ${v2.looks.length} looks`);
  revisa(JSON.stringify(s2.unas) === JSON.stringify(v2.unas) && JSON.stringify(s2.ap.manos) === JSON.stringify(v2.ap.manos), 'y sus uñas');
  revisa(v2.casa.tengo.every(t => s2.casa.tengo.some(q => q.id === t.id)) && JSON.stringify(s2.casa.muebles) === JSON.stringify(v2.casa.muebles) && s2.casa.pared === v2.casa.pared && s2.casa.piso === v2.casa.piso, `y sus ${v2.casa.tengo.length} muebles, con su casa igual`);
  revisa(JSON.stringify(s2.fotos.map(f => f.n)) === JSON.stringify(v2.fotos.map(f => f.n)) && JSON.stringify(s2.notas) === JSON.stringify(v2.notas), 'y sus fotos y notas');
  revisa(!sinEco(s2).length && !s2.casa.tengo.some(t => 'pagado' in t) && s2.casa.tipo === 'estudio' && ['casa', 'cafe', 'parque', 'probador', 'salon'].includes(s2.lugar), 'sin campos de dinero, y en un lugar que existe', sinEco(s2));
  revisa(s2.animo === Math.max(30, v2.animo) && s2.misiones.lista.length === 3 && s2.mensajes.some(m => m.llave === 'm_novedad') && !s2.mensajes.some(m => /renta|cuenta|pago|banco|casero|empresa|cliente/.test(m.llave + m.de)), 'el ánimo se conserva, tiene sus misiones y una nota de lo nuevo', s2.mensajes.map(m => m.llave));
  { const x = JSON.parse(t2); x.animo = 5; x.lugar = 'tienda'; x.paquetes = [{ n: 999990, tipo: 'ropa', id: 'abrigo', color: BB.CATALOGO.abrigo.colores[1], pagado: 260, llega: x.dia + 2 }]; const y = G.abrir(JSON.stringify(x)); revisa(y && y.animo === 30 && y.lugar === 'probador', 'con el ánimo muy bajo sube a 30; la tienda ahora es el probador', y && [y.animo, y.lugar]); revisa(y && y.closet.some(p => p.id === 'abrigo' && p.color === BB.CATALOGO.abrigo.colores[1]), 'lo que venía en un paquete llega a su clóset'); }
  revisa(G.abrir('{"a":1}') === null && G.abrir('nada') === null && G.abrir('') === null && G.abrir(JSON.stringify({ ...s, version: 99 })) === null, 'un archivo que no es partida se rechaza');
  const t = G.texto(s2); revisa(G.texto(G.abrir(t)) === t, 'exportar e importar deja todo igual');
  const N = await abrir();
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.js(`BB.app.empieza(${PARTIDA})`); const guardada = () => N.js("JSON.parse(localStorage.getItem('bb_partida'))");
    await N.js("(BB.app.ui.tab='ella',BB.app.ui.ella='ropa',BB.app.dibuja(true),[...document.querySelectorAll('.mosaico')].find(b=>!b.classList.contains('on')).click())"); revisa(JSON.stringify((await guardada()).ropa) === await N.js('JSON.stringify(BB.app.s.ropa)'), 'guarda al cambiar algo');
    await N.js("(BB.app.s.nombre='Otra',Object.defineProperty(document,'hidden',{value:true,configurable:true}),document.dispatchEvent(new Event('visibilitychange')))"); revisa((await guardada()).nombre === 'Otra', 'guarda al ocultar la página'); await N.js("(delete document.hidden,BB.app.s.nombre='Cierre',document.dispatchEvent(new Event('visibilitychange')),window.dispatchEvent(new Event('pagehide')))"); revisa((await guardada()).nombre === 'Cierre', 'guarda al cerrar');
    const igual = await N.js("(()=>{const t=BB.G.texto(BB.app.s);BB.app.importarTexto(t);const a=JSON.parse(t),b=JSON.parse(BB.G.texto(BB.app.s));delete a.ultimaVez;delete b.ultimaVez;return JSON.stringify(a)===JSON.stringify(b)})()"); revisa(igual, 'importar en el juego deja todo igual');
    await N.js("localStorage.setItem('bb_partida','{\"roto')"); const dia = await N.js('BB.app.s.dia'); await N.js("(window.__x=1,BB.app.s=null)"); await N.ir('?r=1'); revisa(await N.js('BB.app.s && BB.app.s.dia') === dia, 'si la partida se daña, abre la copia de respaldo');
    for (const [n, txt, o] of [['1', viejo, v], ['2', t2, v2]]) { await N.js(`BB.app.importarTexto(${JSON.stringify(txt)})`); await espera(60); revisa(await N.js('BB.app.s.nombre') === o.nombre && await N.js("!!document.querySelector('.b-animo') && document.querySelectorAll('.barras .barra').length===1"), `la partida de la versión ${n} abre también en la página, con solo la barra de ánimo`); }
    await N.js("(BB.app.ui.tab='telefono',BB.app.ui.appTel='ajustes',BB.app.dibuja(),document.querySelector('[data-k=borrar]').click())"); const toca = () => N.js("[...document.querySelectorAll('.velo .bt')].pop().click()"); await toca(); revisa(await N.js('!!BB.app.s'), 'una confirmación no borra'); await toca(); await espera(50); revisa(await N.js("!BB.app.s && !localStorage.getItem('bb_partida')"), 'borrar pide dos confirmaciones');
    revisa(!N.errores.length, 'sin errores', N.errores);
  } finally { await N.cierra(); }
}
