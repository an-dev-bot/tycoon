import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 5: las novias de ellas (Margit con mamá, Solveig con Ilona, Elke con Giulia, Maren con Kasia) aparecen a veces con su pareja; Kasia queda soltera con cariño';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, F = BB.FAMILIA, pz = BB.PLATICAS.piezas, TEL = BB.TEL;
  if (!G.acompana) { revisa(false, 'existe G.acompana'); return; }
  const nueva = sem => { const s = L.nueva({}, 'Mía', sem); s.hora = 10; L.ir(s, 'cafe'); s.conQuien = null; s.tambien = []; s.platica = null; s.gente.kasia.conocida = true; return s; };
  // 1. no son amigas suyas: no están en Mensajes, no se invitan
  { const s = nueva(1401);
    revisa(!G.conocidas(s).some(id => BB.PERSONAS[id].tipo === 'novia_de') && !s.gente.elke && !G.invitable('elke') && !TEL.hilos(s).some(h => h.de === 'elke'), 'las novias de ellas no son contactos suyos ni se invitan'); }
  // 2. a veces Giulia llega con Elke (cuando la invita sola)
  { let con = 0, bien = true;
    for (let k = 0; k < 40; k++) { const s = nueva(1410 + k); G.invitar(s, 'giulia'); const a = G.acompana(s); if (a) { con++; if (a !== 'elke' || !s.novias || !s.novias.elke) bien = false; } }
    revisa(con >= 4 && con <= 20 && bien, 'invitando a Giulia sola, a veces llega con Elke (y la conoce)', con); }
  // 3. Elke está ahí: se puede abrazar y le dice algo en su voz; con un grupo grande se va
  { let s; for (let k = 0; k < 60; k++) { s = nueva(1460 + k); G.invitar(s, 'giulia'); if (G.acompana(s)) break; }
    revisa(G.acompana(s) === 'elke', 'encontré una salida con Elke');
    const a = G.abrazo(s, 'elke'); revisa(a.ok && pz.abrazoDe.elke.map(x => x.es).includes(a.dice.es) && !s.gente.elke, 'abrazo a Elke: reacciona con lo suyo (sin volverse contacto)', a);
    revisa(G.abrazo(s, 'elke').ok, 'otro abrazo con ella el mismo día (parte 7)');
    const sal = G.saludo(s); revisa(sal && pz.saludoDe.elke.map(x => x.es).includes(sal.es), 'Elke la saluda con su saludo', sal);
    s.gente.freja.conocida = true; G.invitar(s, 'amelie'); G.invitar(s, 'freja'); revisa(G.acompana(s) === null, 'con un grupo de tres amigas, Elke se despide');
    L.ir(s, 'parque'); revisa(G.acompana(s) === null, 'al irse del lugar ya no está'); }
  // 4. mamá viene a veces con Margit; Ilona va a veces con Solveig a su evento
  { let visitas = 0, conMargit = 0, eventos = 0, conSolveig = 0;
    for (let k = 0; k < 30; k++) { const s = L.nueva({}, 'Mía', 1500 + k);
      for (let d = 0; d < 25; d++) { s.lugar = 'casa'; s.conQuien = null; s.tambien = []; s.platica = null; L.dormir(s);
        const f = s.familia || {}; if (f.visita && f.visita.dia === s.dia && !f.visita.contada) { f.visita.contada = 1; visitas++; if (f.visita.con === 'margit') conMargit++; }
        if (f.evento && f.evento.dia === s.dia && !f.evento.contado) { f.evento.contado = 1; eventos++; if (f.evento.con === 'solveig') conSolveig++; } } }
    revisa(visitas >= 10 && conMargit >= visitas * .15 && conMargit <= visitas * .7, 'mamá viene a veces con Margit', { visitas, conMargit });
    revisa(eventos >= 10 && conSolveig >= eventos * .2 && conSolveig <= eventos * .8, 'Ilona va a veces con Solveig a su evento', { eventos, conSolveig }); }
  { const s = L.nueva({}, 'Mía', 1530); s.hora = 12; s.familia = s.familia || {}; F.dia(s, true); s.familia.visita = { dia: s.dia, hecho: false, con: 'margit' };
    F.recibe(s); revisa(s.conQuien === 'mama' && G.acompana(s) === 'margit', 'en su casa, mamá llega con Margit');
    const s2 = nueva(1531); s2.lugar = 'casa'; L.ir(s2, 'salon'); s2.conQuien = null; s2.familia.evento = { lugar: 'parque', dia: s2.dia, hecho: false, con: 'solveig' }; L.ir(s2, 'parque');
    revisa(s2.conQuien === 'mentora' && G.acompana(s2) === 'solveig', 'en el evento, Ilona llega con Solveig'); }
  // 5. de mamá e Ilona se habla de su novia por teléfono
  { revisa(pz.temaNovia.mama.every(x => x.dice.es.includes('Margit')) && pz.temaNovia.mentora.every(x => x.dice.es.includes('Solveig')), 'mamá habla de Margit e Ilona de Solveig'); }
  // 6. Kasia queda soltera el día 40, con un mensajito tierno y su plática; desde ahí se puede enamorar
  { const s = L.nueva({}, 'Mía', 1540); s.gente.kasia.conocida = true; const noche = () => { s.lugar = 'casa'; s.conQuien = null; s.tambien = []; s.platica = null; s.gente.kasia.contacto = s.dia; L.dormir(s); };
    while (s.dia < 39) noche(); revisa(s.gente.kasia.novia === 'maren' && !PA.libre(s, 'kasia'), 'antes del día 40 Kasia sigue con Maren');
    while (s.dia < 41) noche();
    const m = TEL.mensajes(s, 'kasia').filter(x => x.soltera);
    revisa(s.gente.kasia.novia === null && PA.libre(s, 'kasia') && m.length === 1 && m[0].t.es && m[0].t.en && s.gente.kasia.toca === 'kasia.soltera', 'el día 40 Kasia le cuenta que ella y Maren decidieron ser amigas; ya está libre', { novia: s.gente.kasia.novia, m: m.length, toca: s.gente.kasia.toca });
    revisa(G.etiqueta(s, 'kasia').endsWith('💗'), 'su etiqueta ya lleva corazoncito');
    for (let i = 0; i < 5; i++) noche(); revisa(TEL.mensajes(s, 'kasia').filter(x => x.soltera).length === 1 && s.gente.giulia.novia === 'elke', 'solo una vez; Giulia sigue con Elke'); }
  // si el día 40 pasa con la app cerrada, le cuenta al volver (no se queda soltera sin explicación)
  { const s = L.nueva({}, 'Mía', 1542); s.gente.kasia.conocida = true; s.dia = 40; G.dia(s, true);
    revisa(s.gente.kasia.novia === 'maren', 'con la app cerrada no cambia nada todavía');
    s.dia = 41; G.dia(s, 'llega'); const m = TEL.mensajes(s, 'kasia').filter(x => x.soltera);
    revisa(s.gente.kasia.novia === null && m.length === 1 && s.gente.kasia.toca === 'kasia.soltera', 'el día que vuelve, Kasia le cuenta lo de Maren', { novia: s.gente.kasia.novia, m: m.length }); }
  { const s = L.nueva({}, 'Mía', 1541); s.gente.kasia.conocida = false; for (let d = 0; d < 41; d++) { s.lugar = 'casa'; s.conQuien = null; s.platica = null; L.dormir(s); }
    revisa(s.gente.kasia.novia === null && !TEL.mensajes(s, 'kasia').length, 'si todavía no conoce a Kasia, queda soltera sin mensaje'); }
}
