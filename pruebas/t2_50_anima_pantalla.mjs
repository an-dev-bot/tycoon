import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 8 en pantalla: al hacer algo se mueven tantito y sale su cosita (también con amigas, antes de platicar); las cosas nuevas tienen su botón y todo cabe a 375 px';

export default async function () {
  await cargar();
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  const mide = () => N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1||/\\b(b|act|al)_[a-zA-Z]/.test(b.textContent)))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
  const en = (lugar, extra = '') => N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.tutorial=0,BB.app.s.dia=5,BB.app.s.hora=9,BB.app.s.familia.evento=null,BB.ECO.animo.suceso.prob=0,BB.app.s.gente.amelie.conocida=true,${lugar === 'casa' ? '' : `BB.L.ir(BB.app.s,'${lugar}'),`}BB.app.s.hora=11,BB.app.s.platica=null,BB.app.s.conQuien=null,BB.app.s.tambien=[],${extra}BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('${lugar === 'casa' ? 'casa' : 'ciudad'}'),BB.app.dibuja(true),1)`);
  const durante = () => N.js("({figs:document.querySelectorAll('.fig.anima').length,mov:[...document.querySelectorAll('.fig.anima')].map(f=>[...f.classList].find(c=>c.startsWith('mov-'))),cosas:document.querySelectorAll('.cosa-anima').length})");
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    // 1. sola en el café: arte en el latte
    await en('cafe'); await espera(250);
    await clic('amas'); await espera(250); revisa(await hay('[data-k="aarteLatte"]') && await hay('[data-k="averGente"]'), 'en el café, en «Más cosas»: «Arte en el latte» y «Ver pasar a la gente»'); await N.js('(BB.UI.cierraHoja(),1)'); await espera(200);
    const m1 = await mide(); revisa(!m1.m.length && m1.ancho, 'la barra del café cabe a 375 px', m1);
    await clic('amas'); await espera(250); await N.js('window.BB_RAPIDO_MS=900'); await clic('aarteLatte'); await espera(250); const d1 = await durante();
    revisa(d1.figs === 1 && d1.mov[0] === 'mov-mece' && d1.cosas >= 2, 'mientras hace el latte: se mece y le salen corazoncitos', d1); await N.foto('capturas/f2p8_latte.png');
    await espera(1000); const d1b = await durante(); revisa(!d1b.figs && !d1b.cosas, 'y al terminar todo vuelve a la normalidad', d1b);
    // 2. columpios con Amélie: las dos se columpian, luego platican
    await en('parque', "BB.GENTE.invitar(BB.app.s,'amelie'),"); await espera(250);
    const m2 = await mide(), esc2 = await N.js("(document.querySelector('.escena.libre')||document.body).getBoundingClientRect().top/innerHeight"); revisa(!m2.m.length && m2.ancho && esc2 < .5, 'la barra del parque con Amélie cabe a 375 px y la escena se ve', { m2, esc2 });
    if (await hay('[data-k="juntas"]')) { await clic('juntas'); await espera(250); }
    await clic('salcolumpiosJuntas'); await espera(250); const d2 = await durante();
    revisa(d2.figs === 2 && d2.mov.every(x => x === 'mov-columpio') && d2.cosas >= 4, 'columpiarse juntas: las dos se columpian y caen hojitas', d2); await N.foto('capturas/f2p8_columpios.png');
    await espera(1000); revisa(await hay('[data-k="resp0"]'), 'después de columpiarse, platican');
    await N.js('window.BB_RAPIDO_MS=0');
    // 3. todos los lugares y cuartos con sus cosas nuevas caben a 375 px
    const lugares = [['parque', ['acolumpios', 'apapalote', 'aalimentarPatos']], ['salon', ['amascarilla', 'atrenza']], ['probador', ['apasarela']]];
    for (const [l, ks] of lugares) { await en(l); await espera(200); const m = await mide(); if (await hay('[data-k="amas"]')) { await clic('amas'); await espera(250); } const ok = await Promise.all(ks.map(k => hay(`[data-k="${k}"]`))); await N.js('(BB.UI.cierraHoja(),1)'); await espera(150); revisa(ok.every(Boolean) && !m.m.length && m.ancho, `${l}: sus cosas nuevas y cabe a 375 px`, { ok, m }); }
    for (const [v, k] of [['vestidor', 'ayoga'], ['cocina', 'ahornearSola'], ['comedor', 'adiario']]) { await en('casa', `BB.app.ui.vista='${v}',`); await N.js(`(BB.app.ui.vista='${v}',BB.app.dibuja(true),1)`); await espera(200); const m = await mide(); revisa(await hay(`[data-k="${k}"]`) && !m.m.length && m.ancho, `en casa (${v}): ${k.slice(1)} y cabe a 375 px`, m); }
    await N.foto('capturas/f2p8_cuarto.png');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
