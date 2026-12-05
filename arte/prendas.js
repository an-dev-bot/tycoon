/* Dibujos de la ropa. Cada función recibe las medidas del cuerpo (G), el color y los detalles del artículo (q) y
   dibuja la prenda una sola vez para todos los cuerpos. Devuelve sus partes: atras, cuerpo, mangas, frente.
   `cubre` dice qué zonas tapa (filas del torso, de las piernas, y hasta dónde del brazo): lo revisan las pruebas. */
(function (root) {
  'use strict';
  const BB = root.BB, { col, mix, acl, lum, borde, trama } = BB, E = BB.ELLA, { capa, rampa, volumen, acabar, manga, resorte, ex, pieI, pieD } = E.util;
  const { W, SUELO, PRENDAS } = E, r = Math.round, ORO = col('#e9bd62'), PERLA = col('#fffaf2');
  const entre = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));

  /* ---------- estampados y tejidos ---------- */
  const TEJIDOS = {
    rayas(t, p, q, z) { const c = rampa(q.c2 || '#6b5f86'); for (let y = z.y0 + 6; y < z.y1 - 1; y += q.paso || 5) { t.hl(0, W, y, c.b); if (q.gruesa) t.hl(0, W, y + 1, c.b); } },
    canale(t, p, q, z) { for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x += 3) t.px(x, y, p.s); },
    trenzas(t, p, q, z) { for (const dx of [-5, 0, 5]) for (let y = z.y0 + 5; y < z.y1 - 2; y++) { const x = r(z.cen(y) + dx), k = [0, 1, 0, -1][y & 3]; t.px(x + k, y, p.l); t.px(x - k, y, p.d); } },
    grecas(t, p, q, z) { const c = col(q.c2 || '#b8505a'), y = z.y0 + 8; for (let x = 0; x < W; x++) { t.px(x, y + [0, 1, 2, 1][x & 3], c); t.px(x, y + 6 + [2, 1, 0, 1][x & 3], c); if ((x & 3) === 0) { t.px(x, y + 4, c); t.px(x + 1, y + 4, c); } if (x % 6 === 2) { t.px(x, y + 13, c); t.px(x, y + 18, c); } } t.hl(0, W, y - 2, p.s); },
    cuadros(t, p, q, z) { const c = mix(p.b, q.c2 || '#b8505a', .62), c3 = col(q.c3 || '#fff6ea'); for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) { const a = x % 8 < 2, b = y % 8 < 2; if (a && b) t.px(x, y, mix(c, '#3d2a45', .25)); else if (a || b) { if ((x + y) & 1 || a && b) t.px(x, y, c); } else if (x % 8 === 5 || y % 8 === 5) t.px(x, y, mix(p.b, c3, .4)); } },
    vichy(t, p, q, z) { const c = mix(p.b, '#ffffff', .75); for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) { const a = (x >> 1) & 1, b = (y >> 1) & 1; if (a && b) t.px(x, y, c); else if (a || b) t.px(x, y, mix(p.b, c, .5)); } },
    floral(t, p, q, z) { const c = col(q.c2 || '#f58fb0'); for (let y = z.y0 + 3, f = 0; y < z.y1 - 1; y += 5, f++) for (let x = (f & 1) * 4 + 1; x < W; x += 8) { t.px(x, y, c); t.px(x - 1, y, acl(c, .4)); t.px(x + 1, y, acl(c, .4)); t.px(x, y - 1, acl(c, .4)); t.px(x + 2, y + 1, '#8fb894'); } },
    puntos(t, p, q, z) { for (let y = z.y0 + 2, f = 0; y < z.y1 - 1; y += 4, f++) for (let x = (f & 1) * 3; x < W; x += 6) t.px(x, y, q.c2 || '#ffffff'); },
    corazones(t, p, q, z) { const c = col(q.c2 || '#d2485a'); for (let y = z.y0 + 6, f = 0; y < z.y1 - 3; y += 8, f++) for (let x = (f & 1) * 5 + 2; x < W; x += 10) t.dibujo(x, y, ['h.h', 'hhh', '.h.'], { h: c }); },
    ositos(t, p, q, z) { const c = col(q.c2 || '#b98a68'); for (let y = z.y0 + 4, f = 0; y < z.y1 - 3; y += 8, f++) for (let x = (f & 1) * 5 + 2; x < W; x += 10) t.dibujo(x, y, ['c.c', 'ccc', 'cnc'], { c, n: '#5a3b2f' }); },
    monitos(t, p, q, z) { const c = col(q.c2 || '#3a2f3f'); for (let y = z.y0 + 5, f = 0; y < z.y1 - 3; y += 8, f++) for (let x = (f & 1) * 6; x < W; x += 12) t.dibujo(x, y, ['b...b', 'bbkbb', 'b...b'], { b: c, k: acl(c, .3) }); },
    peludo(t, p, q, z) { for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) { const h = (x * 7 + y * 13) % 17; if (h === 0) t.px(x, y, p.h); else if (h === 5) t.px(x, y, p.s); } },
    borrega(t, p, q, z) { for (let y = z.y0 + 1; y < z.y1; y += 3) for (let x = (y / 3 & 1) * 2; x < W; x += 4) { t.px(x, y, p.s); t.px(x + 1, y + 1, p.s); t.px(x + 1, y - 1, p.l); } },
    satin(t, p, q, z) { for (let y = z.y0 + 3; y < z.y1 - 1; y++) { const c = z.cen(y); if (y % 7 !== 3) t.px(r(c - 5), y, p.l); if (y % 5 < 3) t.px(r(c - 4), y, p.l); if (y % 6 > 1) t.px(r(c + 4), y, p.l); } },
    mezclilla(t, p, q, z) { for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) if ((x + y * 2) % 7 === 0) t.px(x, y, p.l); },
    pana(t, p, q, z) { for (let x = 0; x < W; x += 2) t.vl(x, z.y0, z.y1, p.s); },
    encaje(t, p, q, z) { for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) if (((x + y) & 3) === 0 || ((x - y) & 3) === 0) t.px(x, y, p.s); },
    rayasV(t, p, q, z) { const c = q.c2 ? col(q.c2) : p.d; for (let x = 1; x < W; x += q.paso || 4) t.vl(x, z.y0, z.y1, c); },
    waffle(t, p, q, z) { for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) if (x % 3 === 0 || y % 3 === 0) { if ((x + y) & 1) t.px(x, y, p.s); } else if (x % 3 === 1 && y % 3 === 1) t.px(x, y, p.l); },
    // crochet: tejido abierto dibujado opaco (puntos de la aguja y ondas cada tanto)
    crochet(t, p, q, z) { for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) { const fila = (y - z.y0) % 6; if (fila === 5) { if ((x & 3) !== 2) t.px(x, y, p.l); } else if (x % 4 === (fila < 3 ? 0 : 2) && y % 3 === 1) { t.px(x, y, p.d); t.px(x + 1, y, p.s); } } },
    // calado (pointelle): ojitos del tejido en tresbolillo, opacos
    pointelle(t, p, q, z) { for (let y = z.y0 + 2, f = 0; y < z.y1 - 1; y += 3, f++) for (let x = (f & 1) * 2; x < W; x += 4) { t.px(x, y, p.d); t.px(x, y - 1, p.l); } },
    // cuero: brillos largos a los lados y la costura del canesú
    cuero(t, p, q, z) { t.hl(0, W, z.y0 + 7, p.d); for (let y = z.y0 + 1; y < z.y1 - 1; y++) { const c = z.cen(y); if (y % 11 < 7) t.px(r(c - 7), y, p.h); if (y % 11 < 4) t.px(r(c - 6), y, p.l); if (y % 9 > 4) t.px(r(c + 8), y, p.l); } },
    // tweed: hilos de colores sueltos
    tweed(t, p, q, z) { const c2 = col(q.c2 || '#ffffff'), c3 = col(q.c3 || p.d); for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) { const h = (x * 7 + y * 5 + ((x * y) & 3)) % 11; if (h === 0) t.px(x, y, c2); else if (h === 4) t.px(x, y, p.s); else if (h === 7 && (y & 1)) t.px(x, y, c3); } },
    // acolchado: costuras horizontales y cada gajo inflado
    acolchado(t, p, q, z) { for (let y = z.y0 + 4; y < z.y1 - 1; y += 6) { t.hl(0, W, y, p.d); t.hl(0, W, y + 1, p.s); t.hl(0, W, y - 2, p.l); } },
    // pelaje: pelo largo y tupido (abrigo peludo)
    pelaje(t, p, q, z) { for (let y = z.y0; y < z.y1; y++) for (let x = 0; x < W; x++) { const h = (Math.imul(x + 17, 73856093) ^ Math.imul(y + 5, 19349663)) >>> 0, k = h % 23; if (k === 0 || k === 11) { t.px(x, y, p.l); t.px(x + 1, y + 1, p.s); } else if (k === 7 || k === 18) { t.px(x, y, p.s); t.px(x - 1, y + 1, p.d); } } },
    // terciopelo: brillo suave y ancho, sin rayas
    terciopelo(t, p, q, z) { for (let y = z.y0 + 1; y < z.y1; y++) for (let x = 0; x < W; x++) { if ((x + y * 2) % 9 === 0) t.px(x, y, p.l); else if ((x * 2 - y + 900) % 11 === 0) t.px(x, y, p.s); } },
    // fruncido: pliegues cortos en diagonal
    fruncido(t, p, q, z) { for (let y = z.y0 + 2, f = 0; y < z.y1 - 1; y += 3, f++) for (let x = (f % 3) * 2; x < W; x += 6) { t.px(x, y, p.s); t.px(x + 1, y - 1, p.s); t.px(x + 2, y - 1, p.l); } },
  };
  // 'contraste': un color que se lee sobre la prenda (crema sobre oscuro, marino sobre claro)
  const contraste = (v, p) => v === 'contraste' ? (lum(p.b) < 140 ? '#fff6ea' : '#4d5a86') : v;
  // moño de listón: dos lazos con contorno y dos colitas
  function mono(G, x, y, c) {
    const k = capa(), p = rampa(c);
    k.dibujo(x - 3, y - 1, ['bb...bb', 'bbb.bbb', 'bbbkbbb', 'bbb.bbb', 'bb...bb'], { b: p.b, k: p.d }); k.sombrear(0, 1, 1, p.b, p.s); k.contorno(p.o);
    k.dibujo(x - 2, y + 3, ['.d.d.', '.d.d.', 'd...d'], { d: p.d }); return k;
  }
  // adornos al frente: uno por prenda
  function adorno(t, G, p, q, hem) {
    const { cc, yBusto, yHom } = G, y = r(yBusto + 2), c = col(q.c3 || q.c2 || '#d2485a');
    if (q.adorno === 'corazon') t.dibujo(cc - 3, y, ['.hh.hh.', 'hhhhhhh', 'hhhhhhh', '.hhhhh.', '..hhh..', '...h...'], { h: c });
    if (q.adorno === 'cerezas') for (const [x, yy] of [[-6, 0], [3, 4], [-3, 9], [5, -3]]) { t.px(cc + x, y + yy - 2, '#6aa884'); t.px(cc + x + 1, y + yy - 3, '#6aa884'); t.px(cc + x + 2, y + yy - 2, '#6aa884'); t.rect(cc + x - 1, y + yy - 1, 2, 2, c); t.rect(cc + x + 2, y + yy - 1, 2, 2, c); t.px(cc + x - 1, y + yy - 1, acl(c, .5)); t.px(cc + x + 2, y + yy - 1, acl(c, .5)); }
    if (q.adorno === 'numero') t.dibujo(cc - 5, y, ['nnnn.nnnn', 'n..n.n..n', 'n..n.nnnn', 'n..n.n..n', 'n..n.n..n', 'nnnn.nnnn'], { n: c });
    if (q.adorno === 'sol') { t.elipse(cc, y + 4, 4.4, 4.4, '#f6b36a'); t.hl(cc - 6, cc + 5, y + 5, '#e57f7a'); t.hl(cc - 7, cc + 6, y + 7, '#6f93c4'); t.hl(cc - 5, cc + 4, y + 9, '#6f93c4'); t.rect(cc - 5, y + 5, 10, 1, '#f58f7a'); }
    if (q.adorno === 'mono' || q.adorno === 'monoNegro') t.dibujo(cc - 6, y - 1, ['bb.......bb', 'bbbb...bbbb', 'bbbbbkbbbbb', 'bbbbbkbbbbb', 'bbb..k..bbb', '....b.b....', '...bb.bb...', '...b...b...'], { b: c, k: mix(c, '#ffffff', .35) });
    if (q.adorno === 'letras') t.dibujo(cc - 7, y, ['b...bb..b.b..b', 'b..b..b.bb.b.b'.replace('.b', 'b.'), 'bb..bb..b..bb.'], { b: c });
    if (q.adorno === 'botones') for (let yy = yHom + 6; yy < hem - 2; yy += 5) t.px(cc, r(yy), c);
    if (q.adorno === 'cierre') { t.vl(cc, yHom - 2, r(yBusto + 1), '#b9b3c4'); t.px(cc, r(yBusto + 2), ORO); }
    // henley: tapeta corta con tres botones
    if (q.adorno === 'henley') { t.vl(cc - 1, r(yHom + 1), r(yHom + 9), p.s); t.vl(cc + 1, r(yHom + 1), r(yHom + 9), p.s); for (let k = 0; k < 3; k++) t.px(cc, r(yHom + 2 + k * 3), c); }
    // cruzado: la tela de un lado pasa sobre la otra en diagonal, hasta la cintura
    if (q.adorno === 'cruzado') { const a = [cc - G.C.busto - 1, yHom + 7], b = [cc + G.C.cintura + 1, G.yCint + 1]; t.linea(a[0], r(a[1]), b[0], r(b[1]), p.d); t.linea(a[0], r(a[1]) + 1, b[0], r(b[1]) + 1, p.l); }
    // botones de flor de perla, con su tapeta
    if (q.adorno === 'flores') { t.vl(cc + 2, r(yHom + 3), hem - 1, p.s); for (let yy = yHom + 6; yy < hem - 3; yy += 6) t.dibujo(cc - 1, r(yy) - 1, ['.p.', 'pkp', '.p.'], { p: PERLA, k: ORO }); }
    // cierre de arriba a abajo, con su jalador
    if (q.adorno === 'cierreLargo') { for (let y = r(yHom); y < hem; y++) t.px(cc, y, y & 1 ? '#b9b3c4' : '#8f88a0'); t.vl(cc + 1, r(yHom + 1), r(yHom + 4), '#d9d4e2'); }
  }
  function tela(L, G, p, q0, y0, y1, cen, hem) {
    const q = { ...q0, c2: contraste(q0.c2, p), c3: contraste(q0.c3, p) }, z = { y0: r(y0), y1: r(y1), cen };
    L.encima(t => { for (const k of q.tela ? [].concat(q.tela) : []) TEJIDOS[k](t, p, q, z); if (q.adorno) adorno(t, G, p, q, hem === undefined ? y1 : hem); });
    return L;
  }

  /* ---------- arriba: bases, suéteres, sudaderas, cárdigans, abrigos ---------- */
  const LARGOS = G => ({ bolero: G.yBusto + 4, crop: G.yCint - 3, cintura: G.yCint + 3, cadera: G.yCad + 2, largo: G.yEntre + 4, tunica: G.yEntre + 11, abrigo: G.yRod - 4 });
  function lados(G, q, hem) {
    const { yBusto, yCint, yEntre } = G, e = q.e === undefined ? .9 : q.e, caja = q.caja || 0;
    // el vuelo abre desde el busto; con peplum, desde la cintura
    const yv = q.peplum ? yCint : yBusto, ext = y => e + caja * Math.max(0, 1 - Math.abs(y - yCint) / 16) * 2.4 + (y > yv ? (q.vuelo || 0) * (y - yv) / Math.max(1, hem - yv) : 0);
    return [
      y => y <= yEntre ? G.tI(y) - ext(y) : Math.min(G.tI(yEntre) - ext(yEntre), G.fI.i(y) - Math.max(1, e)),
      y => y <= yEntre ? G.tD(y) + ext(y) : Math.max(G.tD(yEntre) + ext(yEntre), G.fD.d(y) + Math.max(1, e)),
    ];
  }
  function escote(L, G, tipo) {
    const { cc, yHom, yBusto } = G, m = capa();
    if (tipo === 'redondo') m.elipse(cc, yHom - .6, 4.8, 3.6, 1);
    else if (tipo === 'amplio') m.elipse(cc, yHom, 6.6, 6, 1);
    else if (tipo === 'v') m.poli([[cc - 4.6, yHom - 3], [cc + 4.6, yHom - 3], [cc + .6, yHom + 8], [cc - .6, yHom + 8]], 1);
    else if (tipo === 'cuadrado') m.rect(cc - 6, 0, 12, yHom + 5, 1);
    else if (tipo === 'camisa') m.poli([[cc - 3, yHom - 2], [cc + 3, yHom - 2], [cc + .5, yHom + 6]], 1);
    if (tipo === 'v' || tipo === 'camisa') m.rect(cc - 4, 0, 8, yHom - 1, 1);
    L.quitar(m);
  }
  function cuelloAlto(G, p, doblado) {
    const { C, cc, yHom, yMenton } = G, fr = capa(), y0 = yMenton - (doblado ? 1 : 0);
    for (let y = y0; y <= yHom + 1; y++) fr.tramo(y, cc - C.cuello - 1.6 - (doblado ? .6 : 0), cc + C.cuello + 1.4 + (doblado ? .6 : 0), p.b);
    resorte(fr, y0, yHom + 1, p); fr.encima(t => t.hl(0, W, yHom - 1, p.l));
    return fr.contorno(p.o);
  }
  function capucha(G, p, cordon) {
    const { cc, yHom } = G, atras = capa(), fr = capa();
    atras.perfil(yHom - 10, yHom + 2, [[yHom - 10, cc - 7.5], [yHom - 5, cc - 10], [yHom + 2, cc - 10.5]], [[yHom - 10, cc + 7.5], [yHom - 5, cc + 10], [yHom + 2, cc + 10.5]], p.s); atras.contorno(p.o);
    fr.elipse(cc, yHom + 1.2, 8.6, 5.8, p.b);
    const m = capa(); m.elipse(cc, yHom - 2.2, 4.6, 5.6, 1); m.rect(0, 0, W, yHom - 3, 1); fr.quitar(m);
    fr.sombrear(0, 1, 1, p.b, p.s); fr.sombrear(-1, 0, 1, p.b, p.l); fr.contorno(p.o);
    if (cordon) { fr.vl(cc - 3, yHom + 6, yHom + 12, cordon); fr.vl(cc + 3, yHom + 6, yHom + 13, cordon); if (cordon !== 0) { fr.rect(cc - 4, yHom + 13, 2, 2, cordon); fr.rect(cc + 3, yHom + 14, 2, 2, cordon); } }
    return { atras, fr };
  }
  function arriba(G, c, q) {
    const p = rampa(c), { C, cc, yHom, yBusto, yCint, yEntre } = G, hem = r(LARGOS(G)[q.largo || 'cintura']), L = capa(), [iz, de] = lados(G, q, hem);
    const halter = q.escote === 'halter', sinTir = q.escote === 'strapless', tir = q.escote === 'tirantes' || halter || sinTir, caido = q.escote === 'caido', uno = q.escote === 'unHombro', y0 = sinTir ? yBusto - 3 : tir ? yBusto - 5 : caido ? yHom + 6 : yHom - 1.5;
    // un hombro: la orilla baja en diagonal del cuello hasta la axila del brazo izquierdo
    const sI = Math.sign(G.bI[0][0] - cc) || -1, xa = cc - sI * 3, ya = yHom - 2, xb = cc + sI * (C.hom + 3), yb = yBusto - 2, linea = x => ya + (yb - ya) * (x - xa) / (xb - xa);
    const fueraUno = (x, y) => uno && (x - xa) * sI > -1 && y < linea(x);
    L.perfil(y0, hem, iz, de, p.b);
    if (q.hombreras || (q.caja && !tir && !caido && !uno)) L.perfil(yHom - 1.5, yHom + 12, borde([[yHom - 1.5, cc - 5], [yHom + 3, cc - C.hom - .4], [yHom + 12, cc - C.hom + 2]]), borde([[yHom - 1.5, cc + 5], [yHom + 3, cc + C.hom], [yHom + 12, cc + C.hom - 2]]), p.b);
    if (uno) { const m = capa(); m.elipse(cc, yHom - 1.4, 3.6, 2.6, 1); L.quitar(m); L.cada((x, y) => fueraUno(x, y) ? null : undefined); }
    else if (!tir && !caido) escote(L, G, q.escote || 'redondo');
    if (tir) { const m = capa(); m.elipse(cc, yBusto - 6, 4, 2.8, 1); L.quitar(m); }
    if (q.abierto) { const m = capa(); m.poli([[cc - 3.4, yHom - 3], [cc + 3.4, yHom - 3], [cc + 3, yBusto + 4], [G.cen(Math.min(hem, yEntre)) + 4, hem + 2], [G.cen(Math.min(hem, yEntre)) - 3, hem + 2], [cc - 3, yBusto + 4]], 1); L.quitar(m); }
    volumen(L, p, q.caja ? 2 : 1);
    tela(L, G, p, q, y0, hem, y => G.cen(Math.min(y, yEntre)), hem);
    if (q.resorte) resorte(L, hem - q.resorte, hem, p);
    const franja = q.franjas && col(contraste(q.franjas, p));
    if (franja) L.encima(t => { t.hl(0, W, hem - 2, franja); t.hl(0, W, hem - 5, franja); });
    if (q.bolsillos) L.encima(t => { const y = r(yCint + 5); t.hl(r(cc - C.busto - 1), cc - 5, y, p.d); t.hl(cc + 4, r(cc + C.busto), y, p.d); t.hl(r(cc - C.busto - 1), cc - 5, y + 1, p.l); t.hl(cc + 4, r(cc + C.busto), y + 1, p.l); });
    if (q.canguro) L.encima(t => { const x0 = r(G.cen(G.yCad)), by = r(yCint + 1), bh = Math.min(r(G.yCad + 3), hem - 4) - by; t.hl(x0 - 5, x0 + 5, by, p.d); t.linea(x0 - 5, by, x0 - 8, by + bh, p.d); t.linea(x0 + 5, by, x0 + 8, by + bh, p.d); t.hl(x0 - 8, x0 + 8, by + bh, p.d); });
    if (q.orilla) L.encima(t => { const o2 = col(q.orilla); for (let x = 0; x < W; x++) { t.px(x, hem - 1, o2); if (x & 1) t.px(x, hem - 2, o2); } if (tir) for (let x = 0; x < W; x++) for (let y = r(yBusto - 6); y < yBusto + 1; y++) if (!L.hay(x, y - 1) || (!L.hay(x, y - 2) && (x & 1))) t.px(x, y, o2); });
    // cinta de tela en la cintura (batas y kimonos): una banda que se amarra a un lado
    if (q.cinta) L.encima(t => { const y = r(yCint); for (let x = 0; x < W; x++) if (L.hay(x, y)) { t.px(x, y, p.s); t.px(x, y + 1, p.d); } });
    if (q.peplum) L.encima(t => t.hl(0, W, r(yCint - 1), p.d));
    // hombros recortados: un óvalo abierto sobre cada hombro, en el cuerpo y en la manga
    const hueco = (x, y) => q.hombrosFuera && [G.bI[0], G.bD[0]].some(([bx]) => ((x - bx) / 3.4) ** 2 + ((y - yHom - 4) / 2.6) ** 2 < 1);
    if (q.hombrosFuera) L.cada((x, y) => hueco(x, y) ? null : undefined);
    if (caido) L.encima(t => { for (let x = 0; x < W; x++) { const y = r(yHom + 6); t.px(x, y, p.l); t.px(x, y + 1, (x & 1) ? p.s : p.l); t.px(x, y + 2, (x & 1) ? p.s : p.l); t.px(x, y + 3, p.s); } });
    if (q.abierto) { L.encima(t => { for (let y = yHom - 1; y < hem; y++) { let a = -1; for (let x = cc - 8; x <= cc + 1; x++) if (L.hay(x, y) && !L.hay(x + 1, y)) a = x; if (a >= 0) t.px(a, y, q.solapa ? col(q.solapa) : p.s); let b = -1; for (let x = cc + 8; x >= cc; x--) if (L.hay(x, y) && !L.hay(x - 1, y)) b = x; if (b >= 0) t.px(b, y, q.solapa ? col(q.solapa) : p.l); } if (q.adorno === 'botones' || q.boton) for (let y = yHom + 8; y < hem - 2; y += 6) { let b = -1; for (let x = cc + 9; x >= cc; x--) if (L.hay(x, y) && !L.hay(x - 1, y)) b = x; if (b >= 0) t.px(b + 1, y, q.boton || '#fffaf2'); } }); }
    L.contorno(p.o);
    if (tir && !halter && !sinTir) for (const s of [-1, 1]) { const x = cc + s * 5 + (s > 0 ? -1 : 0); L.vl(x, yHom, r(yBusto - 5), p.s); }
    // halter: dos tiras que suben del busto y se unen detrás del cuello
    if (halter) { for (const s of [-1, 1]) for (const k of [0, 1]) L.linea(cc + s * (5 - k), r(yBusto - 5), cc + s * (2 - k), r(yHom - 2), k ? p.b : p.s); L.hl(cc - 3, cc + 3, r(yHom - 2), p.s); }
    // mangas
    let mg = null, cubreB = 0;
    if (q.manga) {
      mg = capa(); cubreB = q.manga === 'corta' ? .5 : 1;
      for (const l of ['D', 'I']) {
        const eM = q.eManga === undefined ? Math.max(1.4, (q.e || 0) + .9) : q.eManga;
        const M = q.manga === 'corta' ? manga(G, l, eM, p, { hasta: .6, vuelo: .8 }) : manga(G, l, eM, p, { largo: q.mangaLargo === undefined ? .6 : q.mangaLargo, boca: q.boca || 0, puno: q.puno || 0 });
        if (caido) M.cada((x, y) => y < yHom + 6 ? null : undefined);
        if (q.hombrosFuera) M.cada((x, y) => hueco(x, y) ? null : undefined);
        if (uno && l === 'I') M.cada((x, y) => fueraUno(x, y) || ((x - xa) * sI > -1 && y < linea(x) + 2 && y < yBusto) ? null : undefined);
        volumen(M, p, 1);
        tela(M, G, p, { ...q, adorno: null }, yHom, G.yCad + 6, y => l === 'I' ? G.bI[1][0] : G.bD[1][0]);
        if (q.puno) { const a = l === 'I' ? G.bI : G.bD; M.encima(t => { const [qx, qy, qd] = a[2], [bx, by] = a[1], n = Math.hypot(qx - bx, qy - by), ux = (qx - bx) / n, uy = (qy - by) / n; t.tubo([[qx - ux * .4, qy - uy * .4, qd + 5], [qx + ux * 3, qy + uy * 3, qd + 5]], p.s); }); }
        if (caido) M.encima(t => { for (let x = 0; x < W; x++) { const y = r(yHom + 6); t.px(x, y, p.l); t.px(x, y + 1, (x & 1) ? p.s : p.l); t.px(x, y + 2, (x & 1) ? p.s : p.l); t.px(x, y + 3, p.s); } });
        M.contorno(p.o); mg.sobre(M);
      }
    }
    // cuello
    let fr = null, atras = null;
    if (q.cuello === 'alto' || q.cuello === 'doblado') fr = cuelloAlto(G, p, q.cuello === 'doblado');
    if (q.cuello === 'capucha') { const k = capucha(G, p, q.cordon === undefined ? (lum(c) > 215 ? p.s : col('#fffaf4')) : q.cordon); atras = k.atras; fr = k.fr; }
    if (q.cuello === 'camisa') { fr = capa(); for (const s of [-1, 1]) { const k = capa(); k.poli([[cc + s * 6, yHom - 1.5], [cc + s * 3.2, yHom - 2], [cc + s * .8, yHom + 5], [cc + s * 3, yHom + 6.4], [cc + s * 6.6, yHom + 2]], p.l); fr.sobre(k.contorno(p.o)); } }
    // cuello de holán: un olán ondulado alrededor del escote
    if (q.cuello === 'holan') { fr = capa(); const k = capa(), p2 = rampa(q.cuelloColor || c); k.elipse(cc, yHom + .6, 7.2, 4.4, p2.b); const m = capa(); m.elipse(cc, yHom - 1, 4.4, 3, 1); m.rect(0, 0, W, r(yHom - 1.5), 1); k.quitar(m); k.encima(t => { for (let x = cc - 8; x <= cc + 8; x += 3) t.vl(x, r(yHom), r(yHom + 4), p2.s); }); k.sombrear(0, 1, 1, p2.b, p2.s); const yb = r(yHom + 4.6); for (let x = cc - 8; x <= cc + 8; x++) if (x % 3 === 0) { k.px(x, yb, 0); k.px(x, yb - 1, 0); } fr.sobre(k.contorno(p2.o)); }
    if (q.cuello === 'mono') { fr = capa(); const k = capa(); k.dibujo(cc - 6, yHom + 1, ['.bb.......bb', 'bbbb.....bbbb', 'bbbbbbkbbbbbb', '.bbb.bkb.bbb.', '....bb.bb....', '....bb.bb....', '...bb...bb...', '...bb...bb...', '...b.....b...'], { b: p.b, k: p.s }); k.sombrear(0, 1, 1, p.b, p.s); fr.sobre(k.contorno(p.o)); }
    if (q.cuello === 'peludo') { fr = capa(); const k = capa(), p2 = rampa(q.solapa || '#fff6ea'); for (const s of [-1, 1]) { k.tubo([[cc + s * 5.5, yHom - 1, 5], [cc + s * 5.4, yHom + 5, 5.4], [cc + s * 4.6, yHom + 12, 4]], p2.b); } volumen(k, p2, 1); TEJIDOS.borrega && k.encima(t => TEJIDOS.borrega(t, p2, q, { y0: r(yHom - 4), y1: r(yHom + 16) })); fr.sobre(k.contorno(p2.o)); }
    // bufanda tejida de la misma tela: rollo alrededor del cuello y una punta con flecos
    if (q.bufanda) { fr = fr || capa(); const k = capa(); for (let y = r(G.yMenton + 1); y <= yHom + 3; y++) k.tramo(y, cc - C.cuello - 4, cc + C.cuello + 4, p.b); k.tubo([[cc + 3, yHom + 2, 5.4], [cc + 4, yBusto + 3, 5], [cc + 4.5, yBusto + 9, 4.6]], p.b); resorte(k, 0, E.H, p); k.sombrear(0, 1, 1, p.b, p.s); k.contorno(p.o); const yf = r(yBusto + 11); for (let x = cc + 2; x <= cc + 7; x += 2) k.vl(x, yf, yf + 2, p.s); fr.sobre(k); }
    // pompones en las puntas del cordón
    if (q.pompones) { fr = fr || capa(); const k = capa(), p2 = rampa(q.pompones === 1 ? c : q.pompones); k.vl(cc - 3, r(yHom + 6), r(yHom + 12), p2.s); k.vl(cc + 3, r(yHom + 6), r(yHom + 13), p2.s); for (const [x, y] of [[cc - 3, yHom + 14], [cc + 3, yHom + 15]]) { k.elipse(x, y, 1.8, 1.8, p2.l); k.px(r(x) - 1, r(y) - 1, p2.h); } k.contorno(p2.d); fr.sobre(k); }
    // lazo al frente (o a un lado, en los cruzados de ballet)
    if (q.lazo) { fr = fr || capa(); fr.sobre(mono(G, cc, r(yBusto + 1), q.lazo === true ? p.s : q.lazo)); }
    if (q.lazoLado) { fr = fr || capa(); fr.sobre(mono(G, r(cc + C.cintura - 1), hem - 4, q.lazoLado === true ? p.s : q.lazoLado)); }
    if (q.cinta) { fr = fr || capa(); fr.sobre(mono(G, r(cc + C.cintura - 1), r(yCint) - 1, p.s)); }
    // moño de terciopelo atrás del cuello (espalda abierta): se asoman los lazos a los lados
    if (q.monoAtras) { const p2 = rampa(q.monoAtras); L.encima(t => { for (let x = cc - 9; x <= cc + 9; x++) { let y = r(yHom - 4); while (y < yHom + 6 && !L.hay(x, y)) y++; if (y < yHom + 6) { t.px(x, y, p2.b); t.px(x, y + 1, (x & 1) ? p2.l : p2.b); } } }); }
    return { atras, cuerpo: L, mangas: mg, frente: fr, hem, yCuello: yHom + 2, aplasta: [yHom + 9, hem], cubre: { torso: q.abierto ? null : [r(tir ? yBusto - 1 : caido ? yHom + 10 : uno ? yBusto + 1 : yHom + 9), Math.min(hem - 1, yEntre - 1)], piernas: hem > yEntre + 2 && !q.abierto ? [yEntre, hem - 1] : null, brazos: caido ? 0 : uno ? Math.min(cubreB, .9) : cubreB } };
  }

  /* ---------- abajo ---------- */
  function pantalon(G, c, q) {
    const p = rampa(c), { C, yCint, yEntre, yRod, yTob } = G, out = capa(), ytop = r(yCint + (q.tiro === undefined ? 2 : q.tiro)), corte = q.corte || 'recto';
    const yf = corte === 'ancho' || corte === 'campana' ? SUELO - 1 : corte === 'ajustado' ? yTob - 2 : yTob + 1;
    const extra = (f, y) => {
      const u = (y - yEntre) / (yf - yEntre), w = f.w(y);
      if (corte === 'ajustado') return 1;
      if (corte === 'recto') return Math.max(1.8, C.rod + 3.4 - w);
      if (corte === 'ancho') return Math.max(2.6, C.muslo + 2.4 + u * 1.5 - w);
      if (corte === 'campana') return y < yRod ? 1.6 : Math.max(1.6, entre(C.rod + 1.6, C.rod + 7, (y - yRod) / (yf - yRod)) - w);
      // globo: se infla hacia la rodilla y se cierra en el tobillo
      if (corte === 'globo') { const k = Math.min(1, Math.max(0, u)), wf = 1 - .45 * Math.min(1, Math.max(0, (k - .05) / .4)); return Math.max(1.4, C.muslo + 1 + Math.sin(Math.PI * Math.min(1, k * 1.12)) * 6.5 - w * wf); }
      return y < yRod ? 2.4 : Math.max(2.4, C.rod + 2.6 - w);
    };
    for (const l of ['D', 'I']) {
      const f = l === 'I' ? G.fI : G.fD, L = capa();
      L.perfil(G.yCad - 1, yf, y => f.c(y) - f.w(y) / 2 - extra(f, y) / 2 - (l === 'I' ? .4 : 0), y => f.c(y) + f.w(y) / 2 + extra(f, y) / 2 + (l === 'D' ? .4 : 0), p.b);
      if (l === 'I') L.perfil(ytop, yEntre + 2, ex(G.tI, -.9), ex(G.tD, .9), p.b);
      volumen(L, p, corte === 'ajustado' ? 1 : 2);
      tela(L, G, p, q, ytop, yf, y => f.c(y));
      if (q.jeans) L.encima(t => { const x = r(l === 'I' ? f.d(yf - 4) : f.i(yf - 4)); t.hl(0, W, yf - 2, p.s); for (let y = yEntre + 12; y < yRod + 4; y++) if ((y + (l === 'I' ? 0 : 1)) % 3) t.px(r(f.c(y)), y, p.l); for (let y = yEntre + 14; y < yRod; y += 2) t.px(r(f.c(y)) - 1, y, p.l); void x; });
      if (q.puno) resorte(L, yf - 3, yf, p);
      L.encima(t => { const xk = r(f.c(yRod)); if (corte !== 'ajustado') { t.hl(xk - 2, xk + 1, yRod + 1, p.s); t.px(xk + 2, yRod, p.s); } if (q.raya) for (let y = yEntre + 3; y < yf - 2; y++) t.px(r(f.c(y)), y, (y & 3) ? p.l : p.b); });
      if (l === 'I') L.encima(t => {
        if (q.resorteCintura) { for (let x = 0; x < W; x++) { t.px(x, ytop, (x & 1) ? p.s : p.b); t.px(x, ytop + 1, (x & 1) ? p.s : p.b); } t.hl(0, W, ytop + 2, p.s); const x = r(G.cen(ytop)); t.px(x, ytop + 3, p.l); t.px(x - 1, ytop + 4, p.l); t.px(x + 1, ytop + 4, p.l); }
        else { t.hl(0, W, ytop + 3, p.s); const x = r(G.cen(ytop + 4)); t.vl(x, ytop + 4, ytop + 9, p.s); t.px(x, ytop + 1, q.jeans ? ORO : p.d); if (q.jeans) { t.linea(x - 8, ytop + 4, x - 5, ytop + 8, p.s); t.linea(x + 8, ytop + 4, x + 5, ytop + 8, p.s); } }
        if (q.cinturon) { t.rect(0, ytop, W, 3, q.cinturon); t.rect(r(G.cen(ytop)) - 1, ytop, 3, 3, ORO); }
      });
      L.contorno(p.o); out.sobre(L);
    }
    E.util.sinCostura(out, G, p);
    return { cuerpo: out, cubre: { torso: [ytop + 1, yEntre - 1], piernas: [yEntre, Math.min(yf - 1, yTob - 3)] } };
  }
  function corto(G, c, q) {
    const p = rampa(c), { yCint, yEntre } = G, L = capa(), y1 = yEntre + (q.alto || 9), ytop = r(yCint + (q.tiro === undefined ? 2 : q.tiro)), e = q.e || 1, abre = q.pegado ? 0 : .12;
    L.perfil(ytop, yEntre + 1, ex(G.tI, -.9), ex(G.tD, .9), p.b);
    L.perfil(G.yCad - 1, y1, y => G.fI.i(y) - e - (y - yEntre) * abre, ex(G.fI.d, .4), p.b);
    L.perfil(G.yCad - 1, y1, ex(G.fD.i, -.2), y => G.fD.d(y) + e + (y - yEntre) * abre, p.b);
    volumen(L, p, 1); tela(L, G, p, q, ytop, y1, y => G.cen(Math.min(y, yEntre)));
    L.encima(t => { t.hl(0, W, ytop + 3, p.s); t.vl(r(G.pc), yEntre - 2, r(y1), p.s); if (q.jeans) { t.px(r(G.cen(ytop)), ytop + 1, ORO); t.vl(r(G.cen(ytop)), ytop + 4, ytop + 8, p.s); for (let x = 0; x < W; x += 2) t.px(x, r(y1) - 1, p.h); } if (q.orilla) { t.hl(0, W, r(y1) - 1, q.orilla); for (let x = 0; x < W; x += 2) t.px(x, r(y1) - 2, q.orilla); } if (q.resorteCintura) { for (let x = 0; x < W; x += 2) { t.px(x, ytop, p.s); t.px(x, ytop + 1, p.s); } const x = r(G.cen(ytop)); t.px(x - 1, ytop + 4, p.l); t.px(x + 1, ytop + 4, p.l); t.px(x, ytop + 3, p.l); }
      if (q.holan) for (let x = 0; x < W; x++) { t.px(x, r(y1) - 3, p.s); t.px(x, r(y1) - 2, (x & 1) ? p.l : p.s); t.px(x, r(y1) - 1, p.h); } });
    L.contorno(p.o);
    if (q.holan) for (let x = 0; x < W; x++) if (L.hay(x, r(y1)) && (x & 1)) L.px(x, r(y1), 0);
    return { cuerpo: L, cubre: { torso: [ytop + 1, yEntre - 1], piernas: [yEntre, r(y1) - 2] } };
  }
  function falda(G, c, q) {
    const p = rampa(c), { C, pc, yCint, yCad, yEntre, yRod } = G, L = capa(), y0 = r(yCint - 1), forma = q.forma || 'plisada';
    const hem = q.largo === 'maxi' ? G.yTob - 3 : q.largo === 'midi' ? yRod + 14 : yEntre + (q.alto || 13), v = forma === 'tubo' ? 1.2 : forma === 'recta' ? 2 : forma === 'holanes' ? 6 : forma === 'globo' ? 2 : forma === 'sirena' ? 6 : 4.6;
    const hw = C.cadera + v, panza = forma === 'globo' ? 5 : 0, ym = (yCad + hem) / 2;
    // globo: se abomba a media pierna y se cierra un poco en la orilla
    const iz = borde([[y0, G.cen(yCint) - C.cintura - .8], [yCad - 3, pc - C.cadera - 1.5], ...(panza ? [[ym, pc - hw - panza]] : []), ...(forma === 'sirena' ? [[yRod + 2, pc - C.cadera - .5]] : []), [hem, pc - hw - .6]]), de = borde([[y0, G.cen(yCint) + C.cintura + .8], [yCad - 1, pc + C.cadera + 1.4], ...(panza ? [[ym, pc + hw + panza]] : []), ...(forma === 'sirena' ? [[yRod + 2, pc + C.cadera + .5]] : []), [hem, pc + hw]]);
    L.perfil(y0, hem, iz, de, p.b);
    // pareo: la orilla sube en diagonal hacia el nudo de la cadera
    const sube = q.nudo ? 7 : q.cola || 0;
    if (sube) L.cada((x, y) => y > hem - 1 - (x - (pc - hw)) / (hw * 2) * sube ? null : undefined);
    const n = Math.max(6, r(hw * 2 / 3.6));
    if (forma === 'plisada') L.encima(t => { for (let k = 1; k < n; k++) { const u = k / n, xa = G.cen(yCint) - C.cintura + u * C.cintura * 2, xb = pc - hw + u * hw * 2; t.linea(xa, y0 + 3, xb, hem, p.s); t.linea(xa + 1, y0 + 6, xb + 1, hem, k % 2 ? p.l : p.b); } });
    if (forma === 'campana' || forma === 'midi') L.encima(t => { for (let k = 1; k < 6; k++) { const xb = pc - hw + k / 6 * hw * 2; t.linea(G.cen(yCint) - C.cintura + k / 6 * C.cintura * 2, y0 + 8, xb, hem, k % 2 ? p.s : p.l); } });
    volumen(L, p, 2); tela(L, G, p, q, y0 + 2, hem, y => G.cen(Math.min(y, yEntre)));
    // holanes en capas: costura con olán a cada nivel
    if (q.niveles) L.encima(t => { for (let k = 1; k < q.niveles; k++) { const y = r(y0 + 3 + (hem - y0 - 3) * k / q.niveles); t.hl(0, W, y, p.d); for (let x = 0; x < W; x++) t.px(x, y + 1, (x & 1) ? p.l : p.s); } });
    if (forma === 'holanes') L.encima(t => { const pasos = 3; for (let i = 1; i <= pasos; i++) { const y = r(y0 + 3 + (hem - y0 - 3) * i / pasos); for (let x = 0; x < W; x++) { const k = [0, 0, 1, 1][x & 3]; if (i < pasos) { t.px(x, y - 1 + k, p.d); t.px(x, y + k, p.l); } if (!(x & 3)) t.vl(x, y - 4, y - 2, p.s); } } });
    if (q.orilla) L.encima(t => { for (let x = 0; x < W; x++) { t.px(x, hem - 1, q.orilla); t.px(x, hem - 2, (x & 1) ? q.orilla : p.s); } });
    L.encima(t => { t.rect(0, y0, W, 2, p.b); t.hl(0, W, y0 + 2, p.s); if (q.botones) for (let y = y0 + 5; y < hem - 2; y += 5) t.px(r(G.cen(Math.min(y, yEntre))), y, q.botones); if (q.jareta) { for (let x = 0; x < W; x += 2) { t.px(x, y0, p.s); t.px(x, y0 + 1, p.s); } const x = r(G.cen(y0)); t.vl(x - 1, y0 + 2, y0 + 6, p.l); t.vl(x + 1, y0 + 2, y0 + 5, p.l); } if (forma === 'globo') for (const k of [-1, 1]) t.linea(r(G.cen(yCint) + k * C.cintura * .5), y0 + 4, r(pc + k * hw * .45), hem - 2, p.s); });
    if (forma === 'plisada' || forma === 'holanes') for (let k = 0; k < n; k++) { const xb = r(pc - hw + (k + .5) / n * hw * 2); if (k % 2) L.px(xb, r(hem) - 1, 0); }
    if (q.nudo) { const x = r(pc + C.cadera * .45), y = r(yCad); L.dibujo(x - 2, y - 2, ['.dd.', 'dkld', 'dlkd', '.dd.', '.d.d', 'd..d', 'd...'], { d: p.d, k: p.l, l: p.h }); }
    L.contorno(p.o);
    return { cuerpo: L, hem, cubre: { torso: [y0 + 1, yEntre - 1], piernas: [yEntre, Math.min(hem - (q.nudo ? 10 : (q.cola || 0) + 3), yRod + 10)] } };
  }
  // vestido: blusa y falda en una sola prenda
  function vestido(G, c, q) {
    const p = rampa(c), a = arriba(G, c, { ...q.arriba, largo: 'cintura' }), f = falda(G, c, q.falda), L = capa();
    L.sobre(a.cuerpo); L.sobre(f.cuerpo);
    const y = r(G.yCint - 1);
    L.encima(t => { for (let x = 0; x < W; x++) for (let yy = y - 1; yy <= y + 4; yy++) if (L.get(x, yy) === p.o && L.hay(x - 1, yy) && L.hay(x + 1, yy) && L.hay(x, yy - 1) && L.hay(x, yy + 1)) t.px(x, yy, p.s); if (q.cinta) { t.rect(0, y, W, 2, q.cinta); t.dibujo(r(G.cen(y)) - 3, y - 1, ['bb.bb', 'bbbbb', 'bb.bb', '.b.b.', 'b...b'], { b: q.cinta }); } });
    return { cuerpo: L, mangas: a.mangas, frente: a.frente, atras: a.atras, yCuello: G.yHom + 2, cubre: { torso: [a.cubre.torso[0], G.yEntre - 1], piernas: f.cubre.piernas, brazos: a.cubre.brazos } };
  }
  // pijama: camisa o cami con pantalón o short, en un conjunto
  function conjunto(G, c, q) {
    const a = arriba(G, c, q.arriba), b = (q.abajo.short ? corto : pantalon)(G, c, q.abajo), L = capa();
    L.sobre(b.cuerpo); L.sobreConSombra(a.cuerpo, 1, .16);
    return { cuerpo: L, mangas: a.mangas, frente: a.frente, atras: a.atras, yCuello: G.yHom + 2, cubre: { torso: [a.cubre.torso[0], q.suelto ? a.hem - 1 : G.yEntre - 1], piernas: b.cubre.piernas, brazos: a.cubre.brazos } };
  }

  /* ---------- piernas ---------- */
  // tela transparente: el color de la prenda mezclado con la piel de ella
  const velo = (sk, c, k) => ({ h: mix(sk.l, c, k * .8), l: mix(sk.l, c, k * .9), b: mix(sk.b, c, k), s: mix(sk.s, c, k + .08), d: mix(sk.d, c, k + .1), o: mix(sk.o, c, .6) });
  function calceta(G, c, q, o) {
    const p = q.tul && o && o.piel ? velo(BB.PIELES[o.piel], c, .45) : rampa(c), { yRod, yTob } = G, out = capa(), top = r({ tobillo: yTob - 5, media: yRod + 14, alta: yRod + 6, sobre: yRod - 9 }[q.altura || 'media']), e = q.e || .6;
    for (const l of ['D', 'I']) {
      const f = l === 'I' ? G.fI : G.fD, L = capa();
      L.perfil(top, yTob + 1, ex(f.i, -e), ex(f.d, e), p.b);
      (l === 'I' ? pieI : pieD)(L, G, p.b, .4);
      volumen(L, p, 1); tela(L, G, p, q, top, yTob, y => f.c(y));
      if (q.aguada) L.encima(t => { for (let y = top + 3; y < yTob; y += 3) { t.hl(0, W, y, p.s); t.hl(0, W, y + 1, p.l); } });
      if (q.holan) L.encima(t => { for (let x = 0; x < W; x++) { t.px(x, top, p.h); t.px(x, top + 1, (x & 1) ? p.s : p.l); t.px(x, top + 2, p.s); } });
      else { resorte(L, top, top + 2, p); L.encima(t => t.hl(0, W, top + 3, p.s)); }
      if (q.mono) L.encima(t => { const x = r(f.c(top)); t.dibujo(x - 2, top + 1, ['b...b', 'bbkbb', 'b...b'], { b: q.mono, k: '#ffffff' }); });
      if (q.tul) L.encima(t => { for (let y = top + 4, i = 0; y < SUELO; y += 3, i++) for (let x = (i & 1) * 2; x < W; x += 4) t.px(x, y, c); });
      if (q.figura) L.encima(t => { const y = top + 5, x = r(f.c(y)) - 2, b = lum(p.b) < 140 ? '#f1d9b8' : '#a8784f'; t.dibujo(x, y, ['b...b', 'bbbbb', 'bkbkb', 'bbnbb', '.bbb.'], { b, k: '#3d2a45', n: '#3d2a45' }); });
      L.contorno(p.o);
      if (q.lazoLado) L.sobre(mono(G, r(l === 'I' ? f.i(top + 3) : f.d(top + 3)), top + 2, q.lazoLado));
      if (q.holan) for (let x = 0; x < W; x++) if (L.hay(x, top - 1) && (x & 1)) L.px(x, top - 1, 0);
      out.sobre(L);
    }
    return { cuerpo: out, cubre: { piernas: [top + 1, yTob - 1] } };
  }
  // medias transparentes: se mezclan con su piel
  function medias(G, c, q, o) {
    const sk = BB.PIELES[o.piel], k = q.opaca || .7, t0 = velo(sk, c, k), { yEntre, yTob } = G, out = capa(), top = q.muslo ? r(yEntre + 12) : yEntre - 3;
    for (const l of ['D', 'I']) {
      const f = l === 'I' ? G.fI : G.fD, L = capa();
      L.perfil(top, yTob + 1, ex(f.i, -.1), ex(f.d, .1), t0.b); (l === 'I' ? pieI : pieD)(L, G, t0.b);
      volumen(L, t0, G.C.rod >= 6 ? 2 : 1);
      if (q.patron === 'puntos') L.encima(t => { for (let y = yEntre + 2, i = 0; y < yTob; y += 4, i++) for (let x = (i & 1) * 2; x < W; x += 4) t.px(x, y, t0.d); });
      if (q.patron === 'encaje') L.encima(t => { for (let y = yEntre - 2; y < SUELO; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 6, b = (x - y + 600) % 6; if (a === 0 || b === 0) t.px(x, y, t0.d); else if (a === 3 && b === 3) t.px(x, y, c); } });
      if (q.patron === 'red') L.encima(t => { for (let y = top; y < SUELO; y++) for (let x = 0; x < W; x++) if ((x + y) % 4 === 0 || (x - y + 400) % 4 === 0) t.px(x, y, c); });
      if (q.patron === 'trenza') L.encima(t => { for (let y = top; y < SUELO; y++) for (let x = 0; x < W; x++) { const u = (x + 600) % 6, v = y % 6; if (u === 0) t.px(x, y, t0.d); else if ((u === 2 && v < 3) || (u === 4 && v >= 3)) t.px(x, y, t0.h); else if ((u === 2 && v >= 3) || (u === 4 && v < 3)) t.px(x, y, t0.s); else if (u === 3 && (v === 0 || v === 3)) t.px(x, y, t0.s); } });
      L.contorno(t0.o);
      if (q.muslo) { const p2 = rampa(c); for (let x = 0; x < W; x++) if (L.hay(x, top + 1)) { L.px(x, top - 1, (x & 1) ? p2.l : 0); L.px(x, top, p2.h); L.px(x, top + 1, (x & 1) ? p2.s : p2.l); L.px(x, top + 2, p2.s); } L.sobre(mono(G, r(f.d(top + 3)) - 1, top + 1, q.mono || p2.s)); }
      out.sobre(L);
    }
    return { cuerpo: out, cubre: { piernas: [q.muslo ? top + 3 : yEntre + 1, yTob] } };
  }
  function calentador(G, c, q) {
    const p = rampa(c), { yRod, yTob } = G, out = capa(), top = yRod + (q.alto || 8), y1 = yTob + 1;
    for (const l of ['D', 'I']) {
      const f = l === 'I' ? G.fI : G.fD, L = capa();
      L.perfil(top, y1, y => f.i(y) - 1.2 - Math.max(0, (y - y1 + 12) / 12) * 1.4, y => f.d(y) + 1.2 + Math.max(0, (y - y1 + 12) / 12) * 1.4, p.b);
      L.encima(t => { for (let x = 0; x < W; x += 2) t.vl(x, top, y1, p.s); for (let y = top + 6; y < y1 - 1; y += 5) { t.hl(0, W, y, p.d); t.hl(0, W, y + 1, p.l); } });
      L.sombrear(1, 0, 1, p.b, p.s); L.sombrear(-1, 0, 1, p.b, p.l); L.contorno(p.o); out.sobre(L);
    }
    return { cuerpo: out, cubre: { piernas: [top + 1, y1 - 1] } };
  }

  /* ---------- calzado ---------- */
  function zapato(G, c, q) {
    const p = rampa(c), out = capa(), k = G.C.tob / 4, sue = rampa(q.suela || mix(c, '#3d2a45', .25)), t2 = q.c2 && rampa(q.c2), { yTob, yRod } = G;
    for (const l of ['D', 'I']) {
      const f = l === 'I' ? G.fI : G.fD, L = capa(), e = q.e === undefined ? .6 : q.e, x0 = r(l === 'I' ? G.aI : G.aD + 4.4 * k), g = q.plataforma || 0;
      const caña = q.cana ? { tobillo: yTob - 5, media: yRod + 16, alta: yRod + 4 }[q.cana] : null;
      if (caña) L.perfil(caña, yTob + 1, ex(f.i, -(q.eCana || 1.1)), ex(f.d, q.eCana || 1.1), p.b);
      (l === 'I' ? pieI : pieD)(L, G, p.b, e);
      if (!caña && q.corte) L.cada((x, y) => y < SUELO - (l === 'I' ? q.corte : q.corte - 1) ? null : undefined);
      if (q.escotado) { if (l === 'I') { for (let x = -2; x <= 2; x++) L.px(r(G.aI) + x, SUELO - q.corte, 0); for (let x = -1; x <= 1; x++) L.px(r(G.aI) + x, SUELO - q.corte + 1, 0); } else for (let x = -1; x <= 2; x++) L.px(r(G.aD) + x, SUELO - q.corte + 1, 0); }
      volumen(L, p, 1);
      tela(L, G, p, q, caña || yTob - 3, SUELO - 1, y => f.c(Math.min(y, yTob)));
      L.encima(t => {
        t.hl(0, W, SUELO - 1, sue.b); for (let y = 0; y < g; y++) t.hl(0, W, SUELO - 1 - y, y === g - 1 ? sue.l : sue.b);
        if (q.franja && t2) { t.linea(x0 - 1, SUELO - 4, x0 + 1, SUELO - 2, t2.b); t.linea(x0 + 1, SUELO - 4, x0 + 3, SUELO - 2, t2.b); t.hl(x0 - 2, x0 + 1, SUELO - 5, '#ffffff'); }
        if (q.agujetas) for (let y = yTob - 2; y < SUELO - 3; y += 2) t.hl(r(l === 'I' ? G.aI - 1 : G.aD + 1), r(l === 'I' ? G.aI + 1 : G.aD + 3), y, q.agujetas);
        if (q.peludo && caña) for (let x = 0; x < W; x++) { t.px(x, caña, t2.b); t.px(x, caña + 1, (x & 1) ? t2.b : t2.s); }
        if (q.hebilla) { t.hl(0, W, yTob - 2, p.d); t.px(r(f.c(yTob - 2)) + 1, yTob - 2, ORO); }
        if (caña && q.cana === 'alta') { t.hl(0, W, caña + 1, p.s); for (let y = caña + 4; y < yTob - 5; y++) if (y % 11) t.px(r(f.i(y)), y, p.l); t.hl(0, W, yTob - 1, p.s); }
        if (q.aguada && caña) for (let y = caña + 4, i = 0; y < yTob - 3; y += 5, i++) for (let x = 0; x < W; x++) { const u = (x + i * 3) % 7; if (u < 4) t.px(x, y + (u === 3 ? 1 : 0), p.s); if (u > 0 && u < 4) t.px(x, y + 1 + (u === 3 ? 1 : 0), p.l); }
        if (q.bocado) { if (l === 'I') t.hl(x0 - 1, x0 + 1, SUELO - 5, ORO); else t.hl(x0 + 1, x0 + 3, SUELO - 5, ORO); }
        if (q.cuchilla) { t.hl(0, W, SUELO - 1, col('#c9ccd6')); t.hl(0, W, SUELO - 2, sue.d); }
        if (q.puntera) { if (l === 'I') t.hl(x0 - 3, x0 + 3, SUELO - 2, t2 ? t2.b : p.l); else t.hl(x0 + 2, x0 + 8, SUELO - 2, t2 ? t2.b : p.l); }
      });
      L.contorno(p.o);
      if (q.tacon) { const a = l === 'I' ? G.aI : G.aD - 1.4; L.rect(r(a) - (l === 'I' ? 0 : 2), SUELO - 1, 2, 2, sue.o); }
      if (q.correa) { const xa = l === 'I' ? r(G.aI) : r(G.aD + 1); L.hl(xa - 3, xa + 2, SUELO - 5, p.o); L.hl(xa - 2, xa + 2, SUELO - 4, p.b); L.px(xa + 2, SUELO - 4, ORO); }
      if (q.carita) { const ojo = col('#3d2a45'), nar = col('#e58aa0'), yt = SUELO - (q.corte || 6) - (l === 'I' ? 0 : -1); if (l === 'I') { L.px(x0 - 2, SUELO - 5, ojo); L.px(x0 + 1, SUELO - 5, ojo); L.px(x0, SUELO - 4, nar); L.px(x0 - 1, SUELO - 4, nar); for (const x of [x0 - 4, x0 + 3]) { L.px(x, yt - 1, p.o); L.px(x, yt, p.s); } } else { L.px(x0 + 5, SUELO - 5, ojo); L.px(x0 + 7, SUELO - 4, nar); L.px(x0 + 2, yt - 1, p.o); L.px(x0 + 2, yt, p.s); } }
      if (q.listones) { const y0 = r(yTob - 10), pr = 5; for (let y = y0; y <= yTob + 1; y++) { const u = ((y - y0) % pr) / pr, a = f.i(y) - .4, b = f.d(y) - .6; L.px(r(a + (b - a) * u), y, p.s); L.px(r(b - (b - a) * u), y, y & 1 ? p.d : p.s); } }
      if (q.mono) { const m = rampa(q.mono), x = l === 'I' ? r(G.aI) : r(G.aD + 5.4 * k); L.dibujo(x - 2, SUELO - 5, ['b...b', 'bbkbb', 'b...b'], { b: m.b, k: m.l }); }
      out.sobre(L);
    }
    return { cuerpo: out };
  }
  // sandalias: suela que asoma y tiras sobre el pie
  function sandalia(G, c, q) {
    const p = rampa(c), L = capa(), k = G.C.tob / 4, sue = rampa(q.suela || '#f3e3cf'), g = q.plataforma || 1, xi = G.aI, xd = G.aD + .2;
    for (let y = 0; y < g; y++) { L.tramo(SUELO - y, xi - 4.2 * k, xi + 4.4 * k, y === g - 1 && g > 1 ? sue.l : sue.b); L.tramo(SUELO - y, xd - G.C.tob / 2 - 1.6, xd + 9.6 * k, y === g - 1 && g > 1 ? sue.l : sue.b); }
    if (q.cuna) for (let y = g; y < g + 3; y++) L.tramo(SUELO - y, xd - G.C.tob / 2 - 1.6, xd + (3 - (y - g)) * k, y === g + 2 ? sue.l : sue.b);
    L.contorno(sue.o);
    const T = capa();
    const S2 = SUELO - (g - 1);   // con plataforma, el pie (y sus tiras) va arriba de la suela
    if (q.tipo === 'dedo') { for (const fo of [G.fI, G.fD]) T.perfil(G.yTob - 1, G.yTob + 1, ex(fo.i, -.4), ex(fo.d, .4), p.b); T.linea(r(xi), S2 - 3, r(G.fI.i(G.yTob + 1)) + 1, G.yTob + 1, p.b); T.linea(r(xi), S2 - 3, r(G.fI.d(G.yTob + 1)) - 2, G.yTob + 1, p.b); T.linea(r(xd + 5.6 * k), S2 - 3, r(xd + 2 * k), S2 - 6, p.b); T.linea(r(xd + 2 * k), S2 - 6, r(G.fD.d(G.yTob + 1)) - 1, G.yTob + 1, p.b); }
    else if (q.tipo === 'ancha') { T.perfil(S2 - 6, S2 - 2, [[S2 - 6, xi - 3.2 * k], [S2 - 2, xi - 4.2 * k]], [[S2 - 6, xi + 3.4 * k], [S2 - 2, xi + 4.4 * k]], p.b); T.poli([[xd - .4, S2 - 7], [xd + 4.4 * k, S2 - 5.6], [xd + 6.4 * k, S2 - 2], [xd + .4, S2 - 2]], p.b); }
    else { T.perfil(S2 - 6.6, S2 - 4.6, [[S2 - 6.6, xi - 3.4 * k], [S2 - 4.6, xi - 3.9 * k]], [[S2 - 6.6, xi + 3.4 * k], [S2 - 4.6, xi + 4 * k]], p.b); T.perfil(G.yTob - 1, G.yTob + 1, ex(G.fI.i, -.4), ex(G.fI.d, .4), p.b); T.poli([[xd + 3.4 * k, S2 - 5.2], [xd + 5 * k, S2 - 4.6], [xd + 6 * k, S2 - 2], [xd + 3.8 * k, S2 - 2]], p.b); T.perfil(G.yTob - 1, G.yTob + 1, ex(G.fD.i, -.4), ex(G.fD.d, .4), p.b); }
    volumen(T, p, 1); if (q.tela) tela(T, G, p, q, SUELO - 8, SUELO, () => xi); T.contorno(p.o); L.sobre(T);
    if (q.mono) { const m = rampa(q.mono); L.dibujo(r(xi) - 2, S2 - 6, ['b...b', 'bbkbb', 'b...b'], { b: m.b, k: m.l }); L.dibujo(r(xd + 3.4 * k) - 2, S2 - 6, ['b...b', 'bbkbb', 'b...b'], { b: m.b, k: m.l }); }
    if (q.tacon) { const a = q.tacon === 2 ? 3 : 2; L.rect(r(xd) - a, SUELO - 1, a, 2, p.o); L.rect(r(xi) + 1, SUELO - 1, a, 2, p.o); }
    return { cuerpo: L };
  }

  /* ---------- accesorios ---------- */
  const solo = fn => (G, c, q, o) => { const L = capa(); fn(L, G, rampa(c), q, o || {}, c); return { cuerpo: L }; };
  const ACC = {
    pinza: solo((L, G, p) => { const x = G.cx + 5, y = G.y0 + 1; L.dibujo(x, y, ['bbbbb', 'blbbb', 'b.b.b'], { b: p.b, l: p.h }); L.contorno(p.o); }),
    monoPelo: solo((L, G, p, q, o, c) => E.mono(L, G.cx - 8, G.y0 - 6 - (['chongo', 'topknot'].includes(o.pelo) ? 1 : 0), c)),
    aretes: solo((L, G, p) => { const { cx, y0 } = G; for (const x of [cx - 13, cx + 11]) { L.px(x, y0 + 17, ORO); L.px(x, y0 + 18, p.b); L.px(x, y0 + 19, p.l); L.px(x + 1, y0 + 19, p.s); } }),
    cadenita: solo((L, G, p) => { const { cc, yHom } = G; L.pts([[cc - 4, yHom], [cc - 3, yHom + 1], [cc - 2, yHom + 2], [cc - 1, yHom + 3], [cc + 1, yHom + 3], [cc + 2, yHom + 2], [cc + 3, yHom + 1], [cc + 3, yHom]], p.b); L.px(cc, yHom + 3, p.s); L.px(cc, yHom + 4, p.h); }),
    perlas: solo((L, G, p) => { const { cc, yHom } = G; L.pts([[cc - 4, yHom - 1], [cc - 3, yHom + 1], [cc - 1, yHom + 2], [cc + 1, yHom + 2], [cc + 3, yHom], [cc + 3, yHom - 1]], p.h); L.pts([[cc - 4, yHom], [cc - 2, yHom + 1], [cc, yHom + 2], [cc + 2, yHom + 1]], p.s); }),
    pulsera: solo((L, G, p) => { for (const b of [G.bD, G.bI]) { const [x, y, d] = b[2], w = d / 2; L.hl(r(x - w), r(x + w - 1), r(y - 1), p.b); L.px(r(x), r(y), p.h); } }),
    anillos: solo((L, G, p) => { const [x, y] = G.bD[2]; L.px(r(x - 1), r(y + 5), p.b); L.px(r(x + 1), r(y + 5), p.h); const [a, b] = G.bI[2]; L.px(r(a + 2), r(b), p.b); }),
    tobillera: solo((L, G, p) => { for (const f of [G.fI]) { const y = r(G.yTob - 3); for (let x = Math.ceil(f.i(y) - .5); x <= Math.ceil(f.d(y) - .5) - 1; x++) L.px(x, y + ((x & 1) ? 0 : 0), (x & 1) ? p.b : p.s); L.px(r(f.c(y)), y + 1, p.h); } }),
    anilloPie: solo((L, G, p) => { const x = r(G.aI); L.px(x - 2, SUELO - 3, p.b); L.px(r(G.aD + 6 * G.C.tob / 4), SUELO - 3, p.b); }),
    bolsa: solo((L, G, p, q, o, c) => {
      const [mx, my] = G.bD[2], x = r(mx - 6), y = r(my + 8);
      L.rect(x + 1, y, 11, 9, p.b); L.rect(x, y + 1, 13, 7, p.b); L.sombrear(1, 0, 2, p.b, p.s); L.sombrear(0, 1, 1, p.b, p.s);
      L.encima(t => { t.rect(x, y, 13, 3, p.l); t.hl(x + 3, x + 9, y + 3, p.l); t.hl(x + 1, x + 3, y + 1, p.h); t.px(x + 6, y + 4, ORO); t.px(x + 6, y + 5, ORO); if (q.acolchada) for (let j = 4; j < 9; j++) for (let i = 0; i < 13; i++) if ((i + j) % 4 === 0 || (i - j + 40) % 4 === 0) t.px(x + i, y + j, p.s); });
      L.contorno(p.o);
      for (let i = 0; i < 4; i++) { L.px(x + 3, y - 1 - i, i & 1 ? ORO : p.o); L.px(x + 9, y - 1 - i, i & 1 ? ORO : p.o); } L.hl(x + 4, x + 8, y - 5, ORO);
      L.dibujo(x + 9, y + 2, ['m.m', '.m.', 'm.m'], { m: '#fffaf2' });
    }),
    lentes: solo((L, G, p, q) => { const { cx, y0 } = G, y = y0 + 12; for (const x of [cx - 8, cx + 1]) { L.hl(x + 1, x + 4, y, p.b); L.hl(x + 1, x + 4, y + 5, p.b); L.vl(x, y + 1, y + 4, p.b); L.vl(x + 5, y + 1, y + 4, p.b); L.px(x + 1, y + 1, '#ffffff'); if (q.sol) L.rect(x + 1, y + 1, 4, 4, mix(p.b, '#8f6a86', .4)); } L.hl(cx - 2, cx, y + 2, p.b); L.hl(cx - 10, cx - 9, y + 1, p.b); L.hl(cx + 7, cx + 9, y + 1, p.b); }),
    boina: solo((L, G, p) => { const { cx, y0 } = G; L.elipse(cx + 1.5, y0 + 1.4, 14.4, 5.6, p.b); L.elipse(cx + 3, y0 - 1.6, 11, 4.4, p.b); L.rect(cx - 9, y0 + 4, 19, 2, p.b); volumen(L, p, 2); L.encima(t => { for (let x = cx - 9; x < cx + 11; x += 2) t.vl(x, y0 + 5, y0 + 6, p.s); TEJIDOS.peludo(t, p, {}, { y0: y0 - 7, y1: y0 + 4 }); }); L.contorno(p.o); L.px(cx + 3, y0 - 7, p.b); L.px(cx + 3, y0 - 8, p.o); }),
  };

  /* ---------- bolsas ----------
     q.forma: la silueta · q.lleva: mano (cuelga de la mano), puno (en el puño), hombro, cruzada, espalda (mochila)
     q.asa: tira, cadena, perlas, corta (asa rígida), nudo · q.tela: textura · q.adorno: lista de detalles
     La correa que sube al hombro va en `correa` (sobre las mangas y bajo el pelo de enfrente); la mochila va `atras`. */
  const FORMA_B = {
    solapa: [13, 9, (L, x, y, w, h, c) => { L.rect(x + 1, y, w - 2, h, c); L.rect(x, y + 1, w, h - 2, c); }],
    lisa: [12, 9, (L, x, y, w, h, c) => { L.rect(x + 1, y, w - 2, h, c); L.rect(x, y + 1, w, h - 2, c); L.rect(x + 1, y + h - 1, w - 2, 1, c); }],
    tote: [16, 13, (L, x, y, w, h, c) => L.poli([[x, y], [x + w, y], [x + w - 1, y + h], [x + 1, y + h]], c)],
    trapecio: [13, 9, (L, x, y, w, h, c) => L.poli([[x + 2, y], [x + w - 2, y], [x + w, y + h], [x, y + h]], c)],
    alas: [17, 9, (L, x, y, w, h, c) => { L.poli([[x + 4, y], [x + w - 4, y], [x + w - 2, y + h], [x + 2, y + h]], c); L.poli([[x, y], [x + 5, y], [x + 4, y + 5]], c); L.poli([[x + w - 5, y], [x + w, y], [x + w - 4, y + 5]], c); }],
    hobo: [14, 10, (L, x, y, w, h, c) => L.perfil(y, y + h, t => x + w / 2 - (w / 2) * Math.sqrt(Math.max(0, 1 - ((t - y) / (h + .4)) ** 2)), t => x + w / 2 + (w / 2) * Math.sqrt(Math.max(0, 1 - ((t - y) / (h + .4)) ** 2)), c)],
    luna: [16, 8, (L, x, y, w, h, c) => { const cx = x + w / 2; L.perfil(y, y + h, t => cx - (w / 2) * Math.sqrt(Math.max(0, 1 - ((t - y) / (h + .4)) ** 2)), t => cx + (w / 2) * Math.sqrt(Math.max(0, 1 - ((t - y) / (h + .4)) ** 2)), c); const M = capa(); M.elipse(cx, y - 1, w / 2 - 3, 4, c); L.quitar(M); }],
    cubeta: [11, 11, (L, x, y, w, h, c) => { L.rect(x, y + 1, w, h - 3, c); L.rect(x + 1, y + h - 2, w - 2, 1, c); L.rect(x + 2, y + h - 1, w - 4, 1, c); L.rect(x + 1, y, w - 2, 1, c); }],
    baguette: [15, 6, (L, x, y, w, h, c) => { L.rect(x + 1, y, w - 2, h, c); L.rect(x, y + 1, w, h - 2, c); }],
    sobre: [12, 7, (L, x, y, w, h, c) => L.rect(x, y, w, h, c)],
    cuadrada: [10, 8, (L, x, y, w, h, c) => { L.rect(x + 1, y, w - 2, h, c); L.rect(x, y + 1, w, h - 2, c); }],
    pouch: [12, 8, (L, x, y, w, h, c) => { L.rect(x + 2, y, w - 4, h, c); L.rect(x + 1, y + 1, w - 2, h - 2, c); L.rect(x, y + 2, w, h - 4, c); }],
    redonda: [10, 10, (L, x, y, w, h, c) => L.elipse(x + w / 2, y + h / 2, w / 2, h / 2, c)],
    burbuja: [14, 9, (L, x, y, w, h, c) => { for (let i = 0; i < 4; i++) L.elipse(x + 2 + i * (w - 4) / 3, y + h / 2, 2.6, h / 2, c); L.rect(x + 2, y, w - 4, h, c); }],
    silla: [12, 9, (L, x, y, w, h, c) => L.perfil(y, y + h, () => x, t => x + w - (t - y > h * .35 ? 4 * (1 - Math.sqrt(Math.max(0, 1 - ((t - y - h * .35) / (h * .65 + .3)) ** 2))) : 0), c)],
    cartera: [9, 6, (L, x, y, w, h, c) => L.rect(x, y, w, h, c)],
  };
  const TELA_B = {
    acolchada: (t, x, y, w, h, p) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i + j) % 4 === 0 || (i - j + 40) % 4 === 0) t.px(x + i, y + j, p.s); },
    gamuza: (t, x, y, w, h, p) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = (i * 7 + j * 5 + ((i * j) & 1)) % 9; if (k === 0) t.px(x + i, y + j, p.s); else if (k === 4) t.px(x + i, y + j, p.l); } },
    crochet: (t, x, y, w, h, p) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (i % 3 === 1 && j % 3 === 1) t.px(x + i, y + j, p.d); else if ((i + j) % 3 === 0) t.px(x + i, y + j, p.l); } },
    peludo: (t, x, y, w, h, p) => TEJIDOS.pelaje(t, p, {}, { y0: y, y1: y + h }),
    perlas: (t, x, y, w, h, p) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!(i & 1) && !(j & 1)) t.px(x + i, y + j, p.h); else if ((i + j) & 1) t.px(x + i, y + j, p.s); } },
    metal: (t, x, y, w, h, p) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = ((i >> 1) + (j >> 1)) & 1; t.px(x + i, y + j, (i + j) & 1 ? (k ? p.l : p.s) : k ? p.b : p.d); if (i % 4 === 1 && j % 4 === 1) t.px(x + i, y + j, p.h); } },
    jacquard: (t, x, y, w, h, p) => { for (let j = 1, f = 0; j < h - 1; j += 3, f++) for (let i = (f & 1) * 2 + 1; i < w - 1; i += 4) { t.px(x + i, y + j, p.l); t.px(x + i + 1, y + j + 1, p.s); t.px(x + i - 1, y + j + 1, p.s); } },
    cocodrilo: (t, x, y, w, h, p) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (j % 3 === 0 ? i & 1 : (i + ((j / 3) | 0) * 2) % 4 === 0) t.px(x + i, y + j, p.s); },
    borrega: (t, x, y, w, h, p) => TEJIDOS.borrega(t, p, {}, { y0: y, y1: y + h }),
    burbuja: (t, x, y, w, h, p) => { for (let j = 0; j < h; j++) if (j % 3 === 2) t.hl(x, x + w, y + j, p.s); else if (j % 3 === 0) for (let i = 1; i < w; i += 2) t.px(x + i, y + j, p.l); },
    monograma: (t, x, y, w, h, p) => { for (let j = 1, f = 0; j < h - 1; j += 3, f++) for (let i = (f & 1) * 2 + 1; i < w - 1; i += 4) { t.px(x + i, y + j, ORO); t.px(x + i + 1, y + j, p.d); } },
    flores: (t, x, y, w, h, p) => { const c = col('#f58fb0'); for (let j = 3, f = 0; j < h - 1; j += 4, f++) for (let i = (f & 1) * 3 + 2; i < w - 1; i += 6) { t.px(x + i, y + j, ORO); for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) t.px(x + i + a, y + j + b, c); t.px(x + i + 2, y + j + 1, '#8fb894'); } },
    lona: (t, x, y, w, h, p) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if ((i + j * 2) % 5 === 0) t.px(x + i, y + j, p.s); },
  };
  // un hilo de puntos de a hasta b (la correa, la cadena o el collar de perlas del asa)
  function hilo(K, a, b, tipo, p, grueso) {
    const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) || 1, os = mix(ORO, '#7a5a2a', .45), ps = mix(PERLA, '#bfae9c', .5);
    for (let i = 0; i <= n; i++) {
      const x = r(a[0] + (b[0] - a[0]) * i / n), y = r(a[1] + (b[1] - a[1]) * i / n);
      if (tipo === 'cadena') K.px(x, y, i & 1 ? ORO : os);
      else if (tipo === 'perlas') { K.px(x, y, i & 1 ? ps : PERLA); if (grueso) K.px(x + 1, y, i & 1 ? PERLA : ps); }
      else { K.px(x, y, p.d); if (grueso) K.px(x + 1, y, p.s); }
    }
  }
  function mochila(G, p, q) {
    const A = capa(), K = capa(), { cc, hx, yHom, yBusto, yCint } = G, x0 = r(cc - hx + 1), x1 = r(cc + hx - 1), y0 = r(yHom - 4), y1 = r(yCint + 7);
    A.rect(x0 + 2, y0, x1 - x0 - 3, y1 - y0, p.b); A.rect(x0, y0 + 2, x1 - x0 + 1, y1 - y0 - 3, p.b); A.rect(x0 + 1, y0 + 1, x1 - x0 - 1, y1 - y0 - 1, p.b);
    A.sombrear(1, 0, 2, p.b, p.s); A.sombrear(0, 1, 1, p.b, p.s);
    A.encima(t => { t.hl(x0 + 2, x1 - 2, y0 + 1, p.l); t.rect(x0 + 3, y1 - 8, x1 - x0 - 5, 6, p.l); t.hl(x0 + 3, x1 - 3, y1 - 8, ORO); t.hl(x0 + 2, x1 - 2, y0 + 4, p.d); });
    A.contorno(p.o); A.hl(cc - 2, cc + 2, y0 - 3, p.o); A.px(cc - 3, y0 - 2, p.o); A.px(cc + 3, y0 - 2, p.o); A.px(cc - 3, y0 - 1, p.o); A.px(cc + 3, y0 - 1, p.o);
    for (const s of [-1, 1]) {
      const xa = r(cc + s * (hx / 2 + 2)) - (s > 0 ? 1 : 0), yb = r(yBusto + 6);
      for (let y = r(yHom - 1); y <= yb; y++) { const x = y < yb - 3 ? xa : r(xa + s * (y - yb + 4) / 2); K.px(x, y, p.d); K.px(x + 1, y, p.s); }
      K.px(xa, r(yBusto) - 1, '#dfe3ea'); K.px(xa + 1, r(yBusto) - 1, '#dfe3ea'); K.px(xa, r(yBusto), '#9da2b3');
    }
    return { atras: A, cuerpo: null, correa: K };
  }
  function bolso(G, c, q, o) {
    const p = rampa(c);
    if (q.lleva === 'espalda') return mochila(G, p, q);
    const L = capa(), K = capa(), F = FORMA_B[q.forma || 'solapa'], w = q.w || F[0], h = q.h || F[1], lleva = q.lleva || 'mano', asa = q.asa || 'tira', ad = q.adorno || [];
    const [mx, my] = G.bD[2], jD = G.bD[0], hom = [r(G.cc + G.hx - 3), r(G.yHom)], homI = [r(G.cc - G.hx + 3), r(G.yHom)];
    const rigida = asa === 'corta' || asa === 'nudo';
    let x, y, A = null;
    if (lleva === 'mano') { x = r(mx - w / 2 + .5); y = r(my + (rigida ? 8 : 9)); A = [r(mx), r(my + 3)]; }
    else if (lleva === 'puno') { x = r(mx - w / 2 + .5); y = r(my + 4); }
    else if (lleva === 'hombro') { x = r(jD[0] + 2.5 - w / 2); y = r(q.corta ? G.yBusto + 5 : G.yCint + 3); A = hom; }
    else { x = r(mx - 3 - w / 2); y = r(G.yCint + 5); A = homI; }
    const cx = x + (w >> 1);
    F[2](L, x, y, w, h, p.b);
    L.sombrear(1, 0, 2, p.b, p.s); L.sombrear(0, 1, 1, p.b, p.s); L.sombrear(-1, 0, 1, p.b, p.l);
    L.encima(t => {
      if (q.tela && TELA_B[q.tela]) TELA_B[q.tela](t, x, y, w, h, p);
      if (q.solapa) { const s = q.solapa === true ? 3 : q.solapa; t.rect(x, y, w, s, p.l); for (let i = 0; i < w; i++) { const d = Math.max(0, 2 - Math.abs(i - (w - 1) / 2) / 2); if (d >= 1) t.px(x + i, y + s, p.l); t.px(x + i, y + s + (d >= 1 ? 1 : 0), p.s); } t.hl(x + 1, x + 3, y + 1, p.h); }
      else t.hl(x + 1, x + w - 2, y, p.l);
    });
    // peluda: mechones sueltos en la orilla
    if (q.tela === 'peludo') { const M = L.copia(); M.contorno(p.l); M.quitar(L); M.cada((i, j) => ((i * 7 + j * 3) % 3 === 0 ? p.l : null)); L.sobre(M); }
    L.contorno(p.o);
    // el asa
    if (lleva === 'mano' && rigida) {
      const a = cx - 3, b = cx + 3;
      if (asa === 'nudo') { const N = capa(); N.tubo([[a, y + 1, 2.6], [a, y - 3, 2.6], [cx, y - 5, 3], [b, y - 3, 2.6], [b, y + 1, 2.6]], p.b); N.sombrear(1, 0, 1, p.b, p.s); N.elipse(cx + .5, y - 4.5, 2.2, 2, p.l); N.px(cx, y - 5, p.h); N.contorno(p.o); L.sobre(N); }
      else { L.vl(a, y - 3, y - 1, p.o); L.vl(b, y - 3, y - 1, p.o); L.hl(a + 1, b - 1, y - 4, p.o); L.vl(a + 1, y - 3, y - 1, q.tela === 'crochet' ? p.l : p.d); L.vl(b - 1, y - 3, y - 1, p.d); }
    } else if (A) {
      const T = lleva === 'mano' ? L : K, a = [x + 2, y - 1], b = [x + w - 3, y - 1];
      if (lleva === 'cruzada') { hilo(K, [x + w - 2, y - 1], A, asa, p, true); hilo(K, [x + 1, y - 1], [x - 1, y - 3], asa, p, true); }
      else { hilo(T, a, A, asa, p, asa === 'tira' && w > 13); hilo(T, b, A, asa, p, asa === 'tira' && w > 13); if (asa === 'perlas') { hilo(T, [a[0] + 1, a[1]], [A[0] + 1, A[1]], 'cadena', p); } }
    }
    // los detalles
    const D = capa();
    for (const k of ad) {
      if (k === 'hebilla') { D.rect(cx - 1, y + 3, 3, 3, ORO); D.px(cx, y + 4, p.d); D.vl(cx, y, y + 2, p.d); }
      else if (k === 'broche') { D.rect(cx - 1, y + 3, 2, 2, ORO); D.px(cx - 1, y + 3, PERLA); }
      else if (k === 'candado') { D.rect(cx - 1, y + 4, 3, 2, ORO); D.px(cx, y + 5, mix(ORO, '#6a4a2a', .5)); D.px(cx - 1, y + 3, ORO); D.px(cx + 1, y + 3, ORO); D.px(cx, y + 2, ORO); }
      else if (k === 'cierre') { for (let i = x + 1; i < x + w - 1; i++) D.px(i, y + 1, i & 1 ? ORO : mix(ORO, '#7a5a2a', .45)); D.vl(x + w - 3, y + 2, y + 3, ORO); }
      else if (k === 'cordon') { for (let i = x + 1; i < x + w - 1; i += 2) D.px(i, y + 1, p.d); D.hl(x, x + w - 1, y + 2, p.s); D.linea(cx - 1, y + 2, cx - 2, y + 6, p.o); D.linea(cx + 1, y + 2, cx + 2, y + 6, p.o); D.px(cx - 2, y + 7, ORO); D.px(cx + 2, y + 7, ORO); }
      else if (k === 'flores') { const fc = mix(c, '#ffffff', .45); for (const [i, j] of [[3, 3], [w - 4, 2], [w >> 1, h - 3], [2, h - 2]]) { for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) D.px(x + i + a, y + j + b, fc); D.px(x + i, y + j, p.d); } }
      else if (k === 'mono') { const m = mono(G, cx, y + 1, q.cMono || c); D.sobre(m); }
      else if (k === 'charms') { const xr = x + w - 1; D.vl(xr, y + 1, y + 3, ORO); D.px(xr - 1, y + 5, '#d2485a'); D.px(xr + 1, y + 6, '#d2485a'); D.px(xr - 1, y + 4, '#6f9c63'); D.px(xr, y + 4, '#6f9c63'); D.px(xr + 1, y + 5, '#6f9c63'); D.dibujo(xr + 1, y + 1, ['h.h', 'hhh', '.h.'], { h: '#f58fb0' }); D.px(xr - 2, y + 4, PERLA); D.px(xr - 2, y + 5, mix(PERLA, '#bfae9c', .5)); D.contorno(p.o); }
      else if (k === 'panuelo') { const s = rampa(q.c2 || '#d2485a'), a = cx - 3; D.rect(a - 1, y - 3, 3, 2, s.b); D.px(a, y - 3, s.l); D.linea(a - 1, y - 1, a - 3, y + 4, s.b); D.linea(a, y - 1, a - 2, y + 4, s.s); D.linea(a + 1, y - 1, a + 1, y + 3, s.b); D.px(a - 2, y + 1, PERLA); D.px(a + 1, y + 1, PERLA); D.contorno(s.o); }
      else if (k === 'encaje') { for (let i = 0; i < w; i++) { D.px(x + i, y + h, i % 3 === 1 ? PERLA : mix(PERLA, '#d8ccc0', .4)); if (i % 3 === 1) D.px(x + i, y + h + 1, PERLA); } }
    }
    L.sobre(D);
    return { cuerpo: L, correa: K };
  }

  /* ---------- joyería ----------
     Una función para todas: q.donde (cuello, orejas, munecas, manos, piesAcc) y q.tipo dicen qué dibujar.
     Los dijes (corazón, trébol, moño...) son dibujos chiquitos que también usa el acercamiento de la cara. */
  BB.DIJES = {
    corazon: ['h.h', 'hhh', '.h.'], trebol: ['.h.', 'hwh', '.h.'], mono: ['h.h', '.d.', 'h.h'], cruz: ['.h.', 'hhh', '.h.', '.h.'],
    luna: ['.hh', 'h..', '.hh'], perla: ['ww', 'ws'], punto: ['w'], aro: ['.h.', 'h.h', '.h.'],
  };
  const PIEDRAS = BB.PIEDRAS = ['#f58fb0', '#8fc3e8', '#f7d26a', '#9ccf9a', '#cbb7ee'];
  function joya(G, c, q, o) {
    const L = capa(), p = rampa(c), { cc, yHom, cx, y0 } = G, met = i => (i & 1 ? p.b : p.l), pal = { h: p.b, d: p.d, w: PERLA, s: mix(PERLA, '#bfae9c', .5) }, t = q.tipo;
    // collares: una cadena en curva (w: medio ancho, d: cuánto baja)
    const cadena = (w, d, f) => { for (let x = -w; x < w; x++) { const y = yHom + r(d * (1 - ((x + .5) / (w + .5)) ** 2)); (f || ((X, Y, i) => L.px(X, Y, met(i))))(cc + x, y, x + w); } };
    if (q.donde === 'cuello') {
      const fondoV = (w, d) => yHom + r(d * (1 - (.5 / (w + .5)) ** 2));
      if (t === 'gargantilla') { const n = G.C.cuello; L.hl(r(cc - n), r(cc + n) - 1, yHom - 2, p.b); L.hl(r(cc - n) + 1, r(cc + n) - 2, yHom - 1, p.s); if (q.dije) L.dibujo(cc - 1, yHom, BB.DIJES[q.dije], pal); }
      else if (t === 'capas') { cadena(4, 2); cadena(5, 6); L.px(cc - 1, fondoV(5, 6) + 1, PERLA); L.px(cc, fondoV(5, 6) + 1, PERLA); }
      else if (t === 'largo') { cadena(5, 10); L.dibujo(cc - 2, fondoV(5, 10) + 1, ['.hh.', 'h..h', 'h..h', '.hh.'], pal); }
      else if (t === 'chaquira') cadena(5, 4, (X, Y, i) => L.px(X, Y, i % 2 ? c : PIEDRAS[(i >> 1) % PIEDRAS.length]));
      else if (t === 'ramitas') { cadena(5, 4, (X, Y, i) => { L.px(X, Y, p.d); if (i % 3 === 1) { L.px(X, Y + 1, '#f6c3d2'); L.px(X, Y - 1, '#9ccf9a'); } }); }
      else if (t === 'dijes') { cadena(5, 4); for (const [x, k] of [[-3, '#f58fb0'], [0, PERLA], [3, '#8fc3e8']]) { const y = yHom + r(4 * (1 - ((x + .5) / 5.5) ** 2)); L.px(cc + x, y + 1, p.d); L.px(cc + x, y + 2, k); } }
      else if (t === 'gruesa') { cadena(5, 4, (X, Y, i) => { L.px(X, Y, i & 1 ? p.l : p.s); L.px(X, Y + 1, i & 1 ? p.s : p.d); }); }
      else { cadena(4, 3); if (q.dije) { const f = BB.DIJES[q.dije]; L.dibujo(cc - (f[0].length >> 1), yHom + 4, f, pal); } }
    } else if (q.donde === 'orejas') {
      for (const s of [-1, 1]) {
        const x = s < 0 ? cx - 13 : cx + 11, y = y0 + 17, fuera = x + s;
        if (t === 'aro') { L.px(x, y, p.b); L.px(fuera, y + 1, p.b); L.px(fuera, y + 2, p.s); L.px(x, y + 3, p.s); L.px(x - s, y + 2, p.l); L.px(x - s, y + 1, p.l); }
        else if (t === 'huggie') { L.px(x, y, p.l); L.px(fuera, y, p.b); L.px(x, y + 1, p.s); }
        else if (t === 'colgante') { L.px(x, y, ORO); L.px(x, y + 1, p.l); L.px(x, y + 2, p.b); L.px(x, y + 3, p.s); }
        else if (t === 'broquel') { L.px(x, y, p.l); }
        else if (t === 'flor') { L.px(x, y, ORO); L.px(fuera, y, p.b); L.px(x, y + 1, p.b); L.px(x - s, y, p.b); L.px(x, y - 1, p.l); }
        else if (t === 'mono') { L.px(x - 1, y, p.b); L.px(x + 1, y, p.b); L.px(x, y, p.d); L.px(x - 1, y + 1, p.s); L.px(x + 1, y + 1, p.s); }
        else if (t === 'pompon') { L.px(x, y, ORO); L.rect(x - 1, y + 1, 3, 2, p.b); L.px(x, y + 3, p.s); L.px(x - 1, y + 1, p.l); }
        else if (t === 'grande') { L.px(x, y, p.b); L.px(x, y + 1, PERLA); L.hl(x - 1, x + 1, y + 2, p.b); L.px(x - 1, y + 3, '#cbe4f2'); L.px(x + 1, y + 3, '#cbe4f2'); L.px(x, y + 3, p.s); L.px(x, y + 4, '#cbe4f2'); }
        else if (t === 'piercings') { const xe = s < 0 ? cx - 13 : cx + 11; L.px(xe, y0 + 13, p.l); L.px(xe, y0 + 15, p.b); L.px(x, y, p.l); }
      }
    } else if (q.donde === 'munecas') {
      for (const b of [G.bD, G.bI]) {
        if (q.soloUna && b === G.bD) continue;
        const [x, y, d] = b[2], w = d / 2, a = r(x - w), z = r(x + w - 1), Y = r(y - 1);
        if (t === 'brazaletes') { L.hl(a, z, Y, p.l); L.hl(a, z, Y - 2, p.b); L.px(r(x), Y - 1, p.s); }
        else if (t === 'reloj') { if (b === G.bD) continue; L.hl(a, z, Y, p.d); L.rect(r(x) - 1, Y - 1, 2, 2, PERLA); L.px(r(x), Y, '#bfae9c'); }
        else if (t === 'perlas') { for (let i = a; i <= z; i++) L.px(i, Y, (i & 1) ? PERLA : mix(PERLA, c, .5)); L.px(r(x), Y + 1, mix(PERLA, '#bfae9c', .5)); }
        else if (t === 'tennis') { for (let i = a; i <= z; i++) L.px(i, Y, (i & 1) ? '#ffffff' : p.b); }
        else if (t === 'dijes') { L.hl(a, z, Y, p.b); L.px(a + 1, Y + 1, '#f58fb0'); L.px(z - 1, Y + 1, PERLA); }
      }
      if (t === 'brazo') { const [ax, ay] = G.bD[0], [ex, ey] = G.bD[1], x = r(ax + (ex - ax) * .4), y = r(ay + (ey - ay) * .4), n = Math.ceil(G.C.brazo / 2); for (let i = -n; i < n; i++) L.px(x + i, y, (i & 1) ? PERLA : mix(PERLA, '#bfae9c', .5)); L.dibujo(x - 1, y - 1, ['h.h', '.d.', 'h.h'], { h: p.b, d: p.d }); }
    } else if (q.donde === 'manos') {
      const [x, y] = G.bD[2], [a, b] = G.bI[2], X = r(x - 1), Y = r(y + 5), A = r(a + 2), B = r(b);
      if (t === 'mono') { L.px(X - 1, Y, p.b); L.px(X, Y, p.d); L.px(X + 1, Y, p.b); L.px(X - 1, Y - 1, p.l); L.px(X + 1, Y - 1, p.l); }
      else if (t === 'flor') { L.px(X, Y, ORO); L.px(X - 1, Y, p.b); L.px(X + 1, Y, p.b); L.px(X, Y - 1, p.l); L.px(X, Y + 1, p.s); }
      else if (t === 'solitario') { L.px(X, Y, p.b); L.px(X, Y - 1, '#ffffff'); L.px(A, B, p.b); }
      else if (t === 'perla') { L.px(X, Y, p.b); L.px(X, Y - 1, PERLA); L.px(X + 1, Y - 1, mix(PERLA, '#bfae9c', .5)); }
      else if (t === 'filigrana') { L.px(X - 1, Y, p.s); L.px(X, Y, p.l); L.px(X + 1, Y, p.s); L.px(X, Y + 1, p.b); L.px(A, B, p.l); L.px(A + 1, B, p.s); }
      else if (t === 'gruesos') { L.rect(X - 1, Y, 2, 2, p.b); L.px(X - 1, Y, p.l); L.rect(X + 1, Y + 1, 2, 1, p.s); L.rect(A, B, 2, 2, p.b); L.px(A, B, p.l); }
    } else if (q.donde === 'piesAcc') {
      const xa = r(G.aI), k = G.C.tob / 4;
      for (let i = 0; i <= 5; i++) L.px(r(xa - 2.5 * k + i * .9), r(G.yTob + 1 + i), met(i));
      for (let i = 0; i <= 5; i++) L.px(r(xa + 2.5 * k - i * .5), r(G.yTob + 1 + i), met(i + 1));
      L.px(xa - 2, SUELO - 3, p.b); L.px(r(xa - 2.5 * k + 5 * .9) - 1, SUELO - 4, PERLA);
    }
    return { cuerpo: L };
  }
  /* ---------- accesorios (tanda 9) ----------
     q.tipo dice qué es. Lo del pelo va encima del pelo; audífonos y orejeras ponen su diadema en `sobrePelo`. */
  // dónde va la liga de cada peinado: [x, y desde la coronilla, ancho, alto, dos lados]
  const ATADO = { chongo: [0, -1.5, 11, 3], topknot: [0, .2, 9, 3], coleta: [3, -1.4, 5, 6], espacio: [9, 1.4, 7, 3, 1], bailarina: [0, -.6, 9, 2.6], burbujas: [3.6, -1.2, 4, 5], coletaBaja: [9, 24.6, 6, 4.4], coletasBajas: [9.2, 24.6, 5, 3.6, 1], chongoLado: [10.4, 17, 6, 2.6], coletitas: [6.8, .8, 4, 3.2, 1], chongoRizado: [0, -1.6, 11, 3], coletaPulida: [3.4, -1.4, 4, 5], espacioFleco: [9, 1.4, 7, 3, 1], chongoLadoLiso: [10.2, 17.4, 6, 2.6],
    // parte 18
    mediaEspacio: [6.2, .6, 5, 2.4, 1], coletaTrenzada: [3.4, -1.4, 4, 5], coletasAltas: [7.4, -.6, 4.4, 4, 1], coletaFleco: [3.4, -1.4, 4, 5], chongoMechones: [0, -1.4, 11, 3], chongoTrenzado: [0, -1.4, 10, 3], chongosBajos: [10.4, 18.8, 5, 2.4, 1] };
  function acc(G, c, q, o) {
    const L = capa(), S = capa(), p = rampa(c), { cx, y0, cc, yHom, yBusto, yCint, hx } = G, t = q.tipo, sk = x => mix(x, '#ffffff', .55);
    const arco = (y, ancho, baja) => x => y + r(baja * ((x - cx + .5) / (ancho + .5)) ** 2);
    const fin = (K, n = 1) => { K.sombrear(1, 0, n, p.b, p.s); K.sombrear(0, -1, 1, p.b, p.l); K.contorno(p.o); return K; };
    const peludo = K => K.encima(m => TEJIDOS.pelaje(m, p, {}, { y0: 0, y1: E.H }));
    switch (t) {
      /* ----- pelo ----- */
      case 'scrunchie': {
        const a = ATADO[o.pelo];
        if (a) { for (const s of a[4] ? [-1, 1] : [1]) { const x = cx + s * a[0], y = y0 + a[1]; L.elipse(x + .5, y + .5, a[2] / 2 + .6, a[3] / 2 + .6, p.b); for (let i = 0; i < a[2]; i += 2) L.px(r(x - a[2] / 2 + i + 1), r(y - a[3] / 2), p.l); } fin(L); L.encima(m => { for (let x = 0; x < E.W; x += 2) m.vl(x, y0 - 6, y0 + 4, p.s); }); }
        else { const [x, y, d] = G.bI[2]; L.elipse(x, y - 1, d / 2 + 1.4, 1.8, p.b); fin(L); L.px(r(x) - 1, r(y) - 2, p.l); }
        break;
      }
      case 'monoChico': L.dibujo(cx + 5, y0 + 2, ['bb.bb', 'bbdbb', 'bb.bb', '.s.s.', 's...s'], { b: p.b, d: p.d, s: p.s }); L.contorno(p.o); break;
      case 'flor': L.dibujo(cx + 7, y0 + 4, ['.ll.', 'lbbl', 'bdbs', '.ss.'], { l: p.l, b: p.b, d: p.d, s: p.s }); L.contorno(p.o); L.px(cx + 6, y0 + 8, '#7fae78'); L.px(cx + 5, y0 + 8, '#5f8f5a'); break;
      case 'diadema': case 'toalla': {
        const g = t === 'toalla' ? 4 : 3, f = arco(y0 - (t === 'toalla' ? 1 : 2), 11, 7);
        for (let x = cx - 11; x <= cx + 10; x++) L.vl(x, f(x), f(x) + g - 1, p.b);
        L.encima(m => { for (let x = cx - 11; x <= cx + 10; x++) { m.px(x, f(x), p.l); m.px(x, f(x) + g - 1, p.s); if (t === 'toalla' && (x * 3 + f(x)) % 4 === 0) m.px(x, f(x) + 1, p.l); } });
        L.contorno(p.o);
        if (t === 'toalla') { const y = f(cx) - 2; L.dibujo(cx - 3, y - 2, ['bb...bb', 'bbb.bbb', '.bbdbb.'], { b: p.b, d: p.d }); L.contorno(p.o); }
        break;
      }
      case 'pinzaMono': L.sobre(mono(G, cx + 6, y0 + 1, c)); break;
      case 'mariposas': for (const [x, y] of [[cx + 5, y0 + 2], [cx + 8, y0 + 6], [cx - 9, y0 + 4]]) { L.dibujo(x - 1, y - 1, ['b.b', 'ldl', 's.s'], { b: p.b, l: p.l, d: p.d, s: p.s }); } L.contorno(p.o); break;
      case 'pasador': for (let i = 0; i < 6; i++) { L.px(cx + 4 + i, y0 + 4 - (i >> 1), i & 1 ? p.l : p.b); L.px(cx + 4 + i, y0 + 5 - (i >> 1), i & 1 ? p.b : p.s); } L.contorno(p.o); break;
      case 'miniPinzas': for (const [x, y] of [[cx - 9, y0 + 5], [cx - 7, y0 + 2], [cx - 4, y0 + 1]]) { L.hl(x, x + 2, y, p.b); L.px(x + 1, y + 1, p.s); } L.contorno(p.o); break;
      case 'pedreria': for (const [x, y] of [[cx + 5, y0 + 2], [cx + 7, y0 + 5]]) for (let i = 0; i < 4; i++) L.px(x + i, y + i, i & 1 ? PERLA : sk(p.l)); L.px(cx + 5, y0 + 2, '#ffffff'); break;
      /* ----- lentes ----- */
      case 'antifaz': { const y = y0 + 11; L.rect(cx - 10, y, 21, 5, p.b); L.rect(cx - 11, y + 1, 23, 3, p.b); L.encima(m => { m.hl(cx - 9, cx + 9, y, p.l); m.px(cx - 6, y + 1, sk(p.l)); m.px(cx + 5, y + 1, sk(p.l)); m.hl(cx - 1, cx, y + 4, p.s); }); fin(L); L.hl(cx - 13, cx - 12, y + 2, p.s); L.hl(cx + 12, cx + 13, y + 2, p.s); break; }
      case 'sol': case 'corazon': {
        const y = y0 + 12, vidrio = t === 'corazon' ? mix(c, '#d2485a', .55) : mix(p.d, '#2b1d26', .55);
        for (const x of [cx - 8, cx + 1]) {
          if (t === 'corazon') L.dibujo(x, y, ['vv.vv.', 'vvvvvv', '.vvvv.', '..vv..'], { v: vidrio });
          else { L.rect(x, y, 6, 5, vidrio); L.hl(x, x + 5, y, p.b); }
          L.px(x + 1, y + 1, '#ffffff');
        }
        L.contorno(p.o); L.hl(cx - 2, cx, y + 1, p.b); L.hl(cx - 10, cx - 9, y + 1, p.b); L.hl(cx + 7, cx + 9, y + 1, p.b);
        break;
      }
      /* ----- gorros ----- */
      case 'bucket': { L.elipse(cx + .5, y0 - 1, 11.5, 7.5, p.b); L.rect(cx - 11, y0 - 1, 23, 4, p.b); L.elipse(cx + .5, y0 + 3.5, 15, 2.6, p.b); fin(L); L.encima(m => { m.hl(cx - 11, cx + 11, y0 + 2, p.d); for (let x = cx - 14; x <= cx + 14; x += 2) m.px(x, y0 + 5, p.s); }); break; }
      case 'sombrero': { L.elipse(cx + .5, y0 - 2, 10, 6, p.b); L.elipse(cx + .5, y0 + 2.5, 21, 3, p.b); fin(L); L.encima(m => m.hl(cx - 10, cx + 10, y0, mix(c, '#3d2a45', .25))); L.sobre(mono(G, cx + 14, y0, mix(c, '#fffaf5', .35))); break; }
      case 'beanie': { L.elipse(cx + .5, y0 + .5, 13, 9.5, p.b); const M = capa(); M.rect(0, y0 + 5, E.W, 40, 1); L.quitar(M); L.rect(cx - 13, y0 + 2, 27, 4, p.b); peludo(L); fin(L); L.encima(m => m.hl(cx - 13, cx + 13, y0 + 2, p.s)); break; }
      /* ----- bufandas ----- */
      case 'bufanda': case 'bufandaPeluda': {
        const n = G.C.cuello + 3; L.rect(r(cc - n), yHom - 3, r(2 * n), 6, p.b); L.rect(r(cc - n) + 1, yHom - 4, r(2 * n) - 2, 1, p.b);
        L.poli([[cc + 1, yHom + 1], [cc + 6, yHom + 1], [cc + 7, yBusto + 9], [cc + 2, yBusto + 9]], p.b);
        if (t === 'bufandaPeluda') peludo(L); else L.encima(m => { for (let x = 0; x < E.W; x += 2) m.vl(x, yHom - 4, yBusto + 9, p.s); m.hl(0, E.W, yHom - 1, p.d); });
        fin(L); for (let x = cc + 2; x <= cc + 7; x += 2) L.vl(x, yBusto + 10, yBusto + 12, p.b);
        break;
      }
      case 'estola': { L.perfil(yHom - 3, yHom + 7, [[yHom - 3, cc - 6], [yHom + 1, cc - hx - 2], [yHom + 7, cc - hx - 1]], [[yHom - 3, cc + 6], [yHom + 1, cc + hx + 2], [yHom + 7, cc + hx + 1]], p.b); const M = capa(); M.elipse(cc, yHom + 7, 6, 5, 1); L.quitar(M); peludo(L); fin(L); const B = L.copia(); B.contorno(p.l); B.quitar(L); B.cada((x, y) => ((x * 5 + y * 3) % 3 === 0 ? p.l : null)); L.sobre(B); break; }
      /* ----- cuello ----- */
      case 'panuelo': { const n = G.C.cuello; L.hl(r(cc - n), r(cc + n) - 1, yHom - 2, p.b); L.hl(r(cc - n), r(cc + n) - 1, yHom - 1, p.s); L.dibujo(r(cc + n) - 2, yHom - 3, ['bb.', 'bdb', '.bs', '.b.s', 'b...s'], { b: p.b, d: p.d, s: p.s }); L.contorno(p.o); break; }
      case 'gafete': { const n = G.C.cuello; L.linea(r(cc - n), yHom - 1, cc - 1, yBusto + 2, p.b); L.linea(r(cc + n) - 1, yHom - 1, cc, yBusto + 2, p.b); L.rect(cc - 2, yBusto + 3, 5, 6, '#fffaf5'); L.hl(cc - 2, cc + 2, yBusto + 3, p.b); L.hl(cc - 1, cc + 1, yBusto + 6, '#c4bccf'); L.hl(cc - 1, cc, yBusto + 7, '#c4bccf'); L.contorno(p.o); break; }
      /* ----- en la mano ----- */
      case 'telefono': { const [x, y] = G.bD[2], X = r(x - 2), Y = r(y - 3); L.rect(X, Y, 4, 8, p.b); L.px(X, Y, p.l); L.px(X + 1, Y + 1, p.d); L.px(X + 1, Y + 2, p.d); L.vl(X + 3, Y + 1, Y + 7, p.s); L.contorno(p.o); break; }
      case 'paraguas': {
        const [x, y] = G.bD[2], X = r(x), top = y0 - 12, D = capa();
        D.elipse(cx + 2.5, top + 13, 20, 13, 1); const M = capa(); M.rect(0, top + 13, E.W, 30, 1); D.quitar(M);
        D.cada((i, j) => ((i + j) % 3 === 0 ? mix(c, '#ffffff', .6) : null)); L.sobre(D);
        const B = capa(); B.elipse(cx + 2.5, top + 13, 20, 13, 1); B.quitar(M); const O = B.copia(); O.contorno(p.b); O.quitar(B); L.sobre(O); L.hl(cx - 17, cx + 22, top + 12, p.b);
        for (const dx of [-10, 0, 10]) L.linea(cx + 2 + dx * .4, top, cx + 2 + dx, top + 12, mix(c, '#ffffff', .3));
        L.vl(X, top, r(y) + 6, p.d); L.px(X - 1, r(y) + 7, p.d); L.px(X - 2, r(y) + 6, p.d);
        break;
      }
      /* ----- cintura ----- */
      case 'cinturon': { const y = r(G.yCad - 3), a = r(G.tI(y + .5)) - 1, b = r(G.tD(y + .5)) + 1, m = r(G.cen(y)); L.rect(a, y, b - a, 2, p.b); L.encima(k => k.hl(a, b, y, p.l)); L.rect(m - 1, y - 1, 4, 4, ORO); L.rect(m, y, 2, 2, p.d); L.contorno(p.o); for (const x of [a + 3, b - 4]) L.vl(x, y, y + 1, p.s); break; }
      /* ----- orejas ----- */
      case 'audifonos': case 'orejeras': {
        const f = arco(y0 - 3, 12, 15); for (let x = cx - 13; x <= cx + 12; x++) { const yy = f(x); if (yy < y0 + 12) S.vl(x, yy, yy + (t === 'audifonos' ? 1 : 0), t === 'audifonos' ? p.d : mix(c, '#c4bccf', .4)); }
        for (const x of [cx - 15, cx + 11]) { if (t === 'audifonos') { S.rect(x, y0 + 11, 5, 8, p.b); S.rect(x + (x < cx ? 3 : 0), y0 + 12, 2, 6, p.s); } else S.elipse(x + 2.5, y0 + 15, 3.6, 4.2, p.b); }
        if (t === 'orejeras') peludo(S); fin(S); L.px(cx - 13, y0 + 15, p.b);
        return { cuerpo: L, sobrePelo: S };
      }
      case 'cable': { for (const x of [cx - 13, cx + 11]) { L.rect(x, y0 + 16, 2, 2, p.b); L.px(x, y0 + 16, sk(p.l)); } L.linea(cx - 12, y0 + 18, cc - 1, yBusto - 2, p.s); L.linea(cx + 11, y0 + 18, cc, yBusto - 2, p.s); L.vl(cc, yBusto - 1, yCint + 6, p.s); L.px(cc, yBusto - 2, p.d); break; }
      /* ----- guantes y liga ----- */
      case 'guantes': {
        const [dx, dy, dd] = G.bD[2], [ix, iy, id] = G.bI[2], pal = { s: p.b, d: p.s, n: p.b, a: p.s };
        L.dibujo(r(dx - 2.6), r(dy + .4), ['.sss.', 'sssss', 'sssss', 'ssssd', 's.sdd', 's.sds', '..sdd'], pal); L.dibujo(r(ix - 1.4), r(iy - 2.4), ['.sss..', 'sssss.', 'ssssss', '.sssdd', '..sssd'], pal);
        L.rect(r(dx - dd / 2) - 1, r(dy) - 2, r(dd) + 2, 3, p.b); L.rect(r(ix - id / 2) - 1, r(iy) - 3, r(id) + 2, 2, p.b);
        L.encima(m => { for (let x = 0; x < E.W; x += 2) m.vl(x, r(dy) - 2, r(dy), p.s); for (let x = 0; x < E.W; x += 2) m.vl(x, r(iy) - 3, r(iy) - 2, p.s); m.px(r(dx) - 1, r(dy) + 3, p.l); });
        L.contorno(p.o); break;
      }
      case 'liga': { const [x, y, d] = G.bI[2], w = d / 2; for (let i = r(x - w); i <= r(x + w - 1); i++) { L.px(i, r(y - 1), (i & 1) ? p.b : p.s); L.px(i, r(y), (i & 1) ? p.s : p.b); } L.px(r(x + w), r(y - 1), p.b); break; }
    }
    return S.colores() ? { cuerpo: L, sobrePelo: S } : { cuerpo: L };
  }

  // la miniatura de cada joya, dibujada a mano según su tipo (b metal, l luz, s sombra, d oscuro, w perla, g oro)
  const par = f => f.map(x => x + '..' + x);
  const ARETES_I = { aro: ['.b.', 'b.b', 'b.b', 'sbs'], huggie: ['bb', 'b.', 'sb'], colgante: ['.g.', '.g.', '.l.', 'lbs', '.s.'], broquel: ['lb', 'bs'], flor: ['.b.', 'bgb', '.s.'], mono: ['b.b', 'bdb', 's.s'], pompon: ['.g.', 'lbb', 'bbs', '.s.'], grande: ['.b.', '.w.', 'bbb', 'w.w', '.w.'], piercings: ['b.', '.b', '..', 'lb'] };
  const RING = ['..bbbbbb..', '.b......b.', 'b........b', 'b........b', '.s......s.', '..ssssss..'];
  const PULSERAS_I = { brazaletes: ['..bbbbbb..', '.llllllll.', 'b........b', 'b........b', '.s......s.', '..ssssss..'], reloj: ['..dddddd..', '.d......d.', 'd...ww...d', 'd...ws...d', '.d......d.', '..dddddd..'], perlas: ['..wswsws..', '.s......s.', 'w........w', 's........s', '.w......w.', '..swswsw..'], tennis: ['..blblbl..', '.l......l.', 'b........b', 'l........l', '.b......b.', '..lblblb..'], dijes: [...RING, '...w..l...'], brazo: ['..wswsws..', '.s.b.b..s.', 'w...d....w', 's..b.b...s', '.w......w.', '..swswsw..'] };
  const ANILLOS_I = { mono: ['b.b', 'bdb'], flor: ['.l.', 'lgl', '.s.'], solitario: ['.w.', 'www'], perla: ['ww', 'ws'], filigrana: ['lsl', 'sls'], gruesos: ['bbbb', 'llll'] };
  function iconoJoya(q) {
    const t = q.tipo;
    if (q.donde === 'orejas') return par(ARETES_I[t] || ARETES_I.broquel);
    if (q.donde === 'munecas') return PULSERAS_I[t] || RING;
    if (q.donde === 'manos') { const top = ANILLOS_I[t] || ['.b.']; return [...top.map(x => '.'.repeat((8 - x.length) >> 1) + x), '..bbbb..', '.b....b.', '.b....b.', '..ssss..']; }
    if (q.donde === 'piesAcc') return ['b.........', '.l........', '..b...b...', '...l.l.l..', '....b...w.', '.........b'];
    const V = ['b........b', 'b........b', '.b......b.', '..b....b..', '...bbbb...'];
    if (t === 'gargantilla') return ['bbbbbbbbbb', 'ssssssssss', '....w.....'];
    if (t === 'capas') return ['b..........b', '.b........b.', '..bbbbbbbb..', '.b........b.', '..b......b..', '...bbbbbb...', '.....w......'];
    if (t === 'largo') return ['b......b', 'b......b', '.b....b.', '.b....b.', '..b..b..', '..b..b..', '...bb...', '..b..b..', '...bb...'];
    if (t === 'chaquira') return ['w........l', 'b........w', '.l......b.', '..w....l..', '...blwb...'];
    if (t === 'ramitas') return ['d........d', 'd........d', '.w......l.', '..l....w..', '...dwld...'];
    if (t === 'dijes') return [...V, '..w..l..w.'];
    if (t === 'gruesa') return ['bl......bl', 'ls......ls', '.bl....bl.', '..ls..ls..', '...blbl...'];
    const d = BB.DIJES[q.dije]; return d ? [...V, ...d.map(x => '....' + x.replace(/h/g, 'b'))] : V;
  }

  const conCubre = (fn, cubre) => (G, c, q, o) => { const v = fn(G, c, o); v.cubre = cubre(G); v.yCuello = G.yHom + 2; return v; };
  BB.VESTIR = {
    arriba, pantalon, corto, falda, vestido, conjunto, calceta, medias, calentador, zapato, sandalia, bolso, joya, acc, ...ACC,
    // los dibujos aprobados en la prueba de arte, tal cual
    hoodie: conCubre(PRENDAS.hoodie, G => ({ torso: [G.yHom + 9, G.yEntre - 1], piernas: [G.yEntre, G.yEntre + 3], brazos: 1 })),
    sueterHombro: conCubre(PRENDAS.sueter, G => ({ torso: [G.yHom + 12, G.yCint], brazos: 0 })),
    vestidoPunto: conCubre(PRENDAS.vestido, G => ({ torso: [G.yHom + 9, G.yEntre - 1], piernas: [G.yEntre, G.yEntre + 11], brazos: 1 })),
    pants: conCubre(PRENDAS.pants, G => ({ torso: [G.yCint + 6, G.yEntre - 1], piernas: [G.yEntre, G.yTob - 2] })),
    faldaPlisada: conCubre(PRENDAS.falda, G => ({ torso: [G.yCint, G.yEntre - 1], piernas: [G.yEntre, G.yEntre + 10] })),
    calcetasAltas: conCubre(PRENDAS.calcetas, G => ({ piernas: [G.yRod + 8, G.yTob - 1] })),
    chanclas: conCubre(PRENDAS.chanclas, () => ({})), flats: conCubre(PRENDAS.flats, () => ({})), pantuflas: conCubre(PRENDAS.pantuflas, () => ({})),
    botasAltas: conCubre(PRENDAS.botas, G => ({ piernas: [G.yRod + 6, G.yTob - 1] })),
    pijamaSatin(G, c, q, o) { const a = PRENDAS.shortPijama(G, c, o), b = PRENDAS.pijama(G, c, o), L = capa(); L.sobre(a.cuerpo); L.sobreConSombra(b.cuerpo, 1, .16); return { cuerpo: L, mangas: b.mangas, frente: b.frente, yCuello: G.yHom + 2, cubre: { torso: [G.yHom + 9, G.yEntre - 1], piernas: [G.yEntre, G.yEntre + 6], brazos: .5 } }; },
  };
  // miniatura de un artículo: la prenda sola, recortada a su tamaño
  const Gm = () => E.rig('promedio', 'media');
  BB.miniatura = function (id, color) {
    const d = BB.CATALOGO[id];
    if (d.icono || d.dibujo === 'joya') { const p = rampa(color), L = new BB.Capa(16, 16), f = d.icono || iconoJoya(d.q), m = Math.max(...f.map(s => s.length)); L.dibujo(Math.floor((16 - m) / 2), Math.floor((16 - f.length) / 2), f, { b: p.b, l: p.l, h: p.h, s: p.s, o: p.o, d: p.d, g: ORO, w: PERLA }); return L; }
    const v = BB.VESTIR[d.dibujo](Gm(), color, d.q || {}, { ...BB.APARIENCIA }), L = capa();
    for (const k of ['atras', 'cuerpo', 'mangas', 'frente', 'sobrePelo']) if (v[k]) L.sobre(v[k]);
    let a = W, b = -1, y0 = L.h, y1 = -1;
    for (let y = 0; y < L.h; y++) for (let x = 0; x < W; x++) if (L.hay(x, y)) { a = Math.min(a, x); b = Math.max(b, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return L.recorte(a, y0, b - a + 1, y1 - y0 + 1);
  };
  BB.TEJIDOS = TEJIDOS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
