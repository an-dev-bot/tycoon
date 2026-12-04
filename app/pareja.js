/* La pareja: Liesel, Saskia y Alina (tipo 'pareja') empiezan como amigas. Con buena amistad, una cita (pasan a
   «saliendo»); con cariño, novias (con besito). Reglas sin pantalla, como app/gente.js: todo cambia `s` y devuelve
   { ok, ... } o { ok: false, error }. Nada de lo que ella dice baja el cariño. */
(function (root) {
  'use strict';
  const BB = root.BB, Z = () => BB.ECO.gente.pareja, PZ = () => BB.PLATICAS.piezas.pareja, copia = x => JSON.parse(JSON.stringify(x));
  const no = error => ({ ok: false, error }), es = id => !!(BB.PERSONAS[id] && ['amiga', 'pareja'].includes(BB.PERSONAS[id].tipo));
  // (parte 5) todas las amigas se pueden enamorar; las que tienen novia (Giulia con Elke…) no están libres
  const libre = (s, id) => !!(es(id) && s.gente[id] && !s.gente[id].novia);
  const uno = (s, n) => Math.floor(BB.L.azar(s) * n);
  // su novia (una a la vez) y si con ella las salidas son citas
  const novia = s => Object.keys(s.gente || {}).find(id => es(id) && s.gente[id].estado === 'novias') || null;
  const enCita = (s, id) => !!(id && es(id) && s.gente[id] && (s.gente[id].estado === 'saliendo' || s.gente[id].estado === 'novias'));
  const mas = (g, n) => { g.carino = Math.max(0, Math.min(100, Math.round((g.carino + n) * 10) / 10)); };
  const escrita = (s, id, clave) => (s.platica = { id, clave, paso: 0 });
  // vuelve a ser su amiga: sin cariño y sin pendientes de cuando salían
  const aAmigas = g => Object.assign(g, { vive: false, estado: 'amigas', carino: 0, toca: null, regresa: null, despuesCita: null, extrana: false });
  const escribe = (s, id, x, extra) => BB.L.mensaje(s, id, null, null, { t: { es: x.es, en: x.en }, ...(extra || {}) });

  // invitarla a una cita: está aquí con ella, son amigas de verdad y no tiene novia
  function cita(s, id) {
    const g = s.gente[id]; if (!es(id) || !g || !g.conocida || s.conQuien !== id) return no('e_no_pareja');
    if (g.estado !== 'amigas') return no('e_nada'); if (!libre(s, id)) return no('e_ella_tiene_novia'); if (novia(s)) return no('e_tiene_novia'); if (g.nivel < Z().cita) return no('e_falta_amistad');
    g.estado = 'saliendo'; g.carino = Z().inicial; BB.L.recuerda(s, 'primeraCita'); s.album[0].quien = id; escrita(s, id, id + '.cita'); return { ok: true };
  }
  // pedirle ser novia (una vez al día): con cariño dice que sí (y hay besito); si no, «todavía no, pero me encantas»
  function pedir(s, id) {
    const g = s.gente[id]; if (!es(id) || !g || s.conQuien !== id || g.estado !== 'saliendo') return no('e_no_pareja');
    if (g.pidio === s.dia) return no('e_ya_pidio'); g.pidio = s.dia;
    if (g.carino < Z().novia) { escrita(s, id, id + '.todavia'); return { ok: true, si: false }; }
    g.estado = 'novias'; g.desde = s.dia; g.beso = s.dia;
    // las demás con las que salía vuelven a ser sus amigas, sin drama
    for (const k of Object.keys(s.gente)) if (k !== id && es(k) && s.gente[k].estado === 'saliendo') aAmigas(s.gente[k]);
    BB.L.recuerda(s, 'novias'); s.album[0].quien = id; escrita(s, id, id + '.si'); return { ok: true, si: true };
  }
  // el besito: con su novia (a solas o en grupo), después de salir hoy, uno al día
  function besito(s) {
    const id = novia(s), g = id && s.gente[id]; if (!g || !BB.GENTE.con(s).includes(id)) return no('e_nada'); // (novia sin límites) con su novia, siempre que esté con ella
    if (g.beso !== s.dia) { g.beso = s.dia; BB.L.recuerda(s, 'beso'); s.album[0].quien = id; } return { ok: true }; // (novia sin límites) los besitos que quieran; en el álbum, uno por día
  }
  // tomarse de la mano: con su novia o con quien sale, después de salir hoy; se sueltan al irse del lugar (L.ir)
  function mano(s) {
    const id = BB.GENTE.con(s).find(k => enCita(s, k)), g = id && s.gente[id]; if (!g || (g.estado !== 'novias' && g.salio !== s.dia)) return no('e_nada'); // con su novia siempre; con quien sale, después de salir
    if (manos(s) === id) return no('e_ya_mano'); s.mano = { id, dia: s.dia, lugar: s.lugar }; return { ok: true, id };
  }
  const manos = s => { const m = s.mano; return m && m.dia === s.dia && m.lugar === s.lugar && enCita(s, m.id) && BB.GENTE.con(s).includes(m.id) ? m.id : null; };
  // el cariño que suben un abrazo o algo bonito (solo si salen o son novias)
  function quiere(s, id, n) { if (enCita(s, id)) mas(s.gente[id], n); }
  /* ---------- (parte 6) vivir juntas ---------- */
  // su novia vive con ella (y desde ahí va con ella a todos lados)
  const vive = (s, id) => { const nv = novia(s); return !!(nv && s.gente[nv].vive && (id === undefined || id === nv)); };
  const conmigo = s => vive(s) ? novia(s) : null;
  // pedirle que viva con ella: novias hace un tiempo y con cariño; si no le alcanza, «todavía no» con cariño (nada baja)
  function mudarse(s) {
    const id = novia(s), g = id && s.gente[id]; if (!g || !BB.GENTE.con(s).includes(id)) return no('e_nada'); if (g.vive) return no('e_ya_viven');
    if (s.dia - g.desde < Z().mudanza.dias) return no('e_mudanza_pronto'); if (g.pidioMudanza === s.dia) return no('e_ya_pidio');
    g.pidioMudanza = s.dia; if (g.carino < Z().mudanza.carino) return no('e_mudanza_aun');
    g.vive = true; BB.L.recuerda(s, 'mudanza'); s.album[0].quien = id; escrita(s, id, id + '.mudanza'); return { ok: true };
  }
  // al llegar a un lugar (o al despertar) su novia va con ella: primera si no hay nadie, o se suma si cabe; al evento de Ilona no
  function llegaConmigo(s) {
    const id = conmigo(s), c = BB.GENTE.con(s); if (!id || c.includes(id) || s.conQuien === 'mentora') return;
    if (!s.conQuien) { s.conQuien = id; s.tambien = []; } else s.tambien = [...(s.tambien || []), id]; // (novia sin límites) siempre va, no cuenta en el grupo
  }
  // terminar: con cariño, y quedan como amigas (la amistad no cambia)
  function terminar(s, id) {
    const g = s.gente[id]; if (!enCita(s, id)) return no('e_nada');
    aAmigas(g); if (s.platica && s.platica.id === id && !s.platica.tel) s.platica = null; escribe(s, id, PZ().termina[id]); return { ok: true };
  }
  // después de una cita (la llama G.salir): cariño, cuántas citas y dónde; cada tantas, un regalito
  function salida(s, id, act, f = 1) {
    const g = s.gente[id]; mas(g, Z().citaSube * f); g.citas = (g.citas || 0) + 1; g.lugares = g.lugares || {}; g.lugares[s.lugar] = (g.lugares[s.lugar] || 0) + 1; g.despuesCita = act;
    if (g.citas % Z().regaloCada === 0) {
      const lista = PZ().regalos[id], k = lista.findIndex((x, i) => !g.regalos.includes(i));
      if (k >= 0) { g.regalos.push(k); BB.L.recuerda(s, 'regalo'); s.album[0].quien = id; escribe(s, id, lista[k].dice, { regalo: k }); }
    }
  }
  // salir en grupo con su novia: un poquito de cariño (las citas a solas suben más)
  function grupo(s, id, f = 1) { mas(s.gente[id], Z().grupoSube * f); }
  // platicar con ella (en persona o por teléfono) también sube el cariño, poquito por respuesta
  function platico(s, id, pasos, k = 1) { if (enCita(s, id)) mas(s.gente[id], k * Z().platica / pasos); }
  // vestirse a juego: su novia (o con quien sale) se pone unos días prendas de ese color
  function aJuego(s, color) {
    const id = enCita(s, s.conQuien) ? s.conQuien : novia(s), g = id && s.gente[id]; if (!g) return no('e_nada');
    const C = BB.CATALOGO, ok = k => C[k].colores.includes(color) && BB.L.suya(s, k) && C[k].cat !== 'pijama' && !Z().aJuegoNo.includes(k) && !/baño|pantufla|swim|slipper/i.test(C[k].nombre + ' ' + C[k].en);
    const de = capa => Object.keys(C).filter(k => C[k].capa === capa && ok(k)), elige = l => l.length ? l[uno(s, l.length)] : null;
    const ropa = copia(BB.GENTE.vista(s, id).ropa), pon = (capa, k) => { if (!k) return 0; for (const x of BB.CHOCA[capa] || []) delete ropa[x]; ropa[capa] = { id: k, color }; return 1; };
    const b = elige(de('base')), a = elige(de('abajo'));
    let n = b && a ? pon('base', b) + pon('abajo', a) : pon('vestido', elige(de('vestido')));
    for (const capa of ['pies', 'encima', 'bolsa', 'orejas']) if (n < 3) n += pon(capa, elige(de(capa)));
    if (n < 2) return no('e_nada');
    g.look = { ropa, hasta: s.dia + BB.ECO.gente.lookDias }; return { ok: true };
  }

  /* ---------- cada día: se enfría, celos, aniversario y sus mensajitos ---------- */
  const tono = id => BB.PERSONAS[id].tonos[0], pick = (s, l) => l[uno(s, l.length)];
  // cada mañana (no con la app cerrada): de la cita de ayer, o a veces un «buenos días» / «buenas noches» o su lugar favorito
  function manana(s, id, g) {
    if (g.despuesCita) { const l = PZ().despuesCita[g.despuesCita]; g.despuesCita = null; if (l) { escribe(s, id, pick(s, l)); return; } }
    if (g.estado !== 'novias' || BB.L.azar(s) >= Z().buenosDias) return;
    const fav = Object.keys(g.lugares || {}).sort((a, b) => g.lugares[b] - g.lugares[a])[0];
    if (fav && g.citas >= 3 && BB.L.azar(s) < .3) { const x = pick(s, PZ().favorito[tono(id)]), T = BB.TEXTOS; escribe(s, id, { es: x.es.replace('{lugar}', T.es['l_' + fav]), en: x.en.replace('{lugar}', T.en['l_' + fav]) }); return; }
    const b = PZ().buenos[tono(id)]; escribe(s, id, pick(s, BB.L.azar(s) < .5 ? b.dia : b.noche), { buenos: true });
  }
  // opinar de un cambio de su novia: nunca baja nada. «Me gustaba más antes»: se lo regresa, lo platican o solo reacciona
  const OPINA = ['encanta', 'antes', 'todo'];
  function opina(s, id, i) {
    const g = s.gente[id], k = OPINA[i] || 'todo', R = PZ().nuevo.resp;
    if (k !== 'antes') return { dice: pick(s, R[k][tono(id)]), opina: k };
    const x = ['regresa', 'discute', 'reacciona'][uno(s, 3)];
    if (x === 'regresa' && g.antes) g.regresa = { dia: s.dia + 1 + uno(s, 2), ...copia(g.antes) };
    if (x === 'discute') g.toca = 'novia.discute';
    return { dice: pick(s, R.reacciona[tono(id)]), opina: x === 'regresa' && !g.antes ? 'reacciona' : x };
  }
  function dia(s, auto) {
    const f = Z().enfria;
    for (const id of Object.keys(s.gente || {})) {
      if (!enCita(s, id)) continue; const g = s.gente[id];
      // se lo regresó como le gustaba
      if (g.regresa && s.dia >= g.regresa.dia) { const e = g.estilo = { ...(g.estilo || {}) }; for (const [k, v] of Object.entries(g.regresa.valor || {})) { if (v === null) delete e[k]; else e[k] = copia(v); } g.regresa = null; escribe(s, id, pick(s, PZ().regresa[tono(id)])); }
      if (!auto) manana(s, id, g);
      if (g.estado === 'novias' && g.desde && s.dia > g.desde && (s.dia - g.desde) % Z().aniversario === 0) { escribe(s, id, pick(s, PZ().aniversario[tono(id)])); g.toca = id + '.aniversario'; g.aniv = s.dia; }
      if (!auto) sorpresa(s, id, g);
      // sin verse: primero le escribe que la extraña; luego el cariño baja cada día
      if (s.dia - g.contacto < f.dias) g.extrana = false;
      else { if (!g.extrana) { g.extrana = true; escribe(s, id, pick(s, PZ().extrano[tono(id)])); } mas(g, -f.baja); }
      // una novia sin cariño vuelve a «saliendo», con un mensaje triste pero amable y la plática para cuando se vean
      if (g.estado === 'novias' && g.carino <= 0) { g.estado = 'saliendo'; g.toca = id + '.bajo'; escribe(s, id, pick(s, PZ().bajo[tono(id)])); }
    }
  }
  // celos: salir con otra con la que ya tuvo citas, teniendo novia (una vez al día); de sus amigas de siempre, nunca
  function celos(s, otra) {
    const nv = novia(s); if (!nv || nv === otra || !es(otra) || !(s.gente[otra] && s.gente[otra].citas > 0)) return; const g = s.gente[nv]; if (g.celos === s.dia) return;
    g.celos = s.dia; mas(g, -Z().celos); g.toca = nv + '.celos'; escribe(s, nv, pick(s, PZ().celos[tono(nv)]));
  }

  /* ---------- parte 7: lo que deja cada cita nueva ---------- */
  // notitas: te deja una en Notas; peinados iguales y maquillarnos: unos días trae tu peinado o tu maquillaje
  function efecto(s, id, act) {
    const g = s.gente[id], hasta = s.dia + BB.ECO.gente.lookDias;
    if (act === 'peinadosIguales') g.peinado = { pelo: s.ap.pelo, hasta };
    if (act === 'maquillarnos' && Object.keys(s.ap.mk || {}).length) g.mkIgual = { mk: copia(s.ap.mk || {}), hasta };
    if (act === 'notitas') { const l = (PZ().notitas || {})[tono(id)] || [], x = l.length ? l[uno(s, l.length)] : null; if (x) BB.L.nota(s, BB.GENTE.nombre(id) + ': ' + x[BB.I ? BB.I.cual() : 'es']); }
  }
  /* ---------- parte 7: días especiales ---------- */
  // la cita sorpresa: a veces (novias desde hace unos días, no muy seguido) le avisa en la mañana dónde
  function sorpresa(s, id, g) {
    const z = Z().sorpresa, l = (PZ().sorpresaAviso || {})[tono(id)];
    if (!l || g.estado !== 'novias' || s.dia - (g.desde || s.dia) < z.desde || (g.sorpresa && s.dia - g.sorpresa.dia < z.cada) || BB.L.azar(s) >= z.prob) return;
    const lugar = z.lugares[uno(s, z.lugares.length)], x = pick(s, l), T = BB.TEXTOS; g.sorpresa = { dia: s.dia, lugar, hecho: false };
    escribe(s, id, { es: x.es.replace('{lugar}', T.es['en_lugar_' + lugar]), en: x.en.replace('{lugar}', T.en['en_lugar_' + lugar]) });
  }
  // ese día, al llegar a ese lugar, ella ya está ahí
  function llegaSorpresa(s) {
    const id = novia(s), g = id && s.gente[id], sp = g && g.sorpresa, c = BB.GENTE.con(s); if (!sp || sp.dia !== s.dia || sp.hecho || sp.lugar !== s.lugar || c.includes(id) || s.conQuien === 'mentora') return;
    if (!s.conQuien) { s.conQuien = id; s.tambien = []; } else s.tambien = [...(s.tambien || []), id];
  }
  // lo especial de hoy con su novia, a solas: la cita de aniversario, la sorpresa, la excursión (en casa, temprano, cada tantos días)
  // (novia sin límites) también con amigas en el grupo; id = su novia (o con quien sale) si está con ella
  function especial(s, l, id) {
    const g = id && s.gente[id]; if (!g || g.estado !== 'novias') return l;
    const sp = g.sorpresa, h = Z().horas.excursion, pre = [];
    if (g.aniv === s.dia && g.anivHecho !== s.dia) pre.push('aniversario');
    if (sp && sp.dia === s.dia && !sp.hecho && sp.lugar === s.lugar) pre.push('sorpresa');
    if (s.lugar === 'casa' && s.hora >= h[0] && s.hora < h[1] && !(g.excursion && s.dia - g.excursion < Z().excursion.cada)) pre.push('excursion');
    return [...pre, ...l];
  }
  // después de hacerlo: queda hecho, más cariño y su plática escrita
  function especialHecho(s, id, act) {
    const g = s.gente[id], E2 = BB.PLATICAS.escritas, da = clave => ({ clave: E2[clave] ? clave : null, id }); if (!g) return null;
    if (act === 'sorpresa' && g.sorpresa) { g.sorpresa.hecho = true; mas(g, Z().citaSube * (Z().sorpresa.sube - 1)); return da(id + '.sorpresa'); }
    if (act === 'aniversario') { g.anivHecho = s.dia; mas(g, Z().citaSube * (Z().aniversarioSube - 1)); return da('novia.aniversarioCita'); }
    if (act === 'excursion') { const d = Z().excursion.destinos, dest = d[(g.excursiones || 0) % d.length]; g.excursiones = (g.excursiones || 0) + 1; g.excursion = s.dia; const a = s.album.find(x => x.k === 'sal_excursion' && x.dia === s.dia); if (a) a.k = 'excursion_' + dest; return da('novia.excursion.' + dest); }
    return null;
  }
  // momentitos con su novia (o con quien sale) aquí: cada uno una vez al día, sube el cariño y ella contesta
  const MOMENTOS = ['hombro', 'selfie', 'audifonos', 'notita', 'baile'];
  function momento(s, id, k) {
    const g = s.gente[id]; if (!g || !MOMENTOS.includes(k) || !enCita(s, id) || !BB.GENTE.con(s).includes(id)) return no('e_nada');
    const m = g.momentos || (g.momentos = {}); m[k] = s.dia; mas(g, Z().momento * BB.GENTE.vez(s, id, 'm_' + k));
    const l = ((PZ().momento || {})[k] || {})[tono(id)] || [], dice = l.length ? pick(s, l) : { es: '💗', en: '💗' };
    if (k === 'selfie') { const f = BB.L.foto(s); if (f.ok && f.foto) { f.foto.quien = id; f.foto.con = BB.GENTE.vista(s, id); } }
    if (k === 'notita') { const r = (PZ().notitaResponde || {})[tono(id)] || []; if (r.length) escribe(s, id, pick(s, r)); }
    return { ok: true, id, dice };
  }
  // (novia sin límites) dormir juntas: un poquito de cariño
  function durmieron(s, id) { const g = s.gente[id]; if (g) mas(g, Z().dormirJuntas || 0); }
  BB.PAREJA = { durmieron, llegaSorpresa, especial, especialHecho, MOMENTOS, momento, efecto, es, libre, mano, manos, quiere, vive, conmigo, mudarse, llegaConmigo, novia, enCita, cita, pedir, besito, terminar, salida, grupo, platico, aJuego, dia, celos, opina, OPINA };
})(typeof globalThis !== 'undefined' ? globalThis : this);
