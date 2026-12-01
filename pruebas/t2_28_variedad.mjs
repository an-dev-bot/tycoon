import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 5: las pláticas no se repiten (temas propios de cada una más los de siempre, los recientes no vuelven pronto, reacciones y despedidas en su voz)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, pz = BB.PLATICAS.piezas;
  if (!pz.temaDe || !pz.temaDe.amelie || !pz.reaccionDe || !pz.reaccionDe.amelie) { revisa(false, 'existen los temas y reacciones propios de Amélie'); return; }
  const dices = s => { const l = []; while (s.platica) { l.push(G.texto(s, 'es').dice); G.responde(s, 0); } return l; };
  const de = (lista, txt) => lista.some(x => txt.includes(x.dice.es));
  // 1. con una amiga se mezclan sus temas propios con los de siempre
  { const s = L.nueva({}, 'Mía', 1201); s.lugar = 'cafe'; let propios = 0, comunes = 0;
    for (let i = 0; i < 10; i++) { G.platica(s, 'amelie'); for (const d of dices(s)) { if (de(pz.temaDe.amelie.cafe, d)) propios++; if (de(pz.tema.cafe, d)) comunes++; } }
    revisa(propios >= 5 && comunes >= 5, 'en el café con Amélie salen sus temas propios y los de siempre', { propios, comunes }); }
  // 2. los temas recientes con la misma persona no vuelven pronto
  { const s = L.nueva({}, 'Mía', 1202); s.lugar = 'cafe'; const l = [];
    for (let i = 0; i < 3; i++) { G.platica(s, 'amelie'); l.push(...dices(s).map(d => [...pz.tema.cafe, ...pz.temaDe.amelie.cafe].find(x => d.includes(x.dice.es)).dice.es)); }
    revisa(new Set(l).size === 9, 'tres pláticas seguidas con Amélie: nueve temas distintos', l.length); }
  // 3. mamá solo habla de lo suyo
  { const s = L.nueva({}, 'Mía', 1203); s.lugar = 'cafe'; let ajenos = 0;
    for (let i = 0; i < 6; i++) { G.platica(s, 'mama'); if (s.platica && s.platica.clave) { s.platica = null; continue; } /* sus pláticas escritas (nivel 3…) son aparte */ for (const d of dices(s)) if (!de(pz.temaDe.mama.cafe, d) && !de(pz.temaNovia.mama || [], d)) ajenos++; }
    revisa(!ajenos, 'con mamá solo salen sus temas', ajenos); }
  // 3b. aunque mamá tenga pocos temas, dos pláticas seguidas no repiten los mismos tres
  { const s = L.nueva({}, 'Mía', 1205); s.lugar = 'cafe'; const veces = []; let peor = 0;
    for (let i = 0; i < 8; i++) { G.platica(s, 'mama'); if (s.platica.clave) { s.platica = null; continue; } veces.push(s.platica.armada.temas.map(x => x.join(':'))); s.platica = null; }
    for (let i = 1; i < veces.length; i++) peor = Math.max(peor, veces[i].filter(x => veces[i - 1].includes(x)).length);
    revisa(veces.length >= 4 && peor <= 2, 'con mamá, una plática nunca repite los tres temas de la anterior', { pláticas: veces.length, peor }); }
  // 4. sus reacciones son suyas
  { const s = L.nueva({}, 'Mía', 1204); s.lugar = 'parque'; G.platica(s, 'amelie'); const r = G.responde(s, 0), r2 = G.responde(s, 1), R = pz.reaccionDe.amelie, todas = [...R.gusta, ...R.otra].map(x => x.es);
    revisa(todas.includes(r.responde) && todas.includes(r2.responde), 'Amélie reacciona con sus propias frases', [r.responde, r2.responde]); }
  // 5. después de salir y cuando la extraña, le escribe con sus palabras (y no siempre lo mismo)
  { const vistos = new Set(), ext = new Set();
    for (let k = 0; k < 8; k++) { const s = L.nueva({}, 'Mía', 1210 + k); s.hora = 10; L.ir(s, 'cafe'); s.conQuien = null; s.tambien = []; s.platica = null; G.invitar(s, 'amelie'); G.salir(s, 'tomar'); s.platica = null; s.lugar = 'casa'; s.conQuien = null; L.dormir(s);
      const m = BB.TEL.mensajes(s, 'amelie').find(x => /^g_despues_/.test(x.llave || '')); if (m && m.t) vistos.add(m.t.es);
      for (let d = 0; d < 4; d++) { s.lugar = 'casa'; s.conQuien = null; s.platica = null; L.dormir(s); }
      const e = BB.TEL.mensajes(s, 'amelie').find(x => /^g_extrano_/.test(x.llave || '')); if (e && e.t) ext.add(e.t.es); }
    revisa(vistos.size >= 3 && [...vistos].every(x => pz.despuesDe.amelie.some(y => y.es === x)), 'el «qué bonito día» de Amélie varía y es suyo', [...vistos]);
    revisa(ext.size >= 2 && [...ext].every(x => pz.extranoDe.amelie.some(y => y.es === x)), 'el «te extraño» de Amélie varía y es suyo', [...ext]); }
  // 6. de su novia habla solo mientras la tiene
  { const ve = (novia, sem) => { const s = L.nueva({}, 'Mía', sem); s.lugar = 'cafe'; s.gente.giulia.novia = novia; let n = 0; for (let i = 0; i < 12; i++) { G.platica(s, 'giulia'); for (const d of dices(s)) if (de(pz.temaNovia.giulia || [], d)) n++; } return n; };
    revisa(ve('elke', 1220) >= 1 && ve(null, 1221) === 0, 'Giulia habla de Elke mientras son novias, y nunca si no tiene novia'); }
}
