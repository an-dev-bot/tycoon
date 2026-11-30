/* El depa del juego (160×192): recámara, cocina con escritorio, entrada y baño.
   Cada mueble que pone se dibuja con la función de su mismo nombre; lo que no puso, no está. */
(function (root) {
  'use strict';
  const BB = root.BB, { Capa, col, mix, mult, rampa, trama, acl } = BB, U = BB.ESCENAS.util, r = Math.round;
  const DW = 160, DH = 192, YS = 136, MALVA = '#b79bb0';
  const pone = (L, fn, o) => { const t = new Capa(DW, DH); fn(t); if (o) t.contorno(o); L.sobre(t); return t; };
  const oro = rampa('#e6c27a'), CREMA = '#fffaf3';

  // ar y ab: filas de más (pared arriba, piso abajo) para llenar pantallas altas; lo de en medio no cambia
  function paredPiso(o, ar = 0, ab = 0) {
    const H = DH + ar + ab, ys = YS + ar, L = new Capa(DW, H), w = BB.PAREDES[o.pared] || BB.PAREDES.gris, f = BB.PISOS[o.piso] || BB.PISOS.gastado;
    L.rect(0, 0, DW, ys, w.c);
    if (o.pared === 'rosa') { for (let n = -Math.floor((ar + 6) / 8), y = ar + 6 + n * 8; y < ys - 6; y += 8, n++) for (let x = 4 + (n & 1) * 4; x < DW; x += 8) L.px(x, y, w.t); }
    else if (o.pared === 'gris') { for (const [x, y, l] of [[92, 20, 9], [98, 24, 5], [14, 48, 7], [140, 110, 8], [120, 60, 4]]) L.hl(x, x + l, ar + y, w.t); L.linea(96, ar + 60, 99, ar + 70, w.t); L.linea(99, ar + 70, 97, ar + 78, w.t); }
    else for (let x = 8; x < DW; x += 12) L.vl(x, 0, ys - 6, w.t);
    L.rect(0, ys - 5, DW, 5, CREMA); L.hl(0, DW, ys - 6, MALVA); L.hl(0, DW, ys - 1, '#ead9cf');
    L.rect(0, ys, DW, H - ys, f.c);
    for (let y = ys, k = 0; y < H; y += 7 + k, k++) { L.hl(0, DW, y, f.t); for (let x = (k * 37) % 46 - 10; x < DW; x += 46) L.vl(x, y, y + 6 + k, f.t); }
    L.hl(0, DW, ys, mix(f.t, '#6a4a5a', .2));
    if (o.piso === 'gastado') for (const [x, y] of [[20, 150], [66, 160], [120, 148], [140, 176], [40, 182]]) { L.hl(x, x + 5, ar + y, f.t); L.px(x + 2, ar + y + 1, f.t); }
    return L;
  }
  const sol = L => { const s = new Capa(DW, DH); s.poli([[40, YS + 3], [84, YS + 3], [70, YS + 26], [16, YS + 26]], 1); for (let i = 0; i < s.d.length; i++) if (s.d[i]) L.d[i] = mix(L.d[i], '#fff6dc', .35); };

  /* ---------- muebles ---------- */
  // colchón y almohada de una cama (dy: más abajo en las camas bajitas)
  const colchon = (L, dy = 0, c = CREMA) => { pone(L, t => { const m = rampa(c); t.rect(104, 118 + dy, 46, 10, m.b); t.encima(q => q.hl(104, 150, 127 + dy, m.s)); }, MALVA); pone(L, t => { const w = rampa('#ffffff'); t.elipse(139, 114 + dy, 8.5, 4.6, w.b); t.sombrear(0, 1, 1, w.b, w.s); }, MALVA); };
  const cojin = (t, x, y, c) => { const p = rampa(c), m = new Capa(DW, DH); m.dibujo(x, y, ['.bbb..bbb.', 'bblbbbbbbb', 'blbbbbbbbs', 'bbbbbbbbbs', '.bbbbbbbs.', '..bbbbbs..', '...bbbs...', '....bs....'], { b: p.b, l: p.l, s: p.s }); m.contorno(p.o); t.sobre(m); };
  const D = {
    camaBasica(L) {
      pone(L, t => { t.rect(106, 136, 3, 5, '#a79a9f'); t.rect(146, 136, 3, 5, '#a79a9f'); const m = rampa('#f1ece8'); t.rect(104, 124, 50, 12, m.b); t.encima(q => { q.hl(104, 154, 134, m.s); q.hl(104, 154, 129, m.s); }); }, '#8d8090');
      pone(L, t => { const c = rampa('#ffffff'); t.elipse(144, 121, 8.5, 4.2, c.b); t.sombrear(0, 1, 1, c.b, c.s); }, '#a79aa8');
    },
    camaCapitonada(L) { D.camaCap(L, '#f7b9cc', '#f3c9d6'); },
    camaMadera(L) {
      const w = rampa('#ddb88f');
      pone(L, t => { t.rect(150, 98, 8, 40, w.b); t.sombrear(1, 0, 1, w.b, w.s); t.encima(q => { for (let y = 102; y < 134; y += 6) q.hl(151, 156, y, w.s); }); }, w.o);
      pone(L, t => { t.rect(106, 136, 3, 5, w.s); t.rect(146, 136, 3, 5, w.s); t.rect(104, 128, 46, 8, w.b); t.encima(q => q.hl(104, 150, 135, w.s)); }, w.o);
      pone(L, t => { const m = rampa(CREMA); t.rect(104, 118, 46, 10, m.b); t.encima(q => q.hl(104, 150, 127, m.s)); }, MALVA);
      pone(L, t => { const c = rampa('#ffffff'); t.elipse(139, 114, 8.5, 4.6, c.b); t.sombrear(0, 1, 1, c.b, c.s); }, MALVA);
    },
    cobija(L, c, fn) {
      pone(L, t => { t.perfil(116, 138, () => 102.5, y => 131 + (y > 134 ? -1 : 0) + (y < 119 ? -1 : 0), c.b); fn(t, c); t.sombrear(1, 0, 1, c.b, c.s); }, c.o);
    },
    cobijaPuntos(L) { D.cobija(L, rampa('#f9c4d4'), (t, c) => { t.cada((x, y) => (y > 135 && (x % 6 < 2)) ? null : undefined); t.encima(q => { for (let y = 121; y < 136; y += 5) for (let x = 105 + ((y / 5) & 1) * 3; x < 131; x += 6) q.px(x, y, '#ffffff'); q.rect(127, 116, 5, 22, CREMA); q.vl(127, 116, 138, c.s); q.hl(103, 126, 128, c.s); }); }); },
    cobijaBurbuja(L) { D.cobija(L, rampa('#fffaf5'), (t, c) => t.encima(q => { for (let y = 118; y < 138; y += 4) for (let x = 103 + ((y >> 2) & 1) * 2; x < 132; x += 5) { q.px(x, y, c.s); q.px(x + 1, y + 1, c.s); q.px(x + 2, y, c.s); q.px(x + 1, y - 1, c.l); } })); },
    cobijaTejida(L) { D.cobija(L, rampa('#cbb7ee'), (t, c) => { t.encima(q => { for (let y = 117; y < 137; y++) for (let x = 103; x < 131; x += 4) q.px(x + [0, 1, 0, -1][y & 3] + 1, y, (y & 2) ? c.l : c.s); }); t.cada((x, y) => y > 135 && x % 3 === 0 ? null : undefined); }); },
    cojinesCorazon(L) { cojin(L, 126, 108, '#f58fb0'); cojin(L, 134, 110, '#fff6ea'); },
    cojinesMono(L) { pone(L, t => { const c = rampa('#f7ecd9'); t.rect(127, 108, 10, 9, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.dibujo(129, 111, ['b...b', 'bbkbb', 'b...b'], { b: '#f58fb0', k: '#d96f93' }); }, rampa('#f7ecd9').o); pone(L, t => { const c = rampa('#f6c3d2'); t.rect(136, 110, 9, 8, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.dibujo(138, 112, ['b...b', 'bbkbb', 'b...b'], { b: '#fffaf5', k: '#efe0d0' }); }, rampa('#f6c3d2').o); },
    peluche(L) { pone(L, t => { const c = rampa('#f3e6dc'); t.elipse(114, 111, 4.4, 4, c.b); t.elipse(114, 117, 4, 3.6, c.b); t.rect(110, 101, 2, 8, c.b); t.rect(116, 101, 2, 8, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.px(112, 110, '#4a3148'); t.px(116, 110, '#4a3148'); t.px(114, 112, '#f58fb0'); t.dibujo(112, 114, ['b...b', '.bkb.', 'b...b'], { b: '#f58fb0', k: '#d96f93' }); }, rampa('#f3e6dc').o); },
    buro(L) {
      pone(L, t => { const c = rampa('#fff4ea'); t.rect(46, 137, 2, 4, '#d9b99a'); t.rect(65, 137, 2, 4, '#d9b99a'); t.rect(45, 115, 23, 22, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.rect(43, 112, 27, 3, c.l); t.encima(q => { q.hl(45, 67, 115, c.s); q.hl(46, 66, 125, c.s); q.hl(46, 66, 126, c.l); q.rect(55, 119, 3, 2, oro.b); q.rect(55, 130, 3, 2, oro.b); q.px(55, 119, oro.l); q.px(55, 130, oro.l); }); }, MALVA);
    },
/* tanda 14a: camas (el colchón arriba en 118 + dy) y burós (la tapa en 112, para que la lámpara y las velas queden encima) */
    camaCap(L, cab, base) {
      pone(L, t => { const c = rampa(cab); t.elipse(154.5, 96, 5.5, 6, c.b); t.rect(149, 96, 11, 42, c.b); t.sombrear(-1, 0, 1, c.b, c.l); t.encima(q => { for (let y = 100; y < 136; y += 8) { q.px(154, y, c.d); q.px(153, y + 1, c.s); q.px(155, y + 1, c.s); } }); }, rampa(cab).o);
      pone(L, t => { t.rect(106, 136, 3, 5, '#d9b99a'); t.rect(146, 136, 3, 5, '#d9b99a'); const c = rampa(base); t.rect(104, 128, 46, 8, c.b); t.encima(q => q.hl(104, 150, 135, c.s)); }, MALVA);
      colchon(L);
    },
    camaCapitonadaCrema(L) { D.camaCap(L, '#efe1cc', '#e9dccb'); },
    camaCapitonadaGris(L) { D.camaCap(L, '#c6c1cf', '#d9d5df'); },
    camaPlataforma(L) {
      const w = rampa('#c9a27a');
      pone(L, t => { t.rect(150, 104, 9, 36, w.b); t.sombrear(1, 0, 1, w.b, w.s); t.encima(q => { q.hl(150, 158, 104, w.l); for (let y = 110; y < 138; y += 7) q.hl(151, 157, y, w.s); }); }, w.o);
      pone(L, t => { t.rect(102, 132, 50, 8, w.b); t.encima(q => { q.hl(102, 151, 132, w.l); q.hl(102, 151, 139, w.s); for (let x = 110; x < 150; x += 12) q.vl(x, 134, 138, w.s); }); }, w.o);
      colchon(L, 4, '#f3ece2');
    },
    camaDosel(L) {
      const w = rampa('#efe0cc'), tul = rampa('#f9d3e0');
      pone(L, t => { t.rect(103, 70, 2, 71, w.b); t.rect(156, 70, 2, 71, w.b); t.rect(102, 68, 57, 2, w.b); t.encima(q => q.hl(102, 158, 68, w.l)); }, w.o);
      pone(L, t => { t.rect(150, 98, 6, 40, w.b); t.encima(q => { for (let y = 102; y < 134; y += 6) q.hl(151, 155, y, w.s); }); t.rect(106, 136, 3, 5, w.s); t.rect(146, 136, 3, 5, w.s); t.rect(104, 128, 46, 8, w.b); t.encima(q => q.hl(104, 150, 135, w.s)); }, w.o);
      colchon(L, 0, '#fffaf5');
      pone(L, t => {
        t.poli([[104, 70], [114, 70], [109, 100], [106, 118], [104, 118]], tul.b); t.poli([[146, 70], [156, 70], [156, 116], [152, 116], [150, 96]], tul.b);
        for (let x = 104; x < 156; x += 6) t.elipse(x + 3, 71, 3.2, 2.4, tul.b);
        t.encima(q => { q.linea(107, 72, 105, 116, tul.l); q.linea(152, 74, 154, 114, tul.l); q.linea(110, 72, 107, 104, tul.s); for (let x = 104; x < 156; x += 6) q.px(x + 3, 73, tul.s); });
      }, tul.o);
    },
    camaCanales(L, o) {
      const c = rampa('#bcb6c8');
      pone(L, t => { t.elipse(154, 88, 6, 5, c.b); t.rect(148, 88, 12, 50, c.b); t.sombrear(-1, 0, 1, c.b, c.l); t.encima(q => { for (const x of [151, 154, 157]) q.vl(x, 86, 136, c.s); }); }, c.o);
      pone(L, t => { t.rect(103, 127, 47, 11, c.b); t.encima(q => { q.hl(103, 149, 127, c.l); for (let x = 108; x < 150; x += 5) q.vl(x, 129, 136, c.s); }); }, c.o);
      L.hl(104, 150, 139, o && o.noche ? '#fff0ff' : '#e6d6f5'); L.hl(106, 148, 140, o && o.noche ? '#f3d9ff' : '#efe4f8');
      colchon(L);
    },
    camaNube(L) {
      const c = rampa('#fbf3e8');
      pone(L, t => { t.rect(146, 100, 14, 38, c.b); t.elipse(153, 100, 7, 6, c.b); for (let y = 104; y < 136; y += 8) t.elipse(146, y, 1.6, 3, c.b); t.sombrear(-1, 0, 1, c.b, c.l); t.encima(q => { for (let y = 108; y < 136; y += 8) { q.hl(148, 158, y, c.s); q.hl(149, 157, y + 1, c.l); } }); }, c.o);
      pone(L, t => { t.rect(104, 124, 46, 15, c.b); t.elipse(105, 131, 4, 8, c.b); for (let x = 110; x <= 146; x += 9) t.elipse(x, 122, 6, 4.4, c.b); t.sombrear(0, 1, 2, c.b, c.s); t.encima(q => { for (let x = 114; x < 146; x += 9) q.vl(x + 1, 125, 137, c.s); q.hl(104, 150, 139, c.s); }); }, c.o);
      pone(L, t => { const w = rampa('#ffffff'); t.elipse(139, 114, 8.5, 4.6, w.b); t.sombrear(0, 1, 1, w.b, w.s); }, MALVA);
    },
    camaPeluda(L) {
      const c = rampa('#fdfbf8');
      pone(L, t => { t.rect(103, 127, 50, 13, c.b); for (let x = 102; x <= 154; x += 2) t.px(x, 126 - ((x * 7) % 3 === 0 ? 1 : 0), c.b); for (let y = 127; y < 140; y += 2) { t.px(102, y, c.b); t.px(154, y, c.b); } t.sombrear(0, 1, 2, c.b, c.s); t.encima(q => { for (let y = 129; y < 139; y += 3) for (let x = 105 + (y & 2); x < 152; x += 5) { q.px(x, y, c.s); q.px(x + 1, y - 1, c.l); } }); }, '#cfc6cf');
      pone(L, t => { const w = rampa('#f6eee6'); t.elipse(141, 122, 9, 4.6, w.b); t.sombrear(0, 1, 1, w.b, w.s); for (let x = 133; x < 150; x += 3) t.px(x, 117, w.b); }, MALVA);
    },
    camaTerciopelo(L) {
      const c = rampa('#3d3542');
      pone(L, t => { t.rect(149, 92, 10, 48, c.b); t.elipse(154, 92, 5, 3, c.b); t.encima(q => { q.vl(150, 93, 138, c.l); q.vl(151, 94, 120, mix(c.l, '#ffffff', .2)); for (let y = 100; y < 136; y += 9) q.hl(152, 157, y, c.s); }); }, '#1e1a22');
      pone(L, t => { t.rect(102, 130, 49, 10, c.b); t.encima(q => { q.hl(102, 150, 130, c.l); q.hl(104, 148, 131, mix(c.l, '#ffffff', .15)); }); }, '#1e1a22');
      colchon(L, 4, '#f4efe9');
    },
    camaFrancesa(L) {
      const c = rampa('#f2e7d8');
      pone(L, t => { t.rect(149, 92, 10, 46, c.b); t.elipse(154, 91, 6, 5, c.b); t.elipse(149.5, 87, 1.6, 1.6, c.b); t.elipse(158.5, 87, 1.6, 1.6, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { q.dibujo(151, 96, ['.o.o.', 'o...o', '.o.o.', '..o..'], { o: oro.b }); q.rect(151, 104, 6, 28, c.l); q.rect(152, 105, 4, 26, c.b); }); }, '#b9a184');
      pone(L, t => { t.rect(102, 112, 4, 28, c.b); t.elipse(104, 111, 2.4, 2, c.b); t.rect(106, 136, 3, 5, c.s); t.rect(146, 136, 3, 5, c.s); t.rect(104, 128, 46, 8, c.b); t.encima(q => { q.hl(104, 150, 135, c.s); q.px(103, 116, oro.b); q.px(104, 117, oro.b); q.hl(110, 146, 131, c.s); }); }, '#b9a184');
      colchon(L, 0, '#fffaf5');
    },
    camaArco(L) {
      const c = rampa('#735646');
      pone(L, t => { t.elipse(154, 94, 6, 11, c.b); t.rect(148, 94, 12, 44, c.b); t.sombrear(-1, 0, 1, c.b, c.l); t.encima(q => { for (let y = 92; y < 134; y += 8) { q.px(154, y, c.d); q.px(153, y + 1, c.s); q.px(155, y + 1, c.s); } }); }, c.o);
      pone(L, t => { const w = rampa('#c9a27a'); t.rect(106, 136, 3, 5, w.s); t.rect(146, 136, 3, 5, w.s); t.rect(104, 128, 45, 8, c.b); t.encima(q => q.hl(104, 148, 135, c.s)); }, c.o);
      colchon(L, 0, '#f6efe6');
    },
    camaCajones(L) {
      const c = rampa('#fffaf5');
      pone(L, t => { t.rect(150, 100, 9, 40, c.b); t.sombrear(1, 0, 1, c.b, c.s); }, MALVA);
      pone(L, t => { t.rect(102, 126, 49, 14, c.b); t.encima(q => { for (const x of [106, 128]) { q.rect(x, 130, 19, 8, c.s); q.rect(x + 1, 131, 17, 6, c.b); q.rect(x + 8, 133, 3, 1, oro.b); } q.hl(102, 150, 139, c.s); }); }, MALVA);
      colchon(L, 0, '#fbe3ea');
    },
    camaRedonda(L) {
      const c = rampa('#e4d6f3');
      pone(L, t => { t.elipse(128, 121, 27, 9, c.b); t.elipse(128, 133, 27, 8, c.b); t.rect(101, 121, 54, 12, c.b); t.sombrear(0, 1, 2, c.b, c.s); t.encima(q => { for (let x = 106; x < 152; x += 7) q.px(x, 133, c.d); q.hl(104, 152, 128, c.l); }); }, c.o);
      pone(L, t => { const m = rampa('#fffaf5'); t.elipse(128, 122, 23, 4, m.b); t.sombrear(0, 1, 1, m.b, m.s); }, MALVA);
      pone(L, t => { const w = rampa('#ffffff'); t.elipse(139, 116, 8.5, 4.4, w.b); t.sombrear(0, 1, 1, w.b, w.s); }, MALVA);
    },
    camaLed(L, o) {
      const c = rampa('#ece8ef'), led = o && o.noche ? '#ffd6f2' : '#ff9fd0';
      pone(L, t => { t.rect(148, 88, 12, 50, c.b); t.sombrear(-1, 0, 1, c.b, c.l); }, MALVA);
      for (let y = 90; y < 136; y++) { const x = r(153.5 + Math.sin(y * .28) * 3); L.px(x, y, led); if (o && o.noche) L.px(x + 1, y, mix(led, '#ffffff', .5)); }
      pone(L, t => { t.rect(106, 136, 3, 5, '#bdb6c4'); t.rect(146, 136, 3, 5, '#bdb6c4'); t.rect(104, 128, 46, 8, c.b); t.encima(q => q.hl(104, 150, 135, c.s)); }, MALVA);
      colchon(L, 0, '#f2eaf7');
    },
    buroFlores(L) {
      pone(L, t => { const c = rampa('#d4ebdf'); t.rect(46, 137, 2, 4, '#d9b99a'); t.rect(65, 137, 2, 4, '#d9b99a'); t.rect(45, 115, 23, 22, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.rect(43, 112, 27, 3, c.l); t.encima(q => { q.hl(45, 67, 115, c.s); q.hl(46, 66, 125, c.s); for (const [x, y, k] of [[48, 119, '#f58fb0'], [62, 121, '#ffffff'], [50, 131, '#ffffff'], [61, 132, '#f7b9cc'], [52, 128, '#f58fb0']]) { q.px(x, y, k); q.px(x - 1, y, mix(k, c.b, .4)); q.px(x + 1, y, mix(k, c.b, .4)); q.px(x, y - 1, mix(k, c.b, .4)); q.px(x, y + 1, '#8fc99c'); } q.rect(55, 119, 3, 2, '#fffaf5'); q.rect(55, 130, 3, 2, '#fffaf5'); }); }, MALVA);
    },
    buroMadera(L) {
      pone(L, t => { const c = rampa('#b88a62'); t.rect(46, 137, 2, 4, c.s); t.rect(65, 137, 2, 4, c.s); t.rect(45, 115, 23, 22, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.rect(43, 112, 27, 3, c.l); t.encima(q => { q.hl(46, 66, 125, c.s); q.hl(46, 66, 126, c.l); for (const [x, y] of [[48, 118], [58, 121], [50, 129], [61, 133]]) q.hl(x, x + 4, y, c.s); q.rect(55, 119, 3, 2, oro.b); q.rect(55, 130, 3, 2, oro.b); }); }, rampa('#b88a62').o);
    },
    comoda(L) {
      pone(L, t => { const c = rampa('#fbf5ec'); t.rect(40, 137, 2, 4, '#d9b99a'); t.rect(71, 137, 2, 4, '#d9b99a'); t.rect(39, 115, 35, 22, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.rect(37, 112, 39, 3, c.l); t.encima(q => { q.hl(39, 73, 115, c.s); for (const y of [122, 129]) { q.hl(40, 72, y, c.s); q.hl(40, 72, y + 1, c.l); } for (const y of [118, 125, 132]) for (const x of [47, 64]) { q.rect(x, y, 2, 2, '#dfeefa'); q.px(x, y, '#ffffff'); } }); }, MALVA);
    },
    mesitaTronco(L) {
      pone(L, t => { const c = rampa('#a87850'); t.rect(46, 113, 21, 26, c.b); t.elipse(56.5, 139, 11, 1.6, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { for (const x of [49, 53, 58, 62]) q.vl(x, 117, 138, c.s); q.vl(51, 120, 130, c.d); }); t.elipse(56.5, 113, 11, 2.6, '#e7c79e'); t.encima(q => { q.elipse(56.5, 113, 7, 1.6, '#d6b182'); q.elipse(56.5, 113, 3.5, .8, '#e7c79e'); }); }, rampa('#a87850').o);
    },
    mesitaRedonda(L) {
      pone(L, t => { const c = rampa('#fffaf5'); t.elipse(56.5, 113, 12, 2.6, c.b); t.rect(55, 115, 3, 21, c.b); t.elipse(56.5, 137, 7, 2, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => q.hl(46, 67, 114, c.s)); }, MALVA);
    },
    mesaMarmol(L) {
      pone(L, t => { t.linea(47, 115, 50, 139, oro.b); t.linea(48, 115, 51, 139, oro.s); t.linea(66, 115, 63, 139, oro.b); t.linea(65, 115, 62, 139, oro.s); t.hl(50, 63, 130, oro.b); const m = rampa('#f3f1ef'); t.rect(44, 111, 26, 4, m.b); t.encima(q => { q.hl(44, 69, 114, m.s); q.linea(47, 111, 52, 113, '#c9c3c8'); q.linea(58, 112, 64, 111, '#c9c3c8'); q.px(66, 113, '#d6d1d5'); }); }, '#a99aa6');
    },
    mesaEspejo(L) {
      pone(L, t => { const c = rampa('#dbe3ec'); t.rect(46, 113, 21, 23, c.b); t.elipse(56.5, 136, 10.5, 2, c.b); t.elipse(56.5, 113, 12, 2.6, c.l); t.encima(q => { q.vl(49, 115, 135, '#ffffff'); q.vl(50, 116, 134, '#f2f6fb'); q.vl(58, 115, 135, '#b8c3d1'); q.vl(63, 115, 135, '#c9d3de'); q.px(53, 120, '#f9d3e0'); q.px(54, 121, '#f9d3e0'); q.hl(46, 66, 115, c.s); }); }, '#8d98a8');
    },
    cajaBuro(L) { pone(L, t => { const c = rampa('#c9a67c'); t.rect(45, 117, 22, 20, c.b); t.encima(q => { q.vl(55, 117, 137, c.s); q.vl(57, 117, 137, c.s); q.hl(45, 66, 118, c.l); }); }, rampa('#c9a67c').o); },
    lamparaMesa(L, o) {
      pone(L, t => { const c = o.noche ? { l: col('#ffffff'), b: col('#fff6cf'), s: col('#ffe9a6') } : rampa('#fff1d2'); t.rect(53, 109, 7, 3, oro.b); t.px(53, 109, oro.l); t.rect(56, 103, 1, 6, oro.b); t.perfil(91, 104, [[91, 52.5], [104, 48.5]], [[91, 60.5], [104, 64.5]], c.b); t.encima(q => { q.hl(48, 65, 103, c.s); q.vl(52, 92, 102, c.l); q.vl(53, 91, 102, c.l); if (o.noche) q.rect(54, 95, 5, 6, c.l); }); }, '#c9a66a');
    },
    lamparaHongo(L, o) { pone(L, t => { const c = o.noche ? { l: col('#ffffff'), b: col('#ffe6c4'), s: col('#ffd09a') } : rampa('#f6b7a6'), m = rampa('#fff4ea'); t.elipse(56.5, 100, 9, 7, c.b); t.cada((x, y, q) => y > 101 ? 0 : undefined); t.rect(54, 102, 5, 8, m.b); t.rect(52, 109, 9, 3, m.b); t.encima(q => { q.hl(48, 65, 101, c.s); q.px(52, 96, c.l); q.px(53, 95, c.l); q.px(58, 97, c.l); }); }, '#b98072'); },
    velas(L, o) { pone(L, t => { const c = rampa('#f7cfd8'); t.rect(62, 106, 5, 6, c.b); t.px(62, 106, c.l); t.sombrear(1, 0, 1, c.b, c.s); t.rect(47, 108, 4, 4, '#fff4ea'); }, rampa('#f7cfd8').o); for (const [x, y] of [[64, 103], [48, 105]]) { L.px(x, y + 1, '#8f5f48'); L.px(x, y, '#ffb347'); L.px(x, y - 1, '#ffe9a3'); if (o.noche) for (const [a, b] of [[-1, -1], [1, -1], [0, -2], [-1, 0], [1, 0]]) L.px(x + a, y + b, mix(L.get(x + a, y + b) || '#fff', '#ffd98a', .4)); } },
    espejoArco(L) {
      pone(L, t => { const o = rampa('#efd09a'); t.elipse(14, 68, 9.5, 9, o.b); t.rect(5, 68, 19, 68, o.b); t.sombrear(1, 0, 1, o.b, o.s); t.elipse(14, 68, 7.5, 7, '#dce9f6'); t.rect(7, 68, 15, 66, '#dce9f6'); t.encima(q => { q.rect(7, 112, 15, 22, '#e9dcee'); q.linea(9, 84, 17, 66, '#f6fbff'); q.linea(10, 86, 18, 68, '#f6fbff'); q.linea(13, 102, 20, 88, '#f6fbff'); q.vl(7, 62, 133, '#c5d6ea'); q.hl(8, 20, 134, '#f6fbff'); }); t.rect(5, 136, 3, 3, o.s); t.rect(21, 136, 3, 3, o.s); }, '#b58f5a');
    },
    espejoLuz(L, o) { pone(L, t => { const m = rampa('#fffaf3'); t.rect(4, 60, 21, 77, m.b); t.rect(7, 63, 15, 71, '#dce9f6'); t.encima(q => { q.rect(7, 112, 15, 22, '#e9dcee'); q.linea(9, 84, 17, 66, '#f6fbff'); q.linea(13, 102, 20, 88, '#f6fbff'); }); for (let y = 62; y < 136; y += 8) { t.rect(5, y, 2, 2, o.noche ? '#fff3b0' : '#ffe9c8'); t.rect(22, y, 2, 2, o.noche ? '#fff3b0' : '#ffe9c8'); } for (let x = 9; x < 22; x += 6) t.rect(x, 61, 2, 2, '#fff3b0'); }, MALVA); },
    plantaPiso(L) {
      pone(L, t => { const m = rampa('#f4a9bd'); t.perfil(124, 139, [[124, 28], [139, 30.5]], [[124, 42], [139, 39.5]], m.b); t.rect(27, 122, 16, 3, m.l); t.sombrear(1, 0, 2, m.b, m.s); t.hl(28, 41, 125, m.s); }, rampa('#f4a9bd').o);
      const v = rampa('#8fc99c');
      for (const [x, y, rx, ry] of [[27, 106, 4, 6], [43, 108, 4, 6], [30, 97, 4, 6.5], [40, 99, 4, 6.5], [35, 92, 4.2, 7]]) { L.linea(35, 122, x, y + 3, v.o); pone(L, t => { t.elipse(x + .5, y, rx, ry, v.b); t.sombrear(1, 0, 1, v.b, v.s); t.encima(q => { q.vl(x, r(y - ry + 2), r(y + ry), v.d); q.px(x - 2, r(y - 2), v.l); q.px(x - 2, r(y - 1), v.l); }); }, v.o); }
    },
    cuadroMono(L) { pone(L, t => { const c = rampa(CREMA); t.rect(127, 20, 19, 20, c.b); t.rect(129, 22, 15, 16, '#fbd9e3'); t.dibujo(131, 26, ['.bb.....bb.', 'bbbb.k.bbbb', 'bbbbkkkbbbb', 'bbbb.k.bbbb', '.bb.k.k.bb.', '...k...k...'], { b: '#f58fb0', k: '#d96f93' }); t.hl(127, 145, 39, c.s); }, MALVA); },
    fotosPared(L) { [[97, 22, '#bdd5ee', 0], [108, 25, '#f6c3d2', 1], [99, 38, '#f3dcae', 2], [110, 41, '#cbb7ee', 0], [97, 54, '#b4cba9', 1], [109, 56, '#f7c4a8', 2]].forEach(([x, y, c, k]) => { pone(L, t => { t.rect(x, y, 9, 11, '#ffffff'); t.rect(x + 1, y + 1, 7, 7, c); if (k === 0) { t.elipse(x + 4.5, y + 4, 1.6, 1.6, '#ffffff'); t.hl(x + 1, x + 7, y + 7, acl(c, .5)); } if (k === 1) t.dibujo(x + 2, y + 3, ['h.h.h', 'hhhhh', '.hhh.', '..h..'].map(s => s.slice(0, 5)), { h: '#f58fb0' }); if (k === 2) { t.rect(x + 2, y + 4, 2, 4, '#9087b8'); t.rect(x + 5, y + 3, 2, 5, '#b9b3d6'); } }, MALVA); L.px(x + 4, y - 1, '#f58fb0'); }); },
    repisa(L) { pone(L, t => { const c = rampa(CREMA); t.rect(118, 58, 39, 2, c.b); t.px(121, 60, c.s); t.px(153, 60, c.s); t.px(121, 61, c.s); t.px(153, 61, c.s); t.rect(121, 48, 3, 10, '#b9a3ea'); t.rect(125, 50, 3, 8, '#f58fb0'); t.rect(129, 47, 3, 11, '#a8dcc0'); t.px(122, 50, '#ffffff'); t.px(126, 52, '#ffffff'); t.px(130, 49, '#ffffff'); t.rect(136, 53, 4, 5, CREMA); t.px(137, 52, '#6aa884'); t.px(138, 51, '#6aa884'); t.px(137, 50, '#f58fb0'); t.px(139, 50, '#ffd98a'); t.px(138, 49, '#f58fb0'); t.rect(144, 49, 9, 9, CREMA); t.rect(145, 50, 7, 7, '#fbd9e3'); t.dibujo(146, 51, ['.h.h.', 'hhhhh', '.hhh.', '..h..'], { h: '#f58fb0' }); }, MALVA); },
    puff(L) { pone(L, t => { const c = rampa('#fff0f4'); t.elipse(20, 166, 17, 10, c.b); t.elipse(20, 160, 14, 8, c.b); for (let a = 0; a < 360; a += 18) t.elipse(20 + Math.cos(a * Math.PI / 180) * 16, 165 + Math.sin(a * Math.PI / 180) * 10, 2.2, 2, c.b); t.sombrear(0, 1, 2, c.b, c.s); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { for (let y = 154; y < 176; y += 4) for (let x = 6 + (y & 4); x < 36; x += 7) { q.px(x, y, c.s); q.px(x + 1, y + 1, c.s); } q.px(20, 156, '#f58fb0'); }); }, rampa('#fff0f4').o); },
    tapetePeludo(L) { pone(L, t => { const c = rampa('#fff6ee'); t.elipse(88, 177, 62, 12, c.b); for (let a = 0; a < 360; a += 8) t.elipse(88 + Math.cos(a * Math.PI / 180) * 61, 177 + Math.sin(a * Math.PI / 180) * 11.4, 2.6, 1.8, c.b); t.encima(q => { q.elipse(88, 177, 53, 9, '#fbd3df'); q.elipse(88, 177, 50, 7.6, c.b); for (let y = 170; y < 186; y += 4) for (let x = 44 + (y % 8) * 2; x < 134; x += 11) q.px(x, y, c.s); }); t.sombrear(0, 1, 1, c.b, c.s); }, '#d8bfd0'); },
    tapeteCorazon(L) { pone(L, t => { const c = rampa('#f9b9cb'); t.elipse(66, 172, 25, 10, c.b); t.elipse(112, 172, 25, 10, c.b); t.poli([[42, 174], [136, 174], [112, 185], [89, 191], [66, 185]], c.b); t.encima(q => { for (let y = 164; y < 191; y += 4) for (let x = 42 + (y & 4); x < 138; x += 9) { q.px(x, y, c.l); q.px(x + 1, y + 1, c.s); } }); t.sombrear(0, 1, 1, c.b, c.s); }, rampa('#f9b9cb').o); },
    /* cocina y escritorio */
    mesaPlegable(L) { pone(L, t => { const c = rampa('#b9aeb6'); t.rect(6, 112, 46, 3, c.b); t.linea(12, 115, 20, 138, c.s); t.linea(13, 115, 21, 138, c.s); t.linea(44, 115, 36, 138, c.s); t.linea(45, 115, 37, 138, c.s); }, '#8d8090'); },
    escritorio(L) { pone(L, t => { const c = rampa('#fffaf5'); t.rect(4, 110, 50, 4, c.b); t.rect(6, 114, 3, 24, c.b); t.rect(34, 114, 18, 22, c.b); t.rect(35, 136, 3, 3, '#d9b99a'); t.rect(48, 136, 3, 3, '#d9b99a'); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { q.hl(35, 51, 121, c.s); q.hl(35, 51, 128, c.s); for (const y of [117, 124, 131]) { q.rect(42, y, 3, 1, oro.b); } }); }, MALVA); },
    banquito(L) { pone(L, t => { const c = rampa('#c9a67c'); t.rect(20, 134, 16, 3, c.b); t.rect(22, 137, 2, 12, c.s); t.rect(32, 137, 2, 12, c.s); t.hl(23, 32, 143, c.s); }, rampa('#c9a67c').o); },
    silla(L) { pone(L, t => { const c = rampa('#f9c4d4'); t.elipse(28, 128, 11, 11, c.b); t.rect(17, 128, 23, 8, c.b); t.elipse(28, 138, 12, 4, c.l); t.encima(q => { for (const x of [20, 24, 28, 32, 36]) q.linea(28, 136, x, 118, c.s); q.hl(18, 38, 136, c.s); }); t.rect(27, 141, 2, 7, oro.b); t.rect(21, 148, 14, 2, oro.b); }, rampa('#f9c4d4').o); },
    laptop(L, o) { pone(L, t => { t.rect(18, 96, 22, 14, '#e9d6e4'); t.rect(20, 98, 18, 10, o.noche ? '#cfe0ff' : '#b9cdf0'); t.hl(22, 32, 101, '#ffffff'); t.hl(22, 29, 103, '#ffffff'); t.rect(31, 104, 5, 3, '#f58fb0'); t.rect(15, 110, 28, 2, '#d9c3d4'); }, '#8d7394'); pone(L, t => { t.rect(45, 105, 5, 6, '#fff4ea'); t.px(46, 104, '#8f5f48'); t.px(48, 104, '#8f5f48'); }, MALVA); },
    cuadroFrase(L) { pone(L, t => { t.rect(14, 58, 28, 22, CREMA); t.rect(16, 60, 24, 18, '#fbe3ea'); t.dibujo(22, 63, ['b.b.bbb.b.b', 'bbb.b.b.bbb', '.b..bbb..b.'], { b: '#b98096' }); t.dibujo(25, 70, ['.h.h.', 'hhhhh', '.hhh.', '..h..'], { h: '#f58fb0' }); }, MALVA); },
    plantaColgante(L) { const v = rampa('#8fc99c'); L.vl(50, 18, 34, '#c9a66a'); pone(L, t => { t.rect(45, 34, 11, 7, '#fff4ea'); t.hl(45, 55, 40, '#ead9cf'); }, MALVA); for (const [x, y] of [[43, 36], [58, 37], [46, 44], [55, 46], [42, 46], [58, 50], [45, 53], [54, 56]]) pone(L, t => { t.elipse(x, y, 2.6, 2.6, v.b); t.sombrear(1, 0, 1, v.b, v.s); t.px(x - 1, y - 1, v.l); }, v.o); },
    tocador(L, o) { pone(L, t => { const c = rampa('#fffaf5'); t.rect(60, 112, 32, 4, c.b); t.rect(62, 116, 28, 10, c.b); t.rect(63, 126, 3, 12, c.b); t.rect(86, 126, 3, 12, c.b); t.encima(q => { q.vl(76, 117, 125, c.s); q.rect(68, 120, 3, 1, oro.b); q.rect(81, 120, 3, 1, oro.b); q.hl(62, 89, 125, c.s); }); t.rect(62, 78, 28, 30, c.b); t.rect(66, 82, 20, 22, '#dce9f6'); t.encima(q => { q.linea(69, 96, 78, 83, '#f6fbff'); q.linea(72, 100, 82, 86, '#f6fbff'); }); for (const [x, y] of [[63, 80], [63, 88], [63, 96], [63, 104], [87, 80], [87, 88], [87, 96], [87, 104], [71, 79], [79, 79]]) t.rect(x, y, 2, 2, o.noche ? '#fff3b0' : '#ffe9c8'); t.rect(74, 108, 4, 4, c.s); }, MALVA); },
    perfumes(L) { pone(L, t => { t.hl(106, 124, 101, '#e9bd62'); t.rect(108, 95, 4, 6, '#f7b9cc'); t.rect(109, 93, 2, 2, '#e9bd62'); t.rect(114, 92, 4, 9, '#cbb7ee'); t.rect(115, 90, 2, 2, '#fffaf2'); t.rect(119, 96, 4, 5, '#fbe3a6'); t.rect(120, 94, 2, 2, '#e9bd62'); }, '#b98aa4'); },
    cocineta(L, o) {
      // refri, barra con estufa y alacena
      pone(L, t => { const c = rampa('#f3eef2'); t.rect(136, 74, 22, 64, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { q.hl(136, 158, 94, c.s); q.vl(139, 80, 88, '#a79aa8'); q.vl(139, 99, 110, '#a79aa8'); q.rect(146, 100, 4, 4, '#fbd9e3'); q.rect(150, 106, 3, 3, '#bdd5ee'); }); }, MALVA);
      pone(L, t => { const c = rampa('#e9e1da'); t.rect(98, 106, 38, 32, c.b); t.encima(q => { q.vl(111, 112, 136, c.s); q.vl(123, 112, 136, c.s); q.rect(108, 120, 1, 4, '#a79aa8'); q.rect(114, 120, 1, 4, '#a79aa8'); }); t.rect(96, 102, 41, 4, '#cfc3c0'); t.rect(112, 112, 11, 14, '#8d8090'); t.rect(114, 115, 7, 6, o.noche ? '#ffcf7a' : '#5f566a'); t.hl(113, 121, 101, '#5f566a'); t.hl(125, 132, 101, '#b9c6d6'); t.vl(130, 96, 100, '#a9b6c8'); t.hl(128, 130, 96, '#a9b6c8'); }, '#8d8090');
      pone(L, t => { const c = rampa('#efe7e0'); t.rect(98, 56, 36, 20, c.b); t.encima(q => { q.vl(115, 57, 75, c.s); q.px(113, 66, '#a79aa8'); q.px(117, 66, '#a79aa8'); }); }, MALVA);
      pone(L, t => { t.rect(114, 97, 7, 4, '#f58fb0'); t.hl(121, 123, 98, '#d96f93'); }, '#a85b78');
      for (let y = 80; y < 101; y += 5) for (let x = 98 + ((y / 5) & 1) * 3; x < 135; x += 6) if (!L.hay(x, y) || L.get(x, y) === L.get(97, 79)) L.px(x, y, '#d9cfd6');
    },
    puerta(L) { pone(L, t => { const c = rampa('#e9ddd2'); t.rect(64, 66, 24, 71, c.b); t.encima(q => { q.rect(67, 70, 18, 26, c.s); q.rect(68, 71, 16, 24, c.b); q.rect(67, 100, 18, 32, c.s); q.rect(68, 101, 16, 30, c.b); }); t.rect(84, 102, 2, 3, oro.b); }, MALVA); },
  };
  /* ---------- baño ---------- */
  function bano(L, o) {
    for (let y = 60; y < YS - 6; y += 8) for (let x = ((y / 8) & 1) * 6; x < DW; x += 12) { L.hl(x, x + 11, y, '#dbe3ec'); L.vl(x, y, y + 7, '#dbe3ec'); }
    pone(L, t => { const c = rampa('#f4f8fb'); t.rect(4, 108, 58, 30, c.b); t.elipse(8, 112, 6, 5, c.b); t.elipse(58, 112, 6, 5, c.b); t.sombrear(0, 1, 2, c.b, c.s); t.rect(4, 106, 58, 4, c.l); t.rect(8, 138, 5, 4, oro.b); t.rect(52, 138, 5, 4, oro.b); }, '#93a3b5');
    pone(L, t => { t.vl(12, 40, 104, '#c3cdd8'); t.vl(13, 40, 104, '#a9b6c8'); t.hl(12, 24, 40, '#c3cdd8'); t.rect(20, 41, 9, 3, '#c3cdd8'); }, '#8796a8');
    pone(L, t => { t.hl(2, 66, 34, oro.b); const c = rampa('#f9d3dd'); t.perfil(36, 124, () => 46, () => 66, c.b); t.encima(q => { for (let x = 48; x < 66; x += 4) q.vl(x, 36, 124, c.s); for (let y = 44; y < 122; y += 9) for (let x = 47 + ((y / 9) & 1) * 4; x < 66; x += 8) q.px(x, y, '#ffffff'); }); }, rampa('#f9d3dd').o);
    pone(L, t => { const c = rampa('#ffffff'); t.elipse(100, 108, 17, 5, c.b); t.rect(83, 104, 35, 4, c.b); t.rect(95, 112, 10, 26, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.vl(100, 98, 104, '#a9b6c8'); t.hl(100, 103, 98, '#a9b6c8'); }, '#93a3b5');
    pone(L, t => { t.elipse(100, 76, 15, 17, oro.b); t.elipse(100, 76, 13, 15, '#dce9f6'); t.encima(q => { q.linea(93, 80, 103, 64, '#f6fbff'); q.linea(96, 84, 107, 68, '#f6fbff'); }); }, '#b58f5a');
    pone(L, t => { const c = rampa('#ffffff'); t.rect(132, 98, 22, 18, c.b); t.elipse(143, 122, 12, 6, c.b); t.rect(137, 124, 12, 14, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.rect(140, 101, 4, 2, '#a9b6c8'); }, '#93a3b5');
    pone(L, t => { t.rect(130, 54, 24, 2, CREMA); t.rect(133, 46, 4, 8, '#f7b9cc'); t.rect(139, 48, 5, 6, '#cbb7ee'); t.rect(146, 44, 3, 10, '#b4cba9'); }, MALVA);
    pone(L, t => { const c = rampa('#cfe0ee'); t.elipse(96, 168, 34, 9, c.b); t.encima(q => { for (let x = 64; x < 130; x += 5) q.px(x, 166 + (x % 3), c.l); }); t.sombrear(0, 1, 1, c.b, c.s); }, rampa('#cfe0ee').o);
    if (o.noche) void 0;
  }
  /* ---------- entrada: la puerta, sus ganchos y dónde deja las llaves ---------- */
  const puertaEn = (L, dx) => { const t = new Capa(DW, DH); D.puerta(t); t.encima(q => { q.rect(75, 80, 2, 2, '#8d7394'); }); L.sobre(t, dx, 0); };
  const tapetito = (L, x, y, w, c) => pone(L, t => { const q = rampa(c || '#f6c3d2'); t.rect(x, y, w, 10, q.b); t.encima(m => { m.rect(x + 2, y + 2, w - 4, 6, q.l); m.dibujo(x + Math.floor(w / 2) - 3, y + 2, ['.h.h.', 'hhhhh', 'hhhhh', '.hhh.', '..h..'], { h: '#f58fb0' }); }); for (let i = x; i < x + w; i += 2) { t.px(i, y - 1, q.s); t.px(i, y + 10, q.s); } }, rampa(c || '#f6c3d2').o);
  function entrada(L, o) {
    puertaEn(L, -20);
    // perchero con abrigo, bolsa y bufanda
    pone(L, t => { const w = rampa('#ddb88f'); t.rect(116, 56, 40, 4, w.b); t.hl(116, 155, 59, w.s); for (const x of [121, 135, 149]) { t.rect(x, 60, 2, 3, oro.b); t.px(x, 60, oro.l); } }, rampa('#ddb88f').o);
    pone(L, t => { const c = rampa('#cbb7ee'); t.poli([[117, 66], [120, 63], [124, 63], [127, 66], [129, 104], [115, 104]], c.b); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { q.vl(122, 66, 103, c.s); q.px(120, 76, oro.b); q.px(120, 84, oro.b); q.px(120, 92, oro.b); q.hl(116, 119, 88, c.s); q.hl(125, 128, 88, c.s); }); }, rampa('#cbb7ee').o);
    pone(L, t => { const c = rampa('#f6b7a6'); t.linea(134, 63, 131, 78, c.s); t.linea(138, 63, 141, 78, c.s); t.rect(130, 78, 14, 12, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { q.hl(130, 143, 79, c.l); q.rect(135, 82, 3, 3, oro.b); }); }, rampa('#f6b7a6').o);
    pone(L, t => { const c = rampa('#fffaf5'); t.rect(147, 63, 5, 30, c.b); t.rect(151, 64, 3, 22, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { for (let y = 70; y < 92; y += 6) q.hl(147, 153, y, '#f9b9cb'); }); for (const x of [147, 149, 151]) t.px(x, 93, c.s); }, rampa('#fffaf5').o);
    // espejito, zapatera con las llaves y una plantita
    pone(L, t => { t.rect(8, 60, 22, 26, oro.b); t.rect(10, 62, 18, 22, '#dce9f6'); t.sombrear(1, 0, 1, oro.b, oro.s); t.encima(q => { q.linea(13, 78, 22, 64, '#f6fbff'); q.linea(16, 81, 25, 67, '#f6fbff'); }); }, '#b58f5a');
    pone(L, t => { const c = rampa('#fff4ea'); t.rect(4, 114, 32, 24, c.b); t.rect(2, 111, 36, 3, c.l); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { q.hl(5, 34, 125, c.s); q.rect(6, 116, 28, 8, '#e9d8cf'); q.rect(6, 127, 28, 8, '#e9d8cf'); for (const [x, y, k] of [[8, 121, '#f58fb0'], [20, 121, '#4a4257'], [8, 132, '#fffaf5'], [20, 132, '#b9a3ea']]) { q.rect(x, y, 5, 3, k); q.rect(x + 6, y, 5, 3, k); } }); }, MALVA);
    pone(L, t => { const v = rampa('#8fc99c'); t.rect(7, 105, 7, 6, '#f4a9bd'); t.elipse(8.5, 101, 3, 4, v.b); t.elipse(13, 102, 2.6, 3.4, v.b); t.sombrear(1, 0, 1, v.b, v.s); }, rampa('#8fc99c').o);
    pone(L, t => { t.elipse(27, 109.5, 6, 1.8, '#f7cfd8'); t.px(25, 108, oro.b); t.px(26, 108, oro.b); t.px(28, 108, oro.l); }, rampa('#f7cfd8').o);
    pone(L, t => { const c = o.noche ? '#fff3b0' : '#fff1d2'; t.perfil(52, 61, [[52, 36], [61, 34]], [[52, 40], [61, 42]], c); t.rect(37, 61, 2, 5, oro.b); }, '#c9a66a');
    tapetito(L, 41, 144, 34);
  }
  /* ---------- tiradero: lo que aparece con los días ---------- */
  function tiradero(L, s, vista) {
    const cosa = (min, fn) => { if (s >= min) fn(); };
    const polvo = (x, y) => { for (const [a, b] of [[0, 0], [2, 1], [4, 0], [1, 2], [5, 2]]) if (L.hay(x + a, y + b)) L.px(x + a, y + b, mix(L.get(x + a, y + b), '#7d6f78', .45)); };
    cosa(20, () => { for (const [x, y] of [[8, 148], [130, 150], [46, 186], [146, 182]]) polvo(x, y); });
    cosa(35, () => pone(L, t => { t.dibujo(128, 156, ['..bb..b...', '.bbbbbbb..', 'bbbsbbbbbb', '.bbbbsbb..'], { b: '#bdd5ee', s: '#98b6d8' }); }, '#6f88ac'));
    cosa(50, () => { for (const [x, y] of [[20, 180], [110, 146], [84, 152]]) polvo(x, y); pone(L, t => { t.rect(8, 178, 8, 7, '#f3ead8'); t.hl(9, 14, 181, '#d2485a'); }, '#a8875a'); pone(L, t => { t.dibujo(40, 150, ['.bb.bb.', 'bbbbbbb', 'bbsbbsb', '.bb.bb.'], { b: '#f6c3d2', s: '#d99db2' }); }, '#a8708a'); });
    cosa(65, () => pone(L, t => { const c = rampa('#8d8598'); t.elipse(150, 172, 8, 9, c.b); t.rect(147, 160, 6, 4, c.b); t.sombrear(1, 0, 2, c.b, c.s); }, '#4a4257'));
    cosa(80, () => { pone(L, t => { const c = rampa('#d9b98a'); t.rect(30, 172, 16, 5, c.b); t.rect(31, 167, 14, 5, c.b); t.encima(q => { q.hl(30, 46, 172, c.s); q.px(37, 169, '#d2485a'); }); }, '#8f6a48'); for (const [x, y] of [[60, 146], [100, 182], [136, 142], [10, 162]]) polvo(x, y); });
    cosa(vista === 'cocina' ? 45 : 999, () => pone(L, t => { for (let i = 0; i < 4; i++) t.rect(100 + (i & 1), 99 - i * 2, 9, 2, i & 1 ? '#e9e1da' : '#cfd9e6'); }, '#8d8090'));
    cosa(vista === 'bano' ? 45 : 999, () => pone(L, t => { t.dibujo(104, 150, ['.bbbbbb..', 'bbbbbbbbb', '.bbsbbsb.'], { b: '#fffaf5', s: '#d9cfd6' }); }, '#a79aa8'));
  }
  /* ---------- luz de noche ---------- */
  function penumbra(L, luces) {
    return L.cada((x, y, c) => {
      let d = 999; for (const [lx, ly, f] of luces) d = Math.min(d, Math.hypot(x + .5 - lx, (y + .5 - ly) * .9) * (f || 1));
      d += (trama(x, y) - .5) * 8;
      return mult(c, d < 20 ? [1, .94, .8] : d < 40 ? [.86, .76, .72] : d < 64 ? [.66, .58, .68] : d < 92 ? [.5, .45, .63] : [.4, .37, .58]);
    });
  }
  /* ---------- acomodo: cada mueble se puede mover unos pixeles de su lugar ---------- */
  const CERO = [0, 0], mueveDe = (o, k) => (o.pos && o.pos[k]) || CERO, suma = (a, b) => [a[0] + b[0], a[1] + b[1]];
  // grupos: lo que se mueve junto; el número es hasta dónde llega en el piso (lo de más adelante se dibuja encima)
  const G = {
    cuarto: { pared: ['cuadro', 'fotos', 'repisa'], piso: [['tapete', 0], ['espejo', 139], ['planta', 139], ['buro', 141], ['cama', 141], ['puff', 177]], hijos: { buro: ['lampara', 'velas'], cama: ['cojines', 'cobija', 'peluche'] }, fin: [] },
    cocina: { pared: ['frase', 'colgante'], piso: [['tocador', 138], ['escritorio', 139], ['silla', 150]], hijos: {}, fin: ['perfumes'] },
  };
  const padreDe = k => Object.keys(G.cuarto.hijos).find(p => G.cuarto.hijos[p].includes(k)) || null;
  const ordenPiso = (v, o) => G[v].piso.map(([k, b]) => [k, b && b + mueveDe(o, k)[1]]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  // en las camas bajitas, lo que va encima (cobija, cojines, peluche) baja con el colchón
  const bajaHijos = (o, k) => { const id = (o.muebles || {})[k], d = id && BB.MUEBLES[id]; return (d && d.dy) || 0; };
  const lugarDe = (o, k) => { const p = padreDe(k); return p ? suma(suma(mueveDe(o, p), mueveDe(o, k)), [0, bajaHijos(o, p)]) : mueveDe(o, k); };
  // dibuja algo en su lugar de siempre y lo recorre lo que ella lo movió
  function corrido(L, p, fn) { if (!p[0] && !p[1]) return fn(L); const t = new Capa(DW, DH); fn(t); L.sobre(t, p[0], p[1]); }
  function dibujaGrupo(L, k, o, P) {
    const m = o.muebles || {};
    if (k === 'buro') { if (m.buro) (D[m.buro] || D.buro)(L, P); else if (m.lampara || m.velas) D.cajaBuro(L); }
    else if (k === 'cama') (D[m.cama] || D.camaBasica)(L, P);
    else if (k === 'escritorio') { if (m.escritorio) D.escritorio(L); else D.mesaPlegable(L); D.laptop(L, P); }
    else if (k === 'silla') { if (m.silla) D.silla(L); else D.banquito(L); }
    else if (m[k] && D[m[k]]) D[m[k]](L, P);
    const dy = bajaHijos(o, k);
    for (const q of G.cuarto.hijos[k] || []) if (m[q] && D[m[q]] && q !== o.sin) corrido(L, suma(mueveDe(o, q), [0, dy]), t => D[m[q]](t, P));
  }
  // qué se puede mover en una vista, con lo que ella tiene puesto (de atrás hacia adelante)
  function movibles(o) {
    const g = G[o.vista], m = o.muebles || {}; if (!g) return [];
    const l = [...g.pared, ...ordenPiso(o.vista, o), ...g.fin].filter(k => m[k] || ['cama', 'escritorio', 'silla'].includes(k) || (k === 'buro' && (m.lampara || m.velas)));
    for (const p in g.hijos) for (const k of g.hijos[p]) if (m[k]) l.push(k);
    return l.filter(k => BB.ACOMODO[k]);
  }
  // el dibujo de un mueble ya acomodado, recortado, y dónde va: sirve para arrastrarlo
  function pieza(k, o) {
    const t = new Capa(DW, DH), p = lugarDe(o, k), P = { noche: false };
    if (padreDe(k)) D[o.muebles[k]](t, P); else dibujaGrupo(t, k, o, P);
    let a = DW, b = -1, c = DH, d = -1; for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) if (t.hay(x, y)) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }
    return { capa: t.recorte(a, c, b - a + 1, d - c + 1), x: a + p[0], y: c + p[1], w: b - a + 1, h: d - c + 1 };
  }
  /* ---------- qué se toca en cada cuarto: k y su caja (x, y, ancho, alto) ---------- */
  const DX = { cocina: 4, bano: -22, entrada: 4 };      // cuánto se recorre ella en cada cuarto
  function toca(o) {
    const v = o.vista || 'cuarto', l = [], pon = (k, x, y, w, h) => l.push({ k, x, y, w, h });
    if (v === 'cuarto') { const c = mueveDe(o, 'cama'); pon('cama', 102 + c[0], 96 + c[1], 58, 46); }
    if (v === 'cocina') { const e = mueveDe(o, 'escritorio'); pon('laptop', 8 + e[0], 88 + e[1], 44, 46); pon('cocina', 98, 74, 62, 64); }
    if (v === 'bano') pon('regadera', 3, 36, 62, 102);
    if (v === 'entrada') pon('puerta', 42, 64, 30, 88);
    if ((o.suciedad || 0) >= 20) pon('tiradero', ...(v === 'cocina' ? [30, 164, 30, 26] : v === 'bano' ? [106, 142, 32, 22] : [124, 142, 28, 22]));
    if (o.ella) pon('ella', 72 + (DX[v] || 0), 40, 38, 144);
    return l;
  }
  // o.arriba y o.abajo: filas de más de pared y de piso. Todo lo demás se dibuja donde siempre y solo baja o.arriba
  // filas; lo que cuelga del techo (las lucecitas y el foco) sigue colgando del techo de verdad.
  function casa(o) {
    const noche = !!o.noche, m = o.muebles || {}, vista = o.vista || 'cuarto', P = { noche }, ar = Math.max(0, o.arriba | 0), ab = Math.max(0, o.abajo | 0);
    const fondo = vista === 'bano' ? { ...o, piso: 'blanco' } : o, luces = [];
    let T = paredPiso(fondo);
    let V = null; const M = new Capa(DW, DH), va = k => { if (k !== o.sin) corrido(M, mueveDe(o, k), t => dibujaGrupo(t, k, o, P)); }, luz = (k, x, y, f) => { const p = lugarDe(o, k); luces.push([x + p[0], y + p[1], f]); };
    if (vista === 'cuarto') {
      const w = U.ventana(noche); V = w.V; T.sobre(w.F); if (!noche) sol(T);
      if (m.cortinas) { const C = U.cortinas(); T.sobre(C); V.quitar(C); }
      G.cuarto.pared.forEach(va); ordenPiso('cuarto', o).forEach(va);
      if (m.lampara) luz('lampara', 56.5, 99); else luces.push([80, 6, .85]);
      if (m.velas) luz('velas', 64, 103, 2); if (m.espejo === 'espejoLuz') luz('espejo', 14, 90, 1.4);
      const lc = m.cama && BB.MUEBLES[m.cama] && BB.MUEBLES[m.cama].luz; if (lc) luz('cama', lc[0], lc[1], 1.2);
    } else if (vista === 'cocina') {
      D.cocineta(M, P); G.cocina.pared.forEach(va); ordenPiso('cocina', o).forEach(va); G.cocina.fin.forEach(va);
      luces.push([118, 90, 1.1]); luz('escritorio', 29, 102, 1.5); if (m.tocador) luz('tocador', 76, 92, 1.4);
    } else if (vista === 'entrada') { entrada(M, P); luces.push([38, 62, .75]); luces.push([80, 6, 1.1]); }
    else { bano(M, P); luces.push([100, 56, .8]); }
    T.sobre(M);
    tiradero(T, o.suciedad || 0, vista);
    if (ar || ab) { const alta = paredPiso(fondo, ar, ab); alta.sobre(T, 0, ar); T = alta; for (const l of luces) l[1] += ar; }
    if (noche) penumbra(T, luces);
    if (V) { V.quitar(M); T.sobre(V, 0, ar); }
    if (m.luces) U.luces(T, noche, m.luces === 'lucesCalidas');
    if (vista === 'entrada' || (!m.lampara && vista === 'cuarto')) { T.vl(80, 0, ar + 5, '#6c6878'); T.elipse(80.5, ar + 8, 2.6, 3, noche ? '#fff3b0' : '#f3ead0'); }
    if (o.ella) {
      const dx = DX[vista] || 0, oy = ar + 183 - BB.ELLA.SUELO, sx = (noche ? 100 : 92) + dx, sy = ar + 184.5, rx = noche ? 22 : 16, ry = noche ? 2.6 : 2;
      for (let y = Math.floor(sy - ry); y <= sy + ry; y++) for (let x = Math.floor(sx - rx); x <= sx + rx; x++) if (Math.pow((x + .5 - sx) / rx, 2) + Math.pow((y + .5 - sy) / ry, 2) < 1) T.px(x, y, mix(T.get(x, y), noche ? '#241e4a' : '#8a6a9a', noche ? .45 : .22));
      if (!o.sinElla) { const fig = BB.ELLA.figura({ ...o.ella, sinSombra: true }); T.sobre(noche ? U.iluminada(fig) : fig, 50 + dx, oy); }
    }
    return T;
  }
  // miniatura de un mueble: solo su dibujo, recortado
  function mini(id) {
    const L = new Capa(DW, DH), w = BB.MUEBLES[id];
    if (w.lugar === 'luces') { U.luces(L, false, id === 'lucesCalidas'); L.contorno(MALVA); return L.recorte(2, 0, 34, 14); }
    if (id === 'cortinas') { L.sobre(U.cortinas()); return L.recorte(14, 10, 79, 96); }
    if (w.lugar === 'cobija') D.camaBasica(L);
    D[id](L, { noche: false });
    let a = DW, b = 0, c = DH, d = 0; for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) if (L.hay(x, y)) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }
    return L.recorte(a, c, b - a + 1, d - c + 1);
  }
  BB.DEPA = { casa, mini, toca, movibles, pieza, padreDe, DX, DIBUJOS: D, DW, DH };
})(typeof globalThis !== 'undefined' ? globalThis : this);
