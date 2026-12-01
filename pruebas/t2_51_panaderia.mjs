import { cargar, revisa } from './comun.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'Fase 2 parte 9: la panadería: en el mapa, su visita, cosas para hacer sola, con amigas y citas, sus detallitos y sus pláticas (sin comprar nada)';
export const SOLAS = ['desayunoPan', 'decorarCupcake', 'olerPan'], AMIGAS = ['compartirPostre', 'clasePasteles'], CITAS = ['cupcakeDos', 'pastelCorazon'];

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO, T = BB.TEXTOS, C = BB.CIUDAD;
  const dos = k => T.es[k] && T.en[k];
  // 1. en el mapa: su lugar, dentro del mapa y sin encimarse con los demás
  { const q = C.LUGARES.panaderia, otros = Object.entries(C.LUGARES).filter(([k]) => k !== 'panaderia');
    const choca = q && otros.filter(([, o]) => q.x < o.x + o.w && o.x < q.x + q.w && q.y < o.y + o.h && o.y < q.y + q.h).map(([k]) => k);
    revisa(q && q.x >= 0 && q.y >= 60 && q.x + q.w <= C.W && q.y + q.h <= C.H && !choca.length, 'la panadería está en el mapa, en su lugar, sin encimarse', { q, choca });
    revisa(E.visitas.panaderia && ['l_panaderia', 'al_visita_panaderia', 'e_en_panaderia', 'en_lugar_panaderia'].every(dos), 'su visita y sus textos (es/en)'); }
  // 2. ir: el camino, un rato ahí, sube el ánimo y queda en el álbum
  { const s = L.nueva({}, 'Mía', 5101); s.tutorial = 0; s.dia = 3; s.animo = 50; E.animo.suceso.prob = 0; const r = L.ir(s, 'panaderia'); E.animo.suceso.prob = .15;
    revisa(r.ok && s.lugar === 'panaderia' && s.animo > 50 && s.album[0].k === 'visita' && s.album[0].lugar === 'panaderia', 'ir a la panadería: sube el ánimo y queda en el álbum', { r, a: s.animo, al: s.album[0] });
    const c = C.camino('casa', 'panaderia'); revisa(c.length > 3 && c[c.length - 1][1] === C.LUGARES.panaderia.y + C.LUGARES.panaderia.h, 'ella camina de su casa hasta la puerta', c); }
  // 3. sola: desayunar pan, decorar un cupcake, oler el pan recién horneado
  { const mal = [];
    for (const k of SOLAS) { const a = E.actividades[k];
      if (!a || a.lugar !== 'panaderia' || !(a.animo > a.horas * E.animo.porHora)) mal.push(k + ' datos');
      if (!dos('act_' + k) || !dos('al_' + k) || !BB.ICONOS[k] || !BB.ANIMA[k]) mal.push(k + ' textos/icono/animación');
      const s = L.nueva({}, 'Mía', 5102); s.tutorial = 0; s.lugar = 'panaderia'; s.hora = 10; s.animo = 50; const r = L.actividad(s, k);
      if (!r.ok || !(s.animo > 50) || s.album[0].k !== k) mal.push(k + ' ' + JSON.stringify(r)); }
    revisa(!mal.length, 'sola: desayunar pan, decorar un cupcake y oler el pan; suben el ánimo y quedan en el álbum', mal);
    const s = L.nueva({}, 'Mía', 5103); s.tutorial = 0; s.lugar = 'cafe'; revisa(!L.actividad(s, 'decorarCupcake').ok, 'eso solo se hace en la panadería'); }
  // 4. con una amiga: compartir un postre y una clase de pasteles
  { const mal = [];
    for (const k of AMIGAS) { const s = L.nueva({}, 'Mía', 5104); s.tutorial = 0; s.hora = 9; L.ir(s, 'panaderia'); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; s.gente.amelie.conocida = true; G.invitar(s, 'amelie'); s.platica = null;
      const l = G.lista(s), n = s.gente.amelie.nivel, r = l.includes(k) ? G.salir(s, k) : { ok: false };
      if (!r.ok || !(s.gente.amelie.nivel > n) || s.album[0].k !== 'sal_' + k) mal.push(k + ' ' + JSON.stringify(l));
      if (!dos('act_' + k) || !dos('al_sal_' + k) || !BB.ICONOS['sal_' + k] || !BB.ANIMA[k]) mal.push(k + ' textos'); }
    revisa(!mal.length, 'con Amélie en la panadería: compartir un postre y clase de pasteles', mal); }
  // 5. con su novia: decorar un cupcake entre las dos y un pastelito de corazón (citas)
  { const mal = [];
    for (const k of CITAS) { const s = L.nueva({}, 'Mía', 5105); s.hora = 10; L.ir(s, 'panaderia'); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; s.dia = 30;
      Object.assign(s.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 70, desde: 1 }); G.invitar(s, 'liesel');
      const c0 = s.gente.liesel.carino, l = G.lista(s), r = l.includes(k) ? G.salir(s, k) : { ok: false };
      if (!r.ok || !(s.gente.liesel.carino > c0) || s.album[0].k !== 'sal_' + k) mal.push(k + ' ' + JSON.stringify(l));
      if (!dos('act_' + k) || !dos('al_sal_' + k) || !BB.ICONOS['sal_' + k] || !BB.ANIMA[k]) mal.push(k + ' textos'); }
    revisa(!mal.length, 'citas en la panadería: un cupcake entre las dos y un pastelito de corazón', mal);
    const s = L.nueva({}, 'Mía', 5106); s.hora = 12; L.ir(s, 'panaderia'); s.conQuien = null; s.tambien = []; s.gente.amelie.conocida = true; G.invitar(s, 'amelie');
    revisa(!G.lista(s).some(k => CITAS.includes(k)), 'con una amiga (no su novia) no son citas'); }
  // 6. detallitos, cita sorpresa y avisos: la panadería también cuenta
  { const A = E.animo.suceso, ks = Object.keys(A.lista).filter(k => Array.isArray(A.lista[k]) && A.lista[k].includes('panaderia'));
    revisa(ks.length && ks.every(k => dos('su_' + k)), 'en la panadería puede pasar algo chiquito (con su mensaje)', ks);
    revisa(E.gente.pareja.sorpresa.lugares.includes('panaderia'), 'la cita sorpresa puede ser en la panadería'); }
  // 7. pláticas: los temas de siempre, los de cada una y el plan del grupo
  { const pz = BB.PLATICAS.piezas, tema = x => x && x.dice && x.dice.es && x.dice.en && ['dulce', 'chistosa', 'tranquila'].every(t => x.op[t] && x.op[t].es && x.op[t].en);
    revisa((pz.tema.panaderia || []).length >= 6 && pz.tema.panaderia.every(tema), 'temas de la panadería para platicar con cualquiera', (pz.tema.panaderia || []).length);
    const quien = Object.keys(BB.PERSONAS).filter(id => ['amiga', 'pareja', 'mama', 'mentora'].includes(BB.PERSONAS[id].tipo)), falta = quien.filter(id => !(((pz.temaDe[id] || {}).panaderia || []).length >= 3 && pz.temaDe[id].panaderia.every(tema)));
    revisa(!falta.length, 'cada una (y mamá e Ilona) tiene lo suyo que decir en la panadería', falta);
    const plan = JSON.stringify(BB.PLATICAS).match(/"panaderia":\[\{"es":"[^"]*"/); revisa(!!plan, 'en el grupo a veces proponen ir a la panadería');
    const s = L.nueva({}, 'Mía', 5107); s.tutorial = 0; s.hora = 9; L.ir(s, 'panaderia'); s.hora = 12; s.conQuien = null; s.tambien = []; Object.assign(s.gente.kasia, { conocida: true, nivelVisto: 3 }); s.platica = null; G.invitar(s, 'kasia'); G.platica(s, 'kasia');
    const p = s.platica && s.platica.armada; revisa(p && p.temas && p.lugar === 'panaderia', 'platicando en la panadería, hablan de la panadería', p && { lugar: p.lugar }); }
  // 8. textos limpios: sin dinero, sin marcas, apóstrofo bonito
  { const ks = [...SOLAS.flatMap(k => ['act_' + k, 'al_' + k]), ...[...AMIGAS, ...CITAS].flatMap(k => ['act_' + k, 'al_sal_' + k]), 'l_panaderia', 'al_visita_panaderia', 'e_en_panaderia', 'en_lugar_panaderia', 'z_vitrina', 'z_horno'];
    const pz = BB.PLATICAS.piezas, charla = JSON.stringify([pz.tema.panaderia, ...Object.values(pz.temaDe).map(x => x.panaderia)]);
    const txt = [...ks.flatMap(k => [T.es[k], T.en[k]]), ...[...charla.matchAll(/"(?:es|en)":"((?:[^"\\]|\\.)*)"/g)].map(m => m[1])].filter(Boolean);
    const mal = txt.filter(x => DINERO.test(x) || MARCAS.some(m => x.toLowerCase().includes(m)) || x.includes("'") || /\b(beso|besar|kiss|cama|bed|sexy)\b/i.test(x));
    revisa(!mal.length && ks.every(dos), 'sin dinero, sin marcas, nada íntimo y con el apóstrofo bonito', mal.slice(0, 5)); }
}
