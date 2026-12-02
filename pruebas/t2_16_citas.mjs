import { cargar, revisa } from './comun.mjs';
import { PAREJAS } from './t2_14_candidatas.mjs';
export const titulo = 'Fase 2 parte 3: citas, pedirle ser novia («sí» o «todavía no»), el besito, regalitos, vestirse a juego y terminar con cariño';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, PA = BB.PAREJA, E = BB.ECO.gente;
  revisa(PA && ['novia', 'cita', 'pedir', 'besito', 'terminar', 'aJuego'].every(k => typeof PA[k] === 'function'), 'existe BB.PAREJA con cita, pedir, besito, terminar y aJuego');
  if (!PA) return;
  const Z = E.pareja, PL = BB.PLATICAS.piezas.pareja;
  const noche = s => { s.lugar = 'casa'; s.conQuien = null; s.platica = null; L.dormir(s); };
  const llega = (s, lugar, id) => { s.hora = 10; L.ir(s, lugar); s.conQuien = id; s.tambien = []; s.platica = null; };
  const nueva = (sem, cambios) => { const s = L.nueva({}, 'Mía', sem); s.hora = 10; for (const id of PAREJAS) Object.assign(s.gente[id], { conocida: true, nivel: 30 }); Object.assign(s.gente.liesel, cambios || {}); return s; };
  // la primera cita
  { const s = nueva(161, { nivel: 40 }), g = s.gente.liesel; llega(s, 'cafe', 'liesel');
    revisa(PA.cita(s, 'liesel').error === 'e_falta_amistad' && g.estado === 'amigas', 'con amistad 40 todavía no la puede invitar a una cita');
    g.nivel = 55; const r = PA.cita(s, 'liesel');
    revisa(r.ok && g.estado === 'saliendo' && g.carino === Z.inicial && s.platica && s.platica.clave === 'liesel.cita', 'con amistad 55: primera cita, pasan a «saliendo» con cariño 30 y su plática escrita');
    while (s.platica) G.responde(s, 0);
    const h = s.hora, c = g.carino, ok = G.salir(s, 'cena').ok;
    revisa(ok && s.hora === h + E.salidaHoras && g.carino === c + Z.citaSube && s.album[0].k === 'sal_cena' && g.citas === 1 && g.lugares.cafe === 1, 'una cena: el reloj avanza 1.5 h, el cariño sube 12 y queda en el álbum', [s.hora, g.carino]);
    revisa(c > Z.inicial, 'platicar con ella también sube el cariño', c);
    s.platica = null; revisa(G.salir(s, 'tomar').error === 'e_nada', 'saliendo, en el café se hacen cosas de cita (no «tomar algo» de amigas)');
    // pedirle ser novia sin cariño suficiente
    g.carino = 42; const pr = PA.pedir(s, 'liesel');
    revisa(pr.ok && s.platica.clave === 'liesel.todavia' && g.carino === 42 && g.estado === 'saliendo', 'con cariño 42: «todavía no, pero me encantas», y nada baja');
    s.platica = null; revisa(PA.pedir(s, 'liesel').error === 'e_ya_pidio', 'se puede volver a pedir, pero al otro día');
    // al día siguiente, con cariño 60
    noche(s); llega(s, 'cafe', 'liesel'); Object.assign(s.gente.saskia, { estado: 'saliendo', carino: 20 }); g.carino = 60;
    const si = PA.pedir(s, 'liesel');
    revisa(si.ok && g.estado === 'novias' && g.desde === s.dia && g.beso === s.dia && s.platica.clave === 'liesel.si' && PA.novia(s) === 'liesel', 'con cariño 60: dice que sí, son novias y hay besito');
    revisa(s.gente.saskia.estado === 'amigas' && s.gente.saskia.carino === 0, 'Saskia, que también salía con ella, vuelve a ser su amiga');
    s.platica = null; s.conQuien = 'saskia'; s.gente.saskia.nivel = 60;
    revisa(PA.cita(s, 'saskia').error === 'e_tiene_novia', 'con novia no se puede invitar a otra a una cita');
    // el besito después de una cita
    noche(s); llega(s, 'parque', 'liesel');
    revisa(PA.besito(s).ok, 'con su novia, besito aunque hoy no hayan salido');
    G.salir(s, 'atardecer'); s.platica = null; const b = PA.besito(s);
    revisa(b.ok && g.beso === s.dia && s.album.some(a => a.k === 'beso') && PA.besito(s).ok && s.album.filter(a => a.k === 'beso').length === 1, 'después del atardecer: un besito (queda en el álbum); otro besito si quiere (en el álbum, uno por día)');
    // terminar con cariño
    const nv = g.nivel, t = PA.terminar(s, 'liesel'), m = BB.TEL.mensajes(s, 'liesel').slice(-1)[0];
    revisa(t.ok && g.estado === 'amigas' && g.carino === 0 && g.nivel === nv && !PA.novia(s) && m && m.t && m.t.es === PL.termina.liesel.es, 'terminar: vuelven a ser amigas, la amistad sigue igual y ella le escribe algo amable');
  }
  // cada actividad de cita en su lugar
  { const mal = [];
    for (const [lugar, acts] of Object.entries(Z.citas)) for (const act of acts) { const s = nueva(170, { nivel: 60, estado: 'saliendo', carino: 30 }); llega(s, lugar, 'liesel'); const h = (Z.horas || {})[act]; if (h) s.hora = h[0]; const r = G.salir(s, act); if (!r.ok) mal.push(lugar + ' ' + act + ' ' + r.error); }
    revisa(!mal.length, 'cada actividad de cita funciona en su lugar', mal); }
  // la foto de cita queda en Fotos
  { const s = nueva(171, { nivel: 60, estado: 'saliendo', carino: 30 }); llega(s, 'parque', 'liesel'); const n = s.fotos.length; G.salir(s, 'fotoCita');
    revisa(s.fotos.length === n + 1 && s.fotos[0].quien === 'liesel' && s.fotos[0].con, 'la foto de cita queda en Fotos con las dos'); }
  // regalitos cada 3 citas
  { const s = nueva(172, { nivel: 60, estado: 'saliendo', carino: 30 }), g = s.gente.liesel, cuenta = [];
    for (let d = 0; d < 6; d++) { noche(s); llega(s, 'cafe', 'liesel'); G.salir(s, 'cena'); s.platica = null; cuenta.push(g.regalos.length); }
    const ms = BB.TEL.mensajes(s, 'liesel').filter(m => m.regalo !== undefined);
    revisa(cuenta.join() === '0,0,1,1,1,2' && new Set(g.regalos).size === 2 && ms.length === 2 && ms.every(m => m.t && m.t.es && m.t.en) && s.album.filter(a => a.k === 'regalo').length === 2, 'cada 3 citas le da un regalito distinto: queda en su hilo (es/en) y en el álbum', cuenta); }
  // vestirse a juego
  { const s = nueva(173, { nivel: 60, estado: 'novias', carino: 70 }), g = s.gente.liesel; const r = PA.aJuego(s, '#f6c3d2');
    const piezas = r.ok && g.look ? Object.values(g.look.ropa).filter(p => p.color === '#f6c3d2').length : 0;
    revisa(r.ok && piezas >= 2 && g.look.hasta === s.dia + E.lookDias, 'a juego: su novia se pone al menos 2 prendas de ese color por 3 días', piezas); }
  // ninguna respuesta de las pláticas de pareja baja nada
  { const baja = [], E2 = BB.PLATICAS.escritas;
    for (const k of Object.keys(E2).filter(k => /\.(cita|si|todavia|celos|bajo|aniversario|discute)$/.test(k))) {
      const id = BB.PERSONAS[k.split('.')[0]] ? k.split('.')[0] : 'liesel';
      for (let i = 0; i < 3; i++) { const s = nueva(180, {}), g = s.gente[id]; Object.assign(g, { nivel: 55, estado: 'saliendo', carino: 30 }); s.platica = { id, clave: k, paso: 0 };
        while (s.platica) if (!G.responde(s, i).ok) { baja.push(k + ' no responde'); break; }
        if (g.nivel < 55 || g.carino < 30) baja.push(k + ' ' + i); }
    }
    revisa(!baja.length, 'ninguna respuesta de ninguna plática de pareja baja la amistad ni el cariño', baja); }
  // terminar con su plática abierta: la plática se cierra (no vuelve a salir «¿un besito?» siendo amigas)
  { const s = nueva(190, { nivel: 60, estado: 'saliendo', carino: 70 }); llega(s, 'cafe', 'liesel'); PA.pedir(s, 'liesel');
    PA.terminar(s, 'liesel'); revisa(!s.platica, 'terminar con la plática de «sí» abierta la cierra', s.platica && s.platica.clave); }
  // al volver a amigas no quedan pendientes viejos (mensaje de la cita, se lo regresa, la extraña, plática pendiente)
  { const s = nueva(191, { nivel: 60, estado: 'novias', carino: 70, toca: 'liesel.celos', regresa: { dia: 99, asp: 'pelo', valor: {} }, despuesCita: 'cena', extrana: true });
    Object.assign(s.gente.saskia, { estado: 'saliendo', carino: 40, toca: 'saskia.celos', despuesCita: 'cena', extrana: true, regresa: { dia: 99, asp: 'pelo', valor: {} } });
    PA.terminar(s, 'liesel'); const g = s.gente.liesel;
    revisa(!g.toca && !g.regresa && !g.despuesCita && !g.extrana, 'terminar deja sin pendientes viejos', [g.toca, g.regresa, g.despuesCita, g.extrana]);
    Object.assign(g, { estado: 'saliendo', carino: 70 }); llega(s, 'cafe', 'liesel'); PA.pedir(s, 'liesel'); const k = s.gente.saskia;
    revisa(!k.toca && !k.regresa && !k.despuesCita && !k.extrana, 'la otra que vuelve a ser amiga tampoco guarda pendientes', [k.toca, k.regresa, k.despuesCita, k.extrana]); }
  // a juego: nunca la deja en bralette, top tipo bra, cami de encaje ni short de ositos
  { const NO = Z.aJuegoNo || ['bralette', 'braDeportivo', 'camiEncaje', 'shortOsitos'], mal = [];
    for (const c of ['#f6c3d2', '#4a4257', '#fffaf5', '#f7ecd9', '#bdd5ee', '#9a3350']) for (let sem = 0; sem < 40; sem++) {
      const s = nueva(400 + sem, { nivel: 60, estado: 'novias', carino: 70 }); const r = PA.aJuego(s, c); if (!r.ok) continue;
      for (const p of Object.values(s.gente.liesel.look.ropa)) if (NO.includes(p.id)) mal.push(c + ' ' + p.id); }
    revisa(!mal.length && Z.aJuegoNo, 'a juego nunca elige prendas tipo ropa interior o de pijama', [...new Set(mal)]); }
  // los mensajes después de una cita pueden llegar siendo «saliendo»: no dicen «mi novia»
  { const mal = Object.values(PL.despuesCita).flat().filter(x => /novia|girlfriend/i.test(x.es + ' ' + x.en));
    revisa(!mal.length, 'los mensajes de después de una cita no dicen «mi novia» (también llegan saliendo)', mal.map(x => x.es)); }
}
