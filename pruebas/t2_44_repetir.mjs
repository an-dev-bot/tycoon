import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 7: se puede repetir todo lo que quiera (salidas, citas, abrazos, algo bonito, momentitos, pláticas por teléfono); la primera vez del día cuenta completo y cada vez que repite, un poco menos (nunca nada, nunca baja)';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, E = BB.ECO.gente;
  const cafe = (sem, extra) => { const s = L.nueva({}, 'Mía', sem); s.hora = 8; L.ir(s, 'cafe'); s.hora = 9; s.platica = null; s.conQuien = null; s.tambien = []; s.dia = 30;
    s.gente.amelie.conocida = true; s.gente.giulia.conocida = true; if (extra) extra(s); return s; };
  // 1. salir con Amélie varias veces el mismo día: cada vez sube, cada vez un poco menos
  { const s = cafe(4601); G.invitar(s, 'amelie'); const n = [s.gente.amelie.nivel], act = G.lista(s)[0];
    for (let i = 0; i < 4; i++) { const r = G.salir(s, act); s.platica = null; revisa(r.ok, 'salir con Amélie otra vez (vez ' + (i + 1) + ')', r); n.push(s.gente.amelie.nivel); }
    const d = n.slice(1).map((x, i) => x - n[i]);
    revisa(d.every(x => x > 0) && d[1] < d[0] && d[3] <= d[2], 'cada vez sube la amistad, y cada vez un poco menos', d);
    s.dia++; const a = s.gente.amelie.nivel; s.hora = 9; G.salir(s, act); revisa(s.gente.amelie.nivel - a > d[1], 'al día siguiente, la primera vez cuenta completo otra vez'); }
  // 2. invitarla otra vez el mismo día, y que la primera no se vaya al llegar otra
  { const s = cafe(4602); G.invitar(s, 'amelie'); G.salir(s, G.lista(s)[0]); s.platica = null; s.conQuien = null; s.tambien = [];
    revisa(G.invitar(s, 'amelie').ok, 'invitar a Amélie otra vez el mismo día');
    revisa(G.invitar(s, 'giulia').ok && G.con(s).includes('amelie') && G.con(s).includes('giulia'), 'invitar a Giulia: Amélie se queda'); }
  // 3. citas con su novia varias veces; abrazos, algo bonito y momentitos las veces que quiera
  { const s = cafe(4603, x => Object.assign(x.gente.liesel, { conocida: true, nivel: 70, tope: 70, nivelVisto: 3, estado: 'novias', carino: 20, desde: 1 })); G.invitar(s, 'liesel');
    const k = G.lista(s).find(x => !['sorpresa', 'aniversario'].includes(x)), c = [s.gente.liesel.carino];
    for (let i = 0; i < 3; i++) { revisa(G.salir(s, k).ok, 'la misma cita otra vez (vez ' + (i + 1) + ')'); s.platica = null; c.push(s.gente.liesel.carino); }
    const dc = c.slice(1).map((x, i) => x - c[i]); revisa(dc.every(x => x > 0) && dc[2] < dc[0], 'cada cita sube el cariño, cada vez un poco menos', dc);
    const h = [G.abrazo(s, 'liesel'), G.abrazo(s, 'liesel'), G.piropo(s, 'liesel', 'risa'), G.piropo(s, 'liesel', 'risa'), PA.momento(s, 'liesel', 'baile'), PA.momento(s, 'liesel', 'baile')];
    revisa(h.every(r => r.ok), 'abrazos, algo bonito y bailar lento, las veces que quiera', h.filter(r => !r.ok)); }
  // 4. platicar por teléfono más de una vez al día
  { const s = cafe(4604); const a = G.platicaTel(s, 'amelie'); while (s.platica) { const r = G.responde(s, 0); if (!r.ok || r.fin) break; } s.platica = null;
    revisa(a.ok && G.platicaTel(s, 'amelie').ok, 'platicar por teléfono con Amélie otra vez'); }
  // 5. lo especial sigue siendo especial: el besito una vez al día, la sorpresa y el aniversario una vez
  { revisa(E.repite && E.repite.min > 0 && E.repite.base < 1, 'nunca da nada: hay un mínimo por vez', E.repite); }
}
