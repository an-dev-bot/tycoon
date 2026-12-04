import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 17 en pantalla: en el probador, el perchero de lo que llegó esta semana: probarse cada pieza, llevársela a su clóset (y lo que no se lleva no sale en el clóset), Amélie opina; todo cabe a 375 px';

export default async function () {
  await cargar();
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1||/\\b(b|act|al|l|z|nov)_[a-zA-Z]/.test(b.textContent)))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  const en = (extra = '') => N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.tutorial=0,BB.app.s.dia=8,BB.app.s.hora=9,BB.app.s.nuevas=[],BB.app.s.familia.evento=null,BB.ECO.animo.suceso.prob=0,BB.app.s.gente.amelie.conocida=true,BB.L.ir(BB.app.s,'probador'),BB.app.s.hora=11,BB.app.s.platica=null,BB.app.s.conQuien=null,BB.app.s.tambien=[],${extra}BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('ciudad'),BB.app.dibuja(true),1)`);
  const nov = () => N.js('BB.L.novedades(BB.app.s)'), piezas = () => N.js("[...document.querySelectorAll('.hojita .mosaico[data-k^=\"n\"]')].map(b=>b.dataset.k.slice(1))");
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    // 1. en el probador: el botón del perchero dice cuántas piezas llegaron
    await en(); await espera(300); const n0 = await nov();
    revisa(n0 && n0.id === (await N.js('BB.COLECCIONES[1].id')) && await hay('[data-k="vernov"]') && (await N.js("document.querySelector('[data-k=\"vernov\"]').textContent")).includes(n0.piezas.length + ' piezas'), 'en el probador: «Llegó esta semana ✨» con cuántas piezas trae', n0 && n0.id);
    // 2. el perchero: cada pieza de la colección, su nombre y cuántos días faltan
    await clic('vernov'); await espera(300); const p0 = await piezas(), m1 = await mide();
    revisa(p0.join() === n0.piezas.join() && (await N.js("document.querySelector('.hojita .novedades').textContent")) === n0.nombre && (await N.js("document.querySelector('.hojita').textContent")).includes('La próxima colección llega en 7 días'), 'el perchero: las piezas de la colección de esta semana, su nombre y cuándo llega la que sigue', { p0, n: n0.piezas });
    revisa(!m1.m.length && m1.ancho, 'el perchero cabe a 375 px', m1); await N.foto('capturas/f2p17_perchero.png');
    // 3. tocar una: se la prueba (se ve en su figura) y salen sus colores y «Me la llevo»
    const a = p0[0], b = p0[1]; await clic('n' + a); await espera(300);
    const c1 = await N.js(`(()=>{const C=BB.CATALOGO,r=BB.L.vista(BB.app.s).ropa[C['${a}'].capa];return r&&r.id==='${a}'})()`);
    revisa(c1 && await hay('.hojita [data-k="llevar"]') && await hay('.hojita [data-k="nc1"]'), 'tocarla: se la prueba ahí mismo, con sus colores y «Me la llevo»'); await N.foto('capturas/f2p17_probando.png');
    await clic('nc1'); await espera(250); revisa(await N.js(`(()=>{const C=BB.CATALOGO,r=BB.L.vista(BB.app.s).ropa[C['${a}'].capa];return r&&r.color===C['${a}'].colores[1]})()`), 'y en otro color');
    // 4. «Me la llevo»: ya es suya y sale del perchero
    await clic('llevar'); await espera(300);
    revisa(await N.js(`BB.app.s.nuevas.includes('${a}')`) && !(await piezas()).includes(a) && (await piezas()).length === p0.length - 1, 'se la lleva: ya es suya y sale del perchero');
    // 5. en su clóset sale lo que se llevó, y no lo que todavía está en el perchero
    await N.js("(BB.UI.cierraHoja(),BB.app.ui.cat='todo',BB.app.ui.famRopa=null,BB.app.ui.buscaRopa='',BB.app.dibuja(true),1)"); await espera(250); await clic('verropa'); await espera(400);
    revisa(await hay(`.hojita [data-k="r${a}"]`) && !(await hay(`.hojita [data-k="r${b}"]`)), 'en su clóset: lo que se llevó sí; lo que sigue en el perchero, no');
    // 6. con Amélie: opina de lo que se prueba
    await en("BB.GENTE.invitar(BB.app.s,'amelie'),"); await espera(250); if (await hay('[data-k="juntas"]')) { await clic('juntas'); await espera(250); }
    await clic('vernov'); await espera(300); await clic('n' + (await piezas())[0]); await espera(200);
    const av = await N.js("document.getElementById('aviso').textContent"); revisa(/^Amélie: “.+”$/.test(av), 'con Amélie: ella opina de lo que se prueba', av); await N.foto('capturas/f2p17_amelie.png');
    const m2 = await mide(); revisa(!m2.m.length && m2.ancho, 'con Amélie todo cabe a 375 px', m2);
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
