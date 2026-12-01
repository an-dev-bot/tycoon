import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
export const titulo = 'Fase 2 parte 4: mamá la visita en casa de vez en cuando (le avisa, toman un té o cocinan juntas y platican)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, F = BB.FAMILIA, PZ = BB.PLATICAS.piezas, Z = BB.ECO.gente.familia;
  if (!F) { revisa(false, 'existe BB.FAMILIA'); return; }
  const noche = s => { s.lugar = 'casa'; s.conQuien = null; s.platica = null; s.gente.mama.contacto = s.dia; L.dormir(s); };
  const avisos = s => BB.TEL.mensajes(s, 'mama').filter(m => m.t && (PZ.mamaVisita || []).some(x => x.es === m.t.es));
  // en 60 días: visitas con aviso, separadas, desde el día 3
  { const s = L.nueva({}, 'Mía', 601), dias = [];
    for (let i = 0; i < 60; i++) { noche(s); const v = s.familia.visita; if (v && v.dia === s.dia) dias.push(s.dia); }
    const sep = dias.every((d, i) => !i || d - dias[i - 1] >= Z.visitaCada), cad = avisos(s).map(m => m.dia);
    revisa(dias.length >= 3 && dias[0] >= 3 && sep && JSON.stringify(cad) === JSON.stringify(dias), 'mamá la visita varias veces, nunca dos en menos de 5 días, y siempre avisa ese día', { dias, cad });
    const antes = avisos(s).length; s.ajustes.ausente = 'auto'; s.ultimaVez = Date.now() - 100 * 3600e3; L.ausente(s, Date.now());
    revisa(avisos(s).length === antes, 'con la app cerrada no hay visitas'); }
  // el día de la visita
  const conVisita = sem => { const s = L.nueva({}, 'Mía', sem); s.dia = 10; s.familia.visita = { dia: 10, hecho: false }; s.lugar = 'casa'; s.hora = 11; return s; };
  { const s = conVisita(602);
    revisa(F.enCasa(s), 'el día de la visita, en casa a las 11, mamá está ahí');
    F.recibe(s); revisa(s.conQuien === 'mama', 'mamá llega a la escena de su casa');
    const n = s.gente.mama.nivel, r = G.salir(s, 'te');
    revisa(r.ok && s.platica && s.platica.clave === 'mama.visita' && s.gente.mama.nivel > n && s.album[0].k === 'sal_te', 'toman un té: sube la amistad, queda en el álbum y platican (escrita)', r.platica);
    while (s.platica) G.responde(s, 0);
    revisa(s.familia.visita.hecho && !F.enCasa(s) && !F.recibe(s) && s.conQuien === null, 'después de la visita y la plática, mamá ya se fue de la escena'); }
  { const s = conVisita(603); F.recibe(s); revisa(G.salir(s, 'cocinarJuntas').ok, 'también pueden cocinar juntas'); }
  { const s = conVisita(604); s.hora = 21; revisa(!F.enCasa(s), 'en la noche ya no llega'); }
  { const s = conVisita(605); s.hora = 10; L.ir(s, 'cafe'); s.conQuien = 'mama'; revisa(!G.salir(s, 'te').ok, 'el té con mamá es en casa, no en el café'); }
  const esc = BB.PLATICAS.escritas['mama.visita'];
  revisa(esc && esc.pasos.length >= 3 && esc.pasos.every(p => p.dice.es && p.dice.en && p.opciones.length === 3 && p.opciones.every(o => o.es && o.en && o.responde.es && o.responde.en)), 'la plática de la visita está completa en los dos idiomas');
  revisa(['act_te', 'act_cocinarJuntas', 'al_sal_te', 'al_sal_cocinarJuntas'].every(k => BB.TEXTOS.es[k] && BB.TEXTOS.en[k]), 'las cosas de la visita tienen su nombre en los dos idiomas');

  // en pantalla
  const N = await abrir(), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.hora=11,BB.app.s.lugar='casa',BB.app.s.platica=null,BB.app.s.familia.visita={dia:BB.app.s.dia,hecho:false},BB.app.ui.vista='sala',BB.app.tab('casa'),1)`); await espera(400);
    revisa(await hay('[data-k="mama"]') && await hay('[data-k="salte"]') && await hay('[data-k="salcocinarJuntas"]'), 'en su casa se ve a mamá y los botones de la visita');
    const m = await N.js("(()=>{const m=[];for(const b of document.querySelectorAll('button')){const r=b.getBoundingClientRect();if(r.width&&(r.height<43.9||r.right>innerWidth+1))m.push(b.dataset.k||b.textContent.slice(0,20));}return {m,ancho:document.documentElement.scrollWidth<=innerWidth+1};})()");
    revisa(!m.m.length && m.ancho, 'cabe a 375 px con botones de 44 px', m);
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
