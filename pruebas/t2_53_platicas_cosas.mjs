import { cargar, revisa } from './comun.mjs';
import { abrir, PARTIDA, espera } from './navegador.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'Fase 2 parte 9: las cosas nuevas tienen sus propias pláticas: después de hacerlas juntas (o sola, pero acompañada), el primer tema es sobre eso';
export const COSAS = ['arteLatte', 'verGente', 'juegoMesa', 'columpios', 'papalote', 'alimentarPatos', 'columpiosJuntas', 'mascarilla', 'trenza', 'trenzasJuntas', 'pasarela', 'hornearAmigas', 'desayunoPan', 'decorarCupcake', 'olerPan', 'compartirPostre', 'clasePasteles', 'cupcakeDos', 'pastelCorazon'];

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, pz = BB.PLATICAS.piezas;
  const bien = x => x && x.dice && x.dice.es && x.dice.en && ['dulce', 'chistosa', 'tranquila'].every(t => x.op[t] && x.op[t].es && x.op[t].en);
  // 1. cada cosa nueva tiene al menos 3 temas suyos, completos y limpios
  { const falta = COSAS.filter(k => !((pz.temaAct || {})[k] || []).length || pz.temaAct[k].length < 3 || !pz.temaAct[k].every(bien));
    revisa(!falta.length, 'cada cosa nueva tiene sus temas (es/en, con las tres respuestas)', falta);
    const txt = [...JSON.stringify(pz.temaAct || {}).matchAll(/"(?:es|en)":"((?:[^"\\]|\\.)*)"/g)].map(m => m[1]);
    const mal = txt.filter(x => DINERO.test(x) || MARCAS.some(m => x.toLowerCase().includes(m)) || x.includes("'") || /\b(beso|besar|kiss|cama|bed|sexy)\b/i.test(x));
    revisa(txt.length && !mal.length, 'sin dinero, sin marcas, nada íntimo y con el apóstrofo bonito', mal.slice(0, 5)); }
  const en = (lugar, sem, quien = 'amelie', extra = () => {}) => { const s = L.nueva({}, 'Mía', sem); s.tutorial = 0; s.dia = 30; s.hora = 9; if (lugar !== 'casa') L.ir(s, lugar); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; Object.assign(s.gente[quien], { conocida: true, nivelVisto: 3 }); extra(s); G.invitar(s, quien); s.platica = null; return s; };
  const primero = s => { const a = s.platica && s.platica.armada; return a && a.temas[0]; };
  // 2. con una amiga: columpiarse juntas, y luego hablan de los columpios
  { const mal = [];
    for (const [lugar, k] of [['parque', 'columpiosJuntas'], ['cafe', 'juegoMesa'], ['panaderia', 'clasePasteles'], ['casa', 'hornearAmigas']]) { const s = en(lugar, 5301), r = G.salir(s, k), x = primero(s);
      if (!r.ok || !x || x[0] !== 'a' || x[1] !== k) { mal.push(k + ' ' + JSON.stringify(x)); continue; }
      const tx = G.texto(s, 'es'); if (!tx.dice.includes(pz.temaAct[k][x[2]].dice.es)) mal.push(k + ' texto'); }
    revisa(!mal.length, 'después de hacer algo juntas, el primer tema es sobre eso', mal); }
  // 3. con su novia: el cupcake entre las dos
  { const s = en('panaderia', 5302, 'liesel', q => Object.assign(q.gente.liesel, { nivel: 70, tope: 70, estado: 'novias', carino: 70, desde: 1 })), r = G.salir(s, 'cupcakeDos'), x = primero(s);
    revisa(r.ok && x && x[0] === 'a' && x[1] === 'cupcakeDos', 'en la cita, su novia habla del cupcake que decoraron', x); }
  // 4. sola pero acompañada: hace arte en el latte y su amiga le platica de eso
  { const s = en('cafe', 5303); L.actividad(s, 'arteLatte'); G.platica(s, 'amelie', { act: 'arteLatte' }); const x = primero(s);
    revisa(x && x[0] === 'a' && x[1] === 'arteLatte', 'con Amélie ahí, después del latte le platica del latte', x); }
  // 5. no se repite: si lo hacen varias veces, el tema cambia mientras haya otros
  { const s = en('parque', 5304), vistos = new Set(); for (let i = 0; i < 3; i++) { s.platica = null; G.salir(s, 'columpiosJuntas'); const x = primero(s); if (x) vistos.add(x[2]); s.hora = 12; }
    revisa(vistos.size === 3, 'tres veces seguidas, tres temas distintos', [...vistos]); }
  // 6. lo demás sigue igual: una salida de antes usa los temas del lugar
  { const s = en('cafe', 5305); G.salir(s, 'tomar'); const x = primero(s); revisa(x && x[0] !== 'a', 'una salida sin temas propios platica de lo de siempre', x); }
  // 7. en pantalla: en el café con Amélie, «Arte en el latte» y luego platican del latte
  const N = await abrir(), clic = k => N.js(`(document.querySelector('[data-k="${k}"]').click(),1)`), hay = sel => N.js(`!!document.querySelector('${sel}')`);
  try {
    await N.ir(); await N.js('window.BB_RAPIDO=1'); await N.partes();
    await N.js(`(BB.app.idioma('es'),BB.app.s=${PARTIDA},BB.app.s.tutorial=0,BB.app.s.dia=30,BB.app.s.hora=9,BB.app.s.familia.evento=null,BB.ECO.animo.suceso.prob=0,Object.assign(BB.app.s.gente.amelie,{conocida:true,nivelVisto:3}),BB.L.ir(BB.app.s,'cafe'),BB.app.s.hora=11,BB.app.s.platica=null,BB.app.s.conQuien=null,BB.app.s.tambien=[],BB.GENTE.invitar(BB.app.s,'amelie'),BB.app.s.platica=null,BB.app.ui.mapa=false,BB.app.tab('ciudad'),BB.app.dibuja(true),1)`); await espera(300);
    await clic('amas'); await espera(250); await clic('aarteLatte'); await espera(400);
    const t = await N.js("(document.querySelector('.platica')||{}).textContent||''"), temas = await N.js("BB.PLATICAS.piezas.temaAct.arteLatte.map(x=>x.dice.es)");
    revisa(await hay('[data-k="resp0"]') && temas.some(x => t.includes(x)), 'en pantalla: después del latte, Amélie platica del latte', t.slice(0, 120)); await N.foto('capturas/f2p9_latte_platica.png');
    revisa(!(await N.js('window.__errores||0')) && !N.errores.length, 'sin errores en la consola', N.errores.slice(0, 3));
  } finally { await N.cierra(); }
}
