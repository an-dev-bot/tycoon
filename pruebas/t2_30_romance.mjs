import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 5: romance (todas se pueden enamorar si no tienen novia, abrazo y algo bonito una vez al día, respuesta coqueta, tomarse de la mano, celos solo de las que tuvieron citas)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, pz = BB.PLATICAS.piezas;
  if (!G.abrazo || !G.piropo || !PA.mano || !PA.libre) { revisa(false, 'existen G.abrazo, G.piropo, PAREJA.mano y PAREJA.libre'); return; }
  const nueva = sem => { const s = L.nueva({}, 'Mía', sem); s.hora = 10; L.ir(s, 'cafe'); s.conQuien = null; s.tambien = []; s.platica = null; return s; };
  const conElla = (s, id) => { s.conQuien = id; s.tambien = []; s.platica = null; };
  const es = x => x.es;
  // 1. todas las amigas se pueden enamorar (si no tienen novia); mamá e Ilona no
  { const s = nueva(1301);
    revisa(['amelie', 'giulia', 'freja', 'kasia', 'liesel'].every(PA.es) && !PA.es('mama') && !PA.es('mentora') && !PA.es('elke'), 'Amélie, Giulia, Freja y Kasia también se pueden enamorar; mamá, Ilona y las novias de ellas no');
    revisa(PA.libre(s, 'amelie') && !PA.libre(s, 'giulia') && !PA.libre(s, 'kasia'), 'Giulia (con Elke) y Kasia (con Maren) no están libres; Amélie sí');
    revisa(s.gente.amelie.estado === 'amigas' && s.gente.amelie.carino === 0 && Array.isArray(s.gente.amelie.regalos), 'las amigas ya traen lo de pareja (estado, cariño, regalos)');
    s.gente.amelie.nivel = 55; conElla(s, 'amelie'); const c = PA.cita(s, 'amelie');
    revisa(c.ok && s.gente.amelie.estado === 'saliendo' && s.platica && s.platica.clave === 'amelie.cita', 'primera cita con Amélie, con su plática de cita');
    s.platica = null; s.gente.giulia.nivel = 55; conElla(s, 'giulia'); const c2 = PA.cita(s, 'giulia');
    revisa(!c2.ok && c2.error === 'e_ella_tiene_novia' && BB.TEXTOS.es.e_ella_tiene_novia && BB.TEXTOS.en.e_ella_tiene_novia, 'a Giulia no se le invita a una cita: tiene novia', c2); }
  // 2. una partida de antes: las amigas reciben lo de pareja al abrir
  { const s = nueva(1302); for (const k of ['estado', 'carino', 'citas', 'regalos', 'novia', 'recientes']) delete s.gente.freja[k];
    const t = BB.G.abrir(BB.G.texto(s));
    revisa(t && t.gente.freja.estado === 'amigas' && t.gente.freja.carino === 0 && t.gente.freja.novia === null && Array.isArray(t.gente.freja.recientes) && t.gente.giulia.novia === 'elke', 'al abrir una partida de antes, Freja trae lo de pareja y Giulia sigue con Elke'); }
  // 3. abrazo: una vez al día, sube la amistad (y el cariño si salen); ella reacciona en su voz
  { const s = nueva(1303); const n0 = s.gente.amelie.nivel;
    revisa(!G.abrazo(s, 'amelie').ok, 'solo se abraza a una que está con ella');
    conElla(s, 'amelie'); const a = G.abrazo(s, 'amelie');
    revisa(a.ok && pz.abrazoDe.amelie.map(es).includes(a.dice.es) && s.gente.amelie.nivel > n0, 'abrazo a Amélie: ella reacciona con lo suyo y sube la amistad', a);
    const a2 = G.abrazo(s, 'amelie'); revisa(!a2.ok && a2.error === 'e_ya_abrazo' && BB.TEXTOS.es.e_ya_abrazo, 'un abrazo por día con cada una');
    Object.assign(s.gente.amelie, { estado: 'saliendo', carino: 30 }); s.dia++; const a3 = G.abrazo(s, 'amelie');
    revisa(a3.ok && s.gente.amelie.carino > 30, 'al día siguiente sí; si salen, el abrazo sube el cariño'); }
  // 4. decirle algo bonito: ella escoge qué (su look, su risa, su forma de ser)
  { const s = nueva(1304); conElla(s, 'freja'); const n0 = s.gente.freja.nivel, p = G.piropo(s, 'freja', 'risa');
    revisa(p.ok && pz.piropo.risa.map(es).includes(p.digo.es) && pz.piropoDe.freja.map(es).includes(p.dice.es) && s.gente.freja.nivel > n0, 'le dice algo bonito de su risa y Freja reacciona a su manera', p);
    const p2 = G.piropo(s, 'freja', 'look'); revisa(!p2.ok && p2.error === 'e_ya_piropo' && BB.TEXTOS.en.e_ya_piropo, 'una vez al día');
    revisa(!G.piropo(s, 'amelie', 'nada').ok, 'solo su look, su risa o su forma de ser'); }
  // 5. respuesta coqueta: 4.ª opción con las que se pueden enamorar y están libres
  { const s = nueva(1305); conElla(s, 'amelie'); G.platica(s, 'amelie'); const o = G.texto(s, 'es').opciones;
    revisa(o.length === 4 && o[3].tono === 'coqueta' && pz.coqueta.map(es).includes(o[3].texto), 'con Amélie hay una 4.ª respuesta coqueta', o.map(x => x.tono));
    const n0 = s.gente.amelie.nivel, r = G.responde(s, 3);
    revisa(r.ok && pz.coquetaDe.amelie.map(es).includes(r.responde) && s.gente.amelie.nivel > n0, 'Amélie reacciona sonrojada a la coqueta y la amistad sube', r);
    const ve = id => { s.platica = null; conElla(s, id); G.platica(s, id); const n = s.platica && !s.platica.clave ? G.texto(s, 'es').opciones.length : -1; s.platica = null; return n; };
    revisa(ve('giulia') === 3 && ve('mama') === 3, 'con Giulia (tiene novia) y con mamá no hay coqueta');
    Object.assign(s.gente.liesel, { conocida: true, estado: 'novias', carino: 70, desde: 1 });
    revisa(ve('amelie') === 3 && ve('liesel') === 4, 'si ya tiene novia: coquetea con su novia, no con las demás'); }
  // 6. con quien sale, la coqueta sube el cariño el doble que una respuesta normal
  { const delta = i => { const s = nueva(1306); Object.assign(s.gente.saskia, { conocida: true, nivel: 60, nivelVisto: 3, estado: 'saliendo', carino: 30 }); conElla(s, 'saskia'); G.platica(s, 'saskia'); const c = s.gente.saskia.carino; G.responde(s, i); return s.gente.saskia.carino - c; };
    const d0 = delta(0), d3 = delta(3); revisa(d0 > 0 && Math.abs(d3 - 2 * d0) < .11, 'coqueta con quien sale: doble cariño', { d0, d3 }); }
  // 7. tomarse de la mano: con su novia o con quien sale, después de salir hoy; se suelta al irse
  { const s = nueva(1307); Object.assign(s.gente.liesel, { conocida: true, nivel: 70, nivelVisto: 3, estado: 'novias', carino: 70, desde: 1 }); conElla(s, 'liesel');
    revisa(!PA.mano(s).ok, 'antes de salir juntas hoy, todavía no');
    G.salir(s, G.lista(s)[0]); s.platica = null; const m = PA.mano(s);
    revisa(m.ok && PA.manos(s) === 'liesel', 'después de salir, de la mano con su novia', m);
    L.ir(s, 'parque'); revisa(PA.manos(s) === null, 'al irse del lugar se sueltan');
    const s2 = nueva(1308); conElla(s2, 'amelie'); G.salir(s2, 'tomar'); s2.platica = null; revisa(!PA.mano(s2).ok, 'con una amiga (no salen) no'); }
  // 8. celos: solo de una con la que ya tuvo citas
  { const s = nueva(1309); Object.assign(s.gente.liesel, { conocida: true, nivel: 70, estado: 'novias', carino: 70, desde: 1 });
    PA.celos(s, 'amelie'); revisa(s.gente.liesel.celos !== s.dia && s.gente.liesel.carino === 70, 'salir con Amélie (nunca tuvieron cita) no da celos');
    Object.assign(s.gente.saskia, { conocida: true, citas: 2 }); PA.celos(s, 'saskia');
    revisa(s.gente.liesel.celos === s.dia, 'salir con Saskia (ya tuvieron citas) sí da celitos tiernos'); }
}
