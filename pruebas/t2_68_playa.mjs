import { cargar, revisa } from './comun.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'Fase 2 parte 16: la playa, a todo lo ancho abajo de la cuarta calle: su visita, cosas para hacer sola, con amigas y citas, sus detallitos y sus pláticas; ahí se ve en traje de baño con kimono encima';
export const SOLAS = ['nadar', 'castilloArena', 'conchitas'], AMIGAS = ['voleibolJuntas', 'olasJuntas'], CITAS = ['orillaDos', 'castilloDos'];

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO, T = BB.TEXTOS, C = BB.CIUDAD;
  const dos = k => T.es[k] && T.en[k];
  // 1. en el mapa: su lugar, dentro del mapa y sin encimarse con los demás
  { const q = C.LUGARES.playa, otros = Object.entries(C.LUGARES).filter(([k]) => k !== 'playa');
    const choca = q && otros.filter(([, o]) => q.x < o.x + o.w && o.x < q.x + q.w && q.y < o.y + o.h && o.y < q.y + q.h).map(([k]) => k);
    revisa(q && q.x >= 0 && q.y >= 60 && q.x + q.w <= C.W && q.y + q.h <= C.H && !choca.length, 'la playa está en el mapa, en su lugar, sin encimarse', { q, choca });
    revisa(E.visitas.playa && ['l_playa', 'al_visita_playa', 'e_en_playa', 'en_lugar_playa'].every(dos), 'su visita y sus textos (es/en)'); }
  // 2. ir: el camino, un rato ahí, sube el ánimo y queda en el álbum
  { const s = L.nueva({}, 'Mía', 6801); s.tutorial = 0; s.dia = 3; s.animo = 50; E.animo.suceso.prob = 0; const r = L.ir(s, 'playa'); E.animo.suceso.prob = .15;
    revisa(r.ok && s.lugar === 'playa' && s.animo > 50 && s.album[0].k === 'visita' && s.album[0].lugar === 'playa', 'ir a la playa: sube el ánimo y queda en el álbum', { r, a: s.animo, al: s.album[0] });
    const c = C.camino('casa', 'playa'); revisa(c.length > 3 && C.LUGARES.playa.puerta && c[c.length - 1].join() === C.LUGARES.playa.puerta.join(), 'ella camina de su casa hasta la entrada de la playa', c);
    revisa(C.LUGARES.playa.y >= 366 && C.LUGARES.playa.w >= 140 && c.some(p => p[1] === 340), 'la playa está abajo de la cuarta calle, a todo lo ancho', { c }); }
  // 3. sola: ver una película, comer palomitas, ver los carteles
  { const mal = [];
    for (const k of SOLAS) { const a = E.actividades[k];
      if (!a || a.lugar !== 'playa' || !(a.animo > a.horas * E.animo.porHora)) mal.push(k + ' datos');
      if (!dos('act_' + k) || !dos('al_' + k) || !BB.ICONOS[k] || !BB.ANIMA[k]) mal.push(k + ' textos/icono/animación');
      const s = L.nueva({}, 'Mía', 6802); s.tutorial = 0; s.lugar = 'playa'; s.hora = 10; s.animo = 50; const r = L.actividad(s, k);
      if (!r.ok || !(s.animo > 50) || s.album[0].k !== k) mal.push(k + ' ' + JSON.stringify(r)); }
    revisa(!mal.length, 'sola: nadar, un castillo de arena y buscar conchitas; suben el ánimo y quedan en el álbum', mal);
    const s = L.nueva({}, 'Mía', 6803); s.tutorial = 0; s.lugar = 'cafe'; revisa(!L.actividad(s, 'nadar').ok, 'eso solo se hace en la playa'); }
  // 4. con una amiga: una peli juntas y una de risa
  { const mal = [];
    for (const k of AMIGAS) { const s = L.nueva({}, 'Mía', 6804); s.tutorial = 0; s.hora = 9; L.ir(s, 'playa'); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; s.gente.amelie.conocida = true; G.invitar(s, 'amelie'); s.platica = null;
      const l = G.lista(s), n = s.gente.amelie.nivel, r = l.includes(k) ? G.salir(s, k) : { ok: false };
      if (!r.ok || !(s.gente.amelie.nivel > n) || s.album[0].k !== 'sal_' + k) mal.push(k + ' ' + JSON.stringify(l));
      if (!dos('act_' + k) || !dos('al_sal_' + k) || !BB.ICONOS['sal_' + k] || !BB.ANIMA[k]) mal.push(k + ' textos'); }
    revisa(!mal.length, 'con Amélie en la playa: voleibol y brincar olas', mal); }
  // 5. con su novia: una peli romántica de la mano y palomitas para las dos (citas)
  { const mal = [];
    for (const k of CITAS) { const s = L.nueva({}, 'Mía', 6805); s.hora = 10; L.ir(s, 'playa'); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; s.dia = 30;
      Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 70, desde: 1 }); G.invitar(s, 'liesel');
      const c0 = s.gente.liesel.carino, l = G.lista(s), r = l.includes(k) ? G.salir(s, k) : { ok: false };
      if (!r.ok || !(s.gente.liesel.carino > c0) || s.album[0].k !== 'sal_' + k) mal.push(k + ' ' + JSON.stringify(l));
      if (!dos('act_' + k) || !dos('al_sal_' + k) || !BB.ICONOS['sal_' + k] || !BB.ANIMA[k]) mal.push(k + ' textos'); }
    revisa(!mal.length, 'citas en la playa: caminar por la orilla y un castillo para dos', mal);
    const s = L.nueva({}, 'Mía', 6806); s.hora = 12; L.ir(s, 'playa'); s.conQuien = null; s.tambien = []; s.gente.amelie.conocida = true; G.invitar(s, 'amelie');
    revisa(!G.lista(s).some(k => CITAS.includes(k)), 'con una amiga (no su novia) no son citas'); }
  // 6. detallitos, cita sorpresa y avisos: el playa también cuenta
  { const A = E.animo.suceso, ks = Object.keys(A.lista).filter(k => Array.isArray(A.lista[k]) && A.lista[k].includes('playa'));
    revisa(ks.length && ks.every(k => dos('su_' + k)), 'en la playa puede pasar algo chiquito (con su mensaje)', ks);
    revisa(E.gente.pareja.sorpresa.lugares.includes('playa'), 'la cita sorpresa puede ser en la playa'); }
  // 7. pláticas: los temas de siempre, los de cada una y el plan del grupo
  { const pz = BB.PLATICAS.piezas, tema = x => x && x.dice && x.dice.es && x.dice.en && ['dulce', 'chistosa', 'tranquila'].every(t => x.op[t] && x.op[t].es && x.op[t].en);
    revisa((pz.tema.playa || []).length >= 6 && pz.tema.playa.every(tema), 'temas de la playa para platicar con cualquiera', (pz.tema.playa || []).length);
    const quien = Object.keys(BB.PERSONAS).filter(id => ['amiga', 'pareja', 'mama', 'mentora'].includes(BB.PERSONAS[id].tipo)), falta = quien.filter(id => !(((pz.temaDe[id] || {}).playa || []).length >= 3 && pz.temaDe[id].playa.every(tema)));
    revisa(!falta.length, 'cada una (y mamá e Ilona) tiene lo suyo que decir en la playa', falta);
    const plan = JSON.stringify(BB.PLATICAS).match(/"playa":\[\{"es":"[^"]*"/); revisa(!!plan, 'en el grupo a veces proponen ir a la playa');
    const s = L.nueva({}, 'Mía', 6807); s.tutorial = 0; s.hora = 9; L.ir(s, 'playa'); s.hora = 12; s.conQuien = null; s.tambien = []; Object.assign(s.gente.kasia, { conocida: true, nivelVisto: 3 }); s.platica = null; G.invitar(s, 'kasia'); G.platica(s, 'kasia');
    const p = s.platica && s.platica.armada; revisa(p && p.temas && p.lugar === 'playa', 'platicando en la playa, hablan de eso', p && { lugar: p.lugar }); }
  { const pz = BB.PLATICAS.piezas, falta = [...SOLAS, ...AMIGAS, ...CITAS].filter(k => !((pz.temaAct || {})[k] || []).length || pz.temaAct[k].length < 3); revisa(!falta.length && (pz.temaAct || {}).arteLatte, 'cada cosa de la playa tiene sus pláticas propias (y las de antes siguen)', falta); }
  // 8. textos limpios: sin dinero, sin marcas, apóstrofo bonito
  { const ks = [...SOLAS.flatMap(k => ['act_' + k, 'al_' + k]), ...[...AMIGAS, ...CITAS].flatMap(k => ['act_' + k, 'al_sal_' + k]), 'l_playa', 'al_visita_playa', 'e_en_playa', 'en_lugar_playa', 'z_mar', 'z_castillo'];
    const pz = BB.PLATICAS.piezas, charla = JSON.stringify([pz.tema.playa, ...Object.values(pz.temaDe).map(x => x.playa), ...[...SOLAS, ...AMIGAS, ...CITAS].map(k => (pz.temaAct || {})[k])]);
    const txt = [...ks.flatMap(k => [T.es[k], T.en[k]]), ...[...charla.matchAll(/"(?:es|en)":"((?:[^"\\]|\\.)*)"/g)].map(m => m[1])].filter(Boolean);
    const mal = txt.filter(x => DINERO.test(x) || MARCAS.some(m => x.toLowerCase().includes(m)) || x.includes("'") || /\b(beso|besar|kiss|cama|bed|sexy)\b/i.test(x));
    revisa(!mal.length && ks.every(dos), 'sin dinero, sin marcas, nada íntimo y con el apóstrofo bonito', mal.slice(0, 5)); }
  // 9. en la playa: traje de baño con kimono encima (cuenta como su capa básica), descalza; sus accesorios se quedan
  { const s = L.nueva({}, 'Mía', 6808), v = L.vista(s), lentes = Object.keys(BB.CATALOGO).find(k => BB.CATALOGO[k].capa === 'lentes');
    v.ropa.lentes = { id: lentes, color: BB.CATALOGO[lentes].colores[0] }; v.ropa.pies = v.ropa.pies || { id: Object.keys(BB.CATALOGO).find(k => BB.CATALOGO[k].capa === 'pies'), color: '#4a4257' };
    const antes = JSON.stringify(v), p = C.dePlaya(v), R = p.ropa;
    revisa(R.vestido && R.vestido.id === 'trajeBano' && BB.CATALOGO.trajeBano.sinBasica && R.encima && R.encima.id === 'kimono' && !R.base && !R.abajo && !R.pies && R.lentes && R.lentes.id === lentes, 'en la playa: traje de baño con kimono encima, descalza y con sus lentes', R);
    revisa(BB.CATALOGO.trajeBano.colores.includes(R.vestido.color) && BB.CATALOGO.kimono.colores.includes(R.encima.color), 'el traje de baño y el kimono en colores que sí tienen', R);
    revisa(JSON.stringify(v) === antes && p.piel === v.piel && p.pelo === v.pelo, 'su ropa de siempre no cambia: solo se ve así en la playa');
    const v2 = { ...v, ropa: { ...v.ropa, vestido: { id: 'trajeBano', color: '#4a4257' } } }; revisa(C.dePlaya(v2).ropa.vestido.color === '#4a4257', 'si ya trae su traje de baño, se queda con el suyo');
    const f1 = C.lugar('playa', { ella: v }), f2 = C.lugar('playa', { ella: p }), f3 = C.lugar('arcade', { ella: v }), f4 = C.lugar('arcade', { ella: p });
    revisa(f1.d.every((x, i) => x === f2.d[i]) && !f3.d.every((x, i) => x === f4.d[i]), 'en las fotos de la playa también sale en traje de baño (y en otros lugares no)'); }
}
