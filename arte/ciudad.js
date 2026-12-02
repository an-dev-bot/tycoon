/* Su ciudad: el mapa (160×200) y el interior de cada lugar (160×120). Todo inventado, sin letreros de marcas.
   Lugares: su casa, el salón, el café, el parque y el probador (para probarse looks). */
(function (root) {
  'use strict';
  const BB = root.BB, { Capa, col, mix, mult, rampa, trama, acl } = BB, U = BB.ESCENAS.util, r = Math.round;
  // (parte 10) la ciudad crece hacia abajo: tres calles; en la pantalla se ve como antes y lo demás se desliza
  // (parte 16) y hasta abajo, la playa a todo lo ancho
  const W = 160, H = 436, MALVA = '#8d7394';
  // dónde está cada lugar en el mapa (x, y, ancho, alto en pixeles del dibujo)
  const LUGARES = {
    casa: { x: 6, y: 18, w: 46, h: 56, color: '#f6c3d2', techo: '#c9768f' },
    salon: { x: 58, y: 24, w: 46, h: 50, color: '#e6d9f6', techo: '#9a83c4' },
    cafe: { x: 110, y: 26, w: 44, h: 48, color: '#f3dcc0', techo: '#9a6a4e' },
    parque: { x: 6, y: 108, w: 46, h: 52, color: '#cfe8c8', techo: '#6f9a7c', abierto: 1 },
    probador: { x: 58, y: 106, w: 46, h: 54, color: '#fbe6ee', techo: '#d98aa6' },
    panaderia: { x: 110, y: 108, w: 44, h: 52, color: '#fde7c8', techo: '#d9a066' },
    floreria: { x: 6, y: 194, w: 46, h: 54, color: '#e3f1df', techo: '#e58fa8' },
    biblioteca: { x: 58, y: 194, w: 46, h: 54, color: '#dde7f3', techo: '#6f8fb8' },
    estudio: { x: 110, y: 194, w: 44, h: 54, color: '#fde2e0', techo: '#e27c6e' },
    cine: { x: 6, y: 280, w: 46, h: 54, color: '#f4dde3', techo: '#b8485e' },
    centro: { x: 58, y: 280, w: 46, h: 54, color: '#ebe8f7', techo: '#8a7fc0' },
    arcade: { x: 110, y: 280, w: 44, h: 54, color: '#e3e9fb', techo: '#4f63b8' },
    playa: { x: 4, y: 370, w: 152, h: 60, color: '#f6e3b8', techo: '#5aaed0', abierto: 1, puerta: [72, 382] },
  };
  // (parte 16) la playa en el mapa: arena, dos sombrillas con su toalla, un castillo, una palmera y el mar con su espuma
  function playaMapa(L, q, noche) {
    const y0 = 366, mar = 412;
    L.rect(0, y0, W, H - y0, '#f6e3b8'); for (let y = y0 + 3; y < mar - 3; y += 4) for (let x = (y * 7) % 11; x < W; x += 11) L.px(x, y, '#ead09a');
    L.rect(0, mar - 3, W, 3, '#ecd3a0'); L.rect(0, mar, W, 9, '#8fd0e6'); L.rect(0, mar + 9, W, H - mar - 9, '#72bede');
    for (const [x, y] of [[14, 422], [52, 427], [98, 420], [138, 428], [30, 432], [118, 433]]) L.hl(x, x + 6, y, '#a8dcef');
    for (let x = 0; x < W; x++) { const o = r(Math.sin(x / 4) * 1.2); L.px(x, mar + o, '#ffffff'); L.px(x, mar + o - 1, '#f4f9fb'); }
    const pon = (fn, c) => { const t = new Capa(W, H); fn(t); t.contorno(c); L.sobre(t); };
    for (const [x, c, tw] of [[24, '#f58fb0', '#fbe3a6'], [122, '#8fbdf0', '#f6c3d2']]) pon(t => {
      t.rect(x + 1, 394, 14, 7, tw); for (let k = x + 3; k < x + 15; k += 4) t.vl(k, 394, 400, '#ffffff');
      t.vl(x, 381, 400, '#9a8f9e'); for (let k = -10; k <= 10; k++) { const h = r(Math.sqrt(100 - k * k) * .5); t.vl(x + k, 382 - h, 382, ((k + 10) >> 2) & 1 ? '#ffffff' : c); } }, mix(c, '#3d2a45', .45));
    pon(t => { t.rect(70, 392, 12, 7, '#e9c98a'); t.rect(69, 388, 3, 5, '#e9c98a'); t.rect(80, 388, 3, 5, '#e9c98a'); t.rect(75, 385, 3, 8, '#e9c98a'); t.rect(75, 395, 2, 4, '#c9a46a'); t.vl(76, 381, 384, '#8d8598'); t.rect(77, 381, 2, 2, '#f58fb0'); }, '#a8875a');
    pon(t => { for (let i = 0; i < 22; i++) t.rect(148 - (i > 14 ? 1 : 0) - (i > 19 ? 1 : 0), 404 - i, 2, 1, '#b58a5e'); const v = rampa('#7cbf95'); for (const [dx, dy, a, b] of [[-6, 1, 7, 2], [5, 1, 7, 2], [-3, -2, 5, 2], [3, -2, 5, 2], [-8, 3, 4, 1.6], [7, 3, 4, 1.6]]) t.elipse(146 + dx, 382 + dy, a, b, v.b); t.sombrear(1, 0, 1, v.b, v.s); }, rampa('#7cbf95').o);
  }
  function parqueMapa(L, q, noche) {
    const t = new Capa(W, H), v = rampa('#9ccfa0'), y1 = q.y + q.h;
    t.rect(q.x, q.y + 6, q.w, q.h - 6, '#b9dcb0'); for (let y = q.y + 9; y < y1; y += 5) for (let x = q.x + (y % 10); x < q.x + q.w; x += 9) t.px(x, y, '#a3cd99');
    t.elipse(q.x + 20, q.y + 30, 7, 4, '#bcd9ee'); t.hl(q.x + 15, q.x + 24, q.y + 29, '#e8f4fb');
    for (let x = q.x; x < q.x + q.w; x += 4) t.vl(x, y1 - 6, y1 - 1, '#fffaf3'); t.hl(q.x, q.x + q.w - 1, y1 - 5, '#fffaf3'); t.hl(q.x, q.x + q.w - 1, y1 - 2, '#fffaf3');
    const dx = q.x + q.w - 15; t.rect(dx, y1 - 7, 11, 7, '#b9dcb0');
    t.rect(q.x + 30, q.y + 40, 10, 2, '#b58f5a'); t.vl(q.x + 31, q.y + 42, q.y + 44, '#8f6a48'); t.vl(q.x + 38, q.y + 42, q.y + 44, '#8f6a48');
    for (const [x, c] of [[6, '#f6c3d2'], [9, '#fbe3a6'], [12, '#cbb7ee'], [36, '#f6c3d2'], [40, '#fbe3a6']]) t.px(q.x + x, q.y + 46, c);
    t.contorno(mix(q.techo, '#3d2a45', .45)); L.sobre(t);
    for (const [x, y] of [[10, 22], [36, 20], [26, 14]]) arbol(L, q.x + x, q.y + y, noche);
  }
  /* ---------- fachadas de su casa: ocupan de x 4 a 54 y llegan al piso en y 74 (las altas suben hasta arriba) ---------- */
  const hh = (a, b) => (Math.imul(a + 31, 2654435761) ^ Math.imul(b + 7, 40503)) >>> 0;
  const vent = (t, x, y, w, h, vid, m = '#fffaf3') => { t.rect(x, y, w, h, m); t.rect(x + 1, y + 1, w - 2, h - 2, vid); if (w > 5) t.vl(x + (w >> 1), y + 1, y + h - 2, m); };
  const puerta = (t, x, y, w, h, c, perilla = '#e6c27a') => { const p = rampa(c); t.rect(x, y, w, h, p.b); t.vl(x + 1, y + 1, y + h - 1, p.l); t.px(x + w - 2, y + (h >> 1), perilla); };
  const nevado = (t, n) => { const nv = n ? '#c9cdea' : '#ffffff'; t.rect(2, 70, 54, 4, nv); return nv; };
  const pinito = (t, x, yb, a, nv) => { for (let j = 0; j < a; j++) { const w = Math.floor((j % 4) * .7 + j * .25), y = yb - a + j; t.hl(x - w, x + w, y, '#6f9a7c'); if (nv && j % 4 === 0 && j) t.hl(x - w, x + w, y, nv); } t.vl(x, yb, yb + 1, '#8f6a48'); };
  const FACHADA = {
    parisino(t, n, vid) {
      const p = rampa('#efe3cc'), k = rampa('#8f9ab8'), fierro = '#3d3540';
      t.rect(6, 22, 46, 52, p.b); t.sombrear(1, 0, 2, p.b, p.s);
      t.poli([[5, 23], [10, 10], [48, 10], [53, 23]], k.b); t.hl(10, 48, 10, k.l); t.rect(4, 21, 50, 2, p.l); t.hl(4, 53, 23, p.s);
      for (const x of [15, 26, 37]) { t.rect(x - 1, 12, 7, 8, p.l); vent(t, x, 13, 5, 7, vid); }
      for (const y of [26, 40]) { t.hl(6, 51, y + 13, p.s); for (const x of [10, 24, 38]) { vent(t, x, y, 7, 10, vid); t.hl(x - 1, x + 7, y + 10, fierro); for (let i = x - 1; i <= x + 7; i += 2) t.px(i, y + 9, fierro); } }
      vent(t, 9, 59, 9, 9, vid); vent(t, 40, 59, 9, 9, vid); t.rect(23, 58, 12, 16, p.l); puerta(t, 25, 60, 8, 14, '#3a3440');
      t.rect(8, 56, 42, 1, '#e6c27a');
    },
    torreVidrio(t, n, vid) {
      const g = n ? '#59658f' : '#a9bfdc', l = n ? '#46507a' : '#8ea6c9', g2 = n ? '#626a8a' : '#c3cfe3';
      t.rect(40, 30, 13, 44, g2); for (let y = 33; y < 70; y += 4) for (let x = 42; x < 52; x += 4) if (hh(x, y) % 3 === 0) t.rect(x, y, 2, 2, vid);
      t.rect(10, 4, 32, 70, g); for (let y = 6; y < 68; y += 4) t.hl(10, 41, y, l); for (let x = 14; x < 42; x += 5) t.vl(x, 4, 67, l);
      for (let y = 6; y < 66; y += 4) for (let x = 14; x < 41; x += 5) if (hh(x, y) % 4 === 0) t.rect(x + 1, y + 1, 4, 3, vid);
      t.vl(26, 0, 3, l); t.rect(10, 3, 32, 1, l); t.linea(11, 60, 21, 8, n ? '#7581a8' : '#dfeaf7');
      t.rect(20, 66, 12, 8, '#dff0fb'); t.vl(26, 66, 73, l); t.rect(18, 65, 16, 1, l);
    },
    castillo(t, n, vid) {
      const p = rampa('#d9a08a'), techo = rampa('#7fae8f'), nv = nevado(t, n);
      t.rect(12, 34, 34, 40, p.b); for (let y = 37; y < 72; y += 4) for (let x = 12 + ((y >> 2) & 1) * 3; x < 46; x += 6) t.hl(x, x + 3, y, p.s);
      for (const x of [4, 42]) { t.rect(x, 22, 12, 52, p.b); t.sombrear(1, 0, 1, p.b, p.s); t.poli([[x - 2, 23], [x + 6, 4], [x + 14, 23]], techo.b); t.poli([[x + 3, 12], [x + 6, 4], [x + 9, 12]], nv); t.hl(x - 2, x + 13, 22, nv); vent(t, x + 3, 30, 6, 8, vid); vent(t, x + 3, 46, 6, 8, vid); }
      for (let x = 16; x < 44; x += 5) t.rect(x, 30, 3, 4, p.b); t.hl(12, 45, 30, nv);
      vent(t, 18, 40, 6, 8, vid); vent(t, 34, 40, 6, 8, vid);
      t.elipse(29, 60, 6, 6, '#6a4a3a'); t.rect(23, 60, 13, 14, '#6a4a3a'); t.vl(29, 55, 73, '#5a3e30'); t.px(27, 66, '#e6c27a');
      for (const x of [17, 41]) { t.rect(x, 64, 2, 2, n ? vid : '#fbe3a6'); }
    },
    penthouse(t, n, vid) {
      const p = rampa('#e9e6e2'), g = '#9aa3ad', verde = '#7fae8f';
      t.rect(6, 28, 46, 46, p.b); t.sombrear(1, 0, 2, p.b, p.s);
      t.rect(14, 14, 32, 14, p.l); vent(t, 17, 17, 26, 10, vid, '#8a8f96'); t.rect(12, 12, 36, 2, g);
      t.hl(6, 51, 27, g); for (let x = 6; x < 52; x += 3) t.vl(x, 23, 26, '#cfe6f2'); t.hl(6, 51, 23, '#e8f4fb');
      t.elipse(9, 22, 3, 3, verde); t.elipse(49, 22, 3, 3, verde); t.vl(9, 24, 26, '#8f6a48'); t.vl(49, 24, 26, '#8f6a48');
      for (const y of [32, 44]) { vent(t, 9, y, 18, 9, vid, '#8a8f96'); vent(t, 31, y, 18, 9, vid, '#8a8f96'); t.hl(6, 51, y + 10, p.s); }
      t.rect(6, 56, 46, 18, '#cfc8c0'); vent(t, 9, 59, 12, 11, vid, '#8a8f96'); t.rect(24, 58, 12, 16, '#dff0fb'); t.vl(30, 58, 73, '#8a8f96'); vent(t, 39, 59, 10, 11, vid, '#8a8f96');
    },
    piedraFaroles(t, n, vid) {
      const p = rampa('#e8dcc6');
      t.rect(6, 16, 46, 58, p.b); for (let y = 20; y < 72; y += 5) t.hl(6, 51, y, p.s); for (const x of [6, 50]) t.rect(x, 16, 2, 58, p.l);
      t.rect(4, 14, 50, 3, p.l); t.hl(4, 53, 17, p.s); t.rect(8, 11, 42, 3, p.b); t.poli([[18, 11], [29, 5], [40, 11]], p.l);
      for (const y of [22, 38]) for (const x of [10, 24, 38]) { t.rect(x - 1, y - 2, 9, 2, p.l); vent(t, x, y, 7, 11, vid); }
      t.rect(22, 54, 15, 20, p.l); t.elipse(29, 58, 5, 4, '#2f2a33'); puerta(t, 24, 58, 10, 16, '#2f2a33');
      for (const x of [16, 40]) { t.vl(x + 1, 58, 62, '#2f2a33'); t.rect(x, 54, 3, 4, '#2f2a33'); t.px(x + 1, 55, n ? vid : '#fbe3a6'); t.px(x + 1, 56, n ? vid : '#fbe3a6'); }
      vent(t, 9, 57, 6, 11, vid); vent(t, 43, 57, 6, 11, vid);
    },
    loftVidrio(t, n, vid) {
      const m = '#f4f4f2', l = n ? '#8b8fb0' : '#b9c3cc', vid2 = n ? '#5d6288' : '#dbe8f4';
      t.poli([[6, 20], [29, 6], [52, 20]], vid2); for (let x = 10; x < 50; x += 6) t.linea(x, 20, 29, 6, l); t.linea(6, 20, 29, 6, m); t.linea(29, 6, 52, 20, m);
      t.rect(6, 20, 46, 54, vid2); for (const y of [20, 38, 56, 73]) t.rect(6, y, 46, 2, m); for (const x of [6, 18, 29, 40, 50]) t.rect(x, 20, 2, 54, m);
      for (const [x, y] of [[8, 22], [31, 22], [20, 40], [42, 40], [8, 58]]) t.rect(x, y, 10, 15, vid);
      for (const [x, y] of [[20, 24], [42, 26]]) { t.rect(x, y + 6, 6, 2, '#f6c3d2'); t.rect(x + 1, y + 4, 2, 2, '#7fae8f'); }
      t.rect(31, 58, 8, 15, '#dff0fb'); t.px(37, 66, '#9aa3ad');
    },
    angostas(t, n, vid) {
      for (const [x, c, tipo] of [[5, '#f7d37a', 0], [21, '#ef9f7a', 1], [37, '#8fb8e6', 2]]) {
        const p = rampa(c), w = 16, top = tipo === 1 ? 14 : 20;
        t.rect(x, top, w, 74 - top, p.b); t.sombrear(1, 0, 1, p.b, p.s);
        if (tipo === 0) t.poli([[x, top + 1], [x + 8, top - 8], [x + 16, top + 1]], p.s);
        if (tipo === 1) for (let i = 0; i < 3; i++) t.rect(x + 3 + i * 2, top - 3 - i * 2, 10 - i * 4, 3, p.b);
        if (tipo === 2) { t.rect(x, top - 4, w, 4, p.b); t.rect(x + 3, top - 7, 10, 3, p.b); }
        for (const y of [top + 4, top + 17]) { vent(t, x + 2, y, 5, 8, vid); vent(t, x + 9, y, 5, 8, vid); }
        if (tipo === 1) puerta(t, x + 5, 62, 6, 12, '#7a5a8a'); else vent(t, x + 4, 60, 8, 8, vid);
      }
    },
    modernaJardin(t, n, vid) {
      const p = rampa('#e8dcc8'), o = '#6d6660', verde = rampa('#8fc59a');
      t.rect(4, 38, 30, 36, p.b); t.rect(24, 24, 30, 40, '#f4eee6'); t.rect(22, 22, 34, 3, o); t.rect(2, 36, 34, 3, o);
      vent(t, 27, 28, 24, 12, vid, o); vent(t, 7, 42, 14, 14, vid, o); t.rect(26, 46, 26, 18, vid); t.rect(25, 45, 28, 1, o); t.vl(38, 46, 63, o);
      t.rect(2, 64, 54, 10, verde.b); for (let x = 3; x < 56; x += 4) t.elipse(x, 64, 2.5, 2, verde.l);
      t.rect(22, 64, 6, 10, '#d9d1c6'); puerta(t, 22, 56, 6, 8, '#8a6a52');
      for (const [x, c] of [[8, '#f7a6c0'], [13, '#fbe08e'], [44, '#f7a6c0'], [50, '#fbe08e']]) t.px(x, 66, c);
    },
    azulejo(t, n, vid) {
      const p = rampa('#a8988c'), verde = rampa('#7fae8f');
      t.rect(6, 12, 46, 62, p.b); for (let y = 13; y < 74; y += 3) for (let x = 6 + ((y / 3) & 1) * 2; x < 52; x += 4) t.px(x, y, p.l);
      t.rect(4, 10, 50, 3, '#6d625a');
      for (const y of [17, 31, 45]) for (const x of [9, 22, 35, 45]) vent(t, x, y, x === 45 ? 5 : 8, 10, vid, '#efe7df');
      t.rect(22, 58, 13, 16, '#efe7df'); puerta(t, 24, 60, 9, 14, '#4e4650');
      for (const [x0, x1] of [[5, 20], [37, 52]]) { t.rect(x0, 64, x1 - x0, 10, verde.b); for (let x = x0; x < x1; x += 3) t.px(x + 1, 65, verde.l); t.hl(x0, x1 - 1, 73, verde.s); }
    },
    puertaDorada(t, n, vid) {
      const p = rampa('#f1e8dc'), negro = '#2a2630', oro = '#e6c27a';
      t.rect(8, 18, 42, 56, p.b); t.sombrear(1, 0, 2, p.b, p.s); t.rect(6, 15, 46, 3, p.l); t.hl(6, 51, 18, p.s);
      for (const y of [22, 38]) for (const x of [12, 25, 38]) { vent(t, x, y, 8, 11, vid); t.hl(x, x + 7, y + 11, negro); }
      t.elipse(29, 56, 7, 5, vid); t.rect(22, 56, 15, 1, p.s); t.rect(23, 57, 13, 15, negro); t.vl(29, 57, 71, '#3d3845'); for (const y of [61, 67]) { t.rect(25, y, 3, 3, '#3d3845'); t.rect(31, y, 3, 3, '#3d3845'); } t.rect(28, 64, 3, 1, oro); t.px(27, 64, oro); t.px(31, 64, oro); t.px(29, 59, oro);
      t.rect(20, 72, 19, 2, '#d9d1c6'); t.rect(21, 70, 17, 2, '#e8e2da');
      for (const x of [14, 44]) { t.rect(x - 2, 66, 5, 6, '#d9cfc3'); t.elipse(x, 62, 3, 3, '#6f9a7c'); t.elipse(x, 57, 2, 2, '#6f9a7c'); }
    },
    escalerasLuz(t, n, vid) {
      const p = rampa('#f3efe9'), o = '#5f5a58', led = n ? vid : '#fbe3a6';
      t.rect(6, 22, 40, 52, p.b); t.rect(4, 20, 44, 3, o); t.rect(6, 46, 40, 2, o);
      vent(t, 9, 26, 16, 14, vid, o); vent(t, 29, 26, 13, 14, vid, o); vent(t, 9, 52, 12, 14, vid, o); t.rect(25, 52, 9, 22, '#dff0fb'); t.vl(29, 52, 73, o);
      for (let i = 0; i < 9; i++) { const x = 52 - i * 2 - 1, y = 72 - i * 3; t.rect(x - 4, y, 6, 2, '#b8b2ad'); t.hl(x - 4, x + 1, y + 2, led); }
      t.vl(53, 44, 73, '#b8b2ad'); t.hl(46, 53, 45, '#b8b2ad');
    },
    cabanaVidrio(t, n, vid) {
      const m = rampa('#a87850'), nv = nevado(t, n), vid2 = n ? '#4d5480' : '#cfe0f2';
      t.poli([[3, 72], [29, 10], [55, 72]], m.b); t.poli([[9, 70], [29, 20], [49, 70]], vid2);
      for (const [x, y] of [[24, 34], [30, 34], [18, 50], [24, 50], [30, 50], [36, 50]]) t.rect(x, y, 5, 13, vid);
      t.hl(9, 49, 48, m.s); t.vl(29, 20, 70, m.s); t.hl(14, 44, 63, m.s);
      t.linea(3, 71, 29, 9, nv); t.linea(4, 71, 29, 10, nv); t.linea(29, 9, 55, 71, nv); t.linea(29, 10, 54, 71, nv);
      pinito(t, 3, 70, 14, nv); pinito(t, 54, 70, 12, nv);
    },
    chaletMontana(t, n, vid) {
      const m = rampa('#b98a5e'), piedra = rampa('#c8beb2'), nv = nevado(t, n);
      t.rect(6, 56, 46, 16, piedra.b); for (let y = 58; y < 72; y += 4) for (let x = 6 + ((y >> 2) & 1) * 4; x < 52; x += 8) t.hl(x, x + 5, y, piedra.s);
      t.rect(8, 28, 42, 28, m.b); for (let y = 31; y < 56; y += 3) t.hl(8, 49, y, m.s);
      t.poli([[1, 32], [29, 10], [57, 32]], '#6d4a3a'); t.poli([[3, 31], [29, 11], [55, 31]], nv);
      vent(t, 22, 22, 14, 8, vid, '#6d4a3a'); vent(t, 11, 36, 10, 10, vid, '#6d4a3a'); vent(t, 37, 36, 10, 10, vid, '#6d4a3a');
      t.rect(6, 47, 46, 2, '#6d4a3a'); for (let x = 7; x < 52; x += 3) t.vl(x, 49, 53, '#8a5f43'); t.hl(6, 51, 53, '#6d4a3a');
      puerta(t, 25, 58, 8, 14, '#6d4a3a'); vent(t, 11, 60, 8, 8, vid, '#6d4a3a'); vent(t, 39, 60, 8, 8, vid, '#6d4a3a');
    },
    villaLago(t, n, vid) {
      const p = rampa('#f6efe6'), teja = rampa('#d98a63'), agua = n ? ['#3b4580', '#5a64a0'] : ['#9cc6e6', '#cfe6f7'];
      t.rect(8, 30, 42, 36, p.b); t.sombrear(1, 0, 2, p.b, p.s); t.poli([[5, 31], [29, 16], [53, 31]], teja.b); t.hl(5, 53, 31, teja.s);
      t.rect(20, 10, 10, 20, p.b); t.poli([[18, 11], [25, 4], [32, 11]], teja.b); vent(t, 23, 14, 4, 6, vid);
      for (const x of [11, 23, 35]) { t.elipse(x + 3, 41, 4, 3, vid); t.rect(x, 41, 7, 8, vid); }
      t.rect(8, 52, 42, 2, p.s); for (const x of [11, 23, 35]) { t.elipse(x + 3, 58, 4, 3, '#efe5d7'); t.rect(x, 58, 7, 8, '#efe5d7'); t.rect(x + 1, 58, 5, 8, vid); }
      t.rect(2, 66, 54, 8, agua[0]); for (let y = 67; y < 74; y += 2) for (let x = 3 + (y & 2); x < 56; x += 7) t.hl(x, x + 2, y, agua[1]);
      t.elipse(4, 28, 4, 8, '#7fae8f'); t.vl(4, 34, 65, '#8f6a48');
    },
    chaletEsqui(t, n, vid) {
      const m = rampa('#7a5442'), rojo = '#c45a5a', nv = nevado(t, n);
      t.rect(8, 30, 42, 42, m.b); for (let y = 33; y < 72; y += 3) t.hl(8, 49, y, m.s);
      t.poli([[4, 32], [29, 6], [54, 32]], '#4e3a33'); t.poli([[6, 31], [29, 8], [52, 31]], nv); t.hl(4, 54, 32, rojo);
      vent(t, 24, 18, 10, 10, vid, rojo); vent(t, 12, 38, 10, 10, vid, rojo); vent(t, 36, 38, 10, 10, vid, rojo);
      puerta(t, 25, 56, 9, 16, rojo, '#fbe3a6'); vent(t, 12, 56, 9, 9, vid, rojo); t.rect(4, 69, 8, 2, '#8a8f96');
      t.linea(40, 71, 44, 54, '#f58fb0'); t.linea(42, 71, 46, 54, '#8fbdf0'); t.vl(48, 58, 71, '#9aa3ad'); t.vl(50, 58, 71, '#9aa3ad');
      t.rect(8, 51, 42, 1, nv);
    },
    casaPlaya(t, n, vid) {
      const p = rampa('#cfe6f2'), b = '#fffaf3', arena = n ? '#8f8aa8' : '#f3dfb6';
      t.rect(2, 68, 54, 6, arena); for (let x = 4; x < 56; x += 7) t.px(x, 70, n ? '#a7a2c0' : '#e6cc98');
      for (const x of [9, 22, 36, 48]) t.rect(x, 56, 2, 12, '#b9946e');
      t.rect(6, 28, 46, 28, p.b); for (let x = 8; x < 52; x += 3) t.vl(x, 28, 55, p.s); t.poli([[3, 29], [29, 14], [55, 29]], b); t.hl(3, 55, 29, '#c9d6de');
      vent(t, 10, 33, 10, 10, vid, b); vent(t, 38, 33, 10, 10, vid, b); puerta(t, 25, 40, 8, 16, '#8fbdf0', b);
      t.rect(6, 55, 46, 2, b); for (let x = 6; x < 52; x += 3) t.vl(x, 50, 54, b); t.hl(6, 51, 50, b);
      for (let i = 0; i < 5; i++) t.rect(33 + i * 3, 57 + i * 2, 4, 1, '#b9946e');
      t.vl(52, 20, 67, '#a07a52'); t.vl(53, 22, 67, '#8f6a48'); for (const [dx, dy] of [[-4, 2], [3, 2], [-3, -2], [3, -2]]) t.linea(52, 20, 52 + dx, 20 + dy + 2, '#6fae7c');
    },
  };
  function edificio(L, id, q, noche, o = {}) {
    if (id === 'casa' && FACHADA[o.fachada]) { const t = new Capa(W, H); FACHADA[o.fachada](t, noche, noche ? '#ffe2a0' : '#cfe0f2'); t.contorno(mix('#8d7394', '#3d2a45', .35)); L.sobre(t); return; }
    if (q.abierto) return id === 'playa' ? playaMapa(L, q, noche) : parqueMapa(L, q, noche);
    const t = new Capa(W, H), p = rampa(q.color), k = rampa(q.techo), vid = noche ? '#ffe2a0' : '#cfe0f2', y1 = q.y + q.h;
    t.rect(q.x, q.y + 8, q.w, q.h - 8, p.b); t.sombrear(1, 0, 2, p.b, p.s); t.sombrear(-1, 0, 1, p.b, p.l);
    if (id === 'casa') { t.poli([[q.x - 2, q.y + 9], [q.x + q.w / 2, q.y - 4], [q.x + q.w + 2, q.y + 9]], k.b); for (const [x, y] of [[8, 16], [28, 16], [8, 32]]) { t.rect(q.x + x, q.y + y, 10, 10, '#fffaf3'); t.rect(q.x + x + 1, q.y + y + 1, 8, 8, vid); t.vl(q.x + x + 5, q.y + y + 1, q.y + y + 8, '#fffaf3'); t.hl(q.x + x, q.x + x + 9, q.y + y + 11, k.b); } }
    else { t.rect(q.x - 1, q.y + 5, q.w + 2, 5, k.b); for (let x = 0; x < q.w + 2; x++) { const a = (x >> 2) & 1; t.vl(q.x - 1 + x, q.y + 22, q.y + 28 + (a ? 0 : 1), a ? k.b : '#fffaf3'); } t.rect(q.x + 4, q.y + 11, q.w - 8, 9, acl(q.color, .5)); t.rect(q.x + 4, q.y + 31, q.w - 22, 14, '#fffaf3'); t.rect(q.x + 5, q.y + 32, q.w - 24, 12, vid); }
    const dx = q.x + q.w - 15; t.rect(dx, y1 - 18, 11, 18, k.s); t.rect(dx + 1, y1 - 17, 9, 17, k.b); t.rect(dx + 3, y1 - 15, 5, 7, vid); t.px(dx + 8, y1 - 7, '#fbe3a6');
    // seña de cada lugar
    const s = q.x + 8, cx = r(q.x + q.w / 2), sy = q.y + 12;
    if (id === 'salon') t.dibujo(cx - 5, sy, ['..b......b', '.bb.....bb', 'b.bbbbbbb.', '..b..b..b.', '.bb.....bb', '..b......b'], { b: '#9a83c4' });
    if (id === 'cafe') t.dibujo(cx - 5, sy, ['bbbbbbb...', 'bbbbbbbbb.', 'bbbbbbb.b.', 'bbbbbbbbb.', '.bbbbb....', 'bbbbbbbb..'], { b: '#9a6a4e' });
    if (id === 'probador') t.dibujo(cx - 5, sy, ['...b..b...', '...bbbb...', '..bbbbbb..', '..b.bb.b..', '...bbbb...', '..bbbbbb..'], { b: '#d98aa6' });
    if (id === 'cine') t.dibujo(cx - 5, sy, ['abababab..', 'bbbbbbbbb.', 'b.......b.', 'b..rr...b.', 'b..rrr..b.', 'bbbbbbbbb.'], { b: '#2f2a33', a: '#fffaf3', r: '#e05a6a' });
    if (id === 'centro') t.dibujo(cx - 5, sy, ['...bbb....', '..b...b...', '.bbbbbbb..', '.bpppppb..', '.bppappb..', '.bbbbbbb..'], { b: '#5f4f9a', p: '#f6c3d2', a: '#fffaf3' });
    if (id === 'arcade') t.dibujo(cx - 5, sy, ['....b.....', '...bab....', '....b.....', '....k.....', '.kkkkkkk..', '.kyk.rkk..'], { b: '#f58fb0', a: '#fffaf3', k: '#2f2a33', y: '#f2c057', r: '#8fbdf0' });
    if (id === 'estudio') t.dibujo(cx - 5, sy, ['..bbbbbb..', '.baabbrbb.', 'bbbbbbbbyb', 'bgbbb..bbb', '.bbbbbbbb.', '..bbbbb...'], { b: '#e0a860', a: '#fffaf3', r: '#d96f93', y: '#f2c057', g: '#7cbf95' });
    if (id === 'biblioteca') t.dibujo(cx - 5, sy, ['.bbbbbbbb.', 'baaabbaaab', 'baaabbaaab', 'baaabbaaab', 'bbbbbbbbbb', '....bb....'], { b: '#6f8fb8', a: '#fffaf3' });
    if (id === 'floreria') t.dibujo(cx - 5, sy, ['..b.bb.b..', '..bbbbbb..', '...bbbb...', '....gg....', '..g.gg.g..', '...gggg...'], { b: '#e58fa8', g: '#6fae7c' });
    if (id === 'panaderia') t.dibujo(cx - 5, sy, ['..bbbbbb..', '.bb.bb.bb.', 'bbbbbbbbbb', 'bb......bb', 'b........b', '..........'], { b: '#c98a4a' });
    if (id !== 'casa') {
      const vy = q.y + 40;
      if (id === 'cine') { [0, 8, 16].forEach((x, i) => { t.rect(s + x, vy - 4, 5, 6, '#fffaf3'); t.rect(s + x + 1, vy - 3, 3, 4, ['#8fbdf0', '#f58fb0', '#b9a3ea'][i]); t.px(s + x + 2, vy - 2, '#f2c057'); }); for (let x = q.x + 1; x < q.x + q.w; x += 3) t.px(x, q.y + 21, noche ? '#fff3b0' : '#fbe3a6'); }
      if (id === 'centro') { [0, 8, 16].forEach((x, i) => { const c = ['#f6c3d2', '#b9e3d0', '#cbb7ee'][i]; t.px(s + x + 2, vy - 5, '#efe2d4'); t.rect(s + x + 1, vy - 4, 3, 2, c); t.rect(s + x, vy - 2, 5, 3, c); t.px(s + x + 2, vy + 1, '#9aa3ad'); }); for (let x = q.x + 2; x < q.x + q.w - 1; x += 4) t.px(x, q.y + 21, noche ? '#fff3b0' : '#ffffff'); }
      if (id === 'arcade') { [0, 8, 16].forEach((x, i) => { t.rect(s + x, vy - 4, 5, 6, '#2f2a33'); t.rect(s + x + 1, vy - 3, 3, 3, ['#8fbdf0', '#f58fb0', '#9fe0c0'][i]); t.px(s + x + 2, vy + 1, '#f2c057'); }); for (let x = q.x + 1; x < q.x + q.w; x += 3) t.px(x, q.y + 21, ['#f58fb0', '#8fbdf0', '#f2c057'][(x - q.x) % 3]); }
      if (id === 'estudio') [0, 8, 16].forEach((x, i) => { t.rect(s + x, vy - 3, 5, 4, '#fffaf3'); t.rect(s + x + 1, vy - 2, 3, 2, ['#f58fb0', '#8fbdf0', '#f2c057'][i]); t.px(s + x + 1, vy + 1, '#9a6a4e'); t.px(s + x + 3, vy + 1, '#9a6a4e'); });
      if (id === 'biblioteca') [0, 8, 16].forEach((x, i) => { t.rect(s + x, vy, 5, 1, ['#d96f93', '#8fbdf0', '#f2c057'][i]); t.rect(s + x + 1, vy - 1, 4, 1, ['#7cbf95', '#d96f93', '#b9a3ea'][i]); t.rect(s + x, vy - 2, 5, 1, ['#8fbdf0', '#f2c057', '#d96f93'][i]); });
      if (id === 'floreria') [0, 8, 16].forEach((x, i) => { t.rect(s + x, vy, 4, 3, '#c98a5a'); t.elipse(s + x + 2, vy - 2, 2.6, 2.2, ['#f58fb0', '#fbe3a6', '#b9a3ea'][i]); t.px(s + x + 2, vy - 2, '#fffaf3'); });
      if (id === 'panaderia') for (const x of [0, 8, 16]) { t.elipse(s + x + 2, vy - 1, 3, 2, '#d99a5a'); t.hl(s + x, s + x + 3, vy - 2, '#f3c98a'); }
      if (id === 'cafe') for (const x of [0, 7, 14]) { t.rect(s + x, vy, 4, 3, '#fffaf3'); t.px(s + x + 1, vy - 2, '#ffffff'); }
      if (id === 'probador') { t.dibujo(s, vy - 6, ['.bb.', 'bbbb', '.bb.', 'bbbb', 'bbbb'], { b: '#f58fb0' }); t.dibujo(s + 8, vy - 6, ['.bb.', 'bbbb', '.bb.', '.bb.', '.bb.'], { b: '#b9a3ea' }); t.dibujo(s + 16, vy - 6, ['.b.b.', 'bbbbb', 'bbbbb', 'bbbbb'], { b: '#fbd3a0' }); }
      if (id === 'salon') { t.elipse(s + 5, vy - 2, 4, 5, '#f6fbff'); t.elipse(s + 15, vy - 2, 4, 5, '#f6fbff'); }
    }
    t.contorno(mix(q.techo, '#3d2a45', .45)); L.sobre(t);
  }
  const arbol = (L, x, y, noche) => { const v = rampa('#9ccfa0'); L.rect(x - 1, y - 6, 3, 8, '#9a6a4e'); const t = new Capa(W, H); t.elipse(x, y - 11, 7, 7, v.b); t.elipse(x + 3, y - 14, 5, 5, v.b); t.sombrear(1, 0, 2, v.b, v.s); t.sombrear(-1, 0, 1, v.b, v.l); t.contorno(v.o); L.sobre(t); if (noche) for (const [a, b] of [[-3, -10], [2, -13], [4, -8], [0, -16]]) L.px(x + a, y + b, '#fff3b0'); };
  /* ---------- ambientes del mapa: antes (se oscurece de noche junto con todo) y después (brilla) ---------- */
  const ARBOLES = [[55, 82], [107, 82], [4, 168], [156, 168], [55, 168], [107, 168], [16, 130], [42, 128], [32, 122], [55, 254], [107, 254], [156, 254], [55, 340], [156, 340]];
  const FOCOS = ['#ff8a8a', '#ffe08a', '#8affc1', '#8ac8ff', '#ffb3e6'];
  function ambienteAntes(L, amb) {
    if (amb === 'nevada') {
      const cambia = new Map([['#cfe0c6', '#f2f4fa'], ['#b7cfae', '#dde3f0'], ['#b9dcb0', '#eef1f8'], ['#a3cd99', '#d9e0ee']].map(([a, b]) => [col(a), col(b)]));
      L.cada((x, y, c) => y >= 60 && cambia.has(c) ? cambia.get(c) : undefined);
      for (const id of ['salon', 'cafe', 'probador', 'panaderia', 'floreria', 'biblioteca', 'estudio', 'cine', 'centro', 'arcade']) { const q = LUGARES[id]; L.hl(q.x - 1, q.x + q.w, q.y + 4, '#ffffff'); L.hl(q.x - 1, q.x + q.w, q.y + 5, '#eef1f8'); }
      for (const [x, y] of ARBOLES) { L.elipse(x + 1, y - 17, 4.5, 1.6, '#ffffff'); L.elipse(x + 4, y - 19, 2.5, 1, '#ffffff'); }
    }
    if (amb === 'lluvia') { L.cada((x, y, c) => y >= 60 ? mult(c, [.9, .92, .98]) : undefined); for (const [x, y, a] of [[40, 93, 9], [126, 97, 7], [92, 180, 10], [24, 184, 6]]) { L.elipse(x, y, a, 1.6, '#c3c9d8'); L.hl(x - a + 3, x - 1, y - 1, '#dfe4ee'); } }
  }
  function ambienteDespues(L, amb, noche) {
    if (amb === 'nevada') {
      for (const id of ['salon', 'cafe', 'probador', 'panaderia', 'floreria', 'biblioteca', 'estudio', 'cine', 'centro', 'arcade']) { const q = LUGARES[id]; for (let x = q.x, i = 0; x < q.x + q.w; x += 3, i++) L.px(x, q.y + 10 + (i & 1), FOCOS[i % FOCOS.length]); }
      if (noche) for (const [x, y] of ARBOLES) for (let i = 0; i < 6; i++) L.px(x - 5 + i * 2, y - 13 + (i % 3) * 2, FOCOS[i % FOCOS.length]);
      for (let i = 0; i < 90; i++) L.px((i * 37 + 11) % W, (i * 61 + 5) % H, noche ? '#d8dcf0' : '#ffffff');
    }
    if (amb === 'lluvia') for (let i = 0; i < 150; i++) { const x = (i * 37 + 3) % W, y = (i * 53 + 9) % H, c = noche ? '#8f98c0' : '#eef2f8'; L.px(x, y, c); L.px(x - 1, y + 1, c); L.px(x - 2, y + 2, c); }
    if (amb === 'farolas') {
      const fierro = '#3d3540', luz = noche ? '#fff3b0' : '#fbe3a6';
      // terraza del café: mesitas con sombrilla en la banqueta
      for (const [x, c] of [[115, '#f58fb0'], [128, '#8fbdf0']]) { const t = new Capa(W, H); t.poli([[x - 6, 74], [x, 69], [x + 6, 74]], c); for (let i = x - 5; i <= x + 5; i += 3) t.vl(i, 72, 73, '#fffaf3'); t.vl(x, 75, 81, '#8d8598'); t.hl(x - 3, x + 3, 79, '#fffaf3'); t.px(x - 4, 80, '#9a6a4e'); t.px(x + 4, 80, '#9a6a4e'); t.contorno(fierro); L.sobre(t); }
      for (const [x, y] of [[40, 80], [94, 80], [16, 166], [146, 166]]) { const t = new Capa(W, H); t.hl(x, x + 7, y - 2, '#b07a50'); t.hl(x, x + 7, y, '#b07a50'); t.px(x, y + 1, fierro); t.px(x + 7, y + 1, fierro); t.contorno(fierro); L.sobre(t); }
      for (const x of [30, 82, 132]) for (const y of [80, 166, 252, 338]) {
        L.rect(x, y - 17, 1, 18, fierro); L.rect(x - 1, y - 1, 3, 2, fierro); L.hl(x - 3, x + 3, y - 17, fierro);
        for (const xx of [x - 3, x + 3]) { L.rect(xx - 1, y - 21, 3, 4, fierro); L.px(xx, y - 20, luz); L.px(xx, y - 19, luz); L.px(xx, y - 22, fierro); if (noche) U.halo(L, xx, y - 20, '#fff3b0', .35); }
      }
    }
  }
  function mapa(o = {}) {
    const L = new Capa(W, H), noche = !!o.noche;
    const amb = o.ambiente, gris = amb === 'lluvia';
    U.bandas(L, 0, 0, W, 60, noche ? (gris ? ['#20253e', '#2e3452', '#434866'] : ['#25245a', '#3a356f', '#57508c']) : gris ? ['#a3adbf', '#b8bfcc', '#cdd1da'] : amb === 'nevada' ? ['#c9d5ea', '#dfe4f1', '#eef0f6'] : ['#c6d9f4', '#e0e2f5', '#fbe6ec']);
    L.rect(0, 60, W, H - 60, '#cfe0c6');
    for (let y = 62; y < H; y += 6) for (let x = (y % 12) * 2; x < W; x += 17) { L.px(x, y, '#b7cfae'); L.px(x + 1, y - 1, '#b7cfae'); }
    if (noche) for (const [x, y] of [[4, 6], [34, 4], [56, 12], [80, 5], [106, 10], [130, 4], [152, 14]]) L.px(x, y, '#ffffff');
    else if (gris) for (const [x, y, a] of [[30, 12, 16], [92, 8, 20], [140, 16, 14]]) { L.elipse(x, y, a, 4, '#959fb3'); L.elipse(x + 4, y - 2, a * .6, 3, '#a9b2c4'); }
    else { L.elipse(70, 10, 10, 2.6, '#ffffff'); L.elipse(128, 7, 8, 2, '#ffffff'); }
    // calles y banquetas
    for (const [y, h] of [[84, 18], [170, 20], [256, 20], [342, 20]]) { L.rect(0, y - 5, W, 5, '#e6dde2'); L.hl(0, W, y - 1, '#c3b5c0'); L.rect(0, y, W, h, '#a9a0b3'); L.rect(0, y + h, W, 4, '#e6dde2'); for (let x = 4; x < W; x += 14) L.rect(x, y + h / 2 - 1, 7, 1, '#fff6df'); }
    for (let x = 60; x < 84; x += 5) { L.rect(x, 85, 3, 16, '#f3eef6'); L.rect(x, 172, 3, 16, '#f3eef6'); L.rect(x, 258, 3, 16, '#f3eef6'); L.rect(x, 344, 3, 16, '#f3eef6'); }
    for (const id in LUGARES) edificio(L, id, LUGARES[id], false, o);
    for (const [x, y] of [[55, 82], [107, 82], [4, 168], [156, 168], [55, 168], [107, 168], [55, 254], [107, 254], [156, 254], [55, 340], [156, 340]]) arbol(L, x, y, noche);
    // carrito y farol
    const t = new Capa(W, H); t.rect(118, 92, 22, 6, '#f58fb0'); t.rect(122, 87, 13, 6, '#f9b9cb'); t.rect(124, 88, 4, 4, '#dff0fb'); t.rect(130, 88, 4, 4, '#dff0fb'); t.contorno('#a85b78'); t.elipse(123, 98.5, 2.4, 2.4, '#4a4257'); t.elipse(135, 98.5, 2.4, 2.4, '#4a4257'); L.sobre(t);
    ambienteAntes(L, amb);
    if (noche) {
      L.cada((x, y, c) => y < 60 && false ? undefined : mult(c, [.5, .46, .66]));
      const G = new Capa(W, H); for (const id in LUGARES) edificio(G, id, LUGARES[id], true, o);
      const luz = col('#ffe2a0'); for (let i = 0; i < G.d.length; i++) if (G.d[i] === luz) L.d[i] = luz;
      for (const [x, y] of [[4, 6], [34, 4], [56, 12], [80, 5], [106, 10], [130, 4], [152, 14]]) L.px(x, y, '#ffffff');
      for (const x of [30, 82, 132]) for (const y of [80, 166, 252, 338]) { L.vl(x, y - 16, y, '#4a4257'); U.halo(L, x, y - 18, '#fff3b0', .5); }
    } else for (const x of [30, 82, 132]) for (const y of [80, 166, 252, 338]) { L.vl(x, y - 16, y, '#8d8598'); L.rect(x - 1, y - 18, 3, 3, '#fff3d6'); }
    ambienteDespues(L, amb, noche);
    return L;
  }
  /* ---------- ella caminando (13×32): chiquita, de cuerpo entero, con su pelo, su piel y los colores de su ropa ---------- */
  function caminante(v, paso = 0) {
    const L = new Capa(15, 34), sk = BB.PIELES[v.piel] || BB.PIELES.clara, h = BB.PELOS_COLOR[v.colorPelo] || BB.PELOS_COLOR.miel, R = v.ropa || {}, cat = p => p && BB.CATALOGO[p.id];
    const alto = R.encima || R.vestido || R.base, arriba = rampa(alto ? alto.color : '#fffaf5'), bajo = R.vestido || R.abajo, dB = cat(bajo), falda = !!R.vestido || (dB && /falda/i.test(dB.dibujo)), corto = !bajo || /short/i.test(dB ? dB.dibujo : '');
    const c2 = rampa(bajo ? bajo.color : '#fffaf5'), zap = rampa(R.pies ? R.pies.color : sk.b), manga = cat(alto) && /hoodie|sueter|sudadera/i.test(cat(alto).dibujo) || (cat(alto) && ((cat(alto).q || {}).manga === 'larga' || ((cat(alto).q || {}).arriba || {}).manga === 'larga'));
    const y = paso & 1 ? 0 : 1, a = [0, 1, 0, -1][paso & 3], fm = (BB.PEINADOS[v.pelo] || {}).mini || 'suelto';
    if (fm === 'suelto' || fm === 'corto') L.rect(3, y + 3, 9, fm === 'corto' ? 7 : 11, h.d);
    if (fm === 'coleta') L.rect(11, y + 1, 2, 9, h.d); if (fm === 'chongo') L.elipse(7.5, y, 2.4, 2, h.m); if (fm === 'espacio') { L.elipse(4, y + .5, 2, 2, h.m); L.elipse(11, y + .5, 2, 2, h.m); }
    // piernas: un paso adelante y otro atrás
    const pierna = bajo && !falda && !corto ? c2 : { b: sk.b, s: sk.s }; for (const [x, k] of [[5, a], [8, -a]]) { const s = k > 0 ? 1 : 0; L.rect(x, y + 17, 2, 13 - s - y, pierna.b); L.vl(x + 1, y + 17, 29 - s, pierna.s); if (R.calcetas || R.medias) L.rect(x, 24 - s, 2, 6, (R.calcetas || R.medias).color); L.rect(x - (x < 7 ? 1 : 0), 30 - s, 3, 2, zap.b); }
    if (falda) { L.poli([[5, y + 14], [10, y + 14], [11.6, y + 21], [3.4, y + 21]], c2.b); L.vl(9, y + 16, y + 20, c2.s); } else if (corto) L.rect(5, y + 15, 5, 4, c2.b); else { L.rect(5, y + 15, 5, 3, c2.b); }
    L.rect(4, y + 9, 7, 7, arriba.b); L.vl(10, y + 10, y + 15, arriba.s); L.hl(4, 10, y + 15, arriba.s);
    for (const [x, k] of [[3, -a], [11, a]]) { L.rect(x, y + 9, 1, 7, manga ? arriba.s : sk.s); L.rect(x, y + 10, 1, 4 + k, manga ? arriba.b : sk.b); L.px(x, y + 15 + k, sk.b); L.px(x, y + 16 + k, sk.s); }
    L.rect(6, y + 8, 3, 2, sk.s); L.rect(5, y + 3, 5, 5, sk.b); L.px(4, y + 5, sk.b); L.px(10, y + 5, sk.b); L.hl(5, 9, y + 7, sk.s); L.px(6, y + 5, '#3d2a45'); L.px(8, y + 5, '#3d2a45'); L.px(5, y + 6, sk.rubor); L.px(9, y + 6, sk.rubor); L.px(7, y + 7, sk.labio);
    L.rect(4, y + 1, 7, 2, h.m); L.hl(5, 9, y, h.m); L.hl(5, 7, y + 1, h.l); L.px(4, y + 3, h.m); L.px(10, y + 3, h.m); L.px(3, y + 2, h.m); L.px(11, y + 2, h.m);
    if (fm === 'suelto' || fm === 'corto') { const z = fm === 'corto' ? 9 : 12; L.vl(3, y + 3, y + z, h.m); L.vl(11, y + 3, y + z, h.m); L.vl(4, y + 4, y + z - 2, h.m); L.vl(10, y + 4, y + z - 2, h.d); }
    if (R.bolsa) { L.rect(11, y + 14, 3, 4, R.bolsa.color); }
    L.contorno('#3d2a45'); return L;
  }
  // por dónde camina: de una puerta a otra, por la banqueta y cruzando por las rayas (puntos donde pisa)
  const puertaDe = id => { const q = LUGARES[id]; return q.puerta ? [...q.puerta] : [q.x + q.w - 9.5, q.y + q.h]; };
  function camino(de, a) {
    // (parte 10) una calle por fila; para cambiar de calle cruza por las rayas (x 72) y baja por el pasillo entre lugares (x 55)
    const CALLES = [82, 168, 254, 340], fila = p => p[1] < 100 ? 0 : p[1] < 186 ? 1 : p[1] < 272 ? 2 : 3, A = puertaDe(de), B = puertaDe(a), fa = fila(A), fb = fila(B), p = [A, [A[0], CALLES[fa]]];
    for (let i = fa; i < fb; i++) p.push([72, CALLES[i]], [72, CALLES[i] + 23], [55, CALLES[i] + 23], [55, CALLES[i + 1]]);
    for (let i = fa; i > fb; i--) p.push([55, CALLES[i]], [55, CALLES[i - 1] + 23], [72, CALLES[i - 1] + 23], [72, CALLES[i - 1]]);
    p.push([B[0], CALLES[fb]], B); return p;
  }
  // qué se toca dentro de cada lugar: k y su caja
  const TOCA = {
    probador: [['ropa', 4, 78, 58, 70], ['espejo', 100, 78, 58, 70]], parque: [['banca', 4, 120, 58, 40], ['fuente', 104, 104, 54, 50]],
    salon: [['pelo', 8, 72, 46, 80], ['unas', 108, 72, 46, 80]], cafe: [['menu', 104, 88, 54, 60], ['laptop', 10, 118, 50, 38]],
    panaderia: [['horno', 4, 90, 48, 54], ['vitrina', 104, 96, 54, 54]], floreria: [['cubetas', 4, 92, 52, 56], ['mostrador', 104, 96, 54, 54]], biblioteca: [['estante', 4, 76, 50, 70], ['sillon', 104, 104, 54, 50]], estudio: [['caballete', 4, 80, 52, 64], ['torno', 100, 96, 56, 54]], cine: [['maquina', 4, 78, 52, 70], ['sala', 100, 76, 58, 80]], centro: [['aparador', 2, 76, 56, 72], ['heladeria', 102, 76, 56, 80]], arcade: [['garra', 2, 76, 56, 72], ['cabina', 102, 72, 56, 84]], playa: [['mar', 104, 104, 54, 34], ['castillo', 104, 144, 54, 40]],
  };
  const toca = id => [...(TOCA[id] || []).map(([k, x, y, w, h]) => ({ k, x, y, w, h })), { k: 'ella', x: 62, y: 38, w: 38, h: 144 }];
  /* ---------- interiores ---------- */
  const IW = 160, IH = 120;
  function ropaColgada(t, x0, x1, y, cs) { t.hl(x0, x1, y, '#b58f5a'); for (let x = x0 + 3, i = 0; x < x1 - 8; x += 11, i++) { const p = rampa(cs[i % cs.length]), m = new Capa(IW, IH); m.vl(x + 4, y + 1, y + 2, '#8d8598'); m.poli([[x, y + 5], [x + 3, y + 3], [x + 6, y + 3], [x + 9, y + 5], [x + 8, y + 22 + (i % 3) * 3], [x + 1, y + 22 + (i % 3) * 3]], p.b); m.sombrear(1, 0, 1, p.b, p.s); m.contorno(p.o); t.sobre(m); } }
  function parqueAdentro(L, noche) {
    U.bandas(L, 0, 0, IW, 84, noche ? ['#25245a', '#3a356f', '#57508c'] : ['#c6d9f4', '#e0e2f5', '#fbe6ec']);
    if (noche) for (const [x, y] of [[10, 8], [40, 4], [70, 12], [104, 6], [140, 10]]) L.px(x, y, '#ffffff'); else { L.elipse(40, 14, 12, 3, '#ffffff'); L.elipse(120, 10, 9, 2.4, '#ffffff'); }
    L.rect(0, 60, IW, 60, noche ? '#7d9a86' : '#b9dcb0'); for (let y = 64; y < IH; y += 6) for (let x = (y * 3) % 14; x < IW; x += 14) L.px(x, y, noche ? '#6d8a76' : '#a3cd99');
    const camino = new Capa(IW, IH); camino.poli([[66, 60], [94, 60], [124, 120], [36, 120]], '#efe2cf'); L.sobre(camino);
    const pon = (fn, c) => { const t = new Capa(IW, IH); fn(t); if (c) t.contorno(c); L.sobre(t); };
    for (const [x, y, e] of [[16, 64, 1.4], [142, 62, 1.5], [48, 58, 1], [116, 56, .9]]) pon(t => { const v = rampa('#9ccfa0'); t.rect(Math.round(x - 1.5 * e), Math.round(y - 8 * e), Math.max(2, Math.round(3 * e)), Math.round(12 * e), '#9a6a4e'); t.elipse(x, y - 16 * e, 11 * e, 10 * e, v.b); t.elipse(x + 4 * e, y - 20 * e, 7 * e, 6 * e, v.b); t.sombrear(1, 0, 2, v.b, v.s); t.sombrear(-1, 0, 1, v.b, v.l); }, rampa('#9ccfa0').o);
    pon(t => { t.elipse(131, 102, 22, 7, '#e6dde2'); t.elipse(131, 101, 17, 4.5, noche ? '#57508c' : '#bcd9ee'); t.rect(129, 82, 4, 18, '#e6dde2'); t.elipse(131, 81, 6, 2.6, '#e6dde2'); t.vl(131, 72, 79, '#dff0fb'); t.px(130, 74, '#dff0fb'); t.px(132, 74, '#dff0fb'); }, '#8d8598');
    pon(t => { const c = rampa('#d8b98e'); t.rect(8, 124 - 22, 50, 4, c.b); t.rect(8, 132 - 22, 50, 4, c.b); t.rect(10, 136 - 22, 3, 10, '#8f6a48'); t.rect(53, 136 - 22, 3, 10, '#8f6a48'); t.hl(8, 57, 128 - 22, c.s); }, '#8f6a48');
    for (const [x, y, c] of [[70, 110, '#f6c3d2'], [74, 113, '#fbe3a6'], [90, 108, '#cbb7ee'], [100, 114, '#f6c3d2'], [22, 116, '#fbe3a6'], [150, 116, '#f6c3d2']]) { L.rect(x, y, 2, 2, c); L.px(x, y + 2, '#7cbf95'); }
    if (noche) for (const x of [36, 120]) { L.vl(x, 40, 76, '#4a4257'); U.halo(L, x, 38, '#fff3b0', .5); }
  }
  // (parte 16) adentro de la playa: el cielo, el mar con su espuma, la arena, la sombrilla con su toalla y el castillo
  function playaAdentro(L, noche) {
    U.bandas(L, 0, 0, IW, 46, noche ? ['#25245a', '#3a356f', '#57508c'] : ['#c6d9f4', '#e0e2f5', '#fbe6ec']);
    if (noche) { for (const [x, y] of [[10, 8], [40, 4], [70, 12], [104, 6], [150, 10]]) L.px(x, y, '#ffffff'); L.elipse(130, 14, 5, 5, '#fff3d6'); } else { L.elipse(40, 14, 12, 3, '#ffffff'); L.elipse(132, 13, 6, 6, '#fff3b0'); }
    L.rect(0, 42, IW, 30, noche ? '#3f5f8a' : '#7cc4e0'); L.rect(0, 42, IW, 2, noche ? '#5a78a0' : '#a9dcef');
    for (let y = 48; y < 66; y += 5) for (let x = (y * 3) % 17; x < IW; x += 17) L.hl(x, x + 5, y, noche ? '#5a78a0' : '#b5e2f2');
    for (let x = 0; x < IW; x++) { const o = r(Math.sin(x / 6) * 1.5); L.vl(x, 69 + o, 70 + o, '#ffffff'); L.vl(x, 71 + o, IH, noche ? '#cbb68f' : '#f6e3b8'); }
    for (let y = 76; y < IH; y += 5) for (let x = (y * 7) % 13; x < IW; x += 13) L.px(x, y, noche ? '#b8a37e' : '#ead09a');
    const pon = (fn, c) => { const t = new Capa(IW, IH); fn(t); t.contorno(c); L.sobre(t); };
    pon(t => { t.poli([[10, 92], [52, 92], [56, 101], [6, 101]], '#f6c3d2'); for (let x = 14; x < 52; x += 7) t.poli([[x, 92], [x + 3, 92], [x + 4, 101], [x + 1, 101]], '#ffffff'); }, '#c9768f');
    pon(t => { t.rect(29, 30, 2, 64, '#9a8f9e'); for (let k = -24; k <= 24; k++) { const h = r(Math.sqrt(576 - k * k) * .45); t.vl(30 + k, 34 - h, 34, ((k + 24) / 6 | 0) & 1 ? '#ffffff' : '#f58fb0'); } t.px(30, 22, '#d96f93'); }, '#a85b78');
    pon(t => { const c = '#ecc98a'; t.rect(116, 92, 30, 14, c); t.rect(114, 82, 8, 11, c); t.rect(140, 82, 8, 11, c); t.rect(126, 76, 11, 17, c); for (const x of [114, 118, 140, 144, 126, 130, 134]) t.rect(x, x < 126 || x > 137 ? 80 : 74, 3, 2, c);
      t.rect(129, 98, 5, 8, '#c9a46a'); t.px(131, 97, '#c9a46a'); t.vl(131, 66, 73, '#8d8598'); t.rect(132, 66, 4, 3, '#f58fb0'); t.hl(116, 145, 99, '#d9b577'); t.px(120, 88, '#c9a46a'); t.px(143, 88, '#c9a46a'); t.px(131, 82, '#c9a46a'); }, '#a8875a');
    for (const [x, y, c] of [[70, 110, '#f6c3d2'], [96, 114, '#fffaf3'], [24, 112, '#f9d7b0'], [150, 112, '#f6c3d2'], [60, 104, '#fffaf3']]) { L.rect(x, y, 3, 2, c); L.px(x + 1, y - 1, c); }
  }
  // (parte 16) en la playa se ven en traje de baño con kimono encima (cuenta como su capa básica) y descalzas; los accesorios se quedan
  const ROPA_PLAYA = ['base', 'encima', 'abajo', 'vestido', 'medias', 'calcetas', 'calentadores', 'pies', 'bufanda', 'guantes', 'gorro', 'cintura', 'bolsa'];
  function dePlaya(v, i = 0) {
    if (!v || !v.ropa) return v;
    const C = BB.CATALOGO, R = v.ropa, ya = R.vestido && C[R.vestido.id] && C[R.vestido.id].sinBasica, tb = C.trajeBano.colores, ki = C.kimono.colores, suyo = (R.vestido || R.base || R.encima || {}).color, ropa = {};
    for (const k in R) if (!ROPA_PLAYA.includes(k)) ropa[k] = R[k];
    ropa.vestido = ya ? R.vestido : { id: 'trajeBano', color: tb.includes(suyo) ? suyo : tb[i % tb.length] };
    const otros = ki.filter(c => c !== ropa.vestido.color); ropa.encima = R.encima && R.encima.id === 'kimono' ? R.encima : { id: 'kimono', color: otros[i % otros.length] };
    return { ...v, ropa };
  }
  function lugar(id, o = {}) {
    const L = new Capa(IW, IH), q = LUGARES[id], p = rampa(q.color), noche = !!o.noche;
    L.rect(0, 0, IW, 84, mix(q.color, '#ffffff', .45)); for (let x = 6; x < IW; x += 14) L.vl(x, 0, 78, mix(q.color, '#ffffff', .25));
    L.rect(0, 78, IW, 6, '#fffaf3'); L.hl(0, IW, 78, p.s); L.rect(0, 84, IW, 36, '#e6cdb4'); for (let y = 90; y < IH; y += 8) { L.hl(0, IW, y, '#d6b899'); for (let x = (y * 5) % 40; x < IW; x += 40) L.vl(x, y, y + 7, '#d6b899'); }
    const pon = (fn, c) => { const t = new Capa(IW, IH); fn(t); if (c) t.contorno(c); L.sobre(t); };
    if (id === 'parque') parqueAdentro(L, noche);
    if (id === 'playa') playaAdentro(L, noche);
    if (id === 'probador') { ropaColgada(L, 4, 62, 16, ['#f6c3d2', '#cbb7ee', '#fffaf5', '#f58fb0']); ropaColgada(L, 98, 156, 16, ['#4a4257', '#f7ecd9', '#9a3350', '#bdd5ee']); pon(t => { t.elipse(80, 34, 13, 18, '#efd09a'); t.elipse(80, 34, 11, 16, '#dce9f6'); t.linea(74, 40, 84, 22, '#f6fbff'); }, '#b58f5a'); pon(t => { t.rect(10, 62, 44, 4, '#fffaf5'); t.rect(14, 66, 3, 18, '#e6c27a'); t.rect(47, 66, 3, 18, '#e6c27a'); t.rect(14, 56, 10, 6, '#f6c3d2'); t.rect(27, 57, 10, 5, '#cbb7ee'); t.rect(40, 55, 9, 7, '#fbe3a6'); }, MALVA); pon(t => { t.rect(108, 56, 44, 28, '#fffaf5'); t.hl(108, 151, 66, '#e9d6e4'); t.rect(116, 48, 10, 8, '#f58fb0'); t.vl(119, 45, 47, '#d96f93'); t.vl(122, 45, 47, '#d96f93'); }, MALVA); }
    if (id === 'salon') { for (const x of [12, 62, 112]) { pon(t => { t.elipse(x + 18, 30, 15, 19, '#e6c27a'); t.elipse(x + 18, 30, 13, 17, '#dce9f6'); t.linea(x + 11, 36, x + 22, 18, '#f6fbff'); for (let a = 0; a < 360; a += 45) t.rect(r(x + 18 + Math.cos(a * Math.PI / 180) * 14), r(30 + Math.sin(a * Math.PI / 180) * 18), 2, 2, '#fff3d6'); }, '#b58f5a'); pon(t => { const c = rampa('#f6b7c8'); t.rect(x + 8, 58, 20, 16, c.b); t.rect(x + 5, 72, 26, 5, c.s); t.rect(x + 16, 77, 4, 8, '#a79aa8'); t.rect(x + 10, 85, 16, 2, '#a79aa8'); }, rampa('#f6b7c8').o); } pon(t => { t.rect(48, 52, 10, 3, '#fffaf5'); ['#f58fb0', '#9c2f4c', '#b9a3ea'].forEach((c, i) => t.rect(49 + i * 3, 47, 2, 5, c)); t.rect(100, 52, 10, 3, '#fffaf5'); ['#f3dcae', '#a9cdf0', '#d23a4e'].forEach((c, i) => t.rect(101 + i * 3, 47, 2, 5, c)); }, MALVA); }
    if (id === 'cafe') { pon(t => { t.rect(90, 44, 66, 40, '#9a6a4e'); t.rect(88, 40, 70, 5, '#f3e3cf'); for (let x = 94; x < 156; x += 8) t.vl(x, 48, 82, '#86583f'); t.rect(96, 28, 18, 12, '#b9aeb6'); t.rect(99, 31, 5, 4, '#4a4257'); t.rect(126, 30, 22, 10, '#e8f2f8'); for (const [x, c] of [[128, '#e0b070'], [134, '#f6c3d2'], [141, '#8f5f48']]) t.rect(x, 35, 5, 4, c); }, '#5a3b2f'); pon(t => { t.rect(94, 8, 56, 14, '#4a4257'); for (let y = 11; y < 20; y += 3) { t.hl(98, 112, y, '#f3ead8'); t.hl(120, 144, y, '#f3ead8'); } }, '#2b1d26'); pon(t => { t.rect(8, 12, 60, 40, '#fffaf3'); t.rect(11, 15, 54, 34, noche ? '#3a356f' : '#cfe0f2'); t.vl(38, 15, 48, '#fffaf3'); t.rect(16, 34, 10, 15, noche ? '#57508c' : '#b9b3d6'); t.rect(44, 28, 12, 21, noche ? '#57508c' : '#b9b3d6'); if (noche) for (const [x, y] of [[18, 37], [22, 41], [46, 32], [52, 36], [48, 42]]) t.rect(x, y, 2, 2, '#ffe2a0'); }, MALVA); pon(t => { t.elipse(32, 72, 18, 4, '#f3e3cf'); t.rect(31, 75, 3, 14, '#86583f'); t.rect(24, 64, 6, 5, '#fffaf5'); t.rect(34, 60, 12, 8, '#e9d6e4'); t.rect(35, 61, 10, 6, '#b9cdf0'); }, '#5a3b2f'); for (const x of [40, 80, 120]) { L.vl(x, 0, 8, '#5a3b2f'); L.elipse(x + .5, 11, 5, 3.4, '#f6d9a0'); L.hl(x - 3, x + 3, 13, '#fff3d6'); } }
    // (parte 9) la panadería: toldito a rayas, el horno de ladrillo, la vitrina con panes y una mesita
    if (id === 'panaderia') {
      pon(t => { for (let x = 0; x < IW; x += 8) { const c = (x >> 3) & 1 ? '#fffaf3' : '#f6a3bd'; t.rect(x, 0, 8, 7, c); t.elipse(x + 3.5, 7, 4, 2.2, c); } }, '#c9768f');
      pon(t => { const lad = rampa('#d68a66'); t.rect(4, 22, 46, 56, lad.b); for (let y = 26; y < 78; y += 5) { t.hl(4, 49, y, lad.s); for (let x = 4 + ((y / 5) & 1) * 5; x < 50; x += 10) t.vl(x, y - 4, y - 1, lad.s); }
        t.rect(12, 14, 30, 9, '#d8cfd6'); t.hl(12, 41, 22, '#b9aeb6'); t.elipse(27, 58, 14, 12, '#5a3b3b'); t.rect(13, 58, 29, 12, '#5a3b3b'); t.elipse(27, 63, 10, 6, '#f2a05a'); t.elipse(27, 65, 7, 3.5, '#fbd38a');
        for (const x of [20, 27, 34]) t.elipse(x, 66, 3, 1.6, '#c98a4a'); t.rect(4, 70, 46, 8, lad.s); t.hl(4, 49, 70, lad.l); }, '#8f5a48');
      pon(t => { t.rect(92, 54, 66, 30, '#c98a5a'); for (let x = 98; x < 156; x += 10) t.vl(x, 58, 82, '#b5764a'); t.rect(90, 52, 70, 3, '#f3e3cf'); t.rect(92, 30, 66, 22, '#e8f2f8'); t.hl(92, 157, 41, '#cfdfe9'); t.linea(96, 50, 104, 32, '#f6fbff');
        for (let x = 96, i = 0; x < 154; x += 10, i++) { t.elipse(x + 3, 38, 4, 2.2, i & 1 ? '#e0a860' : '#d18e4e'); t.hl(x + 1, x + 4, 37, '#f3c98a'); }
        for (let x = 96, i = 0; x < 154; x += 10, i++) { if (i % 3 === 2) { t.rect(x + 1, 47, 5, 3, '#c98a5a'); t.elipse(x + 3.5, 46, 3, 2, '#f6a3bd'); t.px(x + 3, 44, '#d96f93'); } else { t.elipse(x + 3.5, 48, 4, 2.5, '#f3c98a'); t.elipse(x + 3.5, 47, 3, 1.4, i % 3 ? '#fbe6ee' : '#fff3d6'); } }
        t.rect(118, 22, 22, 8, '#4a4257'); t.hl(121, 136, 25, '#fff3d6'); t.hl(121, 131, 27, '#f6c3d2'); }, '#8f6a48');
      pon(t => { t.elipse(24, 98, 15, 3.6, '#fffaf3'); t.vl(24, 101, 112, '#b58f5a'); t.hl(18, 30, 112, '#b58f5a'); t.rect(20, 92, 6, 4, '#c98a5a'); t.elipse(23, 91, 4, 2.2, '#f6a3bd'); t.elipse(32, 95, 3.5, 1.4, '#ffffff'); }, '#b58f5a');
    }
    // (parte 10) la florería: macetas colgando, cubetas con flores en una repisa, el mostrador con papel y listones
    if (id === 'floreria') {
      const FL = ['#f58fb0', '#fbe3a6', '#b9a3ea', '#fffaf3', '#f2a05a', '#d96f93'];
      pon(t => { for (const x of [22, 138]) { t.vl(x, 0, 9, '#b58f5a'); t.elipse(x, 13, 6, 4, '#c98a5a'); for (const d of [-5, -2, 2, 5]) t.vl(x + d, 14, 22 + Math.abs(d), '#7cbf95'); } }, '#6f8a62');
      pon(t => { const m = rampa('#c9a27a'); t.rect(4, 56, 52, 4, m.b); t.rect(4, 72, 52, 4, m.b); t.vl(6, 56, 78, m.s); t.vl(53, 56, 78, m.s);
        [[8, 44], [24, 44], [40, 44], [14, 60], [32, 60]].forEach(([x, y], i) => { t.rect(x, y + 4, 11, 8, '#b9c6d6'); t.hl(x, x + 10, y + 5, '#dfe7ef'); for (let j = 0; j < 4; j++) { t.vl(x + 2 + j * 2, y, y + 4, '#6fae7c'); t.elipse(x + 2 + j * 2.4, y - 1 - (j & 1) * 2, 2.2, 2, FL[(i + j) % FL.length]); } }); }, '#7d6a62');
      pon(t => { t.rect(92, 54, 66, 30, '#e8d6c0'); for (let x = 98; x < 156; x += 10) t.vl(x, 58, 82, '#d8c2a8'); t.rect(90, 52, 70, 3, '#fffaf3');
        t.rect(96, 44, 18, 8, '#f6c3d2'); t.hl(96, 113, 47, '#fbe6ee'); t.elipse(122, 48, 4, 4, '#d96f93'); t.elipse(122, 48, 1.5, 1.5, '#fffaf3'); t.elipse(131, 49, 3, 3, '#b9a3ea');
        t.poli([[140, 52], [146, 36], [156, 40]], '#fffaf3'); for (const [x, y, c] of [[146, 36, '#f58fb0'], [151, 35, '#fbe3a6'], [155, 39, '#b9a3ea'], [149, 40, '#d96f93']]) t.elipse(x, y, 2.4, 2.2, c);
        t.rect(118, 22, 22, 8, '#4a6a52'); t.hl(121, 136, 25, '#fff3d6'); t.hl(121, 131, 27, '#f6c3d2'); }, '#8f7a6a');
      pon(t => { t.rect(16, 100, 14, 10, '#c98a5a'); t.hl(16, 29, 101, '#e0a87a'); for (const [x, y] of [[18, 94], [23, 90], [28, 95], [21, 97], [26, 98]]) t.elipse(x, y, 3, 2.4, '#7cbf95'); t.elipse(23, 89, 2, 1.8, '#f58fb0'); }, '#6f8a62');
    }
    // (parte 11) la biblioteca: un estante alto lleno de libros con su escalerita, y el rincón de lectura con sillón y lámpara
    if (id === 'biblioteca') {
      const LB = ['#d96f93', '#8fbdf0', '#f2c057', '#7cbf95', '#b9a3ea', '#f58fb0', '#e0a860', '#6f8fb8'];
      pon(t => { const m = rampa('#9a6a4e'); t.rect(4, 8, 50, 72, m.b); t.rect(7, 11, 44, 66, m.s);
        for (let y = 24, f = 0; y < 80; y += 14, f++) { t.rect(6, y, 46, 2, m.l); for (let x = 8, i = f * 3; x < 50; i++) { const w = 2 + (i % 3 === 0 ? 1 : 0), h = 8 + (i * 7) % 4; t.rect(x, y - h, w, h, LB[i % LB.length]); t.px(x, y - h + 2, '#fffaf3'); x += w + (i % 5 === 4 ? 2 : 0); } }
        t.linea(50, 6, 58, 80, '#c9a27a'); t.linea(54, 6, 62, 80, '#c9a27a'); for (let y = 14; y < 78; y += 10) t.hl(51 + Math.round((y - 6) / 9.25), 55 + Math.round((y - 6) / 9.25), y, '#c9a27a'); }, '#5a3b2f');
      pon(t => { t.elipse(126, 104, 30, 6, '#f6c3d2'); t.elipse(126, 104, 24, 4, '#fbe6ee');
        const s = rampa('#8fbdf0'); t.rect(108, 50, 36, 22, s.b); t.rect(104, 64, 44, 14, s.b); t.rect(104, 60, 7, 18, s.s); t.rect(141, 60, 7, 18, s.s); t.hl(111, 140, 66, s.l); t.rect(106, 78, 3, 5, '#8f6a48'); t.rect(143, 78, 3, 5, '#8f6a48');
        t.vl(154, 30, 82, '#4a4257'); t.hl(150, 158, 83, '#4a4257'); t.poli([[148, 30], [160, 30], [157, 22], [151, 22]], '#fbe3a6'); t.hl(150, 158, 31, '#f2c057');
        for (const [y, c] of [[96, '#d96f93'], [93, '#8fbdf0'], [90, '#f2c057']]) t.rect(92, y, 10, 3, c); t.rect(118, 18, 22, 8, '#4a4257'); t.hl(121, 136, 21, '#fff3d6'); t.hl(121, 131, 23, '#cfe0f2'); }, '#4a4257');
    }
    // (parte 12) el estudio de arte: el caballete con su cuadro, la manta con manchitas, el torno con el barro y la repisa de tacitas
    if (id === 'estudio') {
      const PC = ['#f58fb0', '#8fbdf0', '#f2c057', '#7cbf95', '#b9a3ea', '#e27c6e'];
      pon(t => { t.elipse(30, 106, 28, 6, '#f3eef6'); for (let i = 0; i < 14; i++) t.rect(8 + (i * 17) % 44, 102 + (i * 5) % 8, 2, 1, PC[i % PC.length]); }, '#c9bfd0');
      pon(t => { t.linea(16, 80, 25, 16, '#9a6a4e'); t.linea(40, 80, 31, 16, '#9a6a4e'); t.linea(28, 16, 28, 80, '#8f5f48'); t.rect(12, 22, 32, 26, '#fffaf3');
        t.rect(14, 24, 28, 8, '#f6c3d2'); t.rect(14, 32, 28, 6, '#fbe3a6'); t.elipse(32, 33, 4, 3, '#f2a05a'); t.rect(14, 38, 28, 8, '#9ccfa0'); t.elipse(20, 38, 8, 3, '#7cbf95'); t.rect(12, 48, 32, 3, '#c9a27a');
        t.elipse(48, 70, 7, 4, '#e0c08a'); for (const [x, c] of [[45, '#f58fb0'], [48, '#8fbdf0'], [51, '#f2c057']]) t.px(x, 69, c); t.elipse(46, 72, 1.4, 1, '#fffaf3'); }, '#6a4a3a');
      pon(t => { const m = rampa('#c9a27a'); t.rect(98, 28, 58, 3, m.b); [102, 112, 122, 132, 142].forEach((x, i) => { t.rect(x, 20, 6, 8, PC[i]); t.px(x + 6, 22, PC[i]); t.px(x + 6, 25, PC[i]); t.px(x + 7, 23, PC[i]); t.px(x + 7, 24, PC[i]); t.hl(x + 1, x + 4, 21, '#fffaf3'); });
        t.rect(98, 58, 58, 6, m.b); t.rect(100, 64, 4, 18, m.s); t.rect(150, 64, 4, 18, m.s); t.elipse(116, 56, 11, 3, '#8d8598'); t.elipse(116, 49, 6, 6, '#d6a07a'); t.elipse(116, 45, 4, 1.4, '#b98060');
        for (const [x, c] of [[134, '#8fbdf0'], [142, '#f58fb0'], [149, '#f2c057']]) { t.rect(x, 50, 5, 8, '#e8f2f8'); t.rect(x + 1, 54, 3, 3, c); t.vl(x + 2, 44, 50, '#9a6a4e'); t.px(x + 2, 43, c); } }, '#6a4a3a');
    }
    // (parte 13) el cine: la máquina de palomitas, la puerta de la sala con su letrero de focos, el cordón y los carteles
    if (id === 'cine') {
      pon(t => { t.rect(0, 84, IW, 3, '#b8485e'); for (let x = 2; x < IW; x += 8) t.rect(x, 85, 4, 1, '#e8a0b0'); }, '#8a2f45');
      pon(t => { t.rect(10, 16, 34, 6, '#d9485e'); for (let x = 12; x < 44; x += 4) t.px(x, 18, '#fbe3a6'); t.rect(12, 22, 30, 34, '#eef7fb'); t.rect(13, 23, 28, 32, '#dff0fb');
        t.rect(13, 42, 28, 13, '#f5cf6a'); for (let x = 13; x < 41; x++) t.vl(x, 39 + ((x * 7) % 4), 41, '#f5cf6a'); for (let i = 0; i < 90; i++) { const x = 13 + (i * 7) % 28, y = 39 + (i * 5) % 16; t.px(x, y, ['#fffaf3', '#e3a83e', '#fff3c4'][i % 3]); } t.rect(22, 26, 8, 5, '#9aa3ad'); t.vl(26, 22, 25, '#9aa3ad');
        t.rect(10, 56, 34, 28, '#d9485e'); for (let x = 12; x < 44; x += 6) t.rect(x, 58, 3, 24, '#e8707f'); t.rect(16, 64, 22, 10, '#fffaf3'); t.rect(19, 66, 16, 6, '#f2c057'); t.elipse(15, 88, 3, 3, '#4a4257'); t.elipse(39, 88, 3, 3, '#4a4257'); }, '#7a2a3c');
      pon(t => { t.rect(108, 12, 46, 11, '#2f2a33'); for (let x = 109; x < 154; x += 3) { t.px(x, 13, '#fbe3a6'); t.px(x, 21, '#fbe3a6'); } t.poli([[127, 15], [127, 20], [132, 17.5]], '#f58fb0'); t.rect(134, 16, 12, 3, '#fffaf3');
        t.rect(108, 26, 46, 62, '#8a2f45'); t.rect(111, 30, 19, 58, '#b8485e'); t.rect(132, 30, 19, 58, '#b8485e'); t.elipse(120, 44, 4, 4, '#f6c3d2'); t.elipse(141, 44, 4, 4, '#f6c3d2'); t.vl(128, 56, 64, '#e6c27a'); t.vl(134, 56, 64, '#e6c27a');
        for (const [x, c] of [[60, '#8fbdf0'], [86, '#b9a3ea']]) { t.rect(x, 28, 16, 22, '#fffaf3'); t.rect(x + 1, 29, 14, 20, c); t.elipse(x + 8, 36, 4, 4, '#fbe3a6'); t.rect(x + 3, 44, 10, 2, '#fffaf3'); }
        for (const x of [102, 156]) { t.rect(x, 90, 2, 14, '#e6c27a'); t.elipse(x + 1, 89, 2, 2, '#f2d27a'); } for (let x = 104; x < 156; x++) t.px(x, 94 + r(Math.sin((x - 104) / 52 * Math.PI) * 4), '#b8485e'); }, '#5a2a3a');
    }
    // (parte 14) el centro comercial: el aparador con sus maniquíes, la escalera eléctrica al fondo y la heladería
    if (id === 'centro') {
      pon(t => { t.rect(0, 84, IW, 2, '#c9c2e6'); for (let x = 4; x < IW; x += 12) t.px(x, 85, '#fffaf3'); }, '#8a7fc0');
      pon(t => { t.poli([[60, 84], [72, 84], [100, 42], [88, 42]], '#d7dde4'); for (let i = 0; i < 9; i++) { const y = 82 - i * 4.6, x = 61 + i * 3.1; t.hl(r(x), r(x + 11), r(y), '#aab3bd'); } t.rect(88, 38, 22, 4, '#e6e1f2'); }, '#6b5aa8');
      pon(t => { t.rect(2, 12, 56, 10, '#8a7fc0'); for (let x = 5; x < 56; x += 5) t.px(x, 17, '#fbe3a6'); t.rect(2, 22, 56, 62, '#8a7fc0'); t.rect(5, 24, 50, 58, '#eef7fb'); t.rect(6, 25, 48, 56, '#e3f0f8');
        for (const [x, c] of [[17, '#f6c3d2'], [41, '#b9e3d0']]) { t.elipse(x, 33, 3, 3, '#efe2d4'); t.rect(x - 1, 36, 3, 2, '#efe2d4'); t.poli([[x - 4, 38], [x + 4, 38], [x + 8, 64], [x - 8, 64]], c); t.hl(x - 4, x + 4, 42, '#fffaf3'); t.vl(x, 64, 76, '#9aa3ad'); t.hl(x - 4, x + 4, 77, '#9aa3ad'); }
        for (let i = 0; i < 6; i++) t.px(48 + i, 27 + i, '#ffffff'); }, '#4f4380');
      pon(t => { for (let x = 102; x < 158; x += 7) t.rect(x, 12, 7, 9, (x - 102) % 14 ? '#fffaf3' : '#f58fb0'); for (let x = 103; x < 158; x += 7) t.elipse(x + 2.5, 21, 3, 1.5, (x - 103) % 14 ? '#fffaf3' : '#f58fb0');
        t.rect(110, 26, 40, 14, '#fffaf3'); for (const [x, c] of [[118, '#f6c3d2'], [130, '#b9e3d0'], [142, '#cbb7ee']]) { t.elipse(x, 30, 3, 2.5, c); t.poli([[x - 3, 32], [x + 3, 32], [x, 38]], '#e3a83e'); }
        t.rect(102, 46, 56, 10, '#dff0fb'); for (const [x, c] of [[105, '#f6c3d2'], [115, '#fbe3a6'], [125, '#b9e3d0'], [135, '#cbb7ee'], [145, '#a87a5a']]) { t.rect(x, 50, 9, 6, c); t.px(x + 3, 49, c); t.px(x + 5, 49, c); }
        t.rect(102, 56, 56, 32, '#fffaf3'); t.rect(102, 62, 56, 4, '#f6c3d2'); for (let x = 106; x < 158; x += 10) t.vl(x, 68, 86, '#f2e6ee'); }, '#7a4a6a');
    }
    // (parte 15) el arcade: la máquina de peluches, dos maquinitas al fondo y la cabina de fotos con su cortina
    if (id === 'arcade') {
      pon(t => { t.rect(0, 84, IW, 2, '#4f63b8'); for (let x = 3; x < IW; x += 6) t.px(x, 85, ['#f58fb0', '#8fbdf0', '#f2c057'][(x / 6 | 0) % 3]); }, '#2f3a7a');
      pon(t => { for (const [x, c] of [[62, '#f58fb0'], [80, '#9fe0c0']]) { t.rect(x, 26, 16, 5, c); t.rect(x, 31, 16, 53, '#4f63b8'); t.rect(x + 2, 34, 12, 10, '#bfe3ff'); t.px(x + 5, 38, '#f2c057'); t.px(x + 9, 40, '#f58fb0'); t.rect(x - 1, 50, 18, 4, '#2f2a33'); t.vl(x + 4, 47, 50, '#d96f93'); t.px(x + 10, 51, '#f2c057'); t.px(x + 13, 51, '#8fbdf0'); } }, '#232a5a');
      pon(t => { t.rect(4, 12, 50, 8, '#f58fb0'); for (let x = 7; x < 52; x += 5) t.px(x, 15, '#fff3b0'); t.rect(4, 20, 50, 40, '#f58fb0'); t.rect(7, 22, 44, 36, '#e8f4fb');
        t.vl(29, 22, 30, '#9aa3ad'); t.hl(26, 32, 31, '#9aa3ad'); t.px(26, 32, '#9aa3ad'); t.px(32, 32, '#9aa3ad');
        for (const [x, y, c] of [[12, 52, '#f6c3d2'], [20, 54, '#fbe3a6'], [28, 52, '#b9e3d0'], [36, 54, '#cbb7ee'], [44, 52, '#f6c3d2'], [16, 47, '#cbb7ee'], [40, 47, '#fbe3a6']]) { t.elipse(x, y, 3.5, 3, c); t.px(x - 2, y - 3, c); t.px(x + 2, y - 3, c); }
        for (let i = 0; i < 5; i++) t.px(45 + i, 24 + i, '#ffffff'); t.rect(4, 60, 50, 26, '#f58fb0'); t.rect(4, 64, 50, 3, '#fbe3a6'); t.rect(10, 70, 12, 10, '#2f2a33'); t.rect(34, 70, 6, 4, '#2f2a33'); t.px(44, 72, '#8fbdf0'); }, '#8a3a5e');
      pon(t => { t.rect(104, 8, 52, 10, '#2f2a33'); for (let x = 107; x < 154; x += 4) t.px(x, 13, ['#f58fb0', '#8fbdf0', '#f2c057'][(x / 4 | 0) % 3]); t.rect(104, 18, 52, 70, '#b9a3ea');
        t.rect(108, 22, 30, 66, '#f58fb0'); for (let x = 111; x < 137; x += 5) t.vl(x, 24, 87, '#d96f93'); t.rect(108, 22, 30, 3, '#d96f93');
        t.rect(142, 26, 10, 34, '#fffaf3'); for (const [y, c] of [[28, '#f6c3d2'], [39, '#8fbdf0'], [50, '#fbe3a6']]) { t.rect(143, y, 8, 9, c); t.elipse(147, y + 4, 1.5, 1.5, '#efe2d4'); } }, '#4f3a7a');
    }
    if (noche && id !== 'cafe' && id !== 'parque' && id !== 'panaderia' && id !== 'playa') for (let x = 20; x < IW; x += 40) L.elipse(x, 3, 6, 2, '#fff3d6');
    // pared alta arriba y ella al centro, de cuerpo completo
    const T = new Capa(IW, 184), alto = 184 - IH;
    if (q.abierto) T.rect(0, 0, IW, alto, noche ? '#25245a' : '#c6d9f4');
    else { T.rect(0, 0, IW, alto, mix(q.color, '#ffffff', .45)); for (let x = 6; x < IW; x += 14) T.vl(x, 0, alto, mix(q.color, '#ffffff', .25)); T.rect(0, 0, IW, 4, '#fffaf3'); T.hl(0, IW, 4, p.s); for (let x = 2; x < IW; x += 12) { T.px(x, 5, p.s); T.px(x + 6, 6, p.l); } }
    if (id === 'cafe') for (const x of [40, 80, 120]) T.vl(x, 5, alto, '#5a3b2f');
    T.sobre(L, 0, alto);
    // ella (y si salió con una amiga, las dos: ella a la izquierda)
    const sombra = mix(id === 'playa' ? '#f6e3b8' : q.abierto ? '#b9dcb0' : '#e6cdb4', '#8a6a9a', .3), ponla = (v0, x, i = 0) => { const v = id === 'playa' ? dePlaya(v0, i) : v0; return ponla0(v, x); }, ponla0 = (v, x) => { T.elipse(x + 42, 180, 17, 2.2, sombra); T.sobre(BB.ELLA.figura({ ...v, sinSombra: true }), x, 179 - BB.ELLA.SUELO); };
    // con dos amigas: las tres, un poco más juntitas; con tres, las cuatro hombro con hombro (foto de grupo)
    const X = o.amiga3 ? [8, 33, 58, 83] : o.amiga2 ? [12, 50, 88] : o.amiga ? [18, 62] : [40];
    if (o.ella) ponla(o.ella, X[0]); if (o.amiga) ponla(o.amiga, X[1], 1); if (o.amiga2) ponla(o.amiga2, X[2], 2); if (o.amiga3) ponla(o.amiga3, X[3], 3);
    return T;
  }
  // una fachada sola (para su miniatura en la entrada)
  function fachada(id, o = {}) { const L = new Capa(W, H); if (FACHADA[id]) { const t = new Capa(W, H); FACHADA[id](t, !!o.noche, '#cfe0f2'); t.contorno(mix('#8d7394', '#3d2a45', .35)); L.sobre(t); } else edificio(L, 'casa', LUGARES.casa, false); return L.recorte(2, 0, 54, 76); }
  BB.CIUDAD = { mapa, fachada, FACHADA, lugar, LUGARES, caminante, camino, toca, dePlaya, W, H };
})(typeof globalThis !== 'undefined' ? globalThis : this);
