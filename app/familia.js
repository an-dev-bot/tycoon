/* Su familia y su guía: la visita de mamá, los eventos de Ilona y los cumpleaños. Reglas sin pantalla, como
   app/gente.js: todo cambia `s`. gente.js llama a FAMILIA.dia cada mañana, L.ir llama a FAMILIA.llega al llegar a un
   lugar y gente.js llama a FAMILIA.salio después de hacer algo juntas. */
(function (root) {
  'use strict';
  const BB = root.BB, Z = () => BB.ECO.gente.familia, C = () => BB.ECO.gente.cumple, PZ = () => BB.PLATICAS.piezas, G = () => BB.GENTE;
  const uno = (s, n) => Math.floor(BB.L.azar(s) * n), pick = (s, l) => l[uno(s, l.length)];
  const est = s => { const f = s.familia || (s.familia = {}); for (const [k, v] of [['visita', null], ['evento', null], ['cumple', {}], ['fiesta', null], ['pastel', {}], ['regalo', {}]]) if (f[k] === undefined) f[k] = v; return f; };
  const escribe = (s, de, x, extra) => BB.L.mensaje(s, de, null, null, { t: { es: x.es, en: x.en }, ...(extra || {}) });
  const pon = (x, k, v) => ({ es: x.es.split('{' + k + '}').join(v.es), en: x.en.split('{' + k + '}').join(v.en) });
  const nombres = id => ({ es: G().nombre(id, 'es'), en: G().nombre(id, 'en') });

  /* ---------- el año del juego (60 días) y los cumpleaños ---------- */
  const anio = s => Math.floor((s.dia - 1) / C().anio), diaAnio = s => (s.dia - 1) % C().anio + 1;
  // las que conoce y cumplen hoy
  const cumpleHoy = s => G().conocidas(s).filter(id => BB.PERSONAS[id].cumple === diaAnio(s));
  // ella cumple cada 60 días desde que empezó (día 61, 121…)
  const suCumple = s => s.dia > 1 && (s.dia - 1) % C().anio === 0;
  // los próximos cumpleaños (de las que conoce y el suyo), del más cercano al más lejano
  function proximos(s, n) {
    const a = C().anio, hoy = diaAnio(s);
    const l = G().conocidas(s).map(id => ({ id, faltan: (BB.PERSONAS[id].cumple - hoy + a) % a }));
    l.push({ id: 'ella', faltan: suCumple(s) ? 0 : a - (s.dia - 1) % a });
    return l.sort((x, y) => x.faltan - y.faltan).slice(0, n);
  }
  const tono = id => BB.PERSONAS[id].tonos[0];
  // quién cumple entre las que están con ella (y todavía no tuvo su pastel este año)
  const festejada = s => G().con(s).find(id => id !== 'mentora' && BB.PERSONAS[id].cumple === diaAnio(s) && est(s).pastel[id] !== anio(s)) || null;

  /* ---------- cada mañana ---------- */
  function dia(s, auto) {
    const f = est(s), z = Z(), a = anio(s);
    // con la app cerrada no llega nada atrasado: los cumpleaños de esos días ya pasaron
    if (auto) { for (const id of cumpleHoy(s)) f.cumple[id] = a; if (suCumple(s)) f.suyo = a; return; }
    // los cumpleaños de hoy: el grupo se lo recuerda (si es del grupo), o un aviso
    for (const id of cumpleHoy(s)) {
      if (f.cumple[id] === a) continue; f.cumple[id] = a; const gr = G().grupo(s);
      if (BB.PERSONAS[id].tipo === 'amiga' && gr.length >= 2) escribe(s, 'grupo', pon(pick(s, PZ().cumpleGrupo), 'nombre', nombres(id)), { quien: gr.find(k => k !== id), cumple: id });
      else escribe(s, 'sistema', pon(pick(s, PZ().cumpleAviso), 'nombre', nombres(id)), { cumple: id });
    }
    // su cumpleaños: todas la felicitan y en el café la espera una fiesta sorpresa
    if (suCumple(s) && f.suyo !== a) {
      f.suyo = a; const nv = BB.PAREJA && BB.PAREJA.novia(s);
      for (const id of G().conocidas(s)) { const k = id === nv ? 'novia' : ['mama', 'mentora'].includes(id) ? id : tono(id); escribe(s, id, pick(s, PZ().felicita[k])); }
      f.fiesta = { dia: s.dia, hecho: false, aqui: false };
    }
    // a veces mamá avisa que pasa a verla (nunca muy seguido)
    const mama = s.gente.mama;
    if (mama && mama.conocida && s.dia >= z.visitaDesde && s.dia - (f.ultVisita || -99) >= z.visitaCada && BB.L.azar(s) < z.visita) {
      f.visita = { dia: s.dia, hecho: false, con: s.gente.mama.novia && BB.L.azar(s) < BB.ECO.gente.noviasDe.visita ? s.gente.mama.novia : null }; f.ultVisita = s.dia; escribe(s, 'mama', pick(s, PZ().mamaVisita));
    }
    // a veces Ilona la invita a un evento especial hoy (le dice dónde y hasta qué hora)
    if (s.gente.mentora && s.gente.mentora.conocida && s.dia >= z.eventoDesde && s.dia - (f.ultEvento || -99) >= z.eventoCada && BB.L.azar(s) < z.evento) {
      const lugar = pick(s, z.eventos), x = pick(s, PZ().ilonaEvento[lugar]), T = BB.TEXTOS; f.evento = { lugar, dia: s.dia, hecho: false, con: s.gente.mentora.novia && BB.L.azar(s) < BB.ECO.gente.noviasDe.evento ? s.gente.mentora.novia : null }; f.ultEvento = s.dia;
      escribe(s, 'mentora', { es: x.es.replace('{lugar}', T.es['l_' + lugar]), en: x.en.replace('{lugar}', T.en['l_' + lugar]) });
    }
  }

  /* ---------- la fiesta sorpresa ---------- */
  const hoyFiesta = s => { const v = est(s).fiesta; return !!(v && v.dia === s.dia && !v.hecho); };
  const fiestaAqui = s => hoyFiesta(s) && est(s).fiesta.aqui && s.lugar === C().fiesta && !!s.conQuien;
  // al llegar al café ese día: su novia, mamá y sus amigas más cercanas (hasta 3, las que no han salido hoy)
  function llegaFiesta(s, lugar) {
    if (!hoyFiesta(s) || lugar !== C().fiesta || s.conQuien || s.hora + BB.ECO.gente.salidaHoras > BB.ECO.viaje.cierra) return false; // sin tiempo para festejar, no se arma
    const libre = id => s.gente[id] && s.gente[id].conocida && G().puedeInvitar(s, id) && G().invitable(id);
    const nv = BB.PAREJA && BB.PAREJA.novia(s), amigas = G().conocidas(s).filter(id => !['mama', 'mentora', nv].includes(id) && !(BB.PAREJA && BB.PAREJA.enCita(s, id))).sort((a, b) => s.gente[b].nivel - s.gente[a].nivel);
    const van = [nv, 'mama', ...amigas].filter(id => id && libre(id)).slice(0, BB.ECO.gente.grupoMax); if (!van.length) return false;
    s.conQuien = van[0]; s.tambien = van.slice(1); est(s).fiesta.aqui = true; return true;
  }

  /* ---------- el evento de Ilona ---------- */
  const hoyEvento = s => { const v = est(s).evento; return !!(v && v.dia === s.dia && !v.hecho); };
  // Ilona está en este lugar con ella (para lo que pueden hacer juntas)
  const eventoAqui = s => hoyEvento(s) && est(s).evento.lugar === s.lugar && s.conQuien === 'mentora';
  // al llegar a un lugar: el día del evento, antes de la hora, si no hay nadie con ella, Ilona la está esperando
  function llegaEvento(s, lugar) {
    if (!hoyEvento(s) || est(s).evento.lugar !== lugar || s.hora >= Z().eventoHasta || s.conQuien) return false;
    s.conQuien = 'mentora'; s.tambien = []; if (est(s).evento.con) G().pon(s, est(s).evento.con, 'mentora'); return true;
  }
  // al llegar a cualquier lugar (lo llama L.ir): primero la fiesta, luego Ilona
  function llega(s, lugar) { llegaFiesta(s, lugar) || llegaEvento(s, lugar); }

  /* ---------- la visita de mamá ---------- */
  const hoyVisita = s => { const v = est(s).visita; return !!(v && v.dia === s.dia && !v.hecho); };
  // mamá está en su casa: hoy hay visita, ella está en casa, es de día y no han salido juntas hoy
  function enCasa(s) {
    const z = Z(), g = s.gente.mama;
    return hoyVisita(s) && s.lugar === 'casa' && s.hora >= z.visitaHoras[0] && s.hora < z.visitaHoras[1] && !!g && g.salio !== s.dia;
  }
  // la pantalla de su casa la recibe: mamá queda con ella en la escena
  // y cuando ya terminaron (y ya no platican), se despide
  function recibe(s) {
    // (parte 6) si ya hay invitadas, mamá se suma (si cabe); al terminar su visita se despide (si la invitó, se queda)
    const c = G().con(s), v = est(s).visita;
    if (enCasa(s) && !c.includes('mama')) { if (!s.conQuien) { s.conQuien = 'mama'; s.tambien = []; } else if (G().cuenta(s) < BB.ECO.gente.grupoMax) s.tambien = [...(s.tambien || []), 'mama']; else return false; if (v.con) G().pon(s, v.con, 'mama'); }
    else if (!enCasa(s) && v && v.dia === s.dia && s.conQuien === 'mama' && !(s.tambien || []).length && s.lugar === 'casa' && !s.platica) s.conQuien = null;
    return G().con(s).includes('mama') && s.lugar === 'casa';
  }

  /* ---------- lo que pueden hacer juntas y lo que pasa después ---------- */
  // lo especial de hoy que se agrega a lo que pueden hacer (la fiesta es lo único que hay en la fiesta)
  function extra(s, lista) {
    if (fiestaAqui(s)) return ['fiesta'];
    return festejada(s) ? ['pastel', ...lista] : lista;
  }
  // después de hacer algo juntas: queda hecho lo especial; devuelve la plática escrita que toca y quién la dice (o null)
  function salio(s, id, act) {
    const f = est(s);
    if (act === 'fiesta' && fiestaAqui(s)) { f.fiesta.hecho = true; BB.L.animo(s, C().fiestaAnimo); return { clave: 'fiesta', id }; }
    if (act === 'pastel') { const q = festejada(s); if (q) { f.pastel[q] = anio(s); if (s.lugar === 'casa' && hoyVisita(s)) f.visita.hecho = true; return { clave: q + '.cumple', id: q }; } }
    if (act === 'evento' && id === 'mentora' && hoyEvento(s)) { f.evento.hecho = true; BB.L.animo(s, BB.ECO.animo.estreno); return { clave: 'mentora.evento.' + s.lugar, id }; }
    if (s.lugar === 'casa' && G().con(s).includes('mama') && hoyVisita(s) && !f.visita.hecho) { f.visita.hecho = true; return { clave: 'mama.visita', id: 'mama' }; }
    return null;
  }
  // regalarle un look en su cumpleaños (después del pastel, una vez al año): le da las gracias por mensaje
  function regalo(s, id) {
    const f = est(s); if (f.pastel[id] !== anio(s) || f.regalo[id] === anio(s)) return { ok: false, error: 'e_nada' };
    f.regalo[id] = anio(s); BB.L.recuerda(s, 'regaloCumple'); s.album[0].quien = id;
    escribe(s, id, pick(s, PZ().graciasRegalo[id === 'mama' ? 'mama' : tono(id)])); return { ok: true };
  }
  // por teléfono el día de su cumpleaños, con Ilona (a quien no se invita) la plática es la de su cumpleaños
  function telCumple(s, id) {
    const f = est(s); if (id !== 'mentora' || BB.PERSONAS[id].cumple !== diaAnio(s) || f.pastel[id] === anio(s)) return null;
    f.pastel[id] = anio(s); return id + '.cumple';
  }

  BB.FAMILIA = { dia, anio, diaAnio, cumpleHoy, suCumple, proximos, festejada, hoyFiesta, fiestaAqui, llegaFiesta, hoyVisita, enCasa, recibe, extra, salio, regalo, telCumple, hoyEvento, eventoAqui, llegaEvento, llega };
})(typeof globalThis !== 'undefined' ? globalThis : this);
