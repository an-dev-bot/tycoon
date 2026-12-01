/* La gente de su vida: amistad, salidas y pláticas. Reglas sin pantalla, como app/logica.js:
   todo cambia el estado `s` y devuelve { ok, ... } o { ok: false, error: 'llave' }. */
(function (root) {
  'use strict';
  const BB = root.BB, copia = x => JSON.parse(JSON.stringify(x));

  // cómo se ve hoy: la cara y el cuerpo base (siempre), lo suyo (ojos, pelo…) y su look del día
  function vista(s, id) {
    const p = BB.PERSONAS[id], g = s.gente && s.gente[id], lk = p.looks[(s.dia || 1) % p.looks.length];
    let ropa = {}; for (const c in lk) ropa[c] = { id: lk[c][0], color: lk[c][1] };
    if (g && g.look && s.dia <= g.look.hasta) ropa = copia(g.look.ropa);
    // lo que ella misma se cambió (peinado, color, luces, uñas, maquillaje); la cara y el cuerpo base van al final y nunca cambian
    const e = (g && g.estilo) || {}, pelo = {}; for (const k of ['pelo', 'colorPelo', 'luces']) if (e[k]) pelo[k] = e[k];
    // (parte 7) después de «peinados iguales» o «maquillarnos», unos días trae tu peinado o tu maquillaje
    const igual = (k, d) => g && g[k] && (s.dia || 1) <= g[k].hasta ? g[k][d] : null, peIgual = igual('peinado', 'pelo'), mkIgual = igual('mkIgual', 'mk'); if (peIgual) pelo.pelo = peIgual;
    return { ...copia(BB.APARIENCIA), ...copia(p.ap), ...pelo, ...copia(BB.CARA_BASE), mk: copia(mkIgual || e.mk || {}), manos: e.manos ? copia(e.manos) : null, pies: e.pies ? copia(e.pies) : null, ropa, animo: 'contenta' };
  }

  /* ---------- amistad ---------- */
  const E = () => BB.ECO.gente, persona = id => BB.PERSONAS[id], amigas = () => Object.keys(BB.PERSONAS).filter(id => BB.PERSONAS[id].tipo !== 'novia_de');
  // la novia de cada una al empezar (Margit de mamá, Elke de Giulia…): personas tipo 'novia_de' con de: id
  const noviaInicial = id => Object.keys(BB.PERSONAS).find(k => BB.PERSONAS[k].tipo === 'novia_de' && BB.PERSONAS[k].de === id) || null;
  // mamá e Ilona: su familia y su guía (ya la conocen, empiezan más cerca y tienen su propia voz)
  const familia = id => ['mama', 'mentora'].includes(persona(id).tipo), voz = id => familia(id) ? id : persona(id).tonos[0];
  // su nombre en cada idioma (Mamá / Mom); las demás se llaman igual
  const nombre = (id, l) => { const p = persona(id); return idioma(l) === 'en' && p.nombreEn ? p.nombreEn : p.nombre; };
  // a Ilona no se le invita: ella la invita a sus eventos
  const invitable = id => !!persona(id) && !['mentora', 'novia_de'].includes(persona(id).tipo); // (ni a las novias de ellas)
  // al empezar: ya conoce a las de 'inicio'; a las demás las conoce saliendo
  function base(s) {
    const g = {};
    for (const id of amigas()) { const ya = persona(id).conoce === 'inicio', n = ya ? (familia(id) ? E().familia.inicial : E().inicial) : 0; g[id] = { conocida: ya, nivel: n, tope: n, contacto: s.dia, salio: 0, nivelVisto: ya ? rango(n) : 0, bromas: [], look: null, extrano: false, estilo: {}, cambia: 0, nuevo: null, novia: noviaInicial(id), recientes: [] };
      if (['amiga', 'pareja'].includes(persona(id).tipo)) Object.assign(g[id], { estado: 'amigas', carino: 0, desde: 0, pidio: 0, beso: 0, celos: 0, toca: null, antes: null, regresa: null, citas: 0, lugares: {}, regalos: [] }); }
    return g;
  }
  const conocidas = s => amigas().filter(id => s.gente[id] && s.gente[id].conocida);
  // el chat de grupo y sus planes son solo de las amigas (no de las que pueden ser su pareja)
  const grupo = s => conocidas(s).filter(id => persona(id).tipo === 'amiga');
  // 0 conocidas, 1 amigas, 2 buenas amigas, 3 mejores amigas
  const rango = n => E().niveles.filter(x => n >= x).length;
  // sube la amistad: contenta crece más rápido; cerca del tope, más despacio. Cuenta como contacto de hoy
  function sube(s, id, n) {
    const g = s.gente[id], k = BB.L.humor(s) === 'contenta' ? E().contenta : 1;
    g.nivel = Math.min(100, Math.round((g.nivel + n * k * (1 - g.nivel / 200)) * 10) / 10);
    g.tope = Math.max(g.tope || 0, g.nivel); g.contacto = s.dia; g.extrano = false;
    return g.nivel;
  }
  // cada noche (o cada día que pasa con la app cerrada): sin contacto en varios días, se enfría poquito.
  // Primero le escribe que la extraña; nunca baja de «amigas» si ya lo fueron, ni de donde se conocieron
  // una frase suya (despuesDe, extranoDe…) si la tiene; si no, queda la de su voz
  const suya = (s, k, id) => { const l = (PL().piezas[k] || {})[id]; return l && l.length ? { t: dos(l[uno(s, l.length)]) } : null; };
  function dia(s, auto) {
    const f = E().enfria;
    for (const id of conocidas(s)) {
      const g = s.gente[id]; if (BB.PAREJA && BB.PAREJA.vive(s, id)) g.contacto = s.dia; // viven juntas: se ven diario
      if (g.despues) { g.despues = false; BB.L.mensaje(s, id, 'g_despues_' + voz(id), null, suya(s, 'despuesDe', id)); }
      if (s.dia - g.contacto < f.dias) continue;
      if (!g.extrano && !(BB.PAREJA && BB.PAREJA.enCita(s, id))) { g.extrano = true; BB.L.mensaje(s, id, 'g_extrano_' + voz(id), null, suya(s, 'extranoDe', id)); }
      const piso = (g.tope || g.nivel) >= E().niveles[0] ? f.piso : Math.min(g.nivel, E().conocer.nivel);
      g.nivel = Math.max(piso, g.nivel - f.baja);
    }
    for (const id of conocidas(s)) cambiaSola(s, id);
    separan(s, auto);
    // mientras no estaba, el grupo no se llena de pláticas viejas; el cumple de una del grupo es el tema de esa noche
    if (!auto && !(BB.FAMILIA && BB.FAMILIA.cumpleHoy(s).some(id => persona(id).tipo === 'amiga'))) grupoDia(s);
    if (BB.FAMILIA) BB.FAMILIA.dia(s, auto === 'llega' ? false : auto); // el día al que vuelve: lo suyo sí llega
    // mamá escribe seguido (en las mañanas, no con la app cerrada; el día que la visita ya le avisó)
    if (!auto && !(BB.FAMILIA && BB.FAMILIA.hoyVisita(s)) && s.gente.mama && s.gente.mama.conocida && BB.L.azar(s) < E().familia.mamaEscribe) { const l = PL().piezas.mamaEscribe; BB.L.mensaje(s, 'mama', null, null, { t: dos(l[uno(s, l.length)]) }); }
    if (BB.PAREJA) BB.PAREJA.dia(s, auto);
    s.conQuien = null; s.tambien = []; s.platica = null;
  }
  // cada tantos días se cambia algo ella sola (y lo platica la próxima vez que se ven)
  const azarDe = (s, o) => { const k = Object.keys(o); return k[uno(s, k.length)]; };
  const otro = (s, o, ya) => { let k = azarDe(s, o); for (let i = 0; i < 6 && k === ya; i++) k = azarDe(s, o); return k; };
  const ASPECTOS = ['pelo', 'colorPelo', 'luces', 'unas', 'mk'], CAMPOS = { pelo: ['pelo'], colorPelo: ['colorPelo'], luces: ['luces'], unas: ['manos', 'pies'], mk: ['mk'] };
  function cambiaSola(s, id) {
    const g = s.gente[id], c = E().cambio.cada, prox = () => s.dia + c[0] + uno(s, c[1] - c[0] + 1);
    if (!g.cambia) { g.cambia = prox(); return; } if (s.dia < g.cambia) return;
    const v = vista(s, id), asp = ASPECTOS[uno(s, ASPECTOS.length)], e = g.estilo = { ...(g.estilo || {}) };
    // cómo estaba antes (por si su novia prefiere lo de antes y ella se lo regresa)
    g.antes = { asp, valor: Object.fromEntries(CAMPOS[asp].map(k => [k, e[k] === undefined ? null : copia(e[k])])) };
    if (asp === 'pelo') e.pelo = otro(s, BB.PEINADOS, v.pelo);
    else if (asp === 'colorPelo') e.colorPelo = otro(s, BB.PELOS_COLOR, v.colorPelo);
    else if (asp === 'luces') e.luces = otro(s, BB.LUCES, v.luces);
    else if (asp === 'unas') { const u = { color: otro(s, BB.UNAS_COLOR, v.manos && v.manos.color), forma: azarDe(s, BB.UNAS_FORMA), largo: azarDe(s, BB.UNAS_LARGO), acabado: azarDe(s, BB.UNAS_ACABADO), diseno: azarDe(s, BB.UNAS_DISENO), dias: 0, rota: false }; e.manos = u; e.pies = { ...u, diseno: 'ninguno' }; }
    else { const m = { rubor: azarDe(s, BB.RUBORES), labios: otro(s, BB.LABIALES, v.mk.labios), acabado: BB.L.azar(s) < .5 ? 'gloss' : 'mate' }; if (BB.L.azar(s) < .5) m.sombra = azarDe(s, BB.SOMBRAS); if (BB.L.azar(s) < .4) m.delineado = azarDe(s, BB.DELINEADOS); e.mk = m; }
    g.nuevo = asp; g.cambia = prox();
  }

  /* ---------- pláticas ---------- */
  // la plática guarda solo llaves e índices (así se puede cambiar de idioma a media plática)
  const TONOS = ['dulce', 'chistosa', 'tranquila'], PL = () => BB.PLATICAS, idioma = l => l || (BB.I && BB.I.cual ? BB.I.cual() : 'es');
  const uno = (s, n) => Math.floor(BB.L.azar(s) * n);
  // de qué puede hablar con ella en un lugar, como [origen, índice]: 'c' los de siempre, 'p' los suyos, 'n' de su novia.
  // Con una amiga se mezclan los de siempre y los suyos; mamá e Ilona hablan solo de lo suyo donde lo tienen
  function pozo(s, id, lugar) {
    const pz = PL().piezas, td = (pz.temaDe || {})[id] || {}, l = [];
    if (!(familia(id) && td[lugar])) (pz.tema[lugar] || []).forEach((x, i) => l.push(['c', i]));
    (td[lugar] || []).forEach((x, i) => l.push(['p', i]));
    const nv = (pz.temaNovia || {})[id]; if (nv && (familia(id) ? lugar === 'telefono' : s.gente[id] && s.gente[id].novia)) nv.forEach((x, i) => l.push(['n', i]));
    return l;
  }
  const temaDe = (id, lugar, x) => { const pz = PL().piezas; return x[0] === 'c' ? pz.tema[lugar][x[1]] : x[0] === 'p' ? pz.temaDe[id][lugar][x[1]] : x[0] === 'a' ? pz.temaAct[x[1]][x[2]] : pz.temaNovia[id][x[1]]; };
  // (parte 9) act: lo que acaban de hacer; si tiene temas propios, el primero es sobre eso
  function armar(s, id, donde, act) {
    const g = s.gente[id], tono = persona(id).tonos[0], pz = PL().piezas, td = (pz.temaDe || {})[id] || {};
    const lugar = donde || (pz.tema[s.lugar] || td[s.lugar] ? s.lugar : 'cafe'), sal = (pz.saludoDe || {})[id] || pz.saludo[tono];
    // los temas recientes con ella no vuelven mientras haya otros
    const todos = pozo(s, id, lugar), rec = g.recientes || (g.recientes = []), clave = x => lugar + ':' + x.join(':');
    // primero los que no ha platicado últimamente; si no alcanzan (mamá tiene pocos), los más viejos de los recientes
    const frescos = todos.filter(x => !rec.includes(clave(x))), temas = [];
    while (temas.length < 3 && frescos.length) temas.push(frescos.splice(uno(s, frescos.length), 1)[0]);
    const viejos = todos.filter(x => !temas.includes(x)).sort((a, b) => rec.indexOf(clave(a)) - rec.indexOf(clave(b)));
    while (temas.length < 3 && viejos.length) temas.push(viejos.shift());
    const ta = act && (pz.temaAct || {})[act];
    if (ta && ta.length) { const ks = ta.map((x, i) => ['a', act, i]), f = ks.filter(x => !rec.includes(clave(x))); temas.unshift(f.length ? f[uno(s, f.length)] : ks.sort((a, b) => rec.indexOf(clave(a)) - rec.indexOf(clave(b)))[0]); temas.splice(3); }
    for (const k of temas.map(clave)) { const i = rec.indexOf(k); if (i >= 0) rec.splice(i, 1); }
    rec.push(...temas.map(clave)); if (rec.length > E().recientes) rec.splice(0, rec.length - E().recientes);
    const br = g.bromas.length && BB.L.azar(s) < .5 ? g.bromas[uno(s, g.bromas.length)].k : null;
    const a = { lugar, temas, saludo: uno(s, sal.length), recuerdo: br ? [uno(s, pz.recuerdo[tono].length), br] : null };
    if (coquetea(s, id) && pz.coqueta) { const c = []; while (c.length < Math.min(temas.length, pz.coqueta.length)) { const k = uno(s, pz.coqueta.length); if (!c.includes(k)) c.push(k); } a.coqueta = c; }
    if (lugar !== 'telefono' && g.nuevo && pz.nuevo && pz.nuevo[g.nuevo]) { a.nuevo = [g.nuevo, uno(s, pz.nuevo[g.nuevo].length)]; g.nuevo = null; } return a;
  }
  // la 4.ª respuesta coqueta: con una que se puede enamorar y está libre (o con quien sale / su novia), nunca a escondidas de su novia
  function coquetea(s, id) {
    const PA = BB.PAREJA, g = s.gente[id]; if (!PA || !g || !PA.es(id)) return false;
    if (PA.enCita(s, id)) return true; const nv = PA.novia(s); return !nv && PA.libre(s, id);
  }
  // la plática que toca: conocerse, la escrita del nivel nuevo, o una de diario
  function platica(s, id, o = {}) {
    const g = s.gente[id], r = rango(g.nivel), E2 = PL().escritas;
    let clave = null;
    if (o.conocer && E2[id + '.conocer']) clave = id + '.conocer';
    else if (o.clave && E2[o.clave]) clave = o.clave; // una especial (la visita de mamá, un evento, un cumpleaños)
    else if (g.toca && E2[g.toca]) { clave = g.toca; g.toca = null; } // lo que quedó pendiente (celos, aniversario…)
    else if (r > g.nivelVisto && E2[id + '.nivel' + r]) clave = id + '.nivel' + r;
    s.platica = clave ? { id, clave, paso: 0 } : { id, clave: null, paso: 0, armada: armar(s, id, null, o.act) };
    return s.platica;
  }
  const pasos = p => p.clave ? PL().escritas[p.clave].pasos.length : 3 + (p.armada && p.armada.nuevo ? 1 : 0);
  // lo que se ve ahora: lo que dice ella y las respuestas, en el idioma de hoy
  function texto(s, lengua) {
    const p = s.platica; if (!p) return null; const l = idioma(lengua);
    if (p.clave) { const x = PL().escritas[p.clave].pasos[p.paso]; return { quien: p.id, dice: x.dice[l], opciones: x.opciones.map(o => ({ tono: o.tono, texto: o[l] })) }; }
    const a = p.armada, pz = PL().piezas, tono = persona(p.id).tonos[0], ex = a.nuevo ? 1 : 0;
    const hola = () => a.recuerdo ? pz.recuerdo[tono][a.recuerdo[0]][l].replace('{broma}', PL().bromas[a.recuerdo[1]][l]) : ((pz.saludoDe || {})[p.id] || pz.saludo[tono])[a.saludo][l];
    // si se cambió algo, lo primero es «¿viste?» y ella opina
    // con su novia, ella opina: me encanta / me gustaba más antes / te ves bien con todo
    if (ex && p.paso === 0) { const nv = BB.PAREJA && BB.PAREJA.novia(s) === p.id; return { quien: p.id, dice: hola() + ' ' + pz.nuevo[a.nuevo[0]][a.nuevo[1]][l], opciones: TONOS.map((t, i) => ({ tono: t, texto: nv ? BB.PAREJA.OPINA.map(k => pz.pareja.nuevo.op[k][l])[i] : pz.nuevoOp[t][l] })) }; }
    const ref = a.temas[p.paso - ex], tema = Array.isArray(ref) ? temaDe(p.id, a.lugar, ref) : (a.de ? pz.temaDe[a.de] : pz.tema)[a.lugar][ref]; // (las de antes guardaban solo el número)
    let dice = tema.dice[l];
    if (p.paso === 0 && a.lugar !== 'telefono') dice = hola() + ' ' + dice;
    const op = TONOS.map(t => ({ tono: t, texto: tema.op[t][l] })), c = a.coqueta && a.coqueta[p.paso - ex];
    if (c !== undefined && c !== null && pz.coqueta[c]) op.push({ tono: 'coqueta', texto: pz.coqueta[c][l] });
    return { quien: p.id, dice, opciones: op };
  }
  // ella responde: nunca baja la amistad; su tono favorito sube un poquito más; algunas dejan una broma interna
  function responde(s, i, lengua) {
    const p = s.platica; if (!p) return { ok: false, error: 'e_nada' };
    const l = idioma(lengua), id = p.id, quien = persona(id), n = pasos(p);
    let opcion, tono, contesta, broma = null;
    if (p.clave) { opcion = PL().escritas[p.clave].pasos[p.paso].opciones[i]; if (!opcion) return { ok: false, error: 'e_nada' }; tono = opcion.tono; contesta = opcion.responde[l]; broma = opcion.broma || null; }
    else { const ex = p.armada && p.armada.nuevo ? 1 : 0, c = p.armada && p.armada.coqueta && !(ex && p.paso === 0) ? p.armada.coqueta[p.paso - ex] : undefined;
      tono = i === 3 && c !== undefined ? 'coqueta' : TONOS[i]; if (!tono) return { ok: false, error: 'e_nada' }; }
    const coq = tono === 'coqueta', fav = coq || quien.tonos.includes(tono), dijo = p.tel ? ['es', 'en'].map(x => texto(s, x).opciones[i].texto) : null;
    let dos = opcion ? opcion.responde : null;
    let opina = null;
    if (!p.clave && p.paso === 0 && p.armada && p.armada.nuevo && BB.PAREJA && BB.PAREJA.novia(s) === id) { const o = BB.PAREJA.opina(s, id, i); dos = o.dice; opina = o.opina; contesta = dos[l]; }
    else if (coq) { const l2 = (PL().piezas.coquetaDe || {})[id] || PL().piezas.reaccion[quien.tonos[0]].gusta; dos = l2[uno(s, l2.length)]; contesta = dos[l]; }
    else if (!p.clave) { const R = (PL().piezas.reaccionDe || {})[id], lista = (R && R[fav ? 'gusta' : 'otra']) || PL().piezas.reaccion[quien.tonos[0]][fav ? 'gusta' : 'otra']; dos = lista[uno(s, lista.length)]; contesta = dos[l]; }
    const f = p.f || 1; sube(s, id, (E().platica + (fav ? E().tono : 0)) / n * f); if (BB.PAREJA) BB.PAREJA.platico(s, id, n, (coq ? 2 : 1) * f);
    const g = s.gente[id]; if (broma && !g.bromas.some(b => b.k === broma)) g.bromas.push({ k: broma, dia: s.dia });
    p.paso++;
    const fin = p.paso >= n;
    // por teléfono, todo queda escrito en el hilo de la amiga (en los dos idiomas)
    if (p.tel) { BB.L.mensaje(s, id, null, null, { t: { es: dijo[0], en: dijo[1] }, yo: true, leido: true }); BB.L.mensaje(s, id, null, null, { t: { es: dos.es, en: dos.en }, leido: true }); if (!fin) escribe(s); }
    if (fin) { const m = p.clave && p.clave.match(/\.nivel(\d)$/); if (m) g.nivelVisto = Math.max(g.nivelVisto, +m[1]); s.platica = null; }
    return { ok: true, responde: contesta, fin, broma, ...(opina ? { opina } : {}) };
  }

  /* ---------- conocer, invitar y salir ---------- */
  const no = error => ({ ok: false, error });
  // con quién está ahora: la primera que llegó y las que invitó después (hasta 3)
  const con = s => [s.conQuien, ...(s.tambien || [])].filter(Boolean);
  // (novia sin límites) cuántas van en el grupo: su novia no cuenta (siempre va con ella, además de 3 amigas)
  const esNovia = (s, id) => !!(BB.PAREJA && id && BB.PAREJA.novia(s) === id);
  const cuenta = s => con(s).filter(k => !esNovia(s, k)).length;
  // con quién es la cita: su novia o con quien sale, si está en el grupo
  const deCita = s => BB.PAREJA ? con(s).find(k => BB.PAREJA.enCita(s, k)) || null : null;
  const suyasDe = s => s.lugar === 'casa' ? E().pareja.casa : (E().pareja.citas[s.lugar] || []);
  const deAmigas = (s, id, sola) => s.lugar === 'casa' ? (id === 'mama' && sola ? E().familia.casa : E().casa) : (E().actividades[s.lugar] || []);
  // lo que pueden hacer juntas aquí: cosas de amigas; de cita si están solas ella y su novia (o con quien sale);
  // en casa, con mamá de visita; con Ilona, su evento
  function lista(s) {
    const id = s.conQuien; if (!id) return []; const F = BB.FAMILIA;
    if (id === 'mentora') return F && F.eventoAqui(s) ? ['evento'] : [];
    const sola = !(s.tambien || []).length, pid = deCita(s), cita = sola && pid === id;
    // (parte 6) en casa: con mamá sola lo de su visita; a solas con su novia, cita en casa (algunas a su hora); si no, cosas de amigas
    // (novia sin límites) con amigas y su novia (o con quien sale): lo de amigas y también sus citas
    const hora = k => { const h = E().pareja.horas[k]; return !h || (s.hora >= h[0] && s.hora < h[1]); };
    const amigas = deAmigas(s, id, sola), suyas = suyasDe(s), mama = s.lugar === 'casa' && id === 'mama' && sola;
    const l = mama ? amigas : (cita ? suyas : pid ? [...amigas, ...suyas.filter(k => !amigas.includes(k) && !E().pareja.soloJuntas.includes(k))] : amigas).filter(hora); // la siesta y el baño juntas, solo las dos
    // lo especial de hoy (aniversario, sorpresa, excursión) con su novia; pastel si alguien cumple años; en su fiesta, soplar las velas
    const l2 = BB.PAREJA && BB.PAREJA.especial ? BB.PAREJA.especial(s, l, pid) : l;
    return F ? F.extra(s, l2) : l2;
  }
  // lo que dice la amiga ahora, escrito en su hilo
  const escribe = s => BB.L.mensaje(s, s.platica.id, null, null, { t: { es: texto(s, 'es').dice, en: texto(s, 'en').dice }, leido: true });
  // platicar por teléfono: una al día con cada una, siempre de diario, sin mover el reloj
  function platicaTel(s, id) {
    const g = s.gente[id]; if (!g || !g.conocida) return no('e_no_conoce'); if (s.platica) return no('e_platicando');
    if (s.hora >= E().telHasta) return no('e_dormida');
    // el cumpleaños de Ilona: su plática escrita; las demás, de diario
    const k = BB.FAMILIA && BB.FAMILIA.telCumple(s, id);
    g.tel = s.dia; s.platica = k ? { id, clave: k, paso: 0, tel: true } : { id, clave: null, paso: 0, armada: armar(s, id, 'telefono'), tel: true, f: vez(s, id, 'tel') }; escribe(s); return { ok: true };
  }
  // la primera visita del día a un lugar, desde el día 2: a veces está ahí alguien nuevo (una por visita)
  function aparece(s, lugar) {
    const c = E().conocer; if (s.dia < c.desde || s.conQuien) return null;
    const id = amigas().find(k => persona(k).conoce === lugar && s.gente[k] && !s.gente[k].conocida); if (!id || BB.L.azar(s) >= c.prob) return null;
    Object.assign(s.gente[id], { conocida: true, nivel: c.nivel, tope: c.nivel, contacto: s.dia, nivelVisto: 0, extrano: false });
    s.conQuien = id; platica(s, id, { conocer: true }); return id;
  }
  // invitar a una amiga al lugar donde está ella: llega (el reloj no se mueve)
  function invitar(s, id) {
    const g = s.gente[id], EV = BB.ECO;
    if (!g || !g.conocida) return no('e_no_conoce'); if (!invitable(id)) return no('e_no_invita'); 
    // (parte 6) a su casa se invita hasta las 22 h; afuera, mientras los lugares sigan abiertos
    if (s.lugar === 'casa') { if (s.hora >= E().casaHasta && !esNovia(s, id)) return no('e_tarde_casa'); } // (novia sin límites) a su novia, a cualquier hora
    else { if (s.hora >= EV.viaje.cierra) return no('e_cerrado'); if (s.hora + E().salidaHoras > BB.ECO.viaje.cierra) return no('e_tarde'); }
    // invita una por una: la primera es con quien platica; caben hasta 3. Con Ilona en su evento no se invita a nadie
    if (s.conQuien === 'mentora') return no('e_evento'); const ya = con(s); if (ya.includes(id)) return { ok: true };
    // con quien ya salió hoy se despide: la nueva empieza otra salida (sumarla al grupo lo dejaría todo bloqueado)
    if (!ya.length) { s.conQuien = id; s.tambien = []; if (persona(id).tipo === 'amiga' && g.novia && BB.L.azar(s) < E().noviasDe.invitar) pon(s, g.novia, id); if (BB.PAREJA) BB.PAREJA.llegaConmigo(s); return { ok: true }; } if (!esNovia(s, id) && cuenta(s) >= E().grupoMax) return no('e_grupo_lleno');
    s.tambien = [...(s.tambien || []), id]; return { ok: true };
  }
  // hacer algo juntas: mueve el reloj, sube la amistad, queda en el álbum (y la foto en Fotos) y platican
  // ¿ya hicieron esto hoy? Con su novia que vive con ella, cada cosa una vez al día; con las demás, una salida al día
  const vive = (s, id) => !!(BB.PAREJA && BB.PAREJA.vive(s, id));
  // ¿se le puede invitar? (a su novia que vive con ella, siempre; a las demás, si no han salido hoy)
  // (parte 7) se puede invitar a quien quiera las veces que quiera
  const puedeInvitar = (s, id) => !!s.gente[id];
  // (parte 7) se puede repetir todo; la primera vez del día cuenta completo y cada vez que repite, un poco menos (nunca nada)
  function vez(s, id, que) { const g = estado(s, id); if (!g) return 1; const v = g.veces && g.veces.dia === s.dia ? g.veces : (g.veces = { dia: s.dia }); const n = v[que] || 0; v[que] = n + 1; const r = E().repite; return Math.max(r.min, Math.pow(r.base, n)); }
  function yaHizo(s, id, act) { const g = s.gente[id]; return BB.PAREJA && BB.PAREJA.vive(s, id) ? !!(g.hechas && g.hechas[act] === s.dia) : g.salio === s.dia; }
  function salir(s, act) {
    // con quien sale o su novia, las salidas son citas (con sus propias actividades)
    // en grupo son cosas de amigas; las de cita son para ella y su novia (o con quien sale) solas
    const id = s.conQuien, g = id && s.gente[id], otras = s.tambien || [], pid = deCita(s), suyas = suyasDe(s), amigas = deAmigas(s, id, !otras.length);
    // (novia sin límites) es cita a solas con ella, o una de sus citas (o lo especial) aunque haya amigas
    const cita = !!pid && ((!otras.length && pid === id) || ['sorpresa', 'aniversario', 'excursion'].includes(act) || (suyas.includes(act) && !amigas.includes(act))), cid = cita ? pid : null;
    if (!g || !lista(s).includes(act)) return no('e_nada');
    const dura = act === 'excursion' ? E().pareja.excursion.horas : E().salidaHoras, soloElla = con(s).every(k => esNovia(s, k)); // (novia sin límites) en casa con ella, a cualquier hora
    if (s.hora + dura > (s.lugar === 'casa' ? (soloElla ? BB.ECO.dormir.limite : E().casaCierra) : BB.ECO.viaje.cierra)) return no('e_tarde');
    for (const k of [id, ...otras]) if (vive(s, k)) (s.gente[k].hechas = s.gente[k].hechas || {})[act] = s.dia;
    s.hora = Math.round((s.hora + dura) * 4) / 4; const fx = {}; for (const k of [id, ...otras]) fx[k] = vez(s, k, 'salida');
    sube(s, id, E().salida * fx[id]); g.salio = s.dia; g.despues = id !== cid; s.hizoHoy = true;
    for (const k of otras) { const g2 = s.gente[k]; sube(s, k, E().salida * fx[k]); g2.salio = s.dia; g2.despues = k !== cid; }
    BB.L.tiempo(s, dura, BB.ECO.animo.salida * fx[id]); // (ánimo suave) salir la pone contenta; repetir nunca la baja
    BB.L.recuerda(s, act === 'evento' ? 'evento_' + s.lugar : ['pastel', 'fiesta'].includes(act) ? act : 'sal_' + act); const qn = cid || id, resto = con(s).filter(k => k !== qn); s.album[0].quien = qn; if (resto.length) s.album[0].con = resto; BB.L.marca(s, 'salida');
    if (cita && BB.PAREJA.efecto) BB.PAREJA.efecto(s, cid, act);
    // su novia en el grupo: un poquito de cariño; otra candidata en el grupo: celos tiernos (con amigas y mamá, nunca)
    if (cita) BB.PAREJA.salida(s, cid, act, fx[cid]); else if (BB.PAREJA) { const nv = BB.PAREJA.novia(s); if (nv && con(s).includes(nv)) BB.PAREJA.grupo(s, nv, fx[nv] || 1); if (act !== 'fiesta') for (const k of con(s)) BB.PAREJA.celos(s, k); } // su fiesta la arma el juego: ahí no hay celos
    if (act === 'fotoJuntas' || act === 'fotoCita') { const f = BB.L.foto(s); if (f.ok && f.foto) { f.foto.quien = id; con(s).forEach((k, i) => { f.foto['con' + (i ? i + 1 : '')] = vista(s, k); }); } }
    const esp = (BB.FAMILIA && BB.FAMILIA.salio(s, id, act)) || (cita && BB.PAREJA.especialHecho && BB.PAREJA.especialHecho(s, cid, act));
    const quien = esp ? esp.id : cid || id, pl = platica(s, quien, esp && esp.clave ? { clave: esp.clave } : { act }); if (s.platica) s.platica.f = esp ? 1 : fx[quien] || 1; return { ok: true, platica: pl };
  }
  // ella le arma un look (en el probador): se le queda unos días
  function vestir(s, id, capa, pieza) {
    const g = s.gente[id]; if (!g || !g.conocida || !BB.PERSONAS[id]) return no('e_nada');
    const ropa = copia(vista(s, id).ropa);
    if (pieza) { for (const x of BB.CHOCA[capa] || []) delete ropa[x]; ropa[capa] = { id: pieza.id, color: pieza.color }; } else delete ropa[capa];
    g.look = { ropa, hasta: s.dia + E().lookDias }; return { ok: true };
  }

  // invitarla desde su hilo: se revisa todo en una copia; si se puede, ella camina al lugar, la amiga llega y le escribe
  function invitarA(s, id, lugar) {
    const g = s.gente[id]; if (!g || !g.conocida) return no('e_no_conoce'); if (!puedeInvitar(s, id)) return no('e_ya_salio');
    const c = BB.L.copia(s); if (c.lugar !== lugar) { const r = BB.L.ir(c, lugar); if (!r.ok) return r; }
    const r = invitar(c, id); if (!r.ok) return r;
    if (s.lugar !== lugar) BB.L.ir(s, lugar); invitar(s, id);
    const l = PL().piezas.voy[persona(id).tonos[0]], x = l[uno(s, l.length)], T = BB.TEXTOS;
    BB.L.mensaje(s, id, null, null, { t: { es: x.es.replace('{lugar}', T.es['l_' + lugar]), en: x.en.replace('{lugar}', T.en['l_' + lugar]) } });
    return { ok: true };
  }
  /* ---------- chat de grupo ---------- */
  // cada mañana, a veces, una amiga manda algo al grupo (uno por día a lo más); otra a veces reacciona
  const TIPOS = ['chisme', 'chisme', 'foto', 'plan', 'broma'], dos = x => ({ es: x.es, en: x.en });
  function grupoDia(s) {
    const gr = s.grupo || (s.grupo = { pend: null, plan: null }); if (gr.plan && gr.plan.dia < s.dia) gr.plan = null;
    const ya = grupo(s); if (ya.length < 2 || BB.L.azar(s) >= E().grupo.prob) return;
    const pz = PL().piezas.grupo, bromas = ya.flatMap(id => s.gente[id].bromas || []), escoge = l => l[uno(s, l.length)];
    let tipo = TIPOS[uno(s, TIPOS.length)]; if (tipo === 'broma' && !bromas.length) tipo = 'chisme';
    const quien = ya[uno(s, ya.length)], pend = { tipo, quien }; let x;
    if (tipo === 'plan') { const ls = Object.keys(pz.plan); pend.lugar = escoge(ls); x = escoge(pz.plan[pend.lugar]); }
    else if (tipo === 'broma') { const b = PL().bromas[escoge(bromas).k], f = escoge(pz.broma); x = { es: f.es.replace('{broma}', b.es), en: f.en.replace('{broma}', b.en) }; }
    else x = escoge(pz[tipo]);
    BB.L.mensaje(s, 'grupo', null, null, { t: dos(x), quien, ...(tipo === 'foto' ? { foto: true } : {}) });
    if (BB.L.azar(s) < .5) { const otras = ya.filter(k => k !== quien); BB.L.mensaje(s, 'grupo', null, null, { t: dos(escoge(pz.eco)), quien: escoge(otras), eco: true }); }
    gr.pend = pend;
  }
  // ella contesta en el grupo: su línea y la reacción de otra; sube con todas y cuenta como contacto; un plan queda para hoy
  function respondeGrupo(s, i) {
    const gr = s.grupo, p = gr && gr.pend, tono = TONOS[i]; if (!p || !tono) return no('e_nada');
    const ya = grupo(s), otras = ya.filter(k => k !== p.quien), quien = otras.length ? otras[uno(s, otras.length)] : p.quien;
    const q = persona(quien), lista = PL().piezas.reaccion[q.tonos[0]][q.tonos.includes(tono) ? 'gusta' : 'otra'], r = lista[uno(s, lista.length)];
    BB.L.mensaje(s, 'grupo', null, null, { t: dos(PL().piezas.grupo.op[p.tipo][tono]), yo: true, leido: true });
    BB.L.mensaje(s, 'grupo', null, null, { t: dos(r), quien, leido: true });
    for (const id of ya) sube(s, id, E().grupo.gana);
    if (p.tipo === 'plan') { gr.plan = { lugar: p.lugar, dia: s.dia, quien: p.quien }; if (s.lugar === p.lugar && !s.conQuien) llegaPlan(s, s.lugar); }
    gr.pend = null; return { ok: true, responde: r[idioma()] };
  }
  // el plan del grupo: el día del plan, al llegar a ese lugar (una vez) llegan quien lo propuso y la otra más cercana,
  // solo las que no han salido hoy (si una ya salió, llega la otra sola)
  function llegaPlan(s, lugar) {
    const p = s.grupo && s.grupo.plan; if (!p || p.hecho || p.dia !== s.dia || p.lugar !== lugar || s.conQuien) return null;
    const libre = k => s.gente[k] && s.gente[k].conocida && puedeInvitar(s, k);
    const van = [p.quien, ...grupo(s).filter(k => k !== p.quien).sort((a, b) => s.gente[b].nivel - s.gente[a].nivel)].filter(libre);
    p.hecho = true; if (!van.length) return null; s.conQuien = van[0]; s.tambien = van[1] ? [van[1]] : []; return van[0];
  }
  /* ---------- las novias de ellas (parte 5): no son contactos suyos; a veces llegan con su pareja ---------- */
  // ponerla en la escena con su pareja (de); la conoce la primera vez
  function pon(s, id, de) {
    const sal = (PL().piezas.saludoDe || {})[id] || [];
    s.acompana = { id, de, dia: s.dia, lugar: s.lugar, saludo: sal.length ? uno(s, sal.length) : 0 };
    const n = s.novias || (s.novias = {}); if (!n[id]) n[id] = { conocida: s.dia }; return id;
  }
  // quién vino con su pareja, si sigue aquí (con un grupo grande se despide)
  function acompana(s) { const a = s.acompana, c = con(s); return a && a.dia === s.dia && a.lugar === s.lugar && c.includes(a.de) && c.length <= 2 ? a.id : null; }
  const saludo = s => { const id = acompana(s), l = id && (PL().piezas.saludoDe || {})[id]; return l && l.length ? dos(l[s.acompana.saludo] || l[0]) : null; };
  // lo de cada día de ella (sus abrazos de hoy…): una amiga en s.gente; la novia de otra en s.novias
  const estado = (s, id) => s.gente[id] || (persona(id) && persona(id).tipo === 'novia_de' && s.novias && s.novias[id]) || null;
  const aqui = (s, id) => con(s).includes(id) || acompana(s) === id;
  // algunas quedan solteras tal día (sin drama): le cuenta por mensaje y luego lo platican
  function separan(s, auto) {
    for (const [id, d] of Object.entries(E().noviasDe.separan)) {
      // con la app cerrada espera al día en que vuelve (así se lo cuenta y no queda soltera sin explicación)
      const g = s.gente[id]; if (!g || !g.novia || s.dia < d || auto === true) continue; g.novia = null;
      const e = PL().escritas[id + '.soltera']; if (g.conocida && e) { BB.L.mensaje(s, id, null, null, { t: dos(e.pasos[0].dice), soltera: true }); g.toca = id + '.soltera'; }
    }
  }
  /* ---------- cariñitos (parte 5): un abrazo y algo bonito, una vez al día con cada una que está con ella ---------- */
  const PIROPOS = ['look', 'risa', 'forma'];
  function carino(s, id, que, cuanto, deQue) {
    const g = estado(s, id); if (!g || !aqui(s, id)) return { ok: false, error: 'e_nada' };
    const f = vez(s, id, que); g[que] = s.dia;
    if (s.gente[id]) sube(s, id, E()[que] * f); if (BB.PAREJA) BB.PAREJA.quiere(s, id, E().pareja[que] * f);
    const pz = PL().piezas, l = (pz[deQue] || {})[id] || pz.reaccion[persona(id).tonos[0]].gusta; return { ok: true, dice: dos(l[uno(s, l.length)]) };
  }
  const abrazo = (s, id) => carino(s, id, 'abrazo', 0, 'abrazoDe');
  function piropo(s, id, que) {
    if (!PIROPOS.includes(que)) return { ok: false, error: 'e_nada' }; 
    const pz = PL().piezas, l = pz.piropo[que], digo = dos(l[uno(s, l.length)]), r = carino(s, id, 'piropo', 0, 'piropoDe'); return r.ok ? { ...r, digo, que } : r;
  }
  // qué es cada una para ella (bajo su nombre): Tu mamá, Tu novia 💗, Saliendo 💗, o su rango + 💗 si se puede enamorar
  function etiqueta(s, id) {
    const T = BB.I.T, p = persona(id), g = s.gente[id] || {}, PA = BB.PAREJA;
    if (familia(id)) return T('g_et_' + p.tipo);
    if (g.estado === 'novias') return T(g.vive ? 'g_et_vive' : 'g_et_novia'); if (g.estado === 'saliendo') return T('g_et_saliendo');
    const r = T('g_rango_' + rango(g.nivel || 0));
    if (g.novia) return r + T('g_et_tieneNovia');
    return r + (['amiga', 'pareja'].includes(p.tipo) && !(PA && PA.novia(s)) ? T('g_et_libre') : '');
  }
  BB.GENTE = { cuenta, esNovia, vez, puedeInvitar, yaHizo, etiqueta, abrazo, piropo, PIROPOS, coquetea, pon, acompana, saludo, estado, vista, base, nombre, invitable, familia, con, lista, conocidas, grupo, rango, sube, dia, platica, texto, responde, aparece, invitar, salir, vestir, platicaTel, invitarA, respondeGrupo, llegaPlan };
})(typeof globalThis !== 'undefined' ? globalThis : this);
