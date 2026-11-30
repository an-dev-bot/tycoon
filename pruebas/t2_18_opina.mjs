import { cargar, revisa } from './comun.mjs';
import { PAREJAS } from './t2_14_candidatas.mjs';
export const titulo = 'Fase 2 parte 3: opinar de los cambios de su novia (me encanta, me gustaba más antes, te ves bien con todo); a veces se lo regresa, a veces lo platican y nada baja';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PZ = BB.PLATICAS.piezas.pareja;
  const noche = s => { s.lugar = 'casa'; s.conQuien = null; s.platica = null; s.gente.liesel.contacto = s.dia; L.dormir(s); };
  const CLAVE = { pelo: 'pelo', colorPelo: 'colorPelo', luces: 'luces', unas: 'manos', mk: 'mk' };
  // se cambia sola algo y luego la ven en el café
  const prepara = sem => {
    const s = L.nueva({}, 'Mía', sem); for (const id of PAREJAS) Object.assign(s.gente[id], { conocida: true, nivel: 40, tope: 40, nivelVisto: 3 });
    const g = s.gente.liesel; Object.assign(g, { estado: 'novias', carino: 50, desde: s.dia, contacto: s.dia, cambia: s.dia + 1 });
    const v0 = G.vista(s, 'liesel'); noche(s); s.hora = 10; L.ir(s, 'cafe'); s.conQuien = 'liesel'; s.platica = null; G.platica(s, 'liesel');
    return { s, g, v0 };
  };
  { const { s, g, v0 } = prepara(300), t = G.texto(s, 'es');
    revisa(g.antes && g.antes.asp === s.platica.armada.nuevo[0] && JSON.stringify(G.vista(s, 'liesel')[CLAVE[g.antes.asp]]) !== JSON.stringify(v0[CLAVE[g.antes.asp]]), 'cuando se cambia algo, se guarda cómo estaba antes');
    revisa(t && ['encanta', 'antes', 'todo'].every((k, i) => t.opciones[i].texto === PZ.nuevo.op[k].es), 'con su novia, el «¿viste?» tiene: me encanta, me gustaba más antes, te ves bien con todo', t && t.opciones.map(o => o.texto)); }
  // «me gustaba más antes»: los tres resultados, y nada baja
  const vistos = { regresa: 0, discute: 0, reacciona: 0 }, baja = []; let regreso = null, discutio = null;
  for (let sem = 1; sem <= 60; sem++) {
    const { s, g, v0 } = prepara(500 + sem); if (!s.platica || !s.platica.armada || !s.platica.armada.nuevo) continue;
    const c = g.carino, n = g.nivel; const r = G.responde(s, 1);
    if (!r.ok || g.carino < c || g.nivel < n) baja.push(sem);
    const k = r.opina || 'nada'; vistos[k] = (vistos[k] || 0) + 1;
    if (k === 'regresa' && !regreso) regreso = { s, g, v0, asp: g.regresa && g.regresa.asp };
    if (k === 'discute' && !discutio) discutio = { s, g };
  }
  revisa(vistos.regresa && vistos.discute && vistos.reacciona && !baja.length, 'si le gustaba más antes: a veces se lo regresa, a veces lo platican y a veces solo reacciona; el cariño y la amistad nunca bajan', { vistos, baja });
  if (regreso) { const { s, g, v0, asp } = regreso; while (s.platica) G.responde(s, 0); noche(s); noche(s);
    revisa(!g.regresa && JSON.stringify(G.vista(s, 'liesel')[CLAVE[asp]]) === JSON.stringify(v0[CLAVE[asp]]) && BB.TEL.mensajes(s, 'liesel').some(m => m.t && PZ.regresa.dulce.some(x => x.es === m.t.es)), 'cuando se lo regresa: en uno o dos días vuelve a como estaba y le escribe', asp); }
  if (discutio) { const { s } = discutio; while (s.platica) G.responde(s, 0); s.platica = null; const p = G.platica(s, 'liesel');
    revisa(p.clave === 'novia.discute', 'cuando lo platican: la siguiente plática en persona es la de opinar distinto, tierna'); }
  // con una amiga sigue igual
  { const s = L.nueva({}, 'Mía', 310), g = s.gente.amelie; g.nuevo = 'pelo'; g.nivelVisto = 3; s.hora = 10; L.ir(s, 'cafe'); s.conQuien = 'amelie'; s.platica = null; G.platica(s, 'amelie'); const t = G.texto(s, 'es');
    revisa(t && ['dulce', 'chistosa', 'tranquila'].every((k, i) => t.opciones[i].texto === BB.PLATICAS.piezas.nuevoOp[k].es), 'con Amélie el «¿viste?» sigue con dulce, chistosa y tranquila'); }
}
