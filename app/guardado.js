/* Guardado: dos copias en el teléfono (la de ahora y la anterior), exportar e importar, y migraciones entre versiones. */
(function (root) {
  'use strict';
  const BB = root.BB, CLAVE = 'bb_partida', COPIA = 'bb_respaldo';
  const caja = () => { try { return root.localStorage || null; } catch (e) { return null; } };
  // lo de las versiones viejas que ya no existe en el juego
  const FUERA = ['dinero', 'raciones', 'rico', 'energia', 'hambre', 'cuentas', 'deudaVieja', 'desalojos', 'hab', 'rep', 'hechos', 'sabe', 'ofertas', 'ofertasDia', 'bazar', 'paquetes', 'ventas', 'movs', 'movimientos', 'empresaAvisada', 'estadisticas', 'propio', 'ultVence', 'ultimoDesalojo', 'pasoComer'];
  const LUGAR = { casa: 'casa', cafe: 'cafe', salon: 'salon', tienda: 'probador' };
  // cada migración deja la partida lista para la versión siguiente; nunca se borra una
  const MIGRACIONES = {
    // v1: la ropa puesta se guardaba por pieza del catálogo, sin closet con dueño; uñas como color suelto
    1(v) {
      const s = { ...v, closet: [], uid: v.uid || 1, ropa: {} };
      for (const p of v.closet || []) s.closet.push({ uid: s.uid++, id: p.id, color: p.color, estrenada: true, dia: 1 });
      for (const c in v.ropa || {}) { const p = s.closet.find(x => x.id === v.ropa[c].id && x.color === v.ropa[c].color); if (p) s.ropa[c] = p.uid; }
      const u = k => v.unas && v.unas[k] ? { color: v.unas[k], forma: 'squoval', largo: 'corta', acabado: 'brillante', diseno: 'ninguno', dias: 0, rota: false } : null;
      s.unas = { manos: u('manos'), pies: u('pies') }; s.ap = { ...v.ap, manos: s.unas.manos, pies: s.unas.pies };
      s.version = 2; return s;
    },
    // v2: tenía dinero, cuentas, energía y hambre. Se queda todo lo suyo (y lo que venía en camino); lo demás del catálogo ya está abierto
    2(v) {
      const s = { ...v }; for (const k of FUERA) delete s[k];
      s.uid = v.uid || 1;
      s.closet = (v.closet || []).filter(p => BB.CATALOGO[p.id]).map(p => ({ uid: p.uid, id: p.id, color: p.color, estrenada: !!p.estrenada, dia: p.dia || 1 }));
      const casa = v.casa || {}, tengo = (casa.tengo || []).filter(t => BB.MUEBLES[t.id]).map(t => ({ uid: t.uid, id: t.id }));
      for (const p of v.paquetes || []) {
        if (p.tipo === 'ropa' && BB.CATALOGO[p.id]) s.closet.push({ uid: s.uid++, id: p.id, color: p.color, estrenada: false, dia: v.dia || 1 });
        if (p.tipo === 'mueble' && BB.MUEBLES[p.id] && !tengo.some(t => t.id === p.id)) tengo.push({ uid: s.uid++, id: p.id });
      }
      s.casa = { ...casa, tipo: 'estudio', tengo, muebles: { ...(casa.muebles || {}) } }; delete s.casa.deposito;
      s.animo = Math.max(BB.ECO.animo.piso, Math.min(100, Number(v.animo) || 0));
      s.skincare = { racha: 0, sin: 0, hoy: [], ...(v.skincare || {}) }; delete s.skincare.usos;
      s.lugar = LUGAR[v.lugar] || 'casa'; s.usosHoy = {};
      s.fotos = (v.fotos || []).map(f => ({ ...f, lugar: LUGAR[f.lugar] || 'casa', casa: f.casa ? { ...f.casa, tipo: 'estudio' } : f.casa }));
      // solo los mensajes de la mentora y los recordatorios que siguen teniendo sentido
      s.mensajes = (v.mensajes || []).filter(m => ['m_bienvenida', 'm_unas_manos', 'm_unas_pies'].includes(m.llave));
      s.mensajes.unshift({ de: 'sistema', llave: 'm_novedad', datos: {}, dia: v.dia || 1, leido: false });
      // tutorial viejo de 5 pasos → nuevo de 4 (crear, vestirse, decorar, un día)
      s.tutorial = !v.tutorial ? 0 : v.tutorial === 1 ? 2 : v.tutorial >= 5 ? 4 : 3;
      s.version = 3; return s;
    },
  };
  // lo que falte (por venir de una versión anterior) toma su valor de una partida nueva
  function completa(s) {
    const base = BB.L.nueva({}, s.nombre, s.semilla, s.uid);
    const llena = (d, b) => { for (const k in b) if (d[k] === undefined) d[k] = b[k]; else if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && d[k] && typeof d[k] === 'object' && !['ropa', 'mk', 'mkLook', 'muebles', 'pos', 'usosHoy', 'unas'].includes(k)) llena(d[k], b[k]); return d; };
    const sinGente = !s.gente, sinNovia = s.gente ? Object.keys(s.gente).filter(id => s.gente[id] && s.gente[id].novia === undefined) : []; llena(s, base); if (sinGente && BB.GENTE) s.gente = BB.GENTE.base(s);
    // las personas que llegaron después (mamá e Ilona en la parte 4) se agregan como en una partida nueva
    // y a las que ya estaban les llega lo nuevo de cada una (su novia, sus temas recientes, lo de pareja de la parte 5)
    // (una partida de antes de las novias que ya pasó el día en que quedaba soltera: llega soltera, sin contarle de una novia que nunca mencionó)
    else if (BB.GENTE) { const b = BB.GENTE.base(s), sep = BB.ECO.gente.noviasDe.separan; for (const id in b) { if (!s.gente[id]) s.gente[id] = b[id]; else for (const k in b[id]) if (s.gente[id][k] === undefined) s.gente[id][k] = b[id][k]; } for (const id of sinNovia) if (sep[id] && s.dia >= sep[id]) s.gente[id].novia = null; }
    // el grupo de la salida ahora es una lista (antes una sola acompañante)
    for (const m of s.mensajes || []) if (m.de === 'mentora' && /^m_(extrana_|novedad)/.test(m.llave || '')) m.de = 'sistema'; // los avisos del juego no los firma Ilona
    if ('conTambien' in s) { s.tambien = s.conTambien ? [s.conTambien] : []; delete s.conTambien; } if (!Array.isArray(s.tambien)) s.tambien = []; s.ap.manos = s.unas.manos; s.ap.pies = s.unas.pies;
    if (BB.LUCES && !BB.LUCES[s.ap.luces]) s.ap.luces = 'ninguna';   // las luces de fantasía que se quitaron
    s.favoritos = [...new Set((Array.isArray(s.favoritos) ? s.favoritos : []).filter(id => BB.CATALOGO[id]))];
    s.animo = Math.max(BB.ECO.animo.piso, s.animo);
    s.uid = Math.max(s.uid, 1 + Math.max(0, ...[s.closet, s.fotos, s.notas, s.album, s.casa.tengo].flatMap(l => l.map(x => Math.max(x.uid || 0, x.n || 0)))));
    BB.L.misiones(s);
    return s;
  }
  function abrir(txt) {
    let s; try { s = JSON.parse(txt); } catch (e) { return null; }
    if (!s || typeof s !== 'object' || !s.ap || typeof s.dia !== 'number' || !(s.version >= 1) || s.version > BB.L.VERSION) return null;
    try { while (s.version < BB.L.VERSION) s = MIGRACIONES[s.version](s); return completa(s); } catch (e) { return null; }
  }
  const texto = s => JSON.stringify(s);
  let previo = null;
  function guardar(s, ahora) {
    s.ultimaVez = ahora || Date.now(); const c = caja(); if (!c) return false;
    try { const t = texto(s); if (t === previo) return true; const viejo = c.getItem(CLAVE); if (viejo && abrirable(viejo)) c.setItem(COPIA, viejo); c.setItem(CLAVE, t); previo = t; return true; } catch (e) { return false; }
  }
  const abrirable = t => t.length > 50 && t[t.length - 1] === '}';
  function leer() { const c = caja(); if (!c) return null; for (const k of [CLAVE, COPIA]) { let t = null; try { t = c.getItem(k); } catch (e) { /* bloqueado */ } if (t) { const s = abrir(t); if (s) return s; } } return null; }
  function borrar() { const c = caja(); previo = null; if (c) { c.removeItem(CLAVE); c.removeItem(COPIA); } }
  function persistir() { try { if (root.navigator && navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* no hay */ } }
  BB.G = { guardar, leer, borrar, abrir, texto, persistir, MIGRACIONES };
})(typeof globalThis !== 'undefined' ? globalThis : this);
