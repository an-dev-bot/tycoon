import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'La lista de ropa: búsqueda, categorías, colores y favoritos (en el navegador, a 375 px)';

// lo que se ve de la lista ahora mismo
const VE = `(() => { const v = [...document.querySelectorAll('.mosaico[data-k^=r]')].filter(m => !m.hidden && m.offsetParent), q = document.querySelector('[data-k=ropaVacia]');
  return { ids: v.map(m => m.dataset.k.slice(1)), cuenta: document.querySelector('.cuenta')?.textContent || '', vacio: !!q && !q.hidden && !!q.offsetParent, textoVacio: q ? q.textContent : '' }; })()`;
const escribe = t => `(() => { const i = document.querySelector('[data-k=buscar]'); i.value = ${JSON.stringify(t)}; i.dispatchEvent(new Event('input', { bubbles: true })); return 1; })()`;
// 44 px y nada se sale a lo ancho
const MEDIDAS = `(() => { const mal = []; for (const e of document.querySelectorAll('#main [data-k=buscar], #main .chips button, #main [data-k=fav], #main .mosaico')) { const r = e.getBoundingClientRect(); if (!r.width) continue; if (r.height < 43.9 || r.width < 43.9) mal.push((e.dataset.k || e.className) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height)); }
  return { mal: mal.slice(0, 6), ancho: document.documentElement.scrollWidth, sinNombre: [...document.querySelectorAll('#main .chips.tonos button, #main [data-k=fav]')].filter(b => !b.getAttribute('aria-label') && !b.textContent.trim()).length }; })()`;

export default async function () {
  const BB = await cargar(), C = BB.CATALOGO, sa = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const busca = w => Object.keys(C).filter(id => !C[id].semana && w.split(' ').every(p => sa(C[id].nombre + ' ' + C[id].en).includes(p))).sort();
  const N = await abrir();
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1');
    await N.js(`(BB.app.empieza(${PARTIDA}),BB.app.ui.ella='ropa',BB.app.ui.cat='todo',BB.app.ui.selRopa=null,BB.app.ui.famRopa=null,BB.app.ui.buscaRopa='',BB.app.tab('ella'),1)`); await espera(60);
    const total = Object.keys(C).filter(id => !C[id].semana).length; let v = await N.js(VE);   // (parte 17) la ropa de la semana no sale hasta llevársela
    revisa(v.ids.length === total && v.cuenta.includes(String(total)) && !v.vacio, `sin filtros se ven las ${total} prendas y lo dice`, [v.ids.length, v.cuenta]);
    const m = await N.js(MEDIDAS); revisa(!m.mal.length && m.ancho <= 375 && !m.sinNombre, 'buscador, filtros, estrella y prendas de 44 px o más, con nombre, sin salirse a los lados', m);

    /* búsqueda */
    const casos = [['crochet', busca('crochet')], ['Algodon', busca('algodon')], ['blouse', busca('blouse')], ['short holan', busca('short holan')]], mb = [];
    for (const [t, esp] of casos) { await N.js(escribe(t)); const r = await N.js(VE); if (r.ids.sort().join() !== esp.join() || !esp.length) mb.push(t + ': ' + r.ids.join() + ' ≠ ' + esp.join()); }
    revisa(!mb.length, 'buscar encuentra por palabras, sin importar acentos ni mayúsculas, en español y en inglés', mb);
    await N.js(escribe('crochet')); revisa((await N.js(VE)).cuenta.startsWith(String(busca('crochet').length)), 'la cuenta cambia con la búsqueda', (await N.js(VE)).cuenta);
    const foco = await N.js("(()=>{const i=document.querySelector('[data-k=buscar]');i.focus();i.value='blusa';i.dispatchEvent(new Event('input',{bubbles:true}));return document.activeElement===i&&document.querySelector('[data-k=buscar]')===i})()"); revisa(foco, 'al escribir no se redibuja la pantalla (no se cierra el teclado)');
    await N.js(escribe('zzqx')); v = await N.js(VE); revisa(!v.ids.length && v.vacio && /nada|nothing/i.test(v.textoVacio), 'si no hay nada, lo dice y sugiere otra palabra', v);
    await N.js(escribe('crochet')); await N.js('(BB.app.dibuja(),1)'); v = await N.js(VE); revisa(v.ids.length === busca('crochet').length && await N.js("document.querySelector('[data-k=buscar]').value==='crochet'"), 'la búsqueda se queda al cambiar algo de la pantalla', v.ids);
    await N.js(escribe(''));

    /* categorías y colores */
    await N.js("(document.querySelector('[data-k=catabajo]').click(),1)"); v = await N.js(VE); const abajo = Object.keys(C).filter(id => C[id].cat === 'abajo' && !C[id].semana);
    revisa(v.ids.length === abajo.length && v.ids.every(id => C[id].cat === 'abajo'), `la categoría «abajo» enseña sus ${abajo.length} piezas`, v.ids.length);
    const fams = await N.js("[...document.querySelectorAll('.chips.tonos [data-k^=fam]')].map(b=>b.dataset.k.slice(3))"), deFam = (id, f) => C[id].colores.some(c => BB.familia(c) === f), esperadas = Object.keys(BB.FAMILIAS).filter(f => abajo.some(id => deFam(id, f)));
    revisa(fams.join() === esperadas.join(), 'los colores que se ofrecen son solo los que hay en esa categoría', [fams, esperadas]);
    await N.js("(document.querySelector('[data-k=famrojo]').click(),1)"); v = await N.js(VE); const rojas = abajo.filter(id => deFam(id, 'rojo'));
    revisa(v.ids.sort().join() === rojas.sort().join() && await N.js("document.querySelector('[data-k=famrojo]').classList.contains('on')||document.querySelector('[data-k=famrojo]').getAttribute('aria-pressed')==='true'"), 'el color «rojos» deja solo lo de abajo que viene en rojo', [v.ids.length, rojas.length]);
    await N.js(escribe('falda')); v = await N.js(VE); revisa(v.ids.length && v.ids.every(id => rojas.includes(id) && sa(C[id].nombre).includes('falda')), 'búsqueda, categoría y color se combinan', v.ids);
    await N.js(escribe(''));
    const id0 = v.ids[0] || rojas[0]; await N.js(`(BB.app.ui.selRopa=null,document.querySelector('[data-k=r${id0}]').click(),1)`); await espera(40);
    const puesta = await N.js(`BB.L.vista(BB.app.s).ropa.abajo`); revisa(puesta && puesta.id === id0 && BB.familia(puesta.color) === 'rojo', 'al tocar una prenda con el filtro de color, se la pone en ese color', puesta);
    await N.js("(document.querySelector('[data-k=famrojo]').click(),1)"); revisa((await N.js(VE)).ids.length === abajo.length, 'otro toque al color lo quita');

    /* favoritos */
    revisa(await N.js("!!document.querySelector('[data-k=fav]')"), 'la prenda elegida tiene su estrella');
    await N.js("(document.querySelector('[data-k=fav]').click(),1)"); await espera(30);
    revisa(await N.js(`BB.app.s.favoritos.includes('${id0}') && !!document.querySelector('[data-k=r${id0}] .estrella') && document.querySelector('[data-k=fav]').getAttribute('aria-label')===BB.I.T('ropa_fav_quitar')`), 'la estrella la marca, se ve en su cuadrito y el botón ahora dice «quitar»');
    await N.js("(document.querySelector('[data-k=catfavs]').click(),1)"); v = await N.js(VE); revisa(v.ids.join() === id0, 'en «Favoritos» sale solo lo marcado', v.ids);
    await N.js("(document.querySelector('[data-k=fav]').click(),1)"); await espera(30); v = await N.js(VE);
    revisa(!v.ids.length && v.vacio && v.textoVacio === (await N.js("BB.I.T('ropa_sin_favs')")), 'quitarla deja «Favoritos» vacío, con una nota que explica cómo marcar', v);
    await N.js(`(BB.L.favorito(BB.app.s,'henley'),BB.app.cambio(),1)`); await espera(400); await N.ir(); await espera(60);
    revisa(await N.js("BB.app.s && BB.app.s.favoritos.join()==='henley'"), 'los favoritos siguen ahí al volver a abrir la app', await N.js('BB.app.s && BB.app.s.favoritos'));

    /* en inglés */
    await N.js("(BB.app.idioma('en'),BB.app.ui.tab='ella',BB.app.ui.ella='ropa',BB.app.ui.cat='todo',BB.app.ui.famRopa=null,BB.app.ui.buscaRopa='',BB.app.dibuja(true),1)"); await espera(40);
    const en = await N.js("({ph:document.querySelector('[data-k=buscar]').placeholder, favs:document.querySelector('[data-k=catfavs]').textContent})"); await N.js(escribe('skirt')); v = await N.js(VE);
    revisa(en.ph === 'Search clothes' && /Favorites/.test(en.favs) && v.ids.sort().join() === busca('skirt').join() && /pieces?/.test(v.cuenta), 'en inglés: textos en inglés y la búsqueda sirve igual', [en, v.ids.length, v.cuenta]);
    revisa(!N.errores.length, 'sin errores en la página', N.errores);
  } finally { await N.cierra(); }
}
