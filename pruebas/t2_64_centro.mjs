import { cargar, revisa } from './comun.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'Fase 2 parte 14: el centro comercial, en la cuarta calle junto al cine: su visita, cosas para hacer sola, con amigas y citas, sus detallitos y sus pláticas (solo ver aparadores, sin comprar nada)';
export const SOLAS = ['verAparadores', 'helado', 'escaleras'], AMIGAS = ['aparadoresJuntas', 'outfitsJuntas'], CITAS = ['paseoDeLaMano', 'heladoDos'];

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO, T = BB.TEXTOS, C = BB.CIUDAD;
  const dos = k => T.es[k] && T.en[k];
  // 1. en el mapa: su lugar, dentro del mapa y sin encimarse con los demás
  { const q = C.LUGARES.centro, otros = Object.entries(C.LUGARES).filter(([k]) => k !== 'centro');
    const choca = q && otros.filter(([, o]) => q.x < o.x + o.w && o.x < q.x + q.w && q.y < o.y + o.h && o.y < q.y + q.h).map(([k]) => k);
    revisa(q && q.x >= 0 && q.y >= 60 && q.x + q.w <= C.W && q.y + q.h <= C.H && !choca.length, 'el centro comercial está en el mapa, en su lugar, sin encimarse', { q, choca });
    revisa(E.visitas.centro && ['l_centro', 'al_visita_centro', 'e_en_centro', 'en_lugar_centro'].every(dos), 'su visita y sus textos (es/en)'); }
  // 2. ir: el camino, un rato ahí, sube el ánimo y queda en el álbum
  { const s = L.nueva({}, 'Mía', 6401); s.tutorial = 0; s.dia = 3; s.animo = 50; E.animo.suceso.prob = 0; const r = L.ir(s, 'centro'); E.animo.suceso.prob = .15;
    revisa(r.ok && s.lugar === 'centro' && s.animo > 50 && s.album[0].k === 'visita' && s.album[0].lugar === 'centro', 'ir al centro comercial: sube el ánimo y queda en el álbum', { r, a: s.animo, al: s.album[0] });
    const c = C.camino('casa', 'centro'); revisa(c.length > 3 && c[c.length - 1][1] === C.LUGARES.centro.y + C.LUGARES.centro.h, 'ella camina de su casa hasta la puerta', c);
    revisa(C.LUGARES.centro.y > 272 && C.LUGARES.centro.x > C.LUGARES.cine.x && c.some(p => p[1] === 340), 'el centro comercial está en la cuarta calle, junto al cine', { c }); }
  // 3. sola: ver una película, comer palomitas, ver los carteles
  { const mal = [];
    for (const k of SOLAS) { const a = E.actividades[k];
      if (!a || a.lugar !== 'centro' || !(a.animo > a.horas * E.animo.porHora)) mal.push(k + ' datos');
      if (!dos('act_' + k) || !dos('al_' + k) || !BB.ICONOS[k] || !BB.ANIMA[k]) mal.push(k + ' textos/icono/animación');
      const s = L.nueva({}, 'Mía', 6402); s.tutorial = 0; s.lugar = 'centro'; s.hora = 10; s.animo = 50; const r = L.actividad(s, k);
      if (!r.ok || !(s.animo > 50) || s.album[0].k !== k) mal.push(k + ' ' + JSON.stringify(r)); }
    revisa(!mal.length, 'sola: ver aparadores, un helado y subir las escaleras eléctricas; suben el ánimo y quedan en el álbum', mal);
    const s = L.nueva({}, 'Mía', 6403); s.tutorial = 0; s.lugar = 'cafe'; revisa(!L.actividad(s, 'escaleras').ok, 'eso solo se hace en el centro comercial'); }
  // 4. con una amiga: una peli juntas y una de risa
  { const mal = [];
    for (const k of AMIGAS) { const s = L.nueva({}, 'Mía', 6404); s.tutorial = 0; s.hora = 9; L.ir(s, 'centro'); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; s.gente.amelie.conocida = true; G.invitar(s, 'amelie'); s.platica = null;
      const l = G.lista(s), n = s.gente.amelie.nivel, r = l.includes(k) ? G.salir(s, k) : { ok: false };
      if (!r.ok || !(s.gente.amelie.nivel > n) || s.album[0].k !== 'sal_' + k) mal.push(k + ' ' + JSON.stringify(l));
      if (!dos('act_' + k) || !dos('al_sal_' + k) || !BB.ICONOS['sal_' + k] || !BB.ANIMA[k]) mal.push(k + ' textos'); }
    revisa(!mal.length, 'con Amélie en el centro comercial: ver aparadores juntas y armar outfits de mentiritas', mal); }
  // 5. con su novia: una peli romántica de la mano y palomitas para las dos (citas)
  { const mal = [];
    for (const k of CITAS) { const s = L.nueva({}, 'Mía', 6405); s.hora = 10; L.ir(s, 'centro'); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; s.dia = 30;
      Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 70, desde: 1 }); G.invitar(s, 'liesel');
      const c0 = s.gente.liesel.carino, l = G.lista(s), r = l.includes(k) ? G.salir(s, k) : { ok: false };
      if (!r.ok || !(s.gente.liesel.carino > c0) || s.album[0].k !== 'sal_' + k) mal.push(k + ' ' + JSON.stringify(l));
      if (!dos('act_' + k) || !dos('al_sal_' + k) || !BB.ICONOS['sal_' + k] || !BB.ANIMA[k]) mal.push(k + ' textos'); }
    revisa(!mal.length, 'citas en el centro comercial: pasear de la mano y un helado para las dos', mal);
    const s = L.nueva({}, 'Mía', 6406); s.hora = 12; L.ir(s, 'centro'); s.conQuien = null; s.tambien = []; s.gente.amelie.conocida = true; G.invitar(s, 'amelie');
    revisa(!G.lista(s).some(k => CITAS.includes(k)), 'con una amiga (no su novia) no son citas'); }
  // 6. detallitos, cita sorpresa y avisos: el centro también cuenta
  { const A = E.animo.suceso, ks = Object.keys(A.lista).filter(k => Array.isArray(A.lista[k]) && A.lista[k].includes('centro'));
    revisa(ks.length && ks.every(k => dos('su_' + k)), 'en el centro comercial puede pasar algo chiquito (con su mensaje)', ks);
    revisa(E.gente.pareja.sorpresa.lugares.includes('centro'), 'la cita sorpresa puede ser en el centro comercial'); }
  // 7. pláticas: los temas de siempre, los de cada una y el plan del grupo
  { const pz = BB.PLATICAS.piezas, tema = x => x && x.dice && x.dice.es && x.dice.en && ['dulce', 'chistosa', 'tranquila'].every(t => x.op[t] && x.op[t].es && x.op[t].en);
    revisa((pz.tema.centro || []).length >= 6 && pz.tema.centro.every(tema), 'temas del centro comercial para platicar con cualquiera', (pz.tema.centro || []).length);
    const quien = Object.keys(BB.PERSONAS).filter(id => ['amiga', 'pareja', 'mama', 'mentora'].includes(BB.PERSONAS[id].tipo)), falta = quien.filter(id => !(((pz.temaDe[id] || {}).centro || []).length >= 3 && pz.temaDe[id].centro.every(tema)));
    revisa(!falta.length, 'cada una (y mamá e Ilona) tiene lo suyo que decir en el centro comercial', falta);
    const plan = JSON.stringify(BB.PLATICAS).match(/"centro":\[\{"es":"[^"]*"/); revisa(!!plan, 'en el grupo a veces proponen ir al centro comercial');
    const s = L.nueva({}, 'Mía', 6407); s.tutorial = 0; s.hora = 9; L.ir(s, 'centro'); s.hora = 12; s.conQuien = null; s.tambien = []; Object.assign(s.gente.kasia, { conocida: true, nivelVisto: 3 }); s.platica = null; G.invitar(s, 'kasia'); G.platica(s, 'kasia');
    const p = s.platica && s.platica.armada; revisa(p && p.temas && p.lugar === 'centro', 'platicando en el centro comercial, hablan de eso', p && { lugar: p.lugar }); }
  { const pz = BB.PLATICAS.piezas, falta = [...SOLAS, ...AMIGAS, ...CITAS].filter(k => !((pz.temaAct || {})[k] || []).length || pz.temaAct[k].length < 3); revisa(!falta.length && (pz.temaAct || {}).arteLatte, 'cada cosa del centro comercial tiene sus pláticas propias (y las de antes siguen)', falta); }
  // 8. textos limpios: sin dinero, sin marcas, apóstrofo bonito
  { const ks = [...SOLAS.flatMap(k => ['act_' + k, 'al_' + k]), ...[...AMIGAS, ...CITAS].flatMap(k => ['act_' + k, 'al_sal_' + k]), 'l_centro', 'al_visita_centro', 'e_en_centro', 'en_lugar_centro', 'z_aparador', 'z_heladeria'];
    const pz = BB.PLATICAS.piezas, charla = JSON.stringify([pz.tema.centro, ...Object.values(pz.temaDe).map(x => x.centro), ...[...SOLAS, ...AMIGAS, ...CITAS].map(k => (pz.temaAct || {})[k])]);
    const txt = [...ks.flatMap(k => [T.es[k], T.en[k]]), ...[...charla.matchAll(/"(?:es|en)":"((?:[^"\\]|\\.)*)"/g)].map(m => m[1])].filter(Boolean);
    const mal = txt.filter(x => DINERO.test(x) || MARCAS.some(m => x.toLowerCase().includes(m)) || x.includes("'") || /\b(beso|besar|kiss|cama|bed|sexy)\b/i.test(x));
    revisa(!mal.length && ks.every(dos), 'sin dinero, sin marcas, nada íntimo y con el apóstrofo bonito', mal.slice(0, 5)); }
}
