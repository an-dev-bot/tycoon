/* Reglas del juego, sin pantalla: todo cambia el estado `s` y devuelve { ok, ... } o { ok: false, error: 'llave' }.
   Los textos no viven aquí: los mensajes guardan su llave y sus datos, y la pantalla los escribe en el idioma elegido.
   Todo está abierto desde el primer día: la ropa, los muebles, el pelo, las uñas y el maquillaje son suyos. */
(function (root) {
  'use strict';
  const BB = root.BB, E = BB.ECO;
  const VERSION = 3;
  const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v)), copia = x => JSON.parse(JSON.stringify(x));
  const no = error => ({ ok: false, error });

  /* ---------- estado ---------- */
  function nueva(ap, nombre, semilla, uid) {
    const s = {
      version: VERSION, nombre: nombre || '', semilla: (semilla || Math.floor(Math.random() * 2 ** 31)) >>> 0, uid: uid || 1,
      dia: 1, hora: E.inicio.hora, lugar: 'casa', animo: E.inicio.animo,
      ap: { ...copia(BB.APARIENCIA), ...copia(ap || {}) }, ropa: {}, closet: [], looks: [], favoritos: [], nuevas: [],
      unas: { manos: null, pies: null }, mkLook: {}, skincare: { racha: 0, sin: 0, hoy: [] },
      casa: { tipo: 'estudio', pared: 'gris', piso: 'gastado', paredes: ['gris'], pisos: ['gastado'], muebles: {}, pos: {}, tengo: [], suciedad: 10 },
      mensajes: [], fotos: [], notas: [], album: [], momentos: 0, misiones: { dia: 0, lista: [], nuevas: [] }, usosHoy: {}, hizoHoy: false,
      tutorial: 2, ayudaVista: {}, gente: {}, conQuien: null, tambien: [], platica: null, familia: { visita: null, evento: null, cumple: {}, fiesta: null }, grupo: { pend: null, plan: null },
      ajustes: { idioma: null, tema: 'auto', letra: 1, ausente: 'auto', animacion: true, reducir: null }, ultimaVez: Date.now(),
    };
    s.ap.mk = {}; s.ap.manos = s.ap.pies = null;
    // empieza con su outfit de casa puesto; todo lo demás del catálogo está a un toque
    for (const [id, color] of BB.INICIO_ROPA) { const p = pieza(s, id, color); p.estrenada = true; s.ropa[BB.CATALOGO[id].capa] = p.uid; }
    s.gente = BB.GENTE.base(s);
    mensaje(s, 'mentora', 'm_bienvenida'); misiones(s);
    return s;
  }
  // números al azar propios de la partida: la misma partida da lo mismo
  function azar(s) { let t = s.semilla = (s.semilla + 0x6D2B79F5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  const entero = (s, a, b) => a + Math.floor(azar(s) * (b - a + 1));
  function mensaje(s, de, llave, datos, extra) {
    s.mensajes.unshift({ de, llave, datos: datos || {}, dia: s.dia, leido: false, ...(extra || {}) });
    let n = 0; for (let i = 0; i < s.mensajes.length; i++) if (s.mensajes[i].de === de && ++n > E.mensajesHilo) s.mensajes.splice(i--, 1);
    if (s.mensajes.length > E.mensajesMax) s.mensajes.length = E.mensajesMax;
  }
  // una pieza del clóset: cada prenda en cada color es una pieza (así se sabe qué ya estrenó)
  function pieza(s, id, color) { const p = { uid: s.uid++, id, color: color || BB.CATALOGO[id].colores[0], estrenada: false, dia: s.dia }; s.closet.push(p); return p; }
  const de = (s, uid) => s.closet.find(p => p.uid === uid);

  /* ---------- ánimo, reloj y álbum ---------- */
  function animo(s, d) { s.animo = clamp(s.animo + d, E.animo.piso, E.animo.tope); }
  function reloj(s, h) { s.hora = Math.round((s.hora + h) * 4) / 4; }
  // (ánimo suave) el tiempo la baja poquito; lo que hace la sube, y hacer algo nunca la deja más triste
  function tiempo(s, h, gana) { const d = (gana || 0) - h * E.animo.porHora; animo(s, gana === undefined ? d : Math.max(0, d)); }
  // un número del 0 al 1 que no mueve la suerte del resto del juego
  function mira(s, k) { let t = (s.semilla ^ Math.imul(s.dia, 0x9E3779B1) ^ Math.imul(Math.round(s.hora * 4) + 7 * k + 1, 0x85EBCA6B)) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function suceso(s) {
    const S = E.animo.suceso; if (s.tutorial || s.dia <= 1 || usos(s, 'suceso') || mira(s, 1) >= S.prob) return null;
    const l = Object.keys(S.lista).filter(k => S.lista[k] === '*' || S.lista[k].includes(s.lugar)); if (!l.length) return null;
    const k = l[Math.floor(mira(s, 2) * l.length)]; usa(s, 'suceso'); animo(s, -(S.min + Math.floor(mira(s, 3) * (S.max - S.min + 1)))); return k;
  }
  const cabe = (s, h) => s.hora + h <= E.dormir.limite;
  const usos = (s, k) => s.usosHoy[k] || 0, usa = (s, k) => { s.usosHoy[k] = usos(s, k) + 1; };
  // su cara: solo depende del ánimo (y de madrugada le gana el sueño)
  const humor = s => s.hora >= 24 ? 'cansada' : s.animo < E.animo.triste ? 'triste' : s.animo >= E.animo.contenta ? 'contenta' : 'normal';
  const semana = dia => (dia - 1) % 7;      // 0 = lunes
  const esNoche = s => s.hora >= 19 || s.hora < 6;
  // un momento en su álbum: qué hizo, dónde y cuándo
  function recuerda(s, k) { s.album.unshift({ n: s.uid++, k, lugar: s.lugar, dia: s.dia, hora: s.hora }); if (s.album.length > E.albumMax) s.album.length = E.albumMax; }

  /* ---------- misiones del día ---------- */
  function misiones(s) {
    const M = s.misiones || (s.misiones = { dia: 0, lista: [], nuevas: [] }); if (M.dia === s.dia && M.lista.length) return M;
    const ids = Object.keys(BB.MISIONES), ayer = (M.lista || []).map(m => m.id); let l = ids.filter(i => !ayer.includes(i)); if (l.length < E.misionesDia) l = ids.slice();
    const hoy = []; while (hoy.length < E.misionesDia && l.length) hoy.push({ id: l.splice(Math.floor(azar(s) * l.length), 1)[0], hecha: false });
    M.dia = s.dia; M.lista = hoy; M.nuevas = M.nuevas || []; return M;
  }
  // algo que pasó: si cumple una misión de hoy, se marca, sube el ánimo y suma un momento
  function marca(s, evento) {
    const M = misiones(s), r = [];
    for (const m of M.lista) { const d = BB.MISIONES[m.id]; if (m.hecha || !d || d.evento !== evento || (d.lugar && d.lugar !== s.lugar)) continue; m.hecha = true; s.momentos++; animo(s, E.animo.mision); M.nuevas.push(m.id); r.push(m.id); }
    return r;
  }
  // las misiones recién cumplidas, para avisarlas una vez
  function cumplidas(s) { const M = misiones(s), l = M.nuevas.slice(); M.nuevas = []; return l; }

  /* ---------- lo que hace ---------- */
  function actividad(s, k) {
    const a = E.actividades[k]; if (!a) return no('e_nada'); if (s.lugar !== a.lugar) return no(a.lugar === 'casa' ? 'e_en_casa' : 'e_en_' + a.lugar);
    if (!cabe(s, a.horas)) return no('e_tarde');
    if (k === 'skincare') {
      const turno = s.hora < 14 ? 'manana' : s.hora >= 18 ? 'noche' : null; if (!turno) return no('e_skincare_hora'); if (s.skincare.hoy.includes(turno)) return no('e_ya_hoy');
      s.skincare.hoy.push(turno); if (turno === 'noche') desmaquillar(s);
    }
    if (k === 'limpiar') { if (s.casa.suciedad < 8) return no('e_ya_limpio'); s.casa.suciedad = 0; }
    if (k === 'cocinar') s.casa.suciedad = clamp(s.casa.suciedad + 1.5);
    const n = usos(s, k); usa(s, k); reloj(s, a.horas); tiempo(s, a.horas, Math.round(a.animo / (1 + n))); s.hizoHoy = true;
    if (!n && a.lugar !== 'casa') recuerda(s, k);
    marca(s, k);
    return { ok: true, horas: a.horas };
  }
  // ir a un lugar: el camino, y si es la primera vez del día, un ratito ahí que sube el ánimo y queda en el álbum
  function ir(s, lugar) {
    if (lugar === s.lugar) return no('e_ya_ahi'); const v = E.visitas[lugar]; if (lugar !== 'casa' && !v) return no('e_nada');
    if (lugar !== 'casa' && s.hora >= E.viaje.cierra) return no('e_cerrado');
    const nueva = lugar !== 'casa' && !usos(s, 'v_' + lugar), h = E.viaje.horas + (nueva ? v.horas : 0);
    if (lugar !== 'casa' && !cabe(s, h)) return no('e_tarde');
    if (s.lugar === 'probador') devuelve(s);
    reloj(s, h); s.lugar = lugar; s.conQuien = null; s.tambien = []; s.platica = null; s.mano = null;
    tiempo(s, E.viaje.horas); if (nueva) { usa(s, 'v_' + lugar); tiempo(s, v.horas, v.animo); recuerda(s, 'visita'); s.hizoHoy = true; s.pasoCiudad = true; marca(s, 'visita'); }
    // quién la espera: primero lo especial (Ilona), luego el plan del grupo y, si no hay nadie, a veces alguien nuevo
    if (BB.FAMILIA) BB.FAMILIA.llega(s, lugar); if (BB.PAREJA) BB.PAREJA.llegaSorpresa(s); BB.GENTE.llegaPlan(s, lugar); if (nueva) BB.GENTE.aparece(s, lugar); if (BB.PAREJA) { BB.PAREJA.llegaConmigo(s); BB.PAREJA.llegaSorpresa(s); } // (parte 6) su novia que vive con ella va con ella
    const su = suceso(s); return { ok: true, horas: h, nueva, ...(su ? { suceso: su } : {}) };
  }
  // dormir: se puede a cualquier hora en su casa, y termina el día
  function dormir(s) {
    if (s.lugar !== 'casa') return no('e_en_casa');
    const PA = BB.PAREJA, nv = PA && PA.novia(s), juntas = nv && (PA.vive(s) || BB.GENTE.con(s).includes(nv)) ? nv : null; // (novia sin límites) duermen juntas
    const tarde = s.hora > E.dormir.tarde; s.conQuien = null; s.tambien = []; s.acompana = null; s.platica = null; cierraDia(s, false); // sus invitadas se van a sus casas
    s.hora = tarde ? E.dormir.despiertaTarde : E.dormir.despierta; if (BB.PAREJA) BB.PAREJA.llegaConmigo(s); // despiertan juntas
    if (juntas && PA.durmieron) PA.durmieron(s, juntas); return { ok: true, ...(juntas ? { juntas } : {}) };
  }
  function desmaquillar(s) { s.ap.mk = {}; }
  const bonito = s => { let t = 0; for (const l in s.casa.muebles) if (s.casa.muebles[l]) t += BB.MUEBLES[s.casa.muebles[l]].bonito; return t + (s.casa.pared !== 'gris' ? 2 : 0) + (s.casa.piso !== 'gastado' ? 3 : 0); };
  function cierraDia(s, auto) {
    desmaquillar(s);
    const k = s.skincare;
    if (!auto) { if (k.hoy.length === 2) { k.racha++; k.sin = 0; } else if (k.hoy.length === 0) { k.sin++; k.racha = 0; } else { k.racha = Math.max(0, k.racha - 1); } }
    k.hoy = []; s.ap.granitos = k.sin >= E.skincareGranitos; s.ap.glowPiel = k.racha >= E.skincareGlow;
    if (!auto) for (const z of ['manos', 'pies']) if (s.unas[z]) { s.unas[z].dias++; if (s.unas[z].dias >= E.unasDias && !s.unas[z].rota) { s.unas[z].rota = true; mensaje(s, 'sistema', 'm_unas_' + z); } s.ap[z] = s.unas[z]; }
    if (!auto) s.casa.suciedad = clamp(s.casa.suciedad + E.suciedadDia);
    // un día sin hacer nada la baja poquito (nunca del piso); un día con algo y una casa bonita la sube un poquito
    if (!auto) animo(s, s.hizoHoy ? Math.min(3, bonito(s) / 12) : E.animo.diaSinNada);
    s.dia++; s.usosHoy = {}; s.hizoHoy = false; misiones(s);
    if (semana(s.dia) === 0 && (BB.COLECCIONES || []).length) mensaje(s, 'sistema', 'm_ropa_semana'); // (parte 17) el lunes llega ropa nueva al probador
    BB.GENTE.dia(s, auto);
  }

  /* ---------- ropa ---------- */
  function ponerse(s, uid) {
    const p = de(s, uid); if (!p) return no('e_nada'); const c = BB.CATALOGO[p.id].capa;
    for (const x of BB.CHOCA[c] || []) delete s.ropa[x];
    s.ropa[c] = uid; s.pasoRopa = true; let estreno = false;
    if (!p.estrenada) { p.estrenada = true; estreno = true; animo(s, E.animo.estreno); marca(s, 'estreno'); }
    return { ok: true, estreno, pieza: p };
  }
  // poner: cualquier prenda del catálogo, en el color que quiera, gratis y al instante
  function poner(s, id, color) {
    const d = BB.CATALOGO[id]; if (!d) return no('e_nada');
    if (!d.colores.includes(color) && !s.closet.some(p => p.id === id && p.color === color)) color = (s.closet.find(p => p.id === id) || {}).color || d.colores[0];
    const p = s.closet.find(x => x.id === id && x.color === color) || pieza(s, id, color);
    return ponerse(s, p.uid);
  }
  // atuendo al azar: vestido o arriba y abajo, zapatos, y a veces encima, piernas, bolsa, joyas, accesorios; y peinado.
  // Lo que sale cuenta como ya estrenado, pero sin el ánimo de estrenar (si no, picarle mucho daría ánimo gratis).
  const AZAR_CAPAS = [['encima', .45], ['calcetas', .2], ['medias', .15], ['bolsa', .6], ['orejas', .6], ['cuello', .5], ['munecas', .35], ['manos', .3], ['pelo', .3], ['lentes', .15], ['gorro', .12], ['bufanda', .1], ['cintura', .1]];
  function atuendoAzar(s) {
    const C = BB.CATALOGO, uno = l => l[Math.floor(azar(s) * l.length)];
    const de = capa => Object.keys(C).filter(id => C[id].capa === capa && C[id].cat !== 'pijama' && suya(s, id));
    const capas = (azar(s) < .4 ? ['vestido'] : ['base', 'abajo']).concat('pies', AZAR_CAPAS.filter(([c, p]) => azar(s) < p).map(x => x[0]));
    if (capas.includes('calcetas') && capas.includes('medias')) capas.splice(capas.indexOf('medias'), 1);
    s.ropa = {};
    for (const c of capas) { const l = de(c); if (!l.length) continue; const id = uno(l), color = uno(C[id].colores); const p = s.closet.find(x => x.id === id && x.color === color) || pieza(s, id, color); p.estrenada = true; s.ropa[c] = p.uid; }
    s.ap.pelo = uno(Object.keys(BB.PEINADOS)); s.ap.colorPelo = uno(Object.keys(BB.PELOS_COLOR)); s.ap.luces = azar(s) < .4 ? 'ninguna' : uno(Object.keys(BB.LUCES).filter(k => k !== 'ninguna')); s.pasoRopa = true; marca(s, 'pelo');
    // uñas al azar: color, forma, largo, acabado y diseño (manos y pies iguales)
    const op = D => Object.keys(D || {}), cu = op(BB.UNAS_COLOR).filter(c => c !== 'natural');
    if (cu.length) { const u = { color: uno(cu), forma: uno(op(BB.UNAS_FORMA)), largo: uno(op(BB.UNAS_LARGO)), acabado: uno(op(BB.UNAS_ACABADO)), diseno: uno(op(BB.UNAS_DISENO)) }; for (const z of ['manos', 'pies']) { s.unas[z] = { ...u, dias: 0, rota: false }; s.ap[z] = s.unas[z]; } marca(s, 'unas'); }
    return { ok: true };
  }
  function quitarse(s, capa) { if (!s.ropa[capa]) return no('e_nada'); delete s.ropa[capa]; s.pasoRopa = true; return { ok: true }; }
  // favoritos: marcar o desmarcar una prenda para encontrarla rápido en la lista
  function favorito(s, id) { if (!BB.CATALOGO[id]) return no('e_nada'); const i = s.favoritos.indexOf(id); if (i < 0) s.favoritos.push(id); else s.favoritos.splice(i, 1); return { ok: true, fav: i < 0 }; }
  /* ---------- ropa nueva de cada semana (parte 17) ----------
     Todo el catálogo es suyo desde el primer día; solo las piezas de las colecciones de la semana (semana: 1) llegan al
     probador cada lunes: ahí se las prueba y se lleva las que quiera a su clóset. Lo que solo se probó se queda ahí al irse. */
  const esNueva = id => !!(BB.CATALOGO[id] && BB.CATALOGO[id].semana);
  const suya = (s, id) => !esNueva(id) || (s.nuevas || []).includes(id);
  const coleccion = s => { const l = BB.COLECCIONES || []; return l.length ? l[Math.floor((s.dia - 1) / 7) % l.length] : null; };
  function novedades(s) { const c = coleccion(s); return c && { id: c.id, nombre: c.nombre, en: c.en, todas: c.piezas.slice(), piezas: c.piezas.filter(id => !suya(s, id)), dias: 7 - semana(s.dia) }; }
  function probar(s, id, color) {
    if (s.lugar !== 'probador') return no('e_en_probador'); const c = coleccion(s); if (!c || !c.piezas.includes(id)) return no('e_nada');
    const d = BB.CATALOGO[id]; if (!d.colores.includes(color)) color = d.colores[0];
    const p = s.closet.find(x => x.id === id && x.color === color) || pieza(s, id, color); p.estrenada = true; ponerse(s, p.uid);
    if (d.capa === 'base') delete s.ropa.encima;   // una blusa nueva no se ve debajo del suéter: se lo quita para probársela
    // con una amiga (o su novia): ella le dice qué le parece
    const am = [s.conQuien, ...(s.tambien || [])].find(q => q && q !== 'mentora'), fr = Object.keys(BB.TEXTOS.es).filter(k => /^nov_opina_\d+$/.test(k));
    return { ok: true, ...(am && fr.length ? { opina: am, frase: fr[Math.floor(azar(s) * fr.length)] } : {}) };
  }
  function llevar(s, id) {
    if (s.lugar !== 'probador') return no('e_en_probador'); const c = coleccion(s); if (!c || !c.piezas.includes(id)) return no('e_nada'); if (suya(s, id)) return no('e_ya_tienes');
    s.nuevas.push(id); if (!s.closet.some(p => p.id === id)) pieza(s, id).estrenada = true; animo(s, E.animo.novedad); s.hizoHoy = true; marca(s, 'novedad');
    return { ok: true };
  }
  // al irse del probador: lo que no se llevó regresa al perchero
  function devuelve(s) { for (const c in s.ropa) { const p = de(s, s.ropa[c]); if (p && !suya(s, p.id)) delete s.ropa[c]; } s.closet = s.closet.filter(p => suya(s, p.id)); }
  const puesta = (s, id) => { const c = BB.CATALOGO[id] && BB.CATALOGO[id].capa, p = c && de(s, s.ropa[c]); return p && p.id === id ? p : null; };
  // el look guarda la ropa y el peinado
  function guardaLook(s, nombre, i) { const disU = u => u ? { color: u.color, forma: u.forma, largo: u.largo, acabado: u.acabado, diseno: u.diseno } : null, look = { nombre, ropa: { ...s.ropa }, pelo: s.ap.pelo, colorPelo: s.ap.colorPelo, luces: s.ap.luces, unas: { manos: disU(s.unas.manos), pies: disU(s.unas.pies) } }; if (i !== undefined && s.looks[i]) s.looks[i] = look; else { if (s.looks.length >= E.looksMax) return no('e_looks'); s.looks.push(look); } marca(s, 'look'); return { ok: true }; }
  function poneLook(s, i) { const l = s.looks[i]; if (!l) return no('e_nada'); const r = {}; for (const c in l.ropa) if (de(s, l.ropa[c])) r[c] = l.ropa[c]; s.ropa = r; for (const c in r) de(s, r[c]).estrenada = true; s.pasoRopa = true; if (l.pelo && BB.PEINADOS[l.pelo] && s.ap.pelo !== l.pelo) { s.ap.pelo = l.pelo; marca(s, 'pelo'); }
    // también el color de pelo, las luces y las uñas (los looks viejos no las traen y no las cambian)
    for (const k of ['colorPelo', 'luces']) if (l[k] && datosPelo(k)[l[k]] && s.ap[k] !== l[k]) { s.ap[k] = l[k]; marca(s, 'pelo'); }
    if (l.unas) for (const z of ['manos', 'pies']) { const u = l.unas[z]; if (u === null) { s.unas[z] = null; s.ap[z] = null; } else if (u && BB.UNAS_COLOR[u.color]) { const v = s.unas[z], igual = v && ['color', 'forma', 'largo', 'acabado', 'diseno'].every(k => v[k] === u[k]); if (!igual) unas(s, [z], u); } }
    return { ok: true }; }
  // lo que entienden los dibujos
  function vista(s) { const ropa = {}; for (const c in s.ropa) { const p = de(s, s.ropa[c]); if (p) ropa[c] = { id: p.id, color: p.color }; } return { ...s.ap, ropa, animo: humor(s) }; }

  /* ---------- casa ---------- */
  // poner o guardar un mueble: todos están disponibles; la primera vez que pone uno, le da gusto
  function ponerMueble(s, id) {
    const m = BB.MUEBLES[id]; if (!m) return no('e_nada');
    const quita = s.casa.muebles[m.lugar] === id; s.casa.muebles[m.lugar] = quita ? null : id; let estreno = false;
    if (!quita) { if (!s.casa.tengo.some(t => t.id === id)) { s.casa.tengo.push({ uid: s.uid++, id }); animo(s, E.animo.mueble); estreno = true; } s.pasoDeco = true; marca(s, 'rincon'); }
    return { ok: true, puesto: !quita, estreno };
  }
  // acomodar: cuánto se movió de su lugar (no gasta tiempo)
  function acomodar(s, k, x, y) {
    const a = BB.ACOMODO[k]; if (!a) return no('e_nada');
    const p = [clamp(Math.round(x), a.x[0], a.x[1]), clamp(Math.round(y), a.y[0], a.y[1])], pos = { ...s.casa.pos }; if (p[0] || p[1]) pos[k] = p; else delete pos[k];
    s.casa.pos = pos; s.pasoDeco = true; marca(s, 'rincon'); return { ok: true, pos: p };
  }
  const PINTA = { pared: ['PAREDES', 'paredes'], piso: ['PISOS', 'pisos'], ventana: ['VENTANAS', 'ventanas'], fachada: ['FACHADAS', 'fachadas'], ambiente: ['AMBIENTES', 'ambientes'] };
  function pintar(s, que, id) {
    const q = PINTA[que], d = q && BB[q[0]] && BB[q[0]][id]; if (!d) return no('e_nada');
    const lista = s.casa[q[1]] || (s.casa[q[1]] = []);
    if (!lista.includes(id)) { lista.push(id); animo(s, E.animo.pintar); }
    s.casa[que] = id; s.pasoDeco = true; marca(s, 'rincon'); return { ok: true };
  }

  // estilo de cuarto: quita lo que había en ese cuarto y en el techo (se queda guardado), pone lo del estilo en su lugar de siempre y pinta
  function estilo(s, id) {
    const e = BB.ESTILOS && BB.ESTILOS[id]; if (!e) return no('e_nada');
    const M = BB.MUEBLES, c = s.casa, lug = new Set(Object.keys(M).filter(k => [e.vista, 'todas'].includes(M[k].vista)).map(k => M[k].lugar)); let nuevo = false;
    for (const l of lug) if (!e.muebles[l]) c.muebles[l] = null;
    const pos = { ...c.pos };
    for (const l in e.muebles) { const m = e.muebles[l]; if (!M[m]) continue; c.muebles[l] = m; delete pos[l]; if (!c.tengo.some(t => t.id === m)) { c.tengo.push({ uid: s.uid++, id: m }); nuevo = true; } }
    c.pos = pos; for (const q of ['pared', 'piso', 'ventana']) if (e[q]) pintar(s, q, e[q]);
    if (nuevo) animo(s, E.animo.mueble); s.pasoDeco = true; marca(s, 'rincon'); return { ok: true, vista: e.vista };
  }

  /* ---------- belleza: todo gratis, al instante y cuantas veces quiera ---------- */
  function cara(s, k, v) { if (['pelo', 'colorPelo', 'luces', 'mk', 'manos', 'pies'].includes(k)) return no('e_nada'); if (k === 'prop') s.ap.prop = { ...s.ap.prop, ...v }; else s.ap[k] = v; return { ok: true }; }
  const datosPelo = k => ({ pelo: BB.PEINADOS, colorPelo: BB.PELOS_COLOR, luces: BB.LUCES })[k];
  function pelo(s, k, v) { const D = datosPelo(k); if (!D || !D[v]) return no('e_nada'); if (s.ap[k] !== v) { s.ap[k] = v; marca(s, 'pelo'); } return { ok: true }; }
  function unas(s, zonas, u) {
    for (const z of zonas) { s.unas[z] = { color: u.color, forma: u.forma, largo: u.largo, acabado: u.acabado, diseno: u.diseno, dias: 0, rota: false }; s.ap[z] = s.unas[z]; }
    marca(s, 'unas'); return { ok: true };
  }
  function quitarUnas(s, z) { if (!s.unas[z]) return no('e_nada'); s.unas[z] = null; s.ap[z] = null; return { ok: true }; }
  // maquillaje: se pone y se quita con un toque; en la noche se lo quita sola
  function ponerMk(s, k, v) {
    if (k === 'acabado') { s.ap.mk = { ...s.ap.mk, acabado: v }; return { ok: true }; }
    const m = { ...s.ap.mk }, val = k === 'brillo' || k === 'glow' || BB.MK_EXTRAS[k] ? true : v;
    if (m[k] === val) delete m[k]; else { m[k] = val; marca(s, 'mk'); } if (k === 'labios' && m.labios && !m.acabado) m.acabado = 'gloss';
    s.ap.mk = m; return { ok: true };
  }
  function lookMk(s, id) { const lk = BB.MK_LOOKS[id]; if (!lk) return no('e_nada'); s.ap.mk = { ...lk.mk }; marca(s, 'mk'); return { ok: true }; }
  function guardaMk(s) { s.mkLook = { ...s.ap.mk }; return { ok: true }; }
  function poneMkLook(s) { s.ap.mk = { ...s.mkLook }; if (Object.keys(s.mkLook).length) marca(s, 'mk'); return { ok: true }; }

  /* ---------- fotos y notas ---------- */
  function foto(s) {
    const f = { n: s.uid++, dia: s.dia, hora: s.hora, lugar: s.lugar, noche: esNoche(s), vista: vista(s), casa: { tipo: s.casa.tipo, pared: s.casa.pared, piso: s.casa.piso, ventana: s.casa.ventana, muebles: { ...s.casa.muebles }, pos: copia(s.casa.pos || {}) } };
    s.fotos.unshift(f); if (s.fotos.length > E.fotosMax) s.fotos.length = E.fotosMax; if (!usos(s, 'foto')) { usa(s, 'foto'); animo(s, E.animo.foto); } marca(s, 'foto'); return { ok: true, foto: f };
  }
  function borraFoto(s, n) { s.fotos = s.fotos.filter(f => f.n !== n); return { ok: true }; }
  function nota(s, texto, n) { const x = s.notas.find(q => q.n === n); if (x) x.texto = texto; else { s.notas.unshift({ n: s.uid++, dia: s.dia, texto }); if (!usos(s, 'nota')) { usa(s, 'nota'); animo(s, E.animo.nota); } marca(s, 'nota'); } return { ok: true }; }

  /* ---------- con la app cerrada: pasan los días en calma y nada malo ---------- */
  function ausente(s, ahora) {
    const horas = (ahora - s.ultimaVez) / 3600000, dias = Math.max(0, Math.min(E.ausente.maxDias, Math.floor(horas / E.ausente.horasPorDia)));
    s.ultimaVez = ahora; if (s.ajustes.ausente !== 'auto' || dias < 1) return { dias: 0 };
    s.lugar = 'casa'; for (let d = 0; d < dias; d++) cierraDia(s, d === dias - 1 ? 'llega' : true); // el último es el día al que vuelve
    s.hora = E.dormir.despierta; if (BB.PAREJA) BB.PAREJA.llegaConmigo(s); // su novia que vive con ella, ahí está
    const frase = 'm_extrana_' + entero(s, 1, E.ausente.frases); mensaje(s, 'sistema', frase); // un aviso del juego, no lo firma Ilona
    return { dias, frase, misiones: misiones(s).lista.length };
  }

  /* ---------- tutorial: 1 crearla, 2 vestirla, 3 decorar, 4 vivir un día ---------- */
  const PASOS = { 2: s => !!s.pasoRopa, 3: s => !!s.pasoDeco, 4: s => s.dia >= 2 }, ULTIMO = 4;
  function avanzaTutorial(s) { let n = 0; while (s.tutorial && s.tutorial <= ULTIMO && PASOS[s.tutorial](s)) { s.tutorial++; n++; mensaje(s, 'mentora', 'm_tuto_' + s.tutorial); } if (s.tutorial > ULTIMO) s.tutorial = 0; return n; }

  BB.L = { VERSION, PASOS: ULTIMO, nueva, copia, azar, mensaje, pieza, de, animo, tiempo, actividad, ir, dormir, cierraDia, misiones, marca, cumplidas, ponerse, poner, atuendoAzar, quitarse, puesta, favorito, guardaLook, poneLook, vista, humor, ponerMueble, acomodar, pintar, estilo, bonito, cara, pelo, unas, quitarUnas, ponerMk, lookMk, guardaMk, poneMkLook, foto, borraFoto, nota, ausente, avanzaTutorial, recuerda, semana, esNoche, usos, cabe, suya, novedades, probar, llevar, devuelve };
})(typeof globalThis !== 'undefined' ? globalThis : this);
