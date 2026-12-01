/* El depa del juego (160×192): recámara, cocina con escritorio, entrada y baño.
   Cada mueble que pone se dibuja con la función de su mismo nombre; lo que no puso, no está. */
(function (root) {
  'use strict';
  const BB = root.BB, { Capa, col, mix, mult, rampa, trama, acl } = BB, U = BB.ESCENAS.util, r = Math.round;
  const DW = 160, DH = 192, YS = 136, MALVA = '#b79bb0';
  const pone = (L, fn, o) => { const t = new Capa(DW, DH); fn(t); if (o) t.contorno(o); L.sobre(t); return t; };
  const oro = rampa('#e6c27a'), CREMA = '#fffaf3';

  // paredes y pisos con dibujo propio; lo demás usa las rayitas y las duelas de siempre
  const hs = (a, b) => (Math.imul(a + 977, 2654435761) ^ Math.imul(b + 131, 40503)) >>> 0;
  const caja = (L, x, y, w, h, t, l) => { L.hl(x, x + w, y, t); L.hl(x, x + w, y + h, t); L.vl(x, y, y + h, t); L.vl(x + w, y, y + h, t); L.hl(x + 1, x + w - 1, y + 1, l); L.vl(x + 1, y + 1, y + h - 1, l); };
  function marcos(L, t, l, ar, ys) {
    L.hl(0, DW, ar + 1, t); L.hl(0, DW, ar + 2, l); L.hl(0, DW, ar + 4, t);
    const riel = ys - 40; L.hl(0, DW, riel, t); L.hl(0, DW, riel + 1, l);
    for (let x = 3; x < DW; x += 40) { caja(L, x, ar + 14, 34, riel - ar - 22, t, l); caja(L, x, riel + 7, 34, ys - riel - 16, t, l); }
  }
  // vetas: líneas que bajan torcidas
  function vetas(L0, x0, y0, x1, y1, a, b, paso) {
    const L = new Capa(DW, L0.h);
    for (let i = 0, y = y0 - 30; y < y1; i++, y += paso) {
      let x = x0 + (hs(i, 3) % 150) - 30, yy = y;
      for (let k = 0; k < 7; k++) { const nx = x + 7 + hs(i, k) % 9, ny = yy + 2 + hs(k, i) % 7; L.linea(x, yy, nx, ny, k % 3 ? a : b); x = nx; yy = ny; }
    }
    L.cada((x, y) => (y < y0 || y >= y1 || x < x0 || x >= x1) ? null : undefined); L0.sobre(L);
  }
  const PARED = {
    molduras(L, w, ar, ys) { marcos(L, w.t, '#ffffff', ar, ys); },
    negra(L, w, ar, ys) { marcos(L, w.t, '#e8c983', ar, ys); },
    tapizFlores(L, w, ar, ys) {
      const hoja = '#a6c896', centro = '#f6d27e', base = ar + 9;
      for (let y = base - 14 * Math.ceil(base / 14); y < ys - 8; y += 14) {
        const k = Math.round((y - base) / 14);
        for (let x = 6 + (k & 1) * 10; x < DW + 3; x += 20) { L.px(x - 1, y, w.t); L.px(x + 1, y, w.t); L.px(x, y - 1, w.t); L.px(x, y + 1, w.t); L.px(x, y, centro); L.px(x + 2, y + 2, hoja); L.px(x + 3, y + 1, hoja); L.px(x - 2, y + 2, hoja); }
      }
    },
    tapizRayas(L, w, ar, ys) { const f = mix(w.t, w.c, .5); for (let x = 0; x < DW; x += 10) { L.rect(x, 0, 4, ys, w.t); L.vl(x + 6, 0, ys, f); } },
    listones(L, w, ar, ys) { const m = rampa(w.c); for (let x = 0; x < DW; x += 5) { L.vl(x, 0, ys, m.l); L.vl(x + 4, 0, ys, m.d); } L.hl(0, DW, ar + 2, m.d); },
    panelOscuro(L, w, ar, ys) {
      const d = '#3b2820', l = '#6f4f41', riel = ys - 44;
      for (let x = 0; x < DW; x += 16) { L.vl(x, 0, riel - 1, d); L.vl(x + 1, 0, riel - 1, l); caja(L, x + 3, riel + 7, 10, 28, d, l); }
      L.rect(0, riel, DW, 3, l); L.hl(0, DW, riel + 3, d); L.hl(0, DW, ar + 3, l); L.hl(0, DW, ar + 4, d);
    },
    lambrin(L, w, ar, ys) {
      const m = rampa('#b88a5e'), top = ys - 46;
      L.rect(0, top, DW, ys - top, m.b); for (let x = 3; x < DW; x += 6) L.vl(x, top + 3, ys, m.s);
      L.rect(0, top - 1, DW, 3, m.s); L.hl(0, DW, top - 1, m.l); L.hl(0, DW, top + 2, m.d);
    },
    piedra(L, w, ar, ys) {
      const tonos = [w.c, mix(w.c, w.t, .35), mix(w.c, '#ffffff', .25), mix(w.c, '#c9b49a', .3)];
      for (let y = ys - 6, k = 0; y > -10; y -= 9, k++) {
        L.hl(0, DW, y, w.t);
        for (let x = -(hs(k, 1) % 17); x < DW;) { const a = 13 + hs(x + 40, k) % 10; L.rect(Math.max(0, x + 1), y - 8, a - 1 + Math.min(0, x + 1), 8, tonos[hs(k, x + 40) % 4]); L.hl(x + 2, x + a - 2, y - 8, mix(w.c, '#ffffff', .5)); L.vl(x, y - 8, y - 1, w.t); x += a; }
      }
    },
    estuco(L, w, ar, ys) {
      for (let i = 0; i < 14; i++) L.elipse(hs(i, 2) % DW, ar + (hs(2, i) % (YS - 10)), 9 + hs(i, 5) % 9, 4 + hs(i, 6) % 4, mix(w.c, w.t, .45));
      for (let y = 0; y < ys - 6; y++) for (let x = 0; x < DW; x++) { const q = hs(x, y) % 23; if (q === 0) L.px(x, y, w.t); else if (q === 1) L.px(x, y, mix(w.c, '#ffffff', .4)); }
    },
    concreto(L, w, ar, ys) {
      for (let y = 0; y < ys - 6; y++) for (let x = 0; x < DW; x++) { const q = hs(x, y) % 17; if (q === 0) L.px(x, y, w.t); else if (q === 1) L.px(x, y, mix(w.c, '#ffffff', .3)); }
      for (let y = ar + 44; y < ys - 10; y += 44) L.hl(0, DW, y, w.t);
      for (let y = ar + 22; y < ys - 10; y += 44) for (let x = 20; x < DW; x += 40) { L.rect(x, y, 2, 2, mix(w.t, '#55524f', .4)); L.px(x, y, mix(w.t, '#55524f', .7)); }
      for (let x = 0; x < DW; x += 80) L.vl(x, 0, ys, w.t);
    },
    marmol(L, w, ar, ys) { vetas(L, 0, 0, DW, ys - 6, w.t, mix(w.c, w.t, .5), 26); },
    troncos(L, w, ar, ys) {
      const d = mix(w.t, '#5a3a2a', .35), l = mix(w.c, '#ffffff', .22);
      for (let y = ys - 6, k = 0; y > -8; y -= 8, k++) {
        L.hl(0, DW, y, d); L.hl(0, DW, y - 7, l);
        for (let x = (k * 29) % 50; x < DW; x += 50) L.vl(x, y - 7, y - 1, d);
        const kx = (k * 41 + 17) % 150; L.rect(kx, y - 4, 2, 1, w.t); L.px(kx + 1, y - 4, d);
      }
    },
    rosaNube(L, w, ar, ys) {
      const s = mix(w.c, w.t, .45);
      for (let y0 = ar + 8 - 50 * Math.ceil((ar + 8) / 50); y0 < ys - 16; y0 += 50) for (const [dx, dy] of [[12, 6], [64, 30], [108, 8], [146, 34]]) {
        const x = dx, y = y0 + dy; if (y > ys - 16) continue;
        L.elipse(x, y + 2, 9, 3, s); L.elipse(x - 4, y, 5, 4, w.t); L.elipse(x + 3, y - 1, 6, 5, w.t); L.elipse(x + 8, y + 1, 4, 3, w.t); L.hl(x - 8, x + 11, y + 4, w.t);
      }
    },
  };
  const ZOCALO = { panelOscuro: ['#47302a', '#3b2820'], negra: ['#2c2729', '#b8904a'], troncos: ['#a3734d', '#8a5f3f'], lambrin: ['#9a6e48', '#7f5a3a'], listones: ['#a77f58', '#8a6646'] };
  const PISO = {
    espiga(L, f, ys, H) {
      const m = mix(f.c, f.t, .35), l = mix(f.c, '#ffffff', .2);
      for (let y = ys; y < H; y++) for (let x = 0; x < DW; x++) {
        const col = Math.floor(x / 6), xi = x % 6, d = (col & 1) ? (y - ys - xi + 64) : (y - ys + xi), k = Math.floor(d / 6);
        if (d % 6 === 0) L.px(x, y, f.t); else if ((k + col) % 3 === 0) L.px(x, y, m); else if ((k + col) % 5 === 1) L.px(x, y, l);
      }
    },
    parquet(L, f, ys, H) {
      const m = mix(f.c, f.t, .3);
      for (let y = ys; y < H; y++) for (let x = 0; x < DW; x++) {
        const i = Math.floor(x / 12), j = Math.floor((y - ys) / 9), xi = x % 12, yi = (y - ys) % 9, h = (i + j) & 1;
        if (xi === 0 || yi === 0) L.px(x, y, f.t); else if (h ? yi % 3 === 0 : xi % 4 === 0) L.px(x, y, m);
      }
    },
    marmolBlanco(L, f, ys, H) { vetas(L, 0, ys, DW, H, mix(f.c, f.t, .6), f.t, 18); losas(L, f.t, ys, H, 20, 10); },
    marmolNegro(L, f, ys, H) { vetas(L, 0, ys, DW, H, '#8d878a', '#6c666a', 16); losas(L, '#2a2729', ys, H, 20, 10); },
    octagonal(L, f, ys, H) {
      const g = '#d6d2cd';
      for (let y = ys; y < H; y++) for (let x = 0; x < DW; x++) { const xi = x % 12, yi = (y - ys) % 12; if (xi === 0 || yi === 0) L.px(x, y, g); }
      for (let y = ys; y < H + 12; y += 12) for (let x = 0; x < DW + 12; x += 12) for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) if (Math.abs(a) + Math.abs(b) <= 2) L.px(x + a, y + b, f.t);
    },
    barro(L, f, ys, H) {
      const tonos = [f.c, mix(f.c, '#a65f3d', .3), mix(f.c, '#e9a57c', .35)];
      for (let j = 0, y = ys; y < H; j++, y += 9) for (let i = 0, x = (j & 1) * 7 - 7; x < DW; i++, x += 14) {
        L.rect(Math.max(0, x), y, 14 + Math.min(0, x), 9, tonos[hs(i, j) % 3]); L.hl(x, x + 13, y, f.t); L.vl(x, y, y + 8, f.t); L.px(x + 2, y + 2, mix(f.c, '#ffffff', .3));
      }
    },
    concretoPiso(L, f, ys, H) {
      for (let y = ys; y < H; y++) for (let x = 0; x < DW; x++) { const q = hs(x, y) % 15; if (q === 0) L.px(x, y, f.t); else if (q === 1) L.px(x, y, mix(f.c, '#ffffff', .3)); }
      for (let y = ys + 20; y < H; y += 26) L.hl(0, DW, y, f.t); for (let x = 54; x < DW; x += 54) L.vl(x, ys, H, f.t);
      L.hl(20, 70, ys + 6, mix(f.c, '#ffffff', .35)); L.hl(30, 60, ys + 8, mix(f.c, '#ffffff', .25));
    },
    alfombra(L, f, ys, H) {
      const l = '#ffffff';
      for (let y = ys; y < H; y++) for (let x = 0; x < DW; x++) { const q = hs(x, y) % 7; if (q === 0) L.px(x, y, f.t); else if (q === 1 || q === 2) L.px(x, y, l); }
      for (let y = ys + 2; y < H; y += 4) for (let x = (y * 3) % 5; x < DW; x += 5) { L.px(x, y, f.t); L.px(x + 1, y - 1, l); }
    },
    piedraPiso(L, f, ys, H) {
      const tonos = [f.c, mix(f.c, f.t, .35), mix(f.c, '#ffffff', .2)];
      for (let y = ys, k = 0; y < H; y += 10, k++) {
        L.hl(0, DW, y, f.t);
        for (let x = -(hs(k, 4) % 19); x < DW;) { const a = 16 + hs(x + 40, k + 9) % 12; L.rect(Math.max(0, x + 1), y + 1, a - 1 + Math.min(0, x + 1), 9, tonos[hs(k + 9, x + 40) % 3]); L.vl(x, y, y + 9, f.t); x += a; }
      }
    },
  };
  function losas(L, c, ys, H, w, h) { for (let y = ys; y < H; y += h) L.hl(0, DW, y, c); for (let j = 0, y = ys; y < H; y += h, j++) for (let x = (j & 1) * (w / 2); x < DW; x += w) L.vl(x, y, y + h - 1, c); }
  const BANO_PISO = ['marmolBlanco', 'marmolNegro', 'octagonal', 'barro', 'concretoPiso', 'piedraPiso'];

  // ar y ab: filas de más (pared arriba, piso abajo) para llenar pantallas altas; lo de en medio no cambia
  function paredPiso(o, ar = 0, ab = 0) {
    const H = DH + ar + ab, ys = YS + ar, L = new Capa(DW, H), w = BB.PAREDES[o.pared] || BB.PAREDES.gris, f = BB.PISOS[o.piso] || BB.PISOS.gastado;
    L.rect(0, 0, DW, ys, w.c);
    if (PARED[o.pared]) PARED[o.pared](L, w, ar, ys);
    else if (o.pared === 'rosa') { for (let n = -Math.floor((ar + 6) / 8), y = ar + 6 + n * 8; y < ys - 6; y += 8, n++) for (let x = 4 + (n & 1) * 4; x < DW; x += 8) L.px(x, y, w.t); }
    else if (o.pared === 'gris') { for (const [x, y, l] of [[92, 20, 9], [98, 24, 5], [14, 48, 7], [140, 110, 8], [120, 60, 4]]) L.hl(x, x + l, ar + y, w.t); L.linea(96, ar + 60, 99, ar + 70, w.t); L.linea(99, ar + 70, 97, ar + 78, w.t); }
    else for (let x = 8; x < DW; x += 12) L.vl(x, 0, ys - 6, w.t);
    const z = ZOCALO[o.pared]; L.rect(0, ys - 5, DW, 5, z ? z[0] : CREMA); L.hl(0, DW, ys - 6, MALVA); L.hl(0, DW, ys - 1, z ? z[1] : '#ead9cf');
    L.rect(0, ys, DW, H - ys, f.c);
    if (PISO[o.piso]) PISO[o.piso](L, f, ys, H);
    else for (let y = ys, k = 0; y < H; y += 7 + k, k++) { L.hl(0, DW, y, f.t); for (let x = (k * 37) % 46 - 10; x < DW; x += 46) L.vl(x, y, y + 6 + k, f.t); }
    L.hl(0, DW, ys, mix(f.t, '#6a4a5a', .2));
    if (o.piso === 'gastado') for (const [x, y] of [[20, 150], [66, 160], [120, 148], [140, 176], [40, 182]]) { L.hl(x, x + 5, ar + y, f.t); L.px(x + 2, ar + y + 1, f.t); }
    return L;
  }
  const sol = L => { const s = new Capa(DW, DH); s.poli([[40, YS + 3], [84, YS + 3], [70, YS + 26], [16, YS + 26]], 1); for (let i = 0; i < s.d.length; i++) if (s.d[i]) L.d[i] = mix(L.d[i], '#fff6dc', .35); };

  /* ---------- muebles ---------- */
  // colchón y almohada de una cama (dy: más abajo en las camas bajitas)
  const colchon = (L, dy = 0, c = CREMA) => { pone(L, t => { const m = rampa(c); t.rect(104, 118 + dy, 46, 10, m.b); t.encima(q => q.hl(104, 150, 127 + dy, m.s)); }, MALVA); pone(L, t => { const w = rampa('#ffffff'); t.elipse(139, 114 + dy, 8.5, 4.6, w.b); t.sombrear(0, 1, 1, w.b, w.s); }, MALVA); };
  // sala: sofá de x0 a x1 con respaldo desde yb y asiento en ys; sillón chico; fuego; una fila de libros
  function sofaDe(L, color, o = {}) {
    const c = rampa(color), x0 = o.x0 || 88, x1 = o.x1 || 156, yb = o.yb || 104, ys = o.ys || 120, br = 7, n = o.plazas || 3, w = (x1 - x0 - 2 * br) / n;
    pone(L, t => {
      if (o.redondo) { t.elipse((x0 + x1) / 2, yb + 10, (x1 - x0) / 2, 12, c.b); t.rect(x0, yb + 10, x1 - x0, ys - yb, c.b); t.elipse(x0 + 4, ys + 4, 6, 9, c.b); t.elipse(x1 - 4, ys + 4, 6, 9, c.b); }
      else { t.rect(x0 + 3, yb, x1 - x0 - 6, ys - yb + 4, c.b); t.rect(x0 - 1, ys - 8, br, 20, c.b); t.rect(x1 - br + 1, ys - 8, br, 20, c.b); t.elipse(x0 + 2.5, ys - 8, 3.6, 2.4, c.b); t.elipse(x1 - 2.5, ys - 8, 3.6, 2.4, c.b); }
      t.rect(x0, ys, x1 - x0, 12, c.b); if (o.chaise) t.rect(x0, ys + 6, 28, 14, c.b);
      t.sombrear(0, 1, 1, c.b, c.s); t.sombrear(1, 0, 1, c.b, c.s);
      t.encima(q => {
        q.hl(x0 + br, x1 - br, ys, c.s); q.hl(x0 + br, x1 - br, ys + 1, c.l);
        for (let i = 1; i < n; i++) { const x = r(x0 + br + i * w); q.vl(x, yb + 3, ys - 1, c.s); q.vl(x, ys + 2, ys + 10, c.s); }
        if (o.chaise) q.hl(x0 + 1, x0 + 27, ys + 12, c.s);
        if (o.canales) for (let x = x0 + br + 2; x < x1 - br - 1; x += 4) q.vl(x, yb + 3, ys - 2, c.s);
        if (o.capiton) for (let y = yb + 4; y < ys - 2; y += 5) for (let x = x0 + br + 3 + ((y / 5) & 1) * 3; x < x1 - br - 2; x += 6) q.px(x, y, c.d);
        if (o.textura) for (let y = yb + 1; y < ys + 12; y += 3) for (let x = x0 + 1 + (y & 2); x < x1 - 1; x += 4) q.px(x, y, c.l);
        if (o.brillo) { q.hl(x0 + 4, x1 - 4, yb + 2, c.l); q.hl(x0 + br + 2, x1 - br - 2, ys + 3, mix(c.l, '#ffffff', .3)); }
      });
      if (o.patas !== 'no') { const pc = o.patas || '#b8946e', yp = ys + (o.chaise ? 20 : 12); t.rect(x0 + 2, yp, 2, 4, pc); t.rect(x1 - 4, yp, 2, 4, pc); }
    }, c.o);
    (o.cojines || []).forEach((k, i) => pone(L, t => { const q = rampa(k), x = x0 + br + 3 + i * 10; t.rect(x, ys - 9, 9, 9, q.b); t.sombrear(1, 1, 1, q.b, q.s); t.px(x + 1, ys - 8, q.l); }, rampa(k).o));
  }
  function sillonDe(L, color) {
    const c = rampa(color);
    pone(L, t => { t.elipse(23, 126, 13, 6, c.b); t.rect(10, 126, 26, 20, c.b); t.rect(6, 136, 7, 18, c.b); t.rect(33, 136, 7, 18, c.b); t.elipse(9.5, 136, 3.6, 2.4, c.b); t.elipse(36.5, 136, 3.6, 2.4, c.b); t.rect(8, 144, 30, 12, c.b); t.sombrear(0, 1, 1, c.b, c.s); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { q.hl(13, 33, 144, c.s); q.hl(13, 33, 145, c.l); for (let y = 128; y < 142; y += 5) q.px(23, y, c.d); }); t.rect(10, 156, 2, 6, '#b8946e'); t.rect(34, 156, 2, 6, '#b8946e'); }, c.o);
  }
  function fuego(t, x, y, o, w, largo) {
    const noche = o && o.noche, a = noche ? '#ffd27a' : '#ffb347', b = noche ? '#fff1b8' : '#ffd98a', rojo = '#f07a4a';
    if (largo) { for (let i = -w; i <= w; i++) { const h = 3 + ((i * 7 + 11) % 4); t.vl(r(x + i), y - h, y, (i & 1) ? a : rojo); t.px(r(x + i), y - h - 1, b); } return; }
    for (let i = -w; i <= w; i++) { const h = Math.max(1, r((w - Math.abs(i)) * 1.3)) + ((i * 5) % 2); t.vl(r(x + i), y - h, y, Math.abs(i) > w / 2 ? rojo : a); t.px(r(x + i), y - h, b); }
    t.hl(r(x - w), r(x + w), y, '#8a5a40');
  }
  const libros = (t, x, y, w, k) => { const cs = ['#cbb7ee', '#f58fb0', '#a8dcc0', '#fbe3a6', '#bdd5ee', '#f6c3d2', '#e6cfa6']; for (let i = 0, xx = x; xx < x + w - 2; i++) { const h = 8 + ((i + k) % 3), a = 2 + ((i + k) % 2); t.rect(xx, y - h, a, h, cs[(i + k * 2) % cs.length]); t.px(xx, y - h + 2, '#ffffff'); xx += a + 1; } };
  // silla de comedor de lado: el respaldo del lado de afuera (s = 1 mira a la derecha)
  const sillaCom = (L, x, s, col, pata) => pone(L, t => { const c = rampa(col), xb = s > 0 ? x : x + 9; t.rect(xb, 102, 2, 38, c.b); t.rect(x, 122, 11, 3, c.b); const p = pata || c.s; t.rect(x + (s > 0 ? 9 : 0), 125, 2, 15, p); t.rect(xb, 125, 2, 15, p); t.encima(q => { q.hl(Math.min(xb, x), Math.max(xb + 1, x + 10), 122, c.l); q.vl(xb, 104, 120, c.l); }); }, rampa(col).o);
  // ropa colgada en el clóset sencillo
  const ropaColgada = L => { const cs = ['#f6c3d2', '#fffaf3', '#cbb7ee', '#bdd5ee', '#f58fb0', '#e6cfa6', '#a8dcc0']; for (let i = 0; i < 9; i++) { const x = 9 + i * 6.5, h = 22 + (i * 7) % 18, c = rampa(cs[i % cs.length]); pone(L, t => { t.px(r(x) + 2, 65, '#c9b39a'); t.rect(r(x), 67, 5, h, c.b); t.sombrear(1, 0, 1, c.b, c.s); }, c.o); } };
  // cortinas: color y forma de cada una (las rosas de siempre son {})
  const CORT = { cortinas: {}, cortinasTul: { c: '#fbfbfd', tul: true }, cortinasLargas: { c: '#5a5560', largo: true }, cortinasBeige: { c: '#e6d6bf', largo: true } };
  // flamita de vela en (x, y), que brilla de noche
  const flama = (L, x, y, o) => { L.px(x, y + 1, '#8f5f48'); L.px(x, y, '#ffb347'); L.px(x, y - 1, '#ffe9a3'); if (o && o.noche) for (const [a, b] of [[-1, -1], [1, -1], [0, -2], [-1, 0], [1, 0]]) L.px(x + a, y + b, mix(L.get(x + a, y + b) || '#fff', '#ffd98a', .4)); };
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
/* ---------- sala (tanda 14b) ---------- */
    sofaBasico(L) { sofaDe(L, '#d6d0d6', { x0: 96, x1: 152, plazas: 2, patas: '#a79a9f' }); },
    sofaModular(L) { sofaDe(L, '#eee5d7', { x0: 84, x1: 158, yb: 108, plazas: 3, patas: 'no', chaise: true, cojines: ['#d8c4ab', '#fffaf3', '#e9d5c0'] }); },
    sofaTela(L) { sofaDe(L, '#e2d3c1', { plazas: 3, cojines: ['#f6c3d2', '#fffaf3'] }); },
    sofaCurvo(L) { sofaDe(L, '#f5efe5', { redondo: true, plazas: 1, patas: 'no', textura: true }); },
    sofaTerciopelo(L) { sofaDe(L, '#f0a6bd', { plazas: 2, patas: oro.b, brillo: true, cojines: ['#fffaf3'] }); },
    sofaCanales(L) { sofaDe(L, '#d9c7ad', { plazas: 1, canales: true, patas: '#7a5a44' }); },
    sofaCama(L) { sofaDe(L, '#f1e5d4', { yb: 100, plazas: 1, capiton: true, patas: oro.b, cojines: ['#f7b9cc', '#fffaf3'] }); },
    mesaCentroMarmol(L) { pone(L, t => { const m = rampa('#f4f2f0'); t.elipse(86, 154, 28, 5, m.b); t.rect(79, 157, 14, 13, m.b); t.elipse(86, 170, 12, 2.4, m.b); t.sombrear(1, 0, 1, m.b, m.s); t.encima(q => { q.hl(60, 112, 157, m.s); q.linea(66, 153, 78, 155, '#cfc9ce'); q.linea(92, 152, 104, 154, '#cfc9ce'); q.linea(82, 160, 86, 167, '#d8d3d7'); }); t.rect(94, 146, 6, 7, '#f7b9cc'); t.rect(95, 144, 4, 2, '#8fc99c'); t.rect(72, 150, 12, 2, '#cbb7ee'); t.rect(73, 148, 10, 2, '#fffaf3'); }, '#a99aa6'); },
    mesaCentroMadera(L) { pone(L, t => { const w = rampa('#c08e62'); t.rect(58, 150, 56, 5, w.b); t.rect(60, 155, 3, 16, w.s); t.rect(109, 155, 3, 16, w.s); t.rect(62, 164, 48, 3, w.b); t.encima(q => { q.hl(58, 113, 150, w.l); q.hl(62, 109, 166, w.s); }); t.rect(90, 144, 10, 6, '#fffaf3'); t.rect(92, 141, 2, 3, '#8fc99c'); t.rect(96, 140, 2, 4, '#8fc99c'); t.rect(68, 161, 10, 3, '#f6c3d2'); }, rampa('#c08e62').o); },
    mesaCentroVidrio(L) { pone(L, t => { const g = rampa('#e4eef7'); t.rect(58, 150, 56, 3, g.b); t.rect(60, 153, 2, 18, '#d3e1ee'); t.rect(110, 153, 2, 18, '#d3e1ee'); t.rect(60, 164, 52, 2, g.b); t.encima(q => { q.hl(58, 113, 150, '#ffffff'); q.linea(64, 151, 70, 151, '#ffffff'); }); t.rect(80, 145, 8, 5, '#fffaf3'); t.px(82, 143, '#f58fb0'); t.px(85, 142, '#f58fb0'); }, '#9fb3c8'); },
    otomana(L) { pone(L, t => { const c = rampa('#efe4d4'); t.rect(64, 150, 44, 18, c.b); t.elipse(86, 150, 22, 3, c.l); t.rect(66, 168, 3, 3, '#a8835f'); t.rect(103, 168, 3, 3, '#a8835f'); t.sombrear(0, 1, 1, c.b, c.s); t.encima(q => { for (let x = 70; x < 104; x += 8) { q.px(x, 157, c.d); q.px(x + 4, 162, c.d); } }); t.rect(74, 145, 22, 3, oro.b); t.rect(78, 142, 4, 3, '#f7b9cc'); t.rect(86, 141, 3, 4, '#fffaf3'); }, rampa('#efe4d4').o); },
    mesaRedondaBaja(L) { pone(L, t => { const c = rampa('#efe5d6'); t.rect(62, 155, 48, 13, c.b); t.elipse(86, 168, 24, 3, c.b); t.elipse(86, 155, 24, 4.5, c.l); t.sombrear(1, 0, 2, c.b, c.s); t.rect(82, 147, 8, 8, '#fffaf3'); t.rect(83, 143, 2, 4, '#c9b3a0'); t.rect(87, 142, 2, 5, '#c9b3a0'); }, rampa('#efe5d6').o); },
    sillonAcolchado(L) { sillonDe(L, '#f4b9c9', {}); },
    sillonBoucle(L) { pone(L, t => { const c = rampa('#f6f0e6'); t.elipse(23, 140, 18, 10, c.b); t.rect(5, 140, 36, 14, c.b); t.elipse(23, 154, 18, 6, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { q.elipse(23, 143, 13, 4, c.l); q.hl(10, 36, 147, c.s); for (let y = 132; y < 160; y += 3) for (let x = 6 + (y & 2); x < 40; x += 4) q.px(x, y, c.l); }); }, rampa('#f6f0e6').o); },
    sillonNido(L) { pone(L, t => { const c = rampa('#f3ebdf'), w = rampa('#c9a27a'); t.elipse(23, 152, 20, 10, w.b); t.rect(8, 160, 2, 6, w.s); t.rect(36, 160, 2, 6, w.s); for (const [x, y] of [[12, 140], [23, 136], [34, 140], [16, 148], [30, 148]]) t.elipse(x, y, 7, 6, c.b); t.sombrear(0, 1, 1, c.b, c.s); t.encima(q => q.hl(5, 41, 155, w.s)); }, '#9d8268'); },
    sillonCanales(L) { pone(L, t => { const c = rampa('#f2e8d9'); t.elipse(23, 128, 15, 8, c.b); t.rect(8, 128, 30, 26, c.b); t.elipse(23, 154, 16, 6, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { for (let x = 11; x < 36; x += 4) q.vl(x, 124, 146, c.s); q.hl(9, 37, 147, c.s); q.hl(9, 37, 148, c.l); }); }, rampa('#f2e8d9').o); },
    sillaDorada(L) { pone(L, t => { const c = rampa('#f4ead9'); t.elipse(23, 128, 10, 12, oro.b); t.elipse(23, 128, 8, 10, c.b); t.rect(10, 144, 26, 7, oro.b); t.rect(11, 143, 24, 6, c.b); t.linea(12, 151, 10, 166, oro.b); t.linea(34, 151, 36, 166, oro.b); t.linea(18, 151, 17, 164, oro.s); t.linea(28, 151, 29, 164, oro.s); t.encima(q => { q.px(23, 119, oro.l); q.px(20, 124, c.s); q.px(26, 124, c.s); q.px(23, 130, c.s); }); }, '#a98552'); },
    sillaColgante(L) { pone(L, t => { const c = rampa('#f6eee2'); t.linea(23, 0, 23, 112, '#c9b39a'); t.elipse(23, 140, 16, 20, c.b); t.elipse(23, 136, 11, 13, '#ece0cf'); t.elipse(23, 150, 11, 6, '#f7b9cc'); t.encima(q => { for (let y = 124; y < 158; y += 4) for (let x = 9 + (y & 4) / 2; x < 38; x += 4) q.px(x, y, c.s); q.elipse(23, 150, 11, 6, '#f7b9cc'); q.hl(16, 30, 148, '#fbd3df'); }); t.linea(23, 112, 9, 132, '#c9b39a'); t.linea(23, 112, 37, 132, '#c9b39a'); for (let x = 12; x < 36; x += 3) t.vl(x, 158, 162 + (x % 2), '#e7d9c4'); }, '#b6a089'); },
    chimeneaMarmol(L, o) { pone(L, t => { const m = rampa('#f3f1ee'); t.rect(4, 96, 42, 42, m.b); t.rect(2, 93, 46, 4, m.l); t.rect(14, 110, 22, 28, '#3a3036'); t.sombrear(1, 0, 1, m.b, m.s); t.encima(q => { q.linea(6, 100, 12, 106, '#d3ccd1'); q.linea(38, 102, 44, 99, '#d3ccd1'); q.linea(40, 120, 43, 130, '#d3ccd1'); q.hl(14, 35, 136, '#5a4a50'); }); fuego(t, 25, 134, o, 7); t.rect(20, 86, 4, 7, '#f7b9cc'); t.rect(28, 84, 6, 9, '#fffaf3'); t.rect(29, 82, 4, 2, '#e9bd62'); }, '#a99aa6'); },
    chimeneaElectrica(L, o) { pone(L, t => { t.rect(2, 94, 46, 40, '#f6f2ee'); t.rect(4, 102, 42, 16, '#2e2a33'); t.encima(q => { q.hl(2, 47, 94, '#ffffff'); q.hl(4, 45, 117, '#4a4450'); }); fuego(t, 25, 115, o, 17, true); t.rect(6, 86, 10, 8, '#cbb7ee'); t.rect(32, 88, 8, 6, '#fffaf3'); }, '#9a8f9c'); },
    chimeneaColgante(L, o) { pone(L, t => { t.rect(24, 0, 3, 94, '#2e2a33'); t.elipse(25.5, 106, 14, 14, '#2e2a33'); t.elipse(25.5, 109, 9, 6, '#140f16'); t.cada((x, y) => y > 119 ? 0 : undefined); t.elipse(25.5, 119, 14, 2, '#3e3844'); t.encima(q => { q.vl(20, 94, 116, '#4a4450'); q.px(19, 100, '#6a6372'); }); fuego(t, 25.5, 113, o, 6); }, '#16121a'); },
    libreroAbierto(L) { pone(L, t => { const w = rampa('#c9a27a'); t.rect(50, 64, 34, 74, w.b); t.rect(52, 66, 30, 70, w.s); for (const y of [82, 100, 118]) t.rect(52, y, 30, 2, w.b); libros(t, 53, 80, 28, 0); libros(t, 53, 98, 18, 1); libros(t, 53, 116, 24, 2); libros(t, 53, 134, 28, 3); t.rect(74, 92, 6, 6, '#8fc99c'); t.rect(75, 96, 4, 4, '#fffaf3'); }, rampa('#c9a27a').o); },
    aparadorTV(L, o) { pone(L, t => { const w = rampa('#c79a6e'); t.rect(46, 120, 40, 16, w.b); t.rect(48, 136, 2, 3, w.s); t.rect(82, 136, 2, 3, w.s); t.encima(q => { q.vl(59, 121, 135, w.s); q.vl(72, 121, 135, w.s); for (let x = 61; x < 71; x += 2) q.vl(x, 123, 133, w.l); q.hl(46, 85, 120, w.l); }); t.rect(48, 94, 36, 22, '#2b2730'); t.rect(50, 96, 32, 18, o && o.noche ? '#7d86c9' : '#3d3946'); t.rect(64, 116, 4, 4, '#2b2730'); t.encima(q => { q.linea(52, 112, 60, 98, '#4e4a58'); q.linea(55, 112, 62, 100, '#4e4a58'); }); }, '#5a4a50'); },
    vitrinaLuz(L, o) { pone(L, t => { const c = rampa('#fffaf5'), luz = o && o.noche ? '#fff3c4' : '#f6efe0'; t.rect(48, 62, 36, 76, c.b); t.rect(51, 65, 30, 70, luz); for (const y of [81, 98, 115]) t.rect(51, y, 30, 1, '#e6dccb'); t.encima(q => { for (const [x, y, k] of [[54, 76, '#f7b9cc'], [60, 74, '#cbb7ee'], [67, 77, '#fbe3a6'], [74, 75, '#bdd5ee'], [55, 93, '#e9bd62'], [63, 92, '#f58fb0'], [72, 93, '#b4cba9'], [56, 110, '#fffaf3'], [64, 109, '#f6c3d2'], [74, 111, '#cbb7ee'], [56, 129, '#f7b9cc'], [66, 128, '#fbe3a6'], [75, 129, '#bdd5ee']]) { q.rect(x, y, 4, 81 - 76 + (y % 3), k); q.px(x + 1, y - 1, '#e9bd62'); } q.hl(51, 80, 65, '#ffffff'); }); }, MALVA); },
    piano(L) { pone(L, t => { const n = rampa('#2b2630'); t.poli([[44, 110], [90, 110], [90, 117], [80, 124], [44, 124]], n.b); t.linea(46, 110, 76, 84, n.b); t.linea(47, 110, 77, 85, n.l); t.rect(44, 124, 46, 4, n.s); t.rect(46, 128, 3, 12, n.b); t.rect(84, 128, 3, 12, n.b); t.rect(64, 128, 3, 12, n.b); t.encima(q => { q.hl(44, 89, 110, n.l); for (let x = 46; x < 88; x += 2) q.px(x, 124, x % 4 ? '#ffffff' : '#e7e0e8'); q.vl(62, 108, 110, '#fffaf3'); q.rect(60, 104, 5, 4, '#fffaf3'); }); t.rect(52, 134, 14, 3, n.b); t.rect(53, 137, 2, 4, n.s); t.rect(63, 137, 2, 4, n.s); }, '#100c12'); },
    vitrinaVidrio(L) { pone(L, t => { const c = rampa('#fffaf5'); t.rect(50, 66, 32, 72, c.b); t.rect(52, 68, 13, 44, '#e4eef7'); t.rect(67, 68, 13, 44, '#e4eef7'); t.rect(52, 116, 28, 18, c.b); t.encima(q => { for (const y of [82, 97]) { q.hl(52, 64, y, '#c9d6e3'); q.hl(67, 79, y, '#c9d6e3'); } for (const [x, y] of [[54, 78], [58, 78], [69, 79], [74, 77], [55, 93], [61, 92], [70, 93], [76, 93], [56, 108], [72, 108]]) { q.rect(x, y, 3, 4, '#ffffff'); q.px(x + 1, y + 1, '#f7b9cc'); } q.linea(54, 110, 62, 70, '#ffffff'); q.linea(69, 110, 77, 70, '#ffffff'); q.vl(66, 68, 133, c.s); q.hl(52, 79, 125, c.s); q.px(64, 120, oro.b); q.px(68, 120, oro.b); q.px(64, 129, oro.b); q.px(68, 129, oro.b); }); t.rect(51, 138, 2, 2, '#d9b99a'); t.rect(79, 138, 2, 2, '#d9b99a'); }, MALVA); },
    libreroCubos(L) { pone(L, t => { const c = rampa('#fffaf5'); t.rect(50, 96, 36, 42, c.b); t.encima(q => { for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { const x = 52 + i * 11, y = 98 + j * 13; q.rect(x, y, 10, 12, c.s); q.rect(x + 1, y + 1, 8, 11, '#f4ede4'); const k = (i + j * 2) % 4; if (k === 0) q.rect(x + 1, y + 4, 8, 8, '#e6cfa6'); if (k === 1) libros(q, x + 1, y + 11, 8, i + j); if (k === 2) { q.rect(x + 3, y + 7, 4, 5, '#fffaf3'); q.px(x + 4, y + 5, '#8fc99c'); q.px(x + 5, y + 6, '#8fc99c'); } if (k === 3) q.rect(x + 1, y + 5, 8, 7, '#f6c3d2'); } }); }, MALVA); },
    repisaEscalera(L) { pone(L, t => { const n = '#2e2a33'; t.linea(52, 138, 60, 68, n); t.linea(53, 138, 61, 68, n); t.linea(84, 138, 82, 68, n); t.linea(85, 138, 83, 68, n); for (const [y, x0, x1] of [[84, 59, 83], [102, 57, 84], [120, 55, 85]]) t.rect(x0, y, x1 - x0, 2, n); libros(t, 62, 83, 10, 1); t.rect(74, 78, 5, 6, '#fffaf3'); t.px(75, 76, '#8fc99c'); t.px(77, 75, '#8fc99c'); t.rect(60, 95, 8, 7, '#e6cfa6'); libros(t, 70, 101, 12, 2); t.rect(58, 112, 7, 8, '#f7b9cc'); t.rect(70, 114, 12, 6, '#fffaf3'); t.rect(71, 115, 10, 4, '#cbb7ee'); }, '#100c12'); },
    consolaMarmol(L) { pone(L, t => { const m = rampa('#3b3540'); t.rect(46, 112, 40, 4, m.b); t.encima(q => { q.linea(50, 113, 58, 114, '#d9c08a'); q.linea(66, 112, 76, 114, '#8a8090'); }); t.linea(48, 116, 50, 138, oro.b); t.linea(84, 116, 82, 138, oro.b); t.hl(50, 82, 132, oro.b); t.rect(54, 98, 6, 14, '#fffaf3'); t.rect(55, 94, 4, 4, '#f7b9cc'); t.rect(70, 104, 10, 8, '#e9bd62'); t.rect(72, 102, 6, 2, '#fff3b0'); }, '#1e1a22'); },
    /* ---------- baño (tanda 14c) ---------- */
    tinaDe(L, col) { pone(L, t => { const c = rampa(col); t.elipse(34, 122, 29, 14, c.b); t.cada((x, y) => y < 113 ? 0 : undefined); t.rect(5, 113, 58, 2, c.l); t.sombrear(0, 1, 2, c.b, c.s); t.encima(q => { q.hl(8, 60, 115, c.s); q.linea(12, 118, 20, 130, c.l); }); t.rect(12, 134, 4, 5, oro.b); t.rect(52, 134, 4, 5, oro.b); }, rampa(col).o); pone(L, t => { t.vl(64, 94, 138, '#c3cdd8'); t.hl(58, 64, 94, '#c3cdd8'); t.vl(58, 94, 99, '#c3cdd8'); }, '#8796a8'); },
    tinaExenta(L) { D.tinaDe(L, '#fbfbfd'); },
    tinaRosa(L) { D.tinaDe(L, '#f7c6d4'); },
    regaderaLluvia(L) { pone(L, t => { const p = rampa('#cfc8c2'); t.rect(4, 132, 60, 6, p.b); t.encima(q => { for (let x = 8; x < 64; x += 8) q.vl(x, 132, 137, p.s); }); t.vl(34, 28, 40, '#3a3540'); t.rect(26, 40, 17, 3, '#3a3540'); t.rect(6, 36, 2, 96, '#3a3540'); t.rect(61, 36, 2, 96, '#3a3540'); t.hl(6, 62, 36, '#3a3540'); t.encima(q => { for (let x = 28; x < 42; x += 3) for (let y = 46 + (x % 2) * 3; y < 128; y += 7) q.vl(x, y, y + 2, '#bcd6ee'); q.linea(14, 120, 30, 50, '#f2f8fc'); q.linea(18, 122, 34, 52, '#f2f8fc'); q.linea(44, 116, 56, 70, '#f2f8fc'); }); }, '#2a2630'); },
    lavaboPiedra(L) { pone(L, t => { const w = rampa('#b88a62'); t.rect(82, 110, 38, 26, w.b); t.rect(82, 107, 38, 3, w.l); t.rect(84, 136, 2, 3, w.s); t.rect(116, 136, 2, 3, w.s); t.encima(q => { q.hl(84, 117, 122, w.s); q.vl(101, 111, 135, w.s); q.rect(97, 115, 2, 1, '#3a3540'); q.rect(103, 115, 2, 1, '#3a3540'); }); const s = rampa('#d9d1c5'); t.elipse(100, 104, 11, 4, s.b); t.sombrear(0, 1, 1, s.b, s.s); t.rect(99, 94, 2, 8, '#3a3540'); t.hl(99, 104, 94, '#3a3540'); }, '#7e6450'); },
    lavaboMarmol(L) { pone(L, t => { const m = rampa('#f4f2f0'); t.rect(82, 104, 38, 4, m.l); t.rect(84, 108, 34, 28, m.b); t.rect(85, 136, 2, 3, oro.s); t.rect(115, 136, 2, 3, oro.s); t.encima(q => { q.linea(85, 105, 94, 106, '#cfc9ce'); q.linea(104, 104, 116, 106, '#cfc9ce'); q.vl(101, 109, 135, m.s); q.rect(97, 118, 2, 4, oro.b); q.rect(103, 118, 2, 4, oro.b); q.hl(93, 108, 104, '#dfe6ee'); }); t.vl(100, 97, 104, oro.b); t.hl(100, 103, 97, oro.b); }, '#a99aa6'); },
    espejoRedondo(L) { pone(L, t => { const w = rampa('#b98a62'); t.elipse(100, 76, 15, 15, w.b); t.elipse(100, 76, 12, 12, '#dce9f6'); t.encima(q => { q.linea(93, 80, 101, 66, '#f6fbff'); q.linea(96, 83, 104, 69, '#f6fbff'); }); }, '#7e6450'); },
    espejoBarroco(L) { pone(L, t => { t.elipse(100, 76, 15, 18, oro.b); for (let a = 0; a < 360; a += 30) t.elipse(100 + Math.cos(a * Math.PI / 180) * 15, 76 + Math.sin(a * Math.PI / 180) * 18, 2.4, 2.4, oro.b); t.elipse(100, 55, 5, 3, oro.b); t.elipse(100, 76, 11, 14, '#dce9f6'); t.encima(q => { q.linea(94, 82, 102, 66, '#f6fbff'); q.linea(97, 85, 105, 69, '#f6fbff'); q.px(100, 54, oro.l); }); t.sombrear(1, 1, 1, oro.b, oro.s); }, '#a98552'); },
    espejoLedBano(L, o) { const g = o && o.noche ? '#fff3c4' : '#fbf1dc'; for (let y = 56; y < 98; y++) for (let x = 84; x < 117; x++) if (x < 86 || x > 114 || y < 58 || y > 95) L.px(x, y, g); pone(L, t => { t.rect(86, 58, 29, 38, '#ffffff'); t.rect(87, 59, 27, 36, '#dce9f6'); t.encima(q => { q.linea(90, 90, 104, 62, '#f6fbff'); q.linea(94, 92, 108, 64, '#f6fbff'); }); }, '#b7c4d3'); },
    /* ---------- vestidor (tanda 14d) ---------- */
    closetBasico(L) { pone(L, t => { const c = rampa('#fffaf5'); t.rect(4, 50, 66, 6, c.b); t.rect(4, 56, 2, 82, c.b); t.rect(68, 56, 2, 82, c.b); t.hl(6, 67, 66, '#c9b39a'); for (const [x, y] of [[8, 44], [20, 46], [36, 45], [50, 44]]) t.rect(x, y, 10, 6, ['#f6c3d2', '#cbb7ee', '#e6cfa6', '#bdd5ee'][(x / 8) & 3]); }, MALVA); ropaColgada(L); },
    closetEspejo(L) { pone(L, t => { const c = rampa('#dfe5ec'); t.rect(4, 50, 66, 88, c.b); for (const x of [6, 28, 50]) t.rect(x, 54, 19, 80, '#dce9f6'); t.encima(q => { for (const x of [6, 28, 50]) { q.linea(x + 3, 120, x + 14, 64, '#f6fbff'); q.linea(x + 6, 124, x + 17, 68, '#f6fbff'); } q.hl(4, 69, 52, '#ffffff'); q.vl(26, 54, 134, c.s); q.vl(48, 54, 134, c.s); }); }, '#8d98a8'); },
    zapatera(L) { pone(L, t => { const n = '#2e2a33'; t.rect(76, 96, 2, 42, n); t.rect(102, 96, 2, 42, n); for (const y of [104, 116, 128, 137]) t.rect(76, y, 28, 2, n); const zs = ['#f58fb0', '#fffaf3', '#c9a27a', '#2e2a33', '#cbb7ee', '#e9bd62']; [[80, 104], [91, 104], [80, 116], [91, 116], [80, 128], [91, 128], [80, 137], [91, 137]].forEach(([x, y], i) => { const k = zs[i % zs.length]; t.rect(x, y - 3, 4, 3, k); t.rect(x + 5, y - 3, 4, 3, k); t.px(x, y - 4, k); t.px(x + 5, y - 4, k); }); }, '#100c12'); },
    bancaDe(L, col, o = {}) { pone(L, t => { const c = rampa(col); t.rect(80, 128, 56, 12, c.b); t.elipse(108, 128, 28, 3, c.l); t.sombrear(0, 1, 1, c.b, c.s); t.encima(q => { if (o.capiton) for (let x = 86; x < 132; x += 7) { q.px(x, 132, c.d); q.px(x + 3, 136, c.d); } if (o.canales) for (let x = 84; x < 134; x += 4) q.vl(x, 129, 138, c.s); if (o.vetas) { q.hl(82, 100, 132, c.s); q.hl(108, 132, 135, c.s); } }); const p = o.patas || '#b8946e'; t.rect(82, 140, 3, 8, p); t.rect(131, 140, 3, 8, p); }, rampa(col).o); },
    bancaCapitonada(L) { D.bancaDe(L, '#efe4d4', { capiton: true, patas: oro.b }); },
    bancaCanales(L) { D.bancaDe(L, '#fbf7f2', { canales: true, patas: '#c9c3c8' }); },
    bancaMadera(L) { D.bancaDe(L, '#b88a62', { vetas: true, patas: '#8a6a52' }); },
    espejoCuerpo(L) { pone(L, t => { t.rect(134, 56, 22, 82, '#2e2a33'); t.rect(136, 58, 18, 78, '#dce9f6'); t.encima(q => { q.linea(138, 120, 150, 70, '#f6fbff'); q.linea(141, 124, 153, 74, '#f6fbff'); q.rect(136, 118, 18, 18, '#e9dcee'); }); }, '#100c12'); },
    espejoCuerpoMadera(L) { pone(L, t => { const w = rampa('#d8b48c'); t.rect(132, 54, 25, 86, w.b); t.rect(135, 57, 19, 80, '#dce9f6'); t.encima(q => { q.linea(137, 120, 150, 68, '#f6fbff'); q.linea(140, 124, 153, 72, '#f6fbff'); q.rect(135, 118, 19, 19, '#e9dcee'); }); t.sombrear(1, 0, 1, w.b, w.s); }, '#9d7a58'); },
    carritoNiveles(L) { pone(L, t => { const c = rampa('#f3ead9'); t.rect(110, 104, 2, 34, c.s); t.rect(128, 104, 2, 34, c.s); for (const y of [104, 116, 128]) { t.rect(109, y, 22, 4, c.b); t.hl(109, 130, y, c.l); } t.elipse(111, 140, 2, 2, '#8d8090'); t.elipse(129, 140, 2, 2, '#8d8090'); for (const [x, y, k, h] of [[112, 104, '#f7b9cc', 5], [117, 104, '#fffaf3', 7], [123, 104, '#cbb7ee', 4], [112, 116, '#bdd5ee', 6], [120, 116, '#fbe3a6', 4], [113, 128, '#a8dcc0', 5], [121, 128, '#f6c3d2', 6]]) t.rect(x, y - h, 4, h, k); }, '#a89a88'); },
    /* ---------- comedor (tanda 14d) ---------- */
    mesaComedorBasica(L) { pone(L, t => { const c = rampa('#fffaf5'); t.rect(54, 116, 52, 4, c.b); t.rect(57, 120, 3, 20, c.s); t.rect(100, 120, 3, 20, c.s); }, MALVA); sillaCom(L, 42, 1, '#e9ddd2'); sillaCom(L, 118, -1, '#e9ddd2'); },
    comedorMadera(L) { pone(L, t => { const w = rampa('#b98a62'); t.rect(46, 116, 68, 4, w.b); t.hl(46, 113, 116, w.l); t.rect(50, 120, 3, 20, w.s); t.rect(107, 120, 3, 20, w.s); t.elipse(80, 113, 7, 2.6, '#fffaf3'); t.px(77, 110, '#f58fb0'); t.px(80, 109, '#e9bd62'); t.px(83, 110, '#8fc99c'); }, '#7e6450'); sillaCom(L, 34, 1, '#b98a62'); sillaCom(L, 126, -1, '#b98a62'); },
    mesaRedondaMantel(L) { pone(L, t => { const c = rampa('#fffaf5'); t.elipse(80, 116, 26, 4, c.l); t.perfil(116, 140, y => 54 - (y - 116) * .1, y => 106 + (y - 116) * .1, c.b); t.encima(q => { for (let x = 58; x < 104; x += 6) q.vl(x, 121, 139, c.s); q.hl(52, 108, 139, c.s); }); t.rect(77, 104, 6, 8, '#bdd5ee'); t.elipse(80, 102, 5, 3, '#f7b9cc'); t.px(78, 101, '#f58fb0'); t.px(82, 101, '#fffaf3'); }, MALVA); sillaCom(L, 40, 1, '#f1e6d6', oro.b); sillaCom(L, 120, -1, '#f1e6d6', oro.b); },
    mesaCafe(L) { pone(L, t => { const g = rampa('#4a4650'); t.elipse(80, 118, 15, 3, g.b); t.rect(79, 120, 3, 18, g.s); t.elipse(80.5, 139, 7, 1.6, g.b); t.rect(74, 111, 5, 6, '#fffaf3'); t.rect(83, 113, 5, 4, '#e9bd62'); }, '#26222a'); sillaCom(L, 58, 1, '#d9b98f'); sillaCom(L, 102, -1, '#d9b98f'); },
    islaDe(L, cuerpo, tapa, banco) { pone(L, t => { const c = rampa(cuerpo), p = rampa(tapa); t.rect(114, 108, 44, 30, c.b); t.rect(111, 104, 49, 4, p.b); t.hl(111, 159, 104, p.l); t.encima(q => { q.vl(128, 109, 137, c.s); q.vl(143, 109, 137, c.s); q.hl(114, 157, 137, c.s); }); t.rect(126, 98, 8, 6, '#fffaf3'); t.px(128, 96, '#8fc99c'); t.px(131, 95, '#8fc99c'); }, '#5a4a50'); for (const x of [118, 142]) pone(L, t => { const b = rampa(banco); t.elipse(x + 4, 122, 6, 2, b.b); t.rect(x + 3, 124, 2, 18, b.s); t.hl(x, x + 8, 134, b.s); t.rect(x, 124, 1, 18, b.s); t.rect(x + 8, 124, 1, 18, b.s); }, '#5a4a50'); },
    islaBancos(L) { D.islaDe(L, '#fbf7f2', '#c9a27a', '#b98a62'); },
    islaPiedra(L) { D.islaDe(L, '#4a4248', '#d9d1c5', '#2e2a33'); },
    estufaHorno(L, o) { pone(L, t => { const n = rampa('#2e2a33'); t.rect(6, 104, 30, 34, n.b); t.rect(4, 100, 34, 4, '#c9cfd8'); t.rect(10, 114, 22, 12, o && o.noche ? '#7a4a3a' : '#151118'); t.hl(10, 31, 111, '#c9cfd8'); for (const x of [10, 16, 22, 28]) t.px(x, 107, '#c9cfd8'); t.encima(q => { q.linea(12, 124, 18, 116, '#3e3844'); }); t.poli([[10, 60], [32, 60], [36, 74], [6, 74]], '#c9cfd8'); t.rect(18, 40, 6, 20, '#c9cfd8'); }, '#16121a'); },
    hornoDoble(L) { pone(L, t => { const c = rampa('#fbf7f2'); t.rect(4, 56, 32, 82, c.b); for (const y of [64, 90]) { t.rect(8, y, 24, 20, '#c9cfd8'); t.rect(10, y + 4, 20, 12, '#1e1a22'); t.hl(10, 29, y + 2, '#8d98a8'); } t.encima(q => { q.hl(4, 35, 114, c.s); q.vl(20, 116, 137, c.s); q.rect(16, 124, 2, 4, '#8d98a8'); q.rect(22, 124, 2, 4, '#8d98a8'); }); }, MALVA); },
    /* ---------- tanda 14e: lo que faltaba ---------- */
    pufDe(L, col, o = {}) { const c = rampa(col); pone(L, t => { t.elipse(20, 170, 16, 6, c.b); t.rect(4, 158, 33, 12, c.b); t.elipse(20, 158, 16, 5, c.l); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { if (o.pliegues) for (let x = 8; x < 34; x += 5) q.vl(x, 162, 172, c.s); if (o.costura) { q.hl(6, 34, 164, c.s); for (let x = 7; x < 34; x += 3) q.px(x, 165, c.d); } if (o.tejido) for (let y = 160; y < 175; y += 4) for (let x = 6 + (y & 4); x < 35; x += 6) { q.px(x, y, c.s); q.px(x + 1, y + 1, c.s); q.px(x + 2, y, c.s); } q.px(20, 158, c.d); }); }, c.o); },
    pufTerciopelo(L) { D.pufDe(L, '#a9c4a0', { pliegues: true }); },
    pufPiel(L) { D.pufDe(L, '#a8734c', { costura: true }); },
    pufTejido(L) { D.pufDe(L, '#efe3c6', { tejido: true }); },
    pufGigante(L) { const c = rampa('#fbf8f4'); pone(L, t => { t.elipse(20, 164, 18, 14, c.b); t.elipse(16, 152, 11, 7, c.b); for (let a = 0; a < 360; a += 15) t.elipse(20 + Math.cos(a * Math.PI / 180) * 17, 164 + Math.sin(a * Math.PI / 180) * 13, 2.2, 2, c.b); t.sombrear(0, 1, 2, c.b, c.s); t.sombrear(1, 0, 2, c.b, c.s); t.encima(q => { for (let y = 150; y < 176; y += 4) for (let x = 6 + (y & 4); x < 36; x += 7) { q.px(x, y, c.s); q.px(x + 1, y + 1, c.s); } q.linea(10, 158, 26, 156, c.s); }); }, '#c9bfc8'); },
    pufPiedras(L) { for (const [x, y, w, h] of [[13, 170, 10, 7], [29, 165, 8, 6]]) { const c = rampa('#e3d3bd'); pone(L, t => { t.elipse(x, y, w, h, c.b); for (let a = 0; a < 360; a += 24) t.elipse(x + Math.cos(a * Math.PI / 180) * w, y + Math.sin(a * Math.PI / 180) * h, 1.6, 1.6, c.b); t.sombrear(0, 1, 2, c.b, c.s); t.encima(q => { for (let j = y - h + 3; j < y + h - 1; j += 3) for (let i = x - w + 3 + (j & 2); i < x + w - 2; i += 4) q.px(i, j, c.s); }); }, '#a8968a'); } },
    taburetesCubo(L) { for (const [x, y, w, h, k] of [[4, 160, 15, 16, '#c08e62'], [21, 155, 15, 21, '#8a6248']]) { const c = rampa(k); pone(L, t => { t.rect(x, y, w, h, c.b); t.rect(x, y, w, 3, c.l); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { q.hl(x + 3, x + w - 4, y + 1, c.s); q.vl(x + 4, y + 5, y + h - 3, c.s); q.vl(x + w - 5, y + 7, y + h - 2, c.s); }); }, c.o); } },
    camaMascota(L) { const c = rampa('#efe3d4'); pone(L, t => { t.elipse(20, 170, 17, 7, c.b); t.elipse(20, 166, 16, 6, c.l); t.elipse(20, 167, 11, 3.6, '#c9c3c8'); t.encima(q => { q.elipse(20, 168, 10, 2.6, '#dcd6da'); q.hl(5, 35, 172, c.s); }); t.rect(25, 162, 6, 3, '#fffaf3'); t.px(24, 161, '#fffaf3'); t.px(32, 161, '#fffaf3'); t.px(24, 165, '#fffaf3'); t.px(32, 165, '#fffaf3'); }, c.o); },
    sillaOficina(L, col, peluda) { const c = rampa(col); pone(L, t => { t.rect(20, 112, 17, 19, c.b); t.elipse(28.5, 112, 8.5, 3, c.b); t.rect(17, 131, 23, 6, c.b); if (peluda) for (let y = 110; y < 138; y += 3) { t.px(19, y, c.b); t.px(38, y + 1, c.b); t.px(16, y > 130 ? y : 132, c.b); t.px(41, y > 130 ? y : 133, c.b); } t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { if (peluda) for (let y = 114; y < 136; y += 4) for (let x = 21 + (y & 4) / 2; x < 38; x += 5) q.px(x, y, c.s); else { q.vl(28, 115, 129, c.s); q.hl(18, 39, 136, c.s); } }); t.rect(27, 137, 3, 8, '#8d8090'); t.hl(19, 38, 146, '#8d8090'); t.hl(21, 36, 145, '#8d8090'); for (const x of [19, 28, 38]) t.rect(x - 1, 147, 2, 2, '#4a4650'); }, c.o); },
    sillaEscritorio(L) { D.sillaOficina(L, '#4a4650'); },
    sillaPeluda(L) { D.sillaOficina(L, '#fbf8f4', true); },
    sillaConchaCrema(L) { pone(L, t => { const c = rampa('#f3e6d2'); t.elipse(28, 128, 11, 11, c.b); t.rect(17, 128, 23, 8, c.b); t.elipse(28, 138, 12, 4, c.l); t.encima(q => { for (const x of [20, 24, 28, 32, 36]) q.linea(28, 136, x, 118, c.s); q.hl(18, 38, 136, c.s); }); t.rect(27, 141, 2, 7, oro.b); t.rect(21, 148, 14, 2, oro.b); }, rampa('#f3e6d2').o); },
    sillaRejilla(L) { const w = rampa('#c49a6c'); pone(L, t => { t.rect(19, 110, 19, 24, w.b); t.rect(21, 112, 15, 20, '#efe0c0'); t.encima(q => { for (let y = 113; y < 132; y += 2) for (let x = 22 + (y & 2) / 2; x < 36; x += 2) q.px(x, y, '#d4bc8e'); }); t.rect(17, 133, 23, 4, w.b); t.hl(17, 39, 133, w.l); t.rect(18, 137, 2, 13, w.s); t.rect(37, 137, 2, 13, w.s); t.rect(22, 137, 2, 11, w.s); t.rect(33, 137, 2, 11, w.s); t.hl(19, 37, 144, w.s); }, w.o); },
    sillaAcrilico(L) { pone(L, t => { const a = '#e4eef6'; t.rect(20, 112, 17, 20, a); t.elipse(28.5, 112, 8.5, 3, a); t.rect(17, 131, 23, 5, a); t.encima(q => { q.linea(22, 128, 27, 114, '#ffffff'); q.linea(24, 130, 29, 116, '#ffffff'); q.hl(17, 39, 131, '#c9d6e2'); }); const p = '#c9cfd8'; t.linea(19, 136, 17, 150, p); t.linea(38, 136, 40, 150, p); t.linea(23, 136, 22, 148, p); t.linea(34, 136, 35, 148, p); }, '#9aa8b8'); },
    banquitoTerciopelo(L) { const c = rampa('#f4a9bf'); pone(L, t => { t.elipse(28, 133, 11, 4, c.l); t.rect(17, 133, 23, 7, c.b); t.elipse(28, 140, 11.5, 2.4, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { for (let x = 20; x < 38; x += 4) q.vl(x, 135, 140, c.s); }); t.linea(20, 142, 18, 150, oro.b); t.linea(36, 142, 38, 150, oro.b); t.linea(25, 142, 24, 149, oro.s); t.linea(31, 142, 32, 149, oro.s); }, c.o); },
    escritorioRosa(L) { pone(L, t => { const c = rampa('#f8cfdb'); t.rect(4, 110, 50, 4, c.b); t.rect(6, 114, 3, 24, c.b); t.rect(34, 114, 18, 22, c.b); t.rect(35, 136, 3, 3, oro.b); t.rect(48, 136, 3, 3, oro.b); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { q.hl(4, 53, 110, c.l); q.hl(35, 51, 121, c.s); q.hl(35, 51, 128, c.s); for (const y of [117, 124, 131]) q.rect(42, y, 3, 1, oro.b); }); }, rampa('#f8cfdb').o); },
    repisasDe(L, col, o = {}) { const c = rampa(col); pone(L, t => { for (const y of [58, 72]) { t.rect(118, y, 39, 3, c.b); t.hl(118, 156, y, c.l); } libros(t, 121, 58, 14, 1); t.rect(140, 52, 5, 6, CREMA); t.px(141, 51, '#8fc99c'); t.px(143, 50, '#8fc99c'); t.px(142, 49, '#8fc99c'); t.rect(149, 50, 5, 8, '#f6c3d2'); t.rect(150, 49, 3, 1, oro.b); t.rect(122, 67, 6, 5, '#fffaf3'); t.rect(123, 66, 4, 1, '#e9bd62'); t.rect(132, 64, 4, 8, '#cbb7ee'); t.rect(133, 62, 2, 2, oro.b); libros(t, 140, 72, 15, 3); }, c.o); if (o.luz) pone(L, t => { const g = o.noche ? '#fff3b0' : '#fbf0d8'; t.hl(119, 155, 61, g); t.hl(119, 155, 75, g); }, c.o); },
    repisaMadera(L) { D.repisasDe(L, '#c9a27a'); },
    repisaOscura(L) { D.repisasDe(L, '#6e4e3c'); },
    repisaLuz(L, o) { D.repisasDe(L, '#fbf8f4', { luz: true, noche: o && o.noche }); },
    mesitaOndulada(L) { pone(L, t => { const c = rampa('#fbf8f4'); t.elipse(56.5, 113, 12, 2.6, c.b); t.perfil(115, 135, y => 52 + Math.sin((y - 115) / 3) * 2, y => 61 + Math.sin((y - 115) / 3 + 1.5) * 2, c.b); t.elipse(56.5, 137, 9, 2, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => q.hl(46, 67, 114, c.s)); }, MALVA); },
    mesaVidrioMetal(L) { pone(L, t => { t.rect(44, 111, 26, 2, '#dcebf4'); t.hl(44, 69, 111, oro.b); t.hl(44, 69, 113, oro.s); t.rect(45, 113, 2, 25, oro.b); t.rect(67, 113, 2, 25, oro.b); t.rect(47, 127, 20, 1, '#dcebf4'); t.hl(47, 66, 128, oro.s); t.rect(50, 122, 10, 5, '#f6c3d2'); t.hl(50, 59, 124, '#fffaf3'); t.hl(45, 68, 137, oro.b); }, '#a98552'); },
    sillonCuero(L) { const w = rampa('#9b6b45'), p = rampa('#b9743f'); pone(L, t => { t.linea(11, 122, 14, 160, w.b); t.linea(12, 122, 15, 160, w.b); t.linea(37, 140, 34, 160, w.b); t.linea(38, 140, 35, 160, w.b); t.poli([[11, 122], [21, 121], [25, 146], [14, 148]], p.b); t.poli([[14, 144], [39, 141], [39, 148], [15, 151]], p.b); t.hl(10, 40, 138, w.s); t.sombrear(1, 0, 1, p.b, p.s); t.encima(q => { q.linea(13, 124, 16, 146, p.l); q.hl(16, 37, 145, p.l); }); }, '#5e3f2a'); },
    mesitaLaptop(L, o) { pone(L, t => { const c = rampa('#fbf8f4'); t.rect(70, 156, 32, 3, c.b); t.hl(70, 101, 156, c.l); t.rect(72, 159, 2, 9, c.s); t.rect(98, 159, 2, 9, c.s); t.rect(76, 145, 16, 10, '#e9d6e4'); t.rect(77, 146, 14, 8, o && o.noche ? '#cfe0ff' : '#b9cdf0'); t.rect(74, 155, 20, 1, '#d9c3d4'); t.rect(95, 151, 4, 5, '#fff4ea'); }, MALVA); },
    libreroBajo(L) { pone(L, t => { const w = rampa('#5e4234'); t.rect(48, 104, 38, 34, w.b); t.rect(50, 106, 34, 30, w.s); t.rect(50, 120, 34, 2, w.b); libros(t, 51, 120, 22, 2); libros(t, 51, 136, 32, 4); t.rect(76, 113, 6, 7, '#fffaf3'); t.rect(77, 112, 4, 1, '#e9bd62'); t.rect(52, 96, 7, 8, '#e9dcd2'); t.px(54, 95, '#8fc99c'); t.px(56, 93, '#8fc99c'); t.px(55, 94, '#8fc99c'); t.rect(66, 100, 14, 4, '#cbb7ee'); t.rect(68, 97, 10, 3, '#f6c3d2'); t.hl(48, 85, 104, w.l); }, '#3a2a22'); },
    arcoDe(L, marco, borde) { pone(L, t => { t.elipse(144.5, 66, 12, 12, marco); t.rect(132, 66, 25, 74, marco); t.elipse(144.5, 67, 9, 9.5, '#dce9f6'); t.rect(135, 67, 19, 70, '#dce9f6'); t.encima(q => { q.linea(137, 124, 151, 66, '#f6fbff'); q.linea(141, 128, 153, 76, '#f6fbff'); q.rect(135, 120, 19, 17, '#e9dcee'); }); }, borde); },
    espejoArcoPlata(L) { D.arcoDe(L, '#c9cfd8', '#8d98a8'); },
    espejoArcoNegro(L) { D.arcoDe(L, '#2e2a33', '#100c12'); },
    reformer(L) { pone(L, t => { const g = rampa('#d9d4d0'); t.rect(10, 170, 84, 4, g.b); t.hl(10, 93, 170, g.l); for (const x of [12, 52, 90]) t.rect(x, 174, 3, 5, '#8d8090'); t.rect(30, 164, 32, 6, '#8f96a0'); t.hl(30, 61, 164, '#b8bec6'); t.rect(30, 159, 3, 5, '#8f96a0'); t.rect(40, 160, 3, 4, '#8f96a0'); t.rect(46, 160, 3, 4, '#8f96a0'); t.linea(86, 170, 89, 152, '#8d8090'); t.hl(84, 93, 152, '#8d8090'); t.encima(q => { for (let x = 64; x < 84; x += 3) q.vl(x, 171, 172, '#8d8090'); q.hl(30, 61, 169, '#6e747e'); }); t.linea(14, 150, 14, 170, '#4a4650'); t.hl(12, 16, 150, '#4a4650'); }, '#6c6878'); },
    tableroPerforado(L) { pone(L, t => { const c = rampa('#fbf8f4'); t.rect(80, 58, 46, 30, c.b); t.encima(q => { for (let y = 61; y < 87; y += 4) for (let x = 83; x < 125; x += 4) q.px(x, y, '#d9d1d6'); q.rect(84, 74, 18, 2, '#c9a27a'); q.rect(86, 69, 4, 5, '#f6c3d2'); q.rect(92, 70, 4, 4, '#bdd5ee'); q.rect(97, 68, 3, 6, '#e9bd62'); q.vl(108, 62, 66, '#8d8090'); q.elipse(108, 70, 3.5, 4, '#f7b9cc'); q.vl(117, 62, 64, '#8d8090'); q.rect(112, 64, 10, 12, '#e6cfa6'); q.hl(113, 120, 66, '#c9b39a'); q.hl(86, 98, 82, '#cbb7ee'); q.vl(92, 79, 82, '#cbb7ee'); }); }, MALVA); },
    /* ---------- tanda 15a: adornos de la recámara ---------- */
    tapeteOval(L, col, fn, borde) { const c = rampa(col); pone(L, t => { t.elipse(88, 177, 60, 11, c.b); fn && fn(t, c); t.sombrear(0, 1, 1, c.b, c.s); }, borde || c.o); },
    tapeteGris(L) { const c = rampa('#d6d3d8'); pone(L, t => { t.elipse(88, 177, 60, 11, c.b); for (let a = 0; a < 360; a += 8) t.elipse(88 + Math.cos(a * Math.PI / 180) * 59, 177 + Math.sin(a * Math.PI / 180) * 10.4, 2.6, 1.8, c.b); t.encima(q => { for (let y = 169; y < 187; y += 3) for (let x = 36 + (y % 6) * 2; x < 142; x += 7) { q.px(x, y, c.s); q.px(x + 1, y - 1, c.l); } }); t.sombrear(0, 1, 1, c.b, c.s); }, c.o); },
    tapetePersa(L) { pone(L, t => { const c = rampa('#c98a7a'); t.rect(32, 166, 112, 22, c.b); t.rect(35, 168, 106, 18, '#f3e2cc'); t.rect(39, 170, 98, 14, '#b9665a'); t.encima(q => { q.elipse(88, 177, 16, 5, '#f3e2cc'); q.elipse(88, 177, 10, 3, '#5b7fa0'); for (let x = 46; x < 132; x += 12) { if (Math.abs(x - 88) < 20) continue; q.px(x, 174, '#f3e2cc'); q.px(x + 1, 175, '#f3e2cc'); q.px(x, 180, '#f3e2cc'); q.px(x - 1, 179, '#f3e2cc'); } for (let x = 36; x < 141; x += 3) { q.px(x, 167, '#5b7fa0'); q.px(x + 1, 187, '#5b7fa0'); } }); t.encima(q => { for (let y = 167; y < 188; y += 2) { q.px(31, y, '#f3e2cc'); q.px(144, y, '#f3e2cc'); } }); }, '#7e4a40'); },
    tapeteYute(L) { D.tapeteOval(L, '#d8bf94', (t, c) => { t.encima(q => { for (let k = 0; k < 4; k++) q.elipse(88, 177, 52 - k * 13, 9 - k * 2.2, k & 1 ? c.b : c.s); q.elipse(88, 177, 8, 1.6, c.s); }); for (let a = 0; a < 360; a += 9) { const x = r(88 + Math.cos(a * Math.PI / 180) * 61), y = r(177 + Math.sin(a * Math.PI / 180) * 12); t.px(x, y, c.l); } }, '#9d8460'); },
    tapeteFlor(L) { const c = rampa('#b48a6e'); pone(L, t => { for (let a = 0; a < 360; a += 45) t.elipse(88 + Math.cos(a * Math.PI / 180) * 38, 177 + Math.sin(a * Math.PI / 180) * 7, 22, 6, c.b); t.elipse(88, 177, 34, 7, c.b); t.encima(q => { q.elipse(88, 177, 12, 3, '#f1e2cc'); for (let y = 168; y < 188; y += 3) for (let x = 34 + (y % 6) * 2; x < 144; x += 7) q.px(x, y, c.s); }); t.sombrear(0, 1, 1, c.b, c.s); }, c.o); },
    tapetePuntos(L) { pone(L, t => { const c = rampa('#f3e6d2'); t.rect(36, 166, 104, 22, c.b); t.encima(q => { for (let y = 169; y < 187; y += 5) for (let x = 40 + ((y / 5) & 1) * 5; x < 138; x += 10) { q.px(x, y, '#9b6b4a'); q.px(x + 1, y, '#9b6b4a'); q.px(x, y + 1, '#9b6b4a'); q.px(x + 1, y + 1, '#9b6b4a'); } q.hl(36, 139, 187, c.s); }); }, '#b3997c'); },
    tapeteYoga(L) { pone(L, t => { t.rect(44, 172, 88, 12, '#2e2a33'); t.hl(44, 131, 172, '#4a4650'); t.elipse(132, 178, 5, 6, '#2e2a33'); t.encima(q => { q.vl(128, 173, 183, '#4a4650'); q.vl(131, 173, 183, '#4a4650'); }); }, '#100c12'); },
    lamparaDe(L, o, dia, noche, forma, borde) { pone(L, t => { const c = o && o.noche ? { l: col('#ffffff'), b: col(noche), s: col(mix(noche, '#ffcf7a', .35)) } : rampa(dia); forma(t, c); }, borde); },
    lamparaPlisada(L, o) { D.lamparaDe(L, o, '#f7ecdc', '#fff6cf', (t, c) => { t.rect(53, 109, 7, 3, oro.b); t.rect(56, 103, 1, 6, oro.b); t.perfil(91, 104, [[91, 51.5], [104, 48.5]], [[91, 61.5], [104, 64.5]], c.b); t.encima(q => { for (let x = 50; x < 64; x += 2) q.linea(x + (x < 56 ? 1 : 0), 92, x, 103, c.s); q.hl(48, 65, 104, c.s); }); }, '#c9a66a'); },
    lamparaCampana(L, o) { D.lamparaDe(L, o, '#f7b9cc', '#ffe6ea', (t, c) => { t.elipse(56.5, 111, 4.5, 1.6, oro.b); t.rect(56, 103, 1, 8, oro.b); t.elipse(56.5, 98, 6, 6, c.b); t.cada((x, y) => y > 99 ? 0 : undefined); t.perfil(98, 104, y => 50.5 - (y - 98) * .6, y => 62.5 + (y - 98) * .6, c.b); t.encima(q => { q.hl(47, 66, 104, c.s); q.px(53, 95, c.l); q.px(52, 97, c.l); }); }, '#b98096'); },
    lamparaHongoRoja(L, o) { D.lamparaDe(L, o, '#e0574f', '#ffd9c4', (t, c) => { const m = rampa('#fff4ea'); t.elipse(56.5, 100, 9, 7, c.b); t.cada((x, y) => y > 101 ? 0 : undefined); t.rect(54, 102, 5, 8, m.b); t.rect(52, 109, 9, 3, m.b); t.encima(q => { q.hl(48, 65, 101, c.s); for (const [x, y] of [[52, 97], [57, 95], [61, 98], [55, 99]]) { q.px(x, y, '#fffaf3'); q.px(x + 1, y, '#fffaf3'); } }); }, '#9a3a36'); },
    lamparaEncaje(L, o) { D.lamparaDe(L, o, '#fbf8f4', '#fff8e0', (t, c) => { t.rect(53, 109, 7, 3, oro.b); t.rect(56, 104, 1, 5, oro.b); t.perfil(91, 104, [[91, 51.5], [104, 48.5]], [[91, 61.5], [104, 64.5]], c.b); t.encima(q => { for (let x = 49; x < 65; x += 2) { q.px(x, 103, c.s); q.px(x + 1, 102, c.s); } for (let x = 51; x < 62; x += 3) q.px(x, 96, c.s); q.dibujo(53, 90, ['b.....b', 'bb.k.bb', 'b..k..b'], { b: '#f58fb0', k: '#d96f93' }); }); }, '#c9a66a'); },
    lamparaVidrio(L, o) { D.lamparaDe(L, o, '#e8a95a', '#ffd88a', (t, c) => { t.elipse(56.5, 104, 7, 7, c.b); t.elipse(56.5, 95, 6.5, 3.5, c.b); t.cada((x, y) => y > 96 && y < 99 ? 0 : undefined); t.rect(56, 96, 1, 4, oro.b); t.rect(52, 110, 9, 2, oro.b); t.encima(q => { q.linea(52, 101, 53, 107, c.l); q.px(53, 94, c.l); }); }, '#a06a2c'); },
    lamparaFlecos(L, o) { D.lamparaDe(L, o, '#8fb89a', '#e8ffd8', (t, c) => { t.rect(54, 109, 5, 3, oro.b); t.rect(56, 102, 1, 7, oro.b); t.perfil(92, 99, [[92, 52.5], [99, 50.5]], [[92, 60.5], [99, 62.5]], c.b); t.encima(q => q.hl(50, 62, 99, oro.b)); for (let x = 50; x <= 62; x += 2) t.vl(x, 100, 103 + (x & 2 ? 1 : 0), x & 2 ? oro.l : '#dceee0'); }, '#5d7d66'); },
    lamparaDiamante(L, o) { D.lamparaDe(L, o, '#f1d8a0', '#fff3c4', (t, c) => { t.poli([[56.5, 89], [64, 99], [56.5, 109], [49, 99]], oro.b); t.poli([[56.5, 91], [62, 99], [56.5, 107], [51, 99]], c.b); t.rect(52, 109, 9, 3, oro.b); t.encima(q => { q.hl(51, 62, 99, oro.s); q.linea(56, 92, 56, 106, c.l); }); }, '#a98552'); },
    lamparaBola(L, o) { D.lamparaDe(L, o, '#f6f2ea', '#fffbe6', (t, c) => { t.elipse(56.5, 101, 8, 8, c.b); t.rect(51, 109, 11, 3, '#c9cfd8'); t.sombrear(1, 1, 2, c.b, c.s); t.encima(q => { q.px(52, 97, c.l); q.px(53, 96, c.l); q.px(53, 98, c.l); }); }, '#a8a2a8'); },
    cojinesTexturizados(L) { pone(L, t => { const c = rampa('#f1e4d0'); t.rect(126, 107, 11, 10, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { for (let x = 128; x < 136; x += 2) q.vl(x, 108, 116, c.s); }); }, rampa('#f1e4d0').o); pone(L, t => { const c = rampa('#fbf8f4'); t.elipse(140, 113, 5.5, 5, c.b); for (let a = 0; a < 360; a += 40) t.px(r(140 + Math.cos(a * Math.PI / 180) * 6), r(113 + Math.sin(a * Math.PI / 180) * 5.5), c.b); t.encima(q => { q.px(138, 111, c.s); q.px(141, 114, c.s); q.px(139, 115, c.s); q.px(142, 111, c.s); }); }, rampa('#fbf8f4').o); },
    cojinesCuadros(L) { for (const [x, y, k] of [[126, 107, '#f6c3d2'], [136, 109, '#f3e2b0']]) { const c = rampa(k); pone(L, t => { t.rect(x, y, 10, 9, '#fffaf5'); t.encima(q => { for (let j = y; j < y + 9; j++) for (let i = x; i < x + 10; i++) if (((i - x) >> 1 & 1) || ((j - y) >> 1 & 1)) q.px(i, j, ((i - x) >> 1 & 1) && ((j - y) >> 1 & 1) ? c.s : c.b); }); for (let i = x - 1; i <= x + 10; i += 2) { t.px(i, y - 1, '#fffaf5'); t.px(i, y + 9, '#fffaf5'); } }, c.o); } },
    cojinesPeludos(L) { for (const [x, y, k] of [[131, 112, '#f7c6d4'], [141, 114, '#fbf8f4']]) { const c = rampa(k); pone(L, t => { t.elipse(x, y, 5.5, 5, c.b); for (let a = 0; a < 360; a += 30) t.elipse(x + Math.cos(a * Math.PI / 180) * 5.5, y + Math.sin(a * Math.PI / 180) * 5, 1.2, 1.2, c.b); t.encima(q => { for (let j = y - 3; j < y + 4; j += 2) for (let i = x - 3 + (j & 1); i < x + 4; i += 3) q.px(i, j, c.s); }); }, c.o); } },
    cojinesMonoNegro(L) { pone(L, t => { const c = rampa('#f7ecd9'); t.rect(127, 108, 10, 9, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.dibujo(129, 111, ['b...b', 'bbkbb', 'b...b'], { b: '#2e2a33', k: '#4a4650' }); }, rampa('#f7ecd9').o); pone(L, t => { const c = rampa('#3a3540'); t.rect(136, 110, 9, 8, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.dibujo(138, 112, ['b...b', 'bbkbb', 'b...b'], { b: '#fffaf5', k: '#efe0d0' }); }, rampa('#3a3540').o); },
    cobijaBorrega(L) { D.cobija(L, rampa('#f3e9dc'), (t, c) => t.encima(q => { for (let y = 117; y < 138; y += 2) for (let x = 103 + (y & 2); x < 131; x += 4) { q.px(x, y, c.s); q.px(x + 1, y, c.l); } })); },
    cobijaCerezas(L) { D.cobija(L, rampa('#fbf4ec'), (t, c) => t.encima(q => { for (let y = 119; y < 136; y += 7) for (let x = 106 + ((y / 7) & 1) * 6; x < 129; x += 11) { q.px(x, y, '#d8343f'); q.px(x + 2, y, '#d8343f'); q.px(x + 1, y - 1, '#4f8a4f'); q.px(x + 1, y - 2, '#4f8a4f'); } for (let y = 118; y < 138; y += 3) q.px(104 + (y % 5) * 5, y, c.s); })); },
    cobijaPeluda(L) { D.cobija(L, rampa('#f2e4dc'), (t, c) => { t.encima(q => { for (let y = 117; y < 138; y += 3) for (let x = 103 + (y % 6); x < 131; x += 5) { q.linea(x, y, x + 1, y + 2, c.s); q.px(x + 2, y, c.l); } }); t.cada((x, y) => y > 136 && x % 2 ? null : undefined); }); },
    edredonFlores(L) { D.cobija(L, rampa('#fbf8f4'), (t, c) => t.encima(q => { for (let y = 119; y < 137; y += 6) for (let x = 105 + ((y / 6) & 1) * 4; x < 130; x += 8) { q.px(x, y, '#f58fb0'); q.px(x - 1, y, '#f7b9cc'); q.px(x + 1, y, '#f7b9cc'); q.px(x, y - 1, '#f7b9cc'); q.px(x, y + 1, '#f7b9cc'); q.px(x + 2, y + 1, '#8fc99c'); } })); },
    edredonEsponjoso(L) { D.cobija(L, rampa('#fffdf9'), (t, c) => { t.encima(q => { q.hl(103, 130, 124, c.s); q.hl(103, 130, 131, c.s); q.vl(116, 117, 137, c.s); q.px(110, 120, c.s); q.px(123, 127, c.s); q.px(110, 134, c.s); }); t.rect(101, 118, 2, 18, c.b); }); },
    cobijaAcanalada(L) { D.cobija(L, rampa('#f7c6d4'), (t, c) => t.encima(q => { for (let x = 104; x < 131; x += 3) q.vl(x, 117, 137, c.s); for (let x = 105; x < 131; x += 3) q.vl(x, 117, 137, c.l); })); },
    mantaGruesa(L) { D.cobija(L, rampa('#8a3a4a'), (t, c) => { t.encima(q => { for (let y = 117; y < 137; y += 3) for (let x = 103 + (y & 2); x < 131; x += 5) { q.px(x, y, c.s); q.px(x + 1, y + 1, c.s); q.px(x + 2, y, c.l); } }); for (let x = 104; x < 131; x += 5) { t.vl(x, 138, 140, c.b); t.px(x, 141, c.l); } }); },
    osito(L) { pone(L, t => { const c = rampa('#b98a62'); t.elipse(114, 117, 5, 4.4, c.b); t.elipse(114, 109, 4.4, 4, c.b); t.elipse(110.5, 105.5, 1.8, 1.8, c.b); t.elipse(117.5, 105.5, 1.8, 1.8, c.b); t.elipse(109.5, 119, 2, 2, c.b); t.elipse(118.5, 119, 2, 2, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { q.elipse(114, 111, 1.8, 1.4, '#e8cfae'); q.px(112, 108, '#3a2a22'); q.px(116, 108, '#3a2a22'); q.px(114, 110, '#3a2a22'); q.elipse(114, 118, 2.4, 2, '#d9b48c'); q.dibujo(112, 113, ['b...b', '.bkb.', 'b...b'], { b: '#d8343f', k: '#a8242e' }); }); }, '#6e4a30'); },
    conejitoRosa(L) { pone(L, t => { const c = rampa('#f7c6d4'); t.elipse(114, 111, 4.4, 4, c.b); t.elipse(114, 117, 4, 3.6, c.b); t.rect(110, 101, 2, 8, c.b); t.rect(116, 101, 2, 8, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.px(112, 110, '#4a3148'); t.px(116, 110, '#4a3148'); t.px(114, 112, '#d96f93'); t.dibujo(112, 114, ['b...b', '.bkb.', 'b...b'], { b: '#fffaf5', k: '#efe0d0' }); t.encima(q => { q.vl(111, 102, 107, '#fbe3ea'); q.vl(117, 102, 107, '#fbe3ea'); }); }, rampa('#f7c6d4').o); },
    pelucheCafecito(L) { pone(L, t => { const c = rampa('#fbf4ec'); t.rect(109, 107, 11, 13, c.b); t.elipse(114.5, 107, 5.5, 2, '#8a5a40'); t.rect(108, 105, 13, 3, '#e9dcd2'); t.rect(109, 111, 11, 6, '#c08e62'); t.sombrear(1, 0, 1, c.b, c.s); t.encima(q => { q.px(112, 113, '#3a2a22'); q.px(117, 113, '#3a2a22'); q.hl(113, 116, 115, '#3a2a22'); q.px(111, 114, '#f58fb0'); q.px(118, 114, '#f58fb0'); }); t.rect(120, 110, 2, 5, c.b); t.px(122, 111, c.b); t.px(122, 113, c.b); }, '#8a6a5a'); },
    /* ---------- tanda 15b ---------- */
    cortinasTul(L) { L.sobre(U.cortinas(CORT.cortinasTul)); },
    cortinasLargas(L) { L.sobre(U.cortinas(CORT.cortinasLargas)); },
    cortinasBeige(L) { L.sobre(U.cortinas(CORT.cortinasBeige)); },
    cortinaLuces(L, o) { const n = o && o.noche; for (let x = 4; x < DW; x += 10) { const largo = 30 + ((x * 7) % 26); for (let y = 2; y < largo; y++) L.px(x, y, n ? '#3a3560' : '#d9c7d2'); for (let y = 6; y < largo; y += 7) { if (n) U.halo(L, x, y, '#fff3b0', .45); else L.rect(x, y, 2, 2, '#fff0b3'); } } for (let x = 0; x < DW; x++) L.px(x, 2, n ? '#3a3560' : '#c9a9bd'); },
    lucesFotos(L, o) { const n = o && o.noche, y0 = x => 6 + 6 * Math.sin(Math.PI * x / DW); for (let x = 0; x < DW; x++) L.px(x, r(y0(x)), n ? '#3a3560' : '#c9a9bd'); for (let x = 6; x < DW; x += 12) { const y = r(y0(x)) + 1; if (n) U.halo(L, x, y, '#fff3b0', .45); else L.rect(x, y, 2, 2, '#fff0b3'); } [[18, '#bdd5ee'], [54, '#f6c3d2'], [90, '#f3dcae'], [126, '#cbb7ee']].forEach(([x, c]) => { const y = r(y0(x)) + 2; L.px(x + 3, y, oro.b); L.rect(x, y + 1, 8, 9, '#ffffff'); L.rect(x + 1, y + 2, 6, 5, c); L.hl(x, x + 7, y + 10, '#d9c7d2'); }); },
    lucesLed(L, o) { const n = o && o.noche; for (let x = 0; x < DW; x++) L.px(x, 1, n ? '#ff6f9e' : '#f7a9c3'); if (n) for (let x = 0; x < DW; x++) for (let y = 2; y < 9; y++) { const q = L.get(x, y); if (q) L.px(x, y, mix(q, '#ff6f9e', .5 - y * .05)); } },
    cuadroAbstracto(L) { pone(L, t => { t.rect(126, 20, 21, 22, '#fbf8f4'); t.encima(q => { q.elipse(132, 28, 4, 4, '#d8bf94'); q.rect(136, 30, 8, 9, '#2e2a33'); q.linea(128, 38, 143, 23, '#9b8f86'); q.elipse(140, 25, 2, 2, '#c9a27a'); }); t.hl(126, 146, 41, '#d9d1c5'); }, '#9d8f86'); },
    cuadroGaleria(L) { for (const [x, y, w, h, k, f] of [[124, 18, 10, 13, '#f3dcae', '#2e2a33'], [137, 20, 11, 9, '#bdd5ee', oro.b], [126, 34, 8, 8, '#f6c3d2', oro.b], [137, 32, 11, 12, '#e6e0d8', '#2e2a33']]) pone(L, t => { t.rect(x, y, w, h, f); t.rect(x + 1, y + 1, w - 2, h - 2, k); t.encima(q => { q.px(x + 3, y + 3, '#ffffff'); q.hl(x + 2, x + w - 3, y + h - 3, acl(k, -.15)); }); }, '#100c12'); },
    posterModa(L) { pone(L, t => { t.rect(127, 16, 19, 26, '#2e2a33'); t.rect(128, 17, 17, 24, '#f6e6ea'); t.encima(q => { q.elipse(136.5, 23, 2.5, 3, '#e8c3a8'); q.elipse(136.5, 21, 3, 2, '#3a2a22'); q.poli([[134, 26], [139, 26], [142, 38], [131, 38]], '#d8343f'); q.hl(130, 143, 39, '#2e2a33'); q.hl(131, 141, 18, '#2e2a33'); }); }, '#100c12'); },
    fotosVintage(L) { [[97, 22, 0], [108, 25, 1], [99, 38, 2], [110, 41, 0], [97, 54, 1], [109, 56, 2]].forEach(([x, y, k]) => pone(L, t => { t.rect(x, y, 9, 11, '#f6efe2'); t.rect(x + 1, y + 1, 7, 7, ['#c9a782', '#b89a7a', '#d8c0a0'][k]); t.encima(q => { q.elipse(x + 4.5, y + 4, 1.6, 2, '#7e6450'); q.hl(x + 1, x + 7, y + 7, '#9b7e62'); }); }, '#9d8f86')); },
    notasPegadas(L) { pone(L, t => { t.rect(96, 22, 14, 18, '#fbf8f4'); t.rect(97, 23, 12, 10, '#f7b9cc'); t.encima(q => { q.hl(98, 107, 36, '#8d8090'); q.hl(98, 104, 38, '#8d8090'); q.elipse(103, 28, 3, 3, '#fffaf3'); }); t.rect(108, 44, 11, 15, '#2e2a33'); t.encima(q => { q.hl(110, 116, 48, '#fbf8f4'); q.hl(110, 114, 50, '#fbf8f4'); q.rect(110, 53, 7, 4, '#f6c3d2'); }); for (const [x, y, c] of [[112, 24, '#fbe3a6'], [98, 46, '#bdd5ee'], [100, 58, '#a8dcc0']]) { t.rect(x, y, 7, 7, c); t.hl(x + 1, x + 5, y + 3, acl(c, -.25)); t.px(x + 3, y, '#d8343f'); } }, '#8d8090'); },
    fraseDorada(L) { pone(L, t => { t.rect(14, 58, 28, 22, oro.b); t.rect(16, 60, 24, 18, '#fbf4e6'); t.encima(q => { q.hl(20, 35, 64, '#b8945a'); q.hl(22, 33, 67, '#b8945a'); q.hl(20, 35, 70, '#d8bf94'); }); t.dibujo(25, 72, ['.h.h.', 'hhhhh', '.hhh.', '..h..'], { h: oro.s }); }, '#a98552'); },
    letreroNeon(L, o) { const n = o && o.noche, c = n ? '#ffd0e0' : '#ff8fb5'; if (n) for (let y = 54; y < 86; y++) for (let x = 10; x < 46; x++) { const d = Math.hypot(x - 28, (y - 69) * 1.2); if (d < 18) { const q = L.get(x, y); if (q) L.px(x, y, mix(q, '#ff6f9e', .35 * (1 - d / 18))); } } pone(L, t => { t.dibujo(18, 63, ['..bbb...bbb..', '.b...b.b...b.', 'b.....b.....b', 'b...........b', '.b.........b.', '..b.......b..', '...b.....b...', '....b...b....', '.....b.b.....', '......b......'], { b: c }); }, n ? '#ff6f9e' : '#d8578a'); },
    plantaCanasta(L) { pone(L, t => { const m = rampa('#d8bf94'); t.perfil(122, 139, [[122, 27], [139, 29.5]], [[122, 43], [139, 40.5]], m.b); t.encima(q => { for (let y = 124; y < 139; y += 3) for (let x = 28 + (y & 2); x < 42; x += 4) { q.px(x, y, m.s); q.px(x + 1, y + 1, m.s); } q.hl(27, 42, 122, m.l); }); }, '#9d8460'); const v = rampa('#7fb88c'); for (const [x, y, a] of [[28, 108, -1], [42, 106, 1], [33, 98, -1], [39, 96, 1], [35, 110, 0]]) pone(L, t => { t.elipse(x, y, 3.4, 7, v.b); t.encima(q => q.vl(r(x), r(y - 5), r(y + 6), v.d)); t.linea(35, 121, x, y + 5, v.s); }, v.o); },
    pampas(L) { pone(L, t => { const m = rampa('#f1e6d6'); t.elipse(35, 130, 7, 9, m.b); t.rect(31, 120, 9, 3, m.b); t.sombrear(1, 0, 1, m.b, m.s); t.encima(q => { q.hl(29, 41, 128, m.s); q.hl(29, 41, 132, m.s); }); }, '#a89a88'); const p = rampa('#e6d2b0'); for (const [x, y, dx] of [[27, 86, -6], [35, 80, 0], [43, 86, 6], [31, 94, -3], [40, 92, 4]]) pone(L, t => { t.linea(35, 120, x, y + 10, '#b8a07c'); t.elipse(x, y, 3, 9, p.b); t.encima(q => { for (let j = y - 7; j < y + 8; j += 2) q.px(x + ((j & 2) ? -1 : 1), j, p.s); q.px(x, y - 7, p.l); }); }, '#a89070'); },
    plantaNegra(L) { pone(L, t => { const m = rampa('#3a3540'); t.rect(28, 120, 15, 19, m.b); t.rect(27, 118, 17, 3, m.l); t.sombrear(1, 0, 1, m.b, m.s); }, '#100c12'); const v = rampa('#5e9a6a'); for (const [x, y] of [[26, 104], [44, 102], [30, 92], [40, 90], [35, 84], [35, 108]]) pone(L, t => { t.linea(35, 118, x, y + 6, v.s); t.poli([[x, y - 8], [x + 5, y], [x, y + 7], [x - 5, y]], v.b); t.encima(q => q.vl(x, y - 6, y + 6, v.d)); }, v.o); },
    velaVaso(L, o) { pone(L, t => { t.rect(60, 104, 8, 8, '#e6eef4'); t.rect(61, 107, 6, 5, '#f7cfd8'); t.hl(60, 67, 104, '#ffffff'); t.px(61, 105, '#ffffff'); }, '#9aa8b8'); flama(L, 64, 105, o); },
    velasPilar(L, o) { pone(L, t => { const c = rampa('#f6efe2'); t.rect(59, 100, 6, 12, c.b); t.rect(66, 105, 5, 7, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.rect(48, 107, 5, 5, c.b); }, '#b3a594'); flama(L, 62, 98, o); flama(L, 68, 103, o); flama(L, 50, 105, o); },
    velasConicas(L, o) { for (const x of [60, 66]) pone(L, t => { t.rect(x - 2, 110, 5, 2, oro.b); t.rect(x, 104, 1, 6, oro.b); t.rect(x - 1, 103, 3, 1, oro.b); t.rect(x, 91 + (x & 2) * 2, 1, 12 - (x & 2) * 2, '#f6efe2'); }, '#a98552'); flama(L, 60, 90, o); flama(L, 66, 94, o); },
    farol(L, o) { pone(L, t => { t.rect(58, 96, 12, 16, '#2e2a33'); t.rect(60, 98, 8, 12, o && o.noche ? '#ffe6a8' : '#dfe9ef'); t.elipse(64, 95, 5, 2, '#2e2a33'); t.rect(63, 91, 2, 3, '#2e2a33'); t.rect(62, 103, 4, 6, '#f6efe2'); }, '#100c12'); flama(L, 64, 102, o); },
    velaBurbuja(L, o) { pone(L, t => { const c = rampa('#f7d6de'); for (const [x, y] of [[61, 108], [67, 108], [64, 104], [61, 101], [67, 101], [64, 98]]) t.elipse(x, y, 3.2, 3, c.b); t.sombrear(1, 1, 1, c.b, c.s); t.encima(q => { q.px(60, 100, c.l); q.px(63, 97, c.l); q.px(60, 107, c.l); }); }, '#c98a9a'); flama(L, 64, 94, o); },
    frascoPerfume(L) { pone(L, t => { t.poli([[110, 101], [113, 92], [119, 92], [122, 101]], '#f7c6d4'); t.rect(114, 88, 4, 4, oro.b); t.encima(q => { q.linea(113, 99, 115, 93, '#ffffff'); q.dibujo(113, 92, ['b...b', 'bbkbb', 'b...b'], { b: '#d96f93', k: '#b84f73' }); }); }, '#b98096'); },
    charolaEspejo(L) { pone(L, t => { t.rect(104, 100, 24, 3, oro.b); t.hl(105, 126, 100, '#dce9f6'); t.rect(107, 93, 4, 7, '#cbb7ee'); t.rect(108, 91, 2, 2, oro.b); t.rect(113, 91, 5, 9, '#f7b9cc'); t.rect(114, 89, 3, 2, oro.b); t.rect(120, 95, 5, 5, '#2e2a33'); t.rect(121, 93, 3, 2, oro.b); t.encima(q => { q.vl(108, 94, 98, '#ffffff'); q.vl(114, 92, 98, '#ffffff'); }); }, '#a98552'); },
    /* ---------- tanda 15c: techo (cuelga del techo de verdad: o.ar filas más abajo si hay pared de más) ---------- */
    candilCristal(L, o) { const a = (o && o.ar) | 0, n = o && o.noche; L.vl(80, 0, a + 12, oro.s); pone(L, t => { t.elipse(80, a + 22, 14, 3, oro.b); t.rect(79, a + 12, 3, 10, oro.b); for (const x of [67, 74, 86, 93]) { t.rect(x, a + 16, 1, 5, oro.b); t.rect(x - 1, a + 14, 3, 2, '#fbf8f4'); } for (let x = 68; x < 94; x += 3) { t.vl(x, a + 25, a + 28 + (x % 2) * 2, '#dce9f6'); t.px(x, a + 29 + (x % 2) * 2, '#ffffff'); } t.elipse(80, a + 30, 3, 3, '#dce9f6'); }, '#a98552'); for (const x of [67, 74, 86, 93]) { L.px(x, a + 13, n ? '#fff3b0' : '#ffb347'); if (n) U.halo(L, x, a + 12, '#fff3b0', .35); } },
    lamparaGeometrica(L, o) { const a = (o && o.ar) | 0; L.vl(80, 0, a + 12, '#6c6878'); pone(L, t => { for (const [x1, y1, x2, y2] of [[80, 12, 71, 22], [80, 12, 89, 22], [71, 22, 80, 34], [89, 22, 80, 34], [71, 22, 89, 22], [80, 12, 80, 34]]) t.linea(x1, a + y1, x2, a + y2, oro.b); t.elipse(80, a + 25, 3, 3.4, o && o.noche ? '#fff3b0' : '#fbf1dc'); }, '#a98552'); },
    lamparasVidrio(L, o) { const a = (o && o.ar) | 0; for (const [x, h] of [[66, 18], [80, 26], [94, 14]]) { L.vl(x, 0, a + h, '#6c6878'); pone(L, t => { t.rect(x - 1, a + h, 3, 2, oro.b); t.elipse(x + .5, a + h + 7, 5, 5, '#e4eef6'); t.elipse(x + .5, a + h + 8, 1.6, 2, o && o.noche ? '#fff3b0' : '#f3ead0'); t.encima(q => q.px(x - 2, a + h + 5, '#ffffff')); }, '#9aa8b8'); } },
    lamparaEsfera(L, o) { const a = (o && o.ar) | 0, c = rampa('#e6d6bf'); L.vl(80, 0, a + 8, '#6c6878'); pone(L, t => { t.elipse(80, a + 22, 13, 13, c.b); for (let k = 0; k < 360; k += 20) t.elipse(80 + Math.cos(k * Math.PI / 180) * 13, a + 22 + Math.sin(k * Math.PI / 180) * 13, 1.6, 1.6, c.b); t.sombrear(1, 1, 2, c.b, c.s); t.encima(q => { for (let y = a + 12; y < a + 34; y += 3) for (let x = 70 + (y & 2); x < 91; x += 4) q.px(x, y, c.s); if (o && o.noche) q.elipse(80, a + 24, 6, 6, '#fff3d0'); }); }, c.o); },
    lamparaRatan(L, o) { const a = (o && o.ar) | 0, c = rampa('#d8bf94'); L.vl(80, 0, a + 12, '#6c6878'); pone(L, t => { t.elipse(80, a + 26, 14, 13, c.b); t.cada((x, y) => y > a + 26 ? 0 : undefined); t.encima(q => { for (let y = a + 14; y < a + 26; y += 2) for (let x = 67 + (y & 2); x < 94; x += 4) { q.px(x, y, c.s); q.px(x + 1, y, c.l); } }); t.hl(66, 94, a + 26, c.s); t.elipse(80, a + 27, 3, 1.6, o && o.noche ? '#fff3b0' : '#f3ead0'); }, c.o); },
    lamparaDe2(L, o, col, borde, forma) { const a = (o && o.ar) | 0, c = rampa(col); L.vl(80, 0, a + 14, '#6c6878'); pone(L, t => { forma(t, c, a); t.elipse(80, a + 29, 3, 1.6, o && o.noche ? '#fff3b0' : '#f3ead0'); }, borde); },
    lamparaDomo(L, o) { D.lamparaDe2(L, o, '#d6d3d8', '#8d8a92', (t, c, a) => { t.elipse(80, a + 28, 12, 13, c.b); t.cada((x, y) => y > a + 28 ? 0 : undefined); t.hl(68, 92, a + 28, c.s); t.encima(q => { q.linea(73, a + 25, 76, a + 18, c.l); }); }); },
    lamparaConica(L, o) { D.lamparaDe2(L, o, '#2e2a33', '#100c12', (t, c, a) => { t.poli([[77, a + 14], [83, a + 14], [91, a + 28], [69, a + 28]], c.b); t.hl(69, 91, a + 28, c.l); t.encima(q => q.linea(77, a + 16, 72, a + 26, c.l)); }); },
    lamparaTambor(L, o) { D.lamparaDe2(L, o, '#4a4650', '#26222a', (t, c, a) => { t.rect(68, a + 16, 24, 12, c.b); t.hl(68, 91, a + 16, c.l); t.hl(68, 91, a + 27, c.s); t.vl(68, a + 16, a + 27, c.l); }); },
    lamparaGlobos(L, o) { const a = (o && o.ar) | 0; L.vl(80, 0, a + 12, '#2e2a33'); pone(L, t => { t.rect(78, a + 12, 5, 3, '#2e2a33'); for (const [x, y] of [[66, 20], [72, 28], [80, 31], [88, 28], [94, 20], [80, 22]]) { t.linea(80, a + 14, x, a + y - 3, '#2e2a33'); t.elipse(x, a + y, 3.2, 3.2, o && o.noche ? '#fffbe6' : '#fbf8f4'); } }, '#26222a'); },
    techoNube(L, o) { const a = (o && o.ar) | 0, n = o && o.noche; pone(L, t => { const c = rampa('#fbf8f4'); for (const [x, rx, ry] of [[58, 12, 7], [72, 14, 9], [88, 15, 10], [103, 12, 7]]) t.elipse(x, a + 4, rx, ry, c.b); t.cada((x, y) => y < a ? 0 : undefined); t.sombrear(0, 1, 1, c.b, c.s); }, '#c9bfc8'); for (const [x, y] of [[52, 16], [64, 20], [78, 22], [94, 19], [108, 15], [70, 13], [90, 12]]) { L.vl(x, a + 8, a + y - 1, '#d9c7d2'); if (n) U.halo(L, x, a + y, '#fff3b0', .4); else { L.px(x, a + y, '#ffe9a3'); L.px(x - 1, a + y, '#fbd88a'); L.px(x + 1, a + y, '#fbd88a'); L.px(x, a + y - 1, '#fbd88a'); L.px(x, a + y + 1, '#fbd88a'); } } },
    /* piso de la sala (rincón de enfrente a la derecha) */
    lamparaPie(L, o) { pone(L, t => { const c = o && o.noche ? rampa('#fff6cf') : rampa('#f3e6d2'); t.perfil(118, 134, [[118, 134], [134, 130]], [[118, 147], [134, 151]], c.b); t.encima(q => q.hl(130, 151, 134, c.s)); t.rect(140, 134, 1, 42, '#2e2a33'); t.elipse(140.5, 177, 6, 1.6, '#2e2a33'); }, '#8d7e70'); },
    lamparaPapel(L, o) { pone(L, t => { const c = o && o.noche ? rampa('#fff6d8') : rampa('#fbf8f4'); t.rect(134, 118, 13, 56, c.b); t.encima(q => { for (let y = 122; y < 174; y += 6) q.hl(134, 146, y, c.s); q.vl(140, 118, 173, c.s); }); t.rect(135, 174, 2, 4, '#c49a6c'); t.rect(144, 174, 2, 4, '#c49a6c'); }, '#b3a594'); },
    lamparaPieGlobo(L, o) { pone(L, t => { t.elipse(140, 124, 7, 7, o && o.noche ? '#fffbe6' : '#eef2f6'); t.rect(139, 131, 2, 45, '#c9cfd8'); t.elipse(140, 177, 6, 1.6, '#c9cfd8'); t.encima(q => { q.px(137, 121, '#ffffff'); q.px(138, 120, '#ffffff'); }); }, '#8d98a8'); },
    arbolNavidad(L, o) { const v = rampa('#4f8a5a'), n = o && o.noche; pone(L, t => { for (const [y, w] of [[118, 6], [130, 10], [144, 14], [158, 17]]) t.poli([[140, y - 10], [140 + w, y + 6], [140 - w, y + 6]], v.b); t.rect(137, 164, 6, 6, '#8a6248'); t.rect(132, 170, 16, 8, '#c9a27a'); t.encima(q => { for (const [x, y, k] of [[136, 124, 0], [144, 132, 1], [133, 140, 0], [146, 148, 1], [138, 152, 0], [130, 158, 1], [150, 160, 0], [141, 140, 1]]) q.elipse(x, y, 1.4, 1.4, k ? oro.b : '#c8324c'); q.dibujo(137, 104, ['..b..', 'bbbbb', '.bbb.', '.b.b.'], { b: oro.l }); }); }, v.o); for (const [x, y] of [[140, 114], [135, 130], [146, 136], [132, 150], [148, 154], [139, 146], [144, 126]]) { if (n) U.halo(L, x, y, '#fff3b0', .45); else L.px(x, y, '#fff0b3'); } },
    canastaRegalo(L) { pone(L, t => { const m = rampa('#d8bf94'); t.rect(127, 162, 26, 16, m.b); t.encima(q => { for (let y = 164; y < 178; y += 3) for (let x = 128 + (y & 2); x < 152; x += 4) { q.px(x, y, m.s); q.px(x + 1, y + 1, m.s); } }); t.linea(128, 162, 140, 148, m.s); t.linea(152, 162, 140, 148, m.s); t.rect(130, 156, 6, 6, '#f7b9cc'); t.rect(137, 154, 5, 8, '#fbf8f4'); t.rect(143, 157, 7, 5, '#cbb7ee'); t.hl(127, 152, 168, '#f58fb0'); t.dibujo(136, 165, ['b...b', 'bbkbb', 'b...b'], { b: '#f58fb0', k: '#d96f93' }); }, '#9d8460'); },
    /* pared de la sala (arriba a la izquierda) */
    relojPared(L) { pone(L, t => { t.elipse(26, 52, 10, 10, '#8d8a92'); t.elipse(26, 52, 8, 8, '#fbf8f4'); t.encima(q => { for (const [x, y] of [[26, 45], [33, 52], [26, 59], [19, 52]]) q.px(x, y, '#4a4650'); q.linea(26, 52, 26, 47, '#2e2a33'); q.linea(26, 52, 30, 54, '#2e2a33'); q.px(26, 52, '#d8343f'); }); }, '#4a4650'); },
    monosPared(L) { for (const [x, k] of [[12, '#8a3a4a'], [26, '#f7b9cc'], [40, '#8a3a4a']]) pone(L, t => { t.dibujo(x - 5, 44, ['bb...bb', 'bbbkbbb', 'bb.k.bb', '..b.b..', '.b...b.', 'b.....b'], { b: k, k: acl(k, -.2) }); t.vl(x, 36, 44, '#d9c7d2'); }, acl(k, -.35)); },
    coronaNavidad(L) { const v = rampa('#4f8a5a'); pone(L, t => { for (let k = 0; k < 360; k += 20) t.elipse(26 + Math.cos(k * Math.PI / 180) * 9, 52 + Math.sin(k * Math.PI / 180) * 9, 3.4, 3.4, v.b); t.encima(q => { for (let k = 10; k < 360; k += 40) q.px(r(26 + Math.cos(k * Math.PI / 180) * 9), r(52 + Math.sin(k * Math.PI / 180) * 9), '#c8324c'); for (let k = 30; k < 360; k += 60) q.px(r(26 + Math.cos(k * Math.PI / 180) * 10), r(52 + Math.sin(k * Math.PI / 180) * 10), oro.l); }); t.dibujo(21, 59, ['bb.bb.bb', '.bbbbbb.', '..b..b..', '.b....b.'].map(s => s), { b: '#c8324c' }); t.vl(26, 36, 42, '#c8324c'); }, v.o); },
    guirnaldaRosas(L) { const y0 = x => 36 + 7 * Math.sin(Math.PI * (x - 6) / 40); for (let x = 6; x <= 46; x++) L.px(x, r(y0(x)), '#6aa884'); for (let x = 6; x <= 46; x += 5) pone(L, t => { const c = rampa(x % 10 ? '#f58fb0' : '#fbd3df'), y = r(y0(x)); t.elipse(x, y, 2.4, 2.2, c.b); t.px(x, y, c.s); t.px(x + 2, y + 2, '#6aa884'); }, '#b84f73'); },
    /* sobre la mesa de centro (la base en y 149, a la izquierda de la mesa) */
    librosApilados(L) { for (const [y, w, k] of [[146, 14, '#fbf8f4'], [143, 12, '#2e2a33'], [140, 13, '#f6c3d2']]) pone(L, t => { t.rect(64, y, w, 3, k); t.hl(65, 63 + w, y + 1, acl(k, k === '#2e2a33' ? .3 : -.12)); }, '#5a4a50'); },
    revista(L) { pone(L, t => { t.poli([[62, 148], [70, 146], [78, 148], [70, 150]], '#fbf8f4'); t.encima(q => { q.vl(70, 146, 149, '#d9d1d6'); q.px(65, 147, '#f58fb0'); q.px(66, 148, '#f58fb0'); q.px(73, 147, '#2e2a33'); q.px(75, 148, '#2e2a33'); }); }, '#8d8090'); },
    floreroRosas(L) { pone(L, t => { t.rect(66, 140, 7, 9, '#e4eef6'); t.encima(q => q.px(67, 142, '#ffffff')); }, '#9aa8b8'); for (const [x, y, k] of [[66, 135, '#f58fb0'], [71, 134, '#fbd3df'], [69, 131, '#f58fb0'], [64, 132, '#fbd3df'], [74, 137, '#f58fb0']]) pone(L, t => { t.linea(69, 140, x, y + 2, '#6aa884'); t.elipse(x, y, 2.2, 2, k); t.px(x, y, acl(k, -.25)); }, '#b84f73'); },
    bowlDecorativo(L) { pone(L, t => { t.elipse(70, 144, 8, 5, '#2e2a33'); t.cada((x, y) => y < 144 ? 0 : undefined); t.hl(62, 78, 144, oro.b); t.elipse(67, 143, 2, 1.4, oro.l); t.elipse(72, 143, 2, 1.4, '#f6c3d2'); t.rect(68, 148, 4, 1, '#2e2a33'); }, '#100c12'); },
    tocadiscos(L) { pone(L, t => { const c = rampa('#f3e6d2'); t.rect(60, 142, 20, 7, c.b); t.hl(60, 79, 142, c.l); t.rect(60, 135, 20, 7, '#c49a6c'); t.elipse(68, 140, 5, 1.6, '#2e2a33'); t.px(68, 140, '#d8343f'); t.linea(76, 136, 72, 140, '#c9cfd8'); t.rect(68, 145, 4, 1, oro.b); }, '#8d7e70'); },
    cajaChocolates(L) { pone(L, t => { t.rect(62, 143, 16, 6, oro.b); t.rect(63, 141, 14, 2, '#f7b9cc'); t.encima(q => { for (let x = 64; x < 77; x += 3) q.elipse(x + .5, 142, 1.2, 1, '#6e4a30'); q.hl(62, 77, 146, oro.s); }); t.dibujo(67, 143, ['b...b', 'bbkbb', 'b...b'], { b: '#f58fb0', k: '#d96f93' }); }, '#a98552'); },
    /* sobre la mesa del comedor (la base en y 116, a la izquierda) */
    floreroFlores(L) { pone(L, t => { t.rect(64, 108, 7, 8, '#fbf8f4'); t.sombrear(1, 0, 1, '#fbf8f4', '#e6dcd2'); }, '#b3a594'); for (const [x, y, k] of [[63, 103, '#f58fb0'], [68, 101, '#fbe3a6'], [72, 104, '#cbb7ee'], [66, 98, '#f7c4a8'], [70, 97, '#fbf8f4']]) pone(L, t => { t.linea(67, 108, x, y + 2, '#6aa884'); t.elipse(x, y, 2, 2, k); t.px(x, y, acl(k, -.25)); }, '#a07a8a'); },
    floreroTulipanes(L) { pone(L, t => { t.rect(64, 107, 7, 9, '#e4eef6'); t.vl(65, 108, 114, '#ffffff'); }, '#9aa8b8'); for (const [x, y, k] of [[62, 100, '#f7a9a0'], [67, 97, '#f58fb0'], [72, 100, '#f7a9a0'], [65, 103, '#fbd3df']]) pone(L, t => { t.linea(67, 108, x, y + 3, '#6aa884'); t.rect(x - 1, y - 1, 3, 4, k); t.px(x - 1, y - 2, k); t.px(x + 1, y - 2, k); }, '#b86a70'); },
    copasVino(L) { for (const [x, k] of [[63, '#8a2a3a'], [70, '#e4eef6']]) pone(L, t => { t.elipse(x, 104, 2.6, 3, '#e4eef6'); t.cada((xx, y) => y < 102 ? 0 : undefined); t.rect(x - 2, 104, 5, 2, k); t.vl(x, 107, 114, '#e4eef6'); t.hl(x - 2, x + 2, 115, '#e4eef6'); }, '#9aa8b8'); },
    platoPostre(L) { pone(L, t => { t.elipse(67, 110, 7, 1.6, '#fbf8f4'); t.rect(66, 111, 2, 4, '#fbf8f4'); t.elipse(67, 115, 4, 1, '#fbf8f4'); t.elipse(64, 108, 2.6, 2, '#e6b073'); t.elipse(70, 108, 2.6, 2, '#d99a5a'); t.elipse(67, 106, 2.6, 2, '#e6b073'); t.encima(q => { q.px(64, 107, oro.l); q.px(70, 107, '#fbf8f4'); q.px(67, 105, oro.l); }); }, '#b3a594'); },
    tazaTetera(L) { pone(L, t => { const c = rampa('#fbf8f4'); t.elipse(63, 111, 5, 4.4, c.b); t.rect(61, 105, 4, 2, c.b); t.px(63, 104, oro.b); t.linea(58, 110, 56, 107, c.b); t.rect(68, 110, 2, 3, c.b); t.sombrear(1, 0, 1, c.b, c.s); t.rect(70, 112, 5, 4, c.b); t.hl(69, 76, 115, c.s); t.px(75, 113, c.b); t.encima(q => { q.px(61, 110, '#f58fb0'); q.px(64, 112, '#f58fb0'); q.px(62, 113, '#8fc99c'); }); }, '#b3a594'); },
    ramoEnvuelto(L) { pone(L, t => { t.poli([[58, 114], [66, 108], [76, 113], [70, 116]], '#f3e6d2'); t.encima(q => q.linea(60, 114, 72, 112, '#e6d6bf')); for (const [x, y, k] of [[56, 111, '#f58fb0'], [58, 108, '#fbd3df'], [61, 110, '#f58fb0'], [59, 113, '#fbf8f4']]) t.elipse(x, y, 2, 1.8, k); t.dibujo(65, 110, ['b..b', '.kk.', 'b..b'], { b: '#d96f93', k: '#b84f73' }); t.rect(72, 110, 4, 3, '#fbf8f4'); }, '#9d8a8a'); },
    mesaCentroBasica(L) { pone(L, t => { const c = rampa('#fffaf5'); t.elipse(78, 150, 20, 3, c.b); t.rect(62, 151, 3, 16, c.s); t.rect(91, 151, 3, 16, c.s); t.hl(60, 96, 150, c.l); }, MALVA); },
    /* ---------- tanda 15d: sobre el escritorio (a la izquierda de la laptop, base en y 110) ---------- */
    calendarioEscritorio(L) { pone(L, t => { t.poli([[5, 110], [8, 101], [14, 101], [14, 110]], '#c49a6c'); t.rect(8, 101, 6, 8, '#fbf8f4'); t.encima(q => { q.hl(8, 13, 101, '#d8343f'); q.hl(8, 13, 102, '#d8343f'); q.rect(10, 104, 2, 3, '#4a4650'); }); }, '#7e6450'); },
    lamparaEscritorio(L, o) { pone(L, t => { t.elipse(9, 109, 4, 1.4, oro.b); t.linea(9, 108, 6, 98, oro.b); t.linea(6, 98, 13, 95, oro.b); t.poli([[11, 93], [16, 95], [15, 99], [12, 98]], oro.s); t.px(14, 99, o && o.noche ? '#fff3b0' : '#fbe9c8'); }, '#a98552'); },
    libretaAgenda(L) { pone(L, t => { t.rect(5, 106, 11, 4, '#f7b9cc'); t.rect(6, 103, 9, 3, '#fbf8f4'); t.encima(q => { q.vl(10, 106, 109, '#d96f93'); q.px(6, 104, '#d96f93'); }); }, '#b98096'); },
    tazaEstampada(L) { pone(L, t => { t.rect(7, 102, 7, 8, '#fbf8f4'); t.rect(14, 104, 2, 4, '#fbf8f4'); t.dibujo(8, 104, ['b.b', 'bbb', '.b.'], { b: '#f58fb0' }); }, '#b3a594'); },
    termoPopote(L) { pone(L, t => { t.poli([[6, 98], [13, 98], [12, 110], [7, 110]], '#f7c6d4'); t.rect(5, 96, 9, 2, '#fbf8f4'); t.linea(10, 96, 12, 90, '#fbf8f4'); t.rect(13, 100, 2, 6, '#f7c6d4'); t.encima(q => { for (let y = 99; y < 110; y += 3) q.hl(7, 11, y, '#fbe3ea'); }); }, '#b98096'); },
    vasoCafe(L) { pone(L, t => { t.poli([[6, 99], [13, 99], [12, 110], [7, 110]], '#fbf8f4'); t.rect(5, 97, 9, 2, '#c49a6c'); t.rect(7, 102, 6, 4, '#c49a6c'); t.px(9, 96, '#c49a6c'); }, '#8d7e70'); },
    tabletSoporte(L, o) { pone(L, t => { t.poli([[5, 96], [14, 94], [15, 108], [6, 108]], '#4a4650'); t.poli([[6, 97], [13, 95], [14, 107], [7, 107]], o && o.noche ? '#cfe0ff' : '#e4d6ee'); t.rect(6, 108, 9, 2, '#c9cfd8'); }, '#26222a'); },
    estucheAudifonos(L) { pone(L, t => { t.elipse(10, 107, 4, 3, '#fbf8f4'); t.hl(6, 13, 106, '#e6dcd2'); t.px(10, 108, '#c9cfd8'); }, '#a8a2a8'); },
    /* barra de la cocina (a la izquierda de la estufita, base en y 102) */
    cafeteraItaliana(L) { pone(L, t => { const c = rampa('#c9cfd8'); t.poli([[98, 102], [100, 96], [106, 96], [108, 102]], c.b); t.poli([[99, 96], [100, 90], [106, 90], [107, 96]], c.b); t.rect(101, 88, 4, 2, '#2e2a33'); t.linea(107, 92, 110, 96, '#2e2a33'); t.hl(99, 107, 96, c.s); t.encima(q => q.vl(101, 91, 101, c.l)); }, '#8d98a8'); },
    cafeteraCapsulas(L) { pone(L, t => { t.rect(97, 86, 12, 16, '#2e2a33'); t.rect(99, 93, 8, 5, '#151118'); t.rect(100, 96, 5, 5, '#fbf8f4'); t.rect(99, 88, 8, 2, '#c9cfd8'); t.px(107, 89, '#8fc99c'); }, '#100c12'); },
    hervidor(L) { pone(L, t => { const c = rampa('#2e2a33'); t.poli([[99, 92], [106, 92], [108, 102], [97, 102]], c.b); t.rect(97, 101, 12, 1, '#4a4650'); t.linea(106, 93, 109, 96, c.b); t.linea(109, 96, 108, 100, c.b); t.rect(101, 90, 3, 2, c.b); t.encima(q => q.vl(100, 94, 100, c.l)); }, '#100c12'); },
    charolasGalletas(L) { pone(L, t => { t.rect(96, 100, 14, 2, '#4a4650'); for (const [x, y] of [[98, 98], [102, 98], [106, 98], [100, 96], [104, 96]]) { t.elipse(x, y, 1.8, 1.4, '#c98a52'); t.px(x, y, '#6e4a30'); } }, '#26222a'); },
    tazaLatte(L) { pone(L, t => { t.elipse(102, 101, 6, 1.4, '#fbf8f4'); t.rect(98, 95, 8, 5, '#fbf8f4'); t.elipse(102, 95, 4, 1.2, '#c49a6c'); t.rect(106, 96, 2, 3, '#fbf8f4'); t.encima(q => { q.px(101, 95, '#fbf8f4'); q.px(103, 95, '#fbf8f4'); q.px(102, 96, '#fbf8f4'); }); }, '#b3a594'); },
    vasoVidrio(L) { pone(L, t => { t.rect(99, 93, 7, 9, '#e4eef6'); t.rect(98, 91, 9, 2, '#c9a27a'); t.linea(104, 91, 105, 86, '#fbf8f4'); t.encima(q => { q.vl(100, 94, 101, '#ffffff'); q.px(103, 96, '#f58fb0'); q.px(102, 99, '#8fc99c'); }); }, '#9aa8b8'); },
    /* junto al lavabo (a la derecha de la tarja, base en y 104) */
    skincare(L) { for (const [x, w, h, k] of [[110, 3, 7, '#f7c6d4'], [114, 2, 9, '#fbf8f4'], [117, 3, 5, '#e6d6bf']]) pone(L, t => { t.rect(x, 104 - h, w, h, k); t.rect(x, 104 - h - 1, w, 1, oro.b); }, '#a8968a'); },
    rodilloGuaSha(L) { pone(L, t => { t.elipse(112, 102, 2.4, 1.4, '#b8dcc4'); t.linea(114, 102, 118, 100, oro.b); t.elipse(118.5, 99.5, 1.2, 1.4, '#b8dcc4'); t.poli([[110, 104], [114, 103], [117, 104], [113, 105]], '#f7c6d4'); }, '#6e9a80'); },
    brochasVaso(L) { pone(L, t => { t.rect(111, 98, 6, 6, '#eae6e2'); t.encima(q => q.linea(112, 99, 115, 102, '#c9c3c8')); t.rect(111, 97, 6, 1, oro.b); for (const [x, k] of [[112, '#2e2a33'], [114, '#f7c6d4'], [116, '#c49a6c']]) { t.linea(x, 97, x - 1 + (x & 2), 91, oro.b); t.elipse(x - 1 + (x & 2), 90, 1.2, 1.6, k); } }, '#8d8090'); },
    cajaPanuelos(L) { pone(L, t => { t.rect(109, 99, 10, 5, '#f3e9dc'); t.encima(q => { for (let x = 110; x < 119; x += 2) q.px(x, 101 + (x & 2) / 2, '#e2d6c6'); }); t.poli([[112, 99], [114, 95], [116, 99]], '#ffffff'); }, '#b3a594'); },
    orquidea(L) { pone(L, t => { t.rect(111, 99, 7, 5, '#fbf8f4'); t.linea(114, 99, 116, 88, '#6aa884'); t.elipse(111, 98, 2.4, 1.2, '#5e9a6a'); t.elipse(117, 98, 2.4, 1.2, '#5e9a6a'); for (const [x, y] of [[116, 88], [118, 91], [114, 92]]) { t.elipse(x, y, 1.8, 1.6, '#fbf0f6'); t.px(x, y, '#d96f93'); } }, '#a8968a'); },
    esponjaBano(L) { pone(L, t => { const c = rampa('#f7c6d4'); t.elipse(114, 100, 4.4, 4, c.b); t.encima(q => { for (const [x, y] of [[112, 98], [115, 99], [113, 102], [116, 101]]) q.px(x, y, c.s); }); t.linea(114, 96, 117, 93, '#fbf8f4'); }, '#b98096'); },
    platitoJoyero(L) { pone(L, t => { for (let k = 0; k < 360; k += 60) t.elipse(114 + Math.cos(k * Math.PI / 180) * 3, 103 + Math.sin(k * Math.PI / 180) * .8, 2, 1.2, '#fbd3df'); t.elipse(114, 103, 2, .8, '#f7b9cc'); t.px(113, 102, oro.l); t.px(115, 102, '#ffffff'); }, '#b98096'); },
    /* piso del baño (al frente, a la izquierda del tapete) */
    bascula(L) { pone(L, t => { t.rect(132, 176, 18, 4, '#fbf8f4'); t.poli([[132, 176], [150, 176], [148, 172], [134, 172]], '#f3eef2'); t.rect(138, 173, 6, 2, '#4a4650'); t.px(140, 173, '#8fc99c'); }, '#a8a2a8'); },
    cestoRopa(L) { pone(L, t => { const m = rampa('#d8bf94'); t.perfil(152, 182, [[152, 130], [182, 133]], [[152, 154], [182, 151]], m.b); t.encima(q => { for (let y = 155; y < 182; y += 3) for (let x = 132 + (y & 2); x < 152; x += 4) { q.px(x, y, m.s); q.px(x + 1, y + 1, m.s); } q.hl(130, 154, 152, m.l); }); t.rect(134, 148, 8, 4, '#f6c3d2'); t.rect(142, 149, 7, 3, '#fbf8f4'); }, '#9d8460'); },
    toallasDobladas(L) { for (const [y, k] of [[176, '#fbf8f4'], [171, '#f7c6d4'], [166, '#fbf8f4'], [161, '#bdd5ee']]) pone(L, t => { const c = rampa(k); t.rect(132, y, 22, 5, c.b); t.hl(132, 153, y + 4, c.s); t.vl(153, y, y + 4, c.s); t.encima(q => q.hl(134, 151, y + 2, c.l)); }, '#a8a2a8'); },
    /* sobre la banca del vestidor (base en y 126) */
    joyeroTerciopelo(L) { pone(L, t => { const c = rampa('#f4a9bf'); t.elipse(92, 123, 6, 3, c.b); t.rect(86, 120, 13, 4, c.b); t.elipse(92, 120, 6, 2, c.l); t.px(92, 119, oro.b); t.hl(86, 98, 122, oro.s); }, '#b8657f'); },
    cepilloPelo(L) { pone(L, t => { t.elipse(90, 124, 4, 2, '#f7b9cc'); t.rect(94, 124, 8, 2, '#f7b9cc'); t.encima(q => { for (let x = 87; x < 94; x += 2) q.px(x, 123, '#fbf8f4'); }); }, '#b98096'); },
    espejoMano(L) { pone(L, t => { t.elipse(91, 122, 4.4, 4, oro.b); t.elipse(91, 122, 3, 2.6, '#dce9f6'); t.rect(95, 124, 7, 2, oro.b); t.encima(q => q.px(90, 121, '#ffffff')); }, '#a98552'); },
    paletaSombras(L) { pone(L, t => { t.rect(85, 122, 16, 4, '#2e2a33'); t.encima(q => { ['#f7c6d4', '#e6b8a2', '#c98a6a', '#8a5a4a', '#e9bd62', '#cbb7ee'].forEach((k, i) => q.rect(86 + i * 2.5, 123, 2, 2, k)); }); }, '#100c12'); },
    espejoBolsillo(L) { pone(L, t => { t.elipse(92, 124, 3.4, 2, '#e9dcd2'); t.elipse(92, 121, 3.4, 2.4, '#c9cfd8'); t.elipse(92, 121, 2.2, 1.4, '#dce9f6'); }, '#8d98a8'); },
    /* piso del vestidor (al frente a la derecha) */
    maletaRigida(L) { pone(L, t => { const c = rampa('#cbb7ee'); t.rect(132, 148, 20, 30, c.b); t.rect(140, 142, 4, 6, '#4a4650'); t.hl(138, 145, 141, '#4a4650'); t.encima(q => { for (let x = 135; x < 151; x += 4) q.vl(x, 150, 176, c.s); q.hl(132, 151, 162, c.d); }); t.rect(134, 178, 3, 3, '#4a4650'); t.rect(147, 178, 3, 3, '#4a4650'); }, '#8a7aa8'); },
    patinesHielo(L) { for (const x of [124, 140]) pone(L, t => { const c = rampa('#fbf8f4'); t.rect(x, 162, 7, 12, c.b); t.rect(x, 172, 12, 4, c.b); t.hl(x - 1, x + 13, 179, '#c9cfd8'); t.vl(x + 2, 176, 178, '#c9cfd8'); t.vl(x + 10, 176, 178, '#c9cfd8'); t.encima(q => { for (let y = 164; y < 172; y += 2) q.hl(x + 2, x + 5, y, '#c49a6c'); }); }, '#a8a2a8'); },
    cestoPlegable(L) { pone(L, t => { const c = rampa('#fbf8f4'); t.rect(128, 154, 24, 26, c.b); t.rect(127, 152, 26, 3, '#c49a6c'); t.encima(q => { q.linea(129, 156, 151, 178, c.s); q.linea(151, 156, 129, 178, c.s); }); t.rect(132, 148, 8, 5, '#bdd5ee'); }, '#a8a2a8'); },
    /* ---------- tanda 15e: sobre la mesa de centro (base 149) ---------- */
    libroAbierto(L) { pone(L, t => { t.poli([[62, 148], [70, 145], [78, 148], [70, 150]], '#fbf4e6'); t.encima(q => { q.vl(70, 145, 149, '#d9c7b0'); for (let i = 0; i < 3; i++) { q.hl(64, 68, 147 - i * .1 + i, '#c9b9a0'); q.hl(72, 76, 147 + i, '#c9b9a0'); } }); t.hl(62, 78, 149, '#c49a6c'); }, '#9d8a70'); },
    vinilos(L) { pone(L, t => { t.rect(62, 136, 12, 13, '#2e2a33'); t.elipse(68, 142, 4, 4, '#151118'); t.elipse(68, 142, 1.4, 1.4, '#f58fb0'); t.rect(70, 140, 9, 9, '#f6c3d2'); t.rect(72, 142, 5, 5, '#fbf8f4'); t.rect(64, 146, 9, 3, '#bdd5ee'); }, '#100c12'); },
    fotoMesa(L) { pone(L, t => { t.rect(64, 137, 11, 12, oro.b); t.rect(66, 139, 7, 8, '#bdd5ee'); t.encima(q => { q.elipse(69.5, 142, 1.6, 1.6, '#e8c3a8'); q.hl(66, 72, 146, '#8fc99c'); }); }, '#a98552'); },
    espejoMesa(L) { pone(L, t => { t.elipse(70, 139, 6, 6, oro.b); t.elipse(70, 139, 4.4, 4.4, '#dce9f6'); t.rect(69, 145, 2, 3, oro.b); t.hl(65, 75, 148, oro.b); t.encima(q => { q.px(68, 137, '#ffffff'); q.px(69, 136, '#ffffff'); }); }, '#a98552'); },
    floresSecas(L) { pone(L, t => { t.rect(66, 141, 7, 8, '#e6d6bf'); t.sombrear(1, 0, 1, '#e6d6bf', '#c9b59a'); }, '#9d8a70'); for (const [x, y] of [[64, 131], [68, 128], [73, 130], [66, 135], [71, 134]]) pone(L, t => { t.linea(69, 141, x, y + 3, '#b8a07c'); t.elipse(x, y, 1.6, 3, '#e8d6b8'); }, '#a89070'); },
    floreroRamas(L) { pone(L, t => { t.rect(66, 141, 7, 8, '#fbf8f4'); }, '#b3a594'); pone(L, t => { t.linea(69, 141, 62, 124, '#6e4a30'); t.linea(69, 141, 76, 122, '#6e4a30'); t.linea(66, 132, 70, 126, '#6e4a30'); for (const [x, y] of [[62, 124], [64, 128], [76, 122], [74, 127], [70, 126], [67, 131], [72, 131]]) { t.elipse(x, y, 1.6, 1.4, '#f7c6d4'); t.px(x, y, '#fbe3ea'); } }, '#b98096'); },
    jarronAcanalado(L) { pone(L, t => { const c = rampa('#f3e9dc'); t.elipse(70, 142, 6, 6, c.b); t.rect(68, 134, 4, 3, c.b); t.encima(q => { for (let x = 65; x < 76; x += 2) q.vl(x, 137, 147, c.s); }); t.sombrear(1, 0, 1, c.b, c.s); }, '#a89a88'); },
    floresNube(L) { pone(L, t => { t.rect(67, 142, 6, 7, '#e4eef6'); }, '#9aa8b8'); pone(L, t => { for (const [x, y] of [[63, 133], [67, 130], [71, 129], [75, 132], [65, 137], [73, 136], [69, 134]]) { t.linea(70, 142, x, y + 1, '#8fb89a'); t.elipse(x, y, 2.4, 2, '#fbfbfd'); } t.encima(q => { for (const [x, y] of [[62, 132], [66, 129], [72, 128], [76, 131], [69, 133]]) q.px(x, y, '#e9e6ee'); }); }, '#b3b0bc'); },
    /* sobre la mesa del comedor (base 116) */
    copasChampana(L) { for (const x of [63, 70]) pone(L, t => { t.rect(x - 1, 101, 3, 6, '#fbe9b0'); t.vl(x - 1, 101, 106, '#e4eef6'); t.vl(x + 1, 101, 106, '#e4eef6'); t.vl(x, 107, 114, '#e4eef6'); t.hl(x - 2, x + 2, 115, '#e4eef6'); t.px(x, 103, '#ffffff'); }, '#9aa8b8'); },
    candelabroCristal(L, o) { pone(L, t => { t.rect(66, 104, 2, 11, oro.b); t.hl(63, 70, 115, oro.b); t.linea(67, 106, 61, 101, oro.b); t.linea(67, 106, 73, 101, oro.b); for (const x of [61, 67, 73]) { t.rect(x - 1, 98, 3, 3, '#fbf8f4'); t.px(x, 103, '#dce9f6'); t.px(x, 104, '#ffffff'); } t.rect(66, 95, 3, 6, '#fbf8f4'); }, '#a98552'); for (const [x, y] of [[61, 97], [67, 94], [73, 97]]) flama(L, x, y, o); },
    lirios(L) { pone(L, t => { t.rect(64, 107, 7, 9, '#e4eef6'); }, '#9aa8b8'); pone(L, t => { for (const [x, y] of [[61, 97], [67, 94], [73, 98]]) { t.linea(67, 107, x, y + 3, '#6aa884'); t.poli([[x - 3, y], [x, y - 3], [x + 3, y], [x, y + 3]], '#fbf8f4'); t.px(x, y, '#e9bd62'); } }, '#b3a594'); },
    hortensias(L) { pone(L, t => { t.rect(64, 108, 7, 8, '#fbf8f4'); }, '#b3a594'); pone(L, t => { for (const [x, y, k] of [[63, 102, '#9fb9e6'], [69, 101, '#bdd5ee'], [66, 98, '#9fb9e6'], [72, 104, '#fbfbfd']]) { t.elipse(x, y, 3.4, 3, k); t.encima(q => { q.px(x - 1, y - 1, '#ffffff'); q.px(x + 1, y, acl(k, -.2)); }); } }, '#6f86b8'); },
    rosaNegra(L) { pone(L, t => { t.linea(62, 115, 72, 111, '#4f6a4f'); t.elipse(73, 110, 3, 2.6, '#2e2a33'); t.px(73, 110, '#4a4650'); t.px(72, 109, '#4a4650'); t.elipse(67, 112, 1.6, 1, '#4f6a4f'); }, '#100c12'); },
    petalosRosa(L) { pone(L, t => { for (const [x, y] of [[58, 115], [62, 114], [66, 115], [70, 114], [74, 115], [64, 113], [72, 113]]) { t.elipse(x, y, 1.6, 1, '#f58fb0'); } }, '#b84f73'); },
    canastaFlores(L) { pone(L, t => { const m = rampa('#d8bf94'); t.rect(60, 108, 15, 8, m.b); t.encima(q => { for (let x = 61; x < 75; x += 3) q.vl(x, 109, 115, m.s); }); t.linea(60, 108, 67, 100, m.s); t.linea(74, 108, 67, 100, m.s); t.elipse(62, 107, 2, 1.8, '#fbf8f4'); t.px(62, 107, acl('#fbf8f4', -.25)); t.elipse(66, 106, 2, 1.8, '#f58fb0'); t.px(66, 106, acl('#f58fb0', -.25)); t.elipse(70, 107, 2, 1.8, '#fbe3a6'); t.px(70, 107, acl('#fbe3a6', -.25)); t.elipse(73, 106, 2, 1.8, '#fbf8f4'); t.px(73, 106, acl('#fbf8f4', -.25)); }, '#9d8460'); },
    decoNavidadCocina(L) { pone(L, t => { t.rect(64, 108, 7, 8, '#fbf8f4'); t.hl(64, 70, 111, '#c8324c'); }, '#b3a594'); pone(L, t => { for (const [x, y] of [[62, 101], [68, 99], [73, 102], [66, 104]]) { t.poli([[x - 3, y], [x, y - 3], [x + 3, y], [x, y + 3]], '#c8324c'); t.px(x, y, '#e9bd62'); } t.px(70, 104, '#4f8a5a'); t.px(64, 105, '#4f8a5a'); }, '#7a1a2a'); },
    /* pared de la sala (arriba a la izquierda) */
    calcetasNavidad(L) { L.hl(6, 46, 36, '#c9a27a'); for (const [x, k] of [[10, '#c8324c'], [24, '#fbf8f4'], [38, '#c8324c']]) pone(L, t => { t.vl(x + 2, 36, 40, '#c9a27a'); t.rect(x, 40, 6, 12, k); t.rect(x, 50, 10, 5, k); t.rect(x - 1, 40, 8, 3, k === '#fbf8f4' ? '#c8324c' : '#fbf8f4'); }, '#7a3a40'); },
    copoNieve(L, o) { const k = o && o.noche ? '#fff8d0' : oro.b; pone(L, t => { for (let a = 0; a < 180; a += 60) { const dx = Math.cos(a * Math.PI / 180) * 10, dy = Math.sin(a * Math.PI / 180) * 10; t.linea(26 - dx, 52 - dy, 26 + dx, 52 + dy, k); } for (let a = 0; a < 360; a += 60) { const x = 26 + Math.cos(a * Math.PI / 180) * 7, y = 52 + Math.sin(a * Math.PI / 180) * 7; t.px(r(x) - 1, r(y), k); t.px(r(x) + 1, r(y), k); } }, '#a98552'); if (o && o.noche) U.halo(L, 25, 51, '#fff3b0', .4); },
    arbolitoLuces(L, o) { const n = o && o.noche; for (const [x1, y1, x2, y2] of [[26, 34, 12, 72], [26, 34, 40, 72], [12, 72, 40, 72]]) L.linea(x1, y1, x2, y2, n ? '#5a4a40' : '#c9a27a'); for (let i = 0; i < 9; i++) { const y = 38 + i * 4, w = (y - 34) * .36; for (const x of [26 - w, 26 + w]) { if (n) U.halo(L, r(x), y, '#fff3b0', .4); else L.px(r(x), y, '#fff0b3'); } } L.rect(25, 72, 3, 4, '#8a6248'); },
    letreroTienda(L) { pone(L, t => { t.hl(10, 42, 36, '#2e2a33'); t.vl(14, 36, 44, '#2e2a33'); t.vl(38, 36, 44, '#2e2a33'); t.rect(8, 44, 36, 16, '#2e2a33'); t.rect(10, 46, 32, 12, '#fbf4e6'); t.encima(q => { q.hl(13, 38, 50, oro.s); q.hl(16, 35, 54, oro.s); q.dibujo(24, 51, ['.h.h.', 'hhhhh', '.hhh.'], { h: '#f58fb0' }); }); }, '#100c12'); },
    perlasColgante(L) { pone(L, t => { for (let i = 0; i < 9; i++) { const y = 38 + i * 3; t.elipse(26 + Math.sin(i) * 1.5, y, 1.4, 1.4, '#fbf6ee'); } t.dibujo(21, 33, ['bb.....bb', 'bbbb.bbbb', 'bbb.k.bbb', '...b.b...', '..b...b..'], { b: '#f7b9cc', k: '#d96f93' }); t.elipse(26, 66, 3, 3, '#fbf6ee'); }, '#b3a594'); },
    guirnaldaPino(L, o) { const y0 = x => 36 + 7 * Math.sin(Math.PI * (x - 6) / 40), v = rampa('#4f8a5a'); pone(L, t => { for (let x = 6; x <= 46; x += 2) t.elipse(x, y0(x), 2.4, 2, v.b); t.encima(q => { for (let x = 7; x <= 46; x += 4) q.px(x, r(y0(x)) - 1, v.l); }); }, v.o); for (let x = 8; x <= 46; x += 6) { const y = r(y0(x)) + 1; if (o && o.noche) U.halo(L, x, y, '#fff3b0', .4); else L.px(x, y, oro.l); } },
    /* rincón de la sala (piso) */
    regalosEnvueltos(L) { for (const [x, y, w, h, k, m] of [[126, 160, 16, 18, '#c8324c', oro.b], [140, 166, 14, 12, oro.b, '#c8324c'], [132, 150, 12, 10, '#fbf4e6', '#c8324c']]) pone(L, t => { t.rect(x, y, w, h, k); t.vl(x + (w >> 1), y, y + h - 1, m); t.hl(x, x + w - 1, y + (h >> 1), m); t.dibujo(x + (w >> 1) - 2, y - 2, ['b...b', '.bbb.'], { b: m }); }, '#5a2a30'); },
    arbolitoFieltro(L) { const v = rampa('#6aa87a'); pone(L, t => { for (const [y, w] of [[150, 6], [160, 9], [170, 12]]) { t.elipse(140, y, w, 6, v.b); } t.encima(q => { for (const [x, y] of [[137, 150], [143, 158], [134, 164], [146, 170], [139, 168]]) q.px(x, y, '#fbf8f4'); }); t.rect(138, 176, 5, 3, '#c49a6c'); t.dibujo(138, 141, ['..y..', '.yyy.', '..y..'], { y: oro.b }); }, v.o); },
    calabaza(L) { for (const [x, y, w, k] of [[134, 170, 9, '#e8853a'], [148, 173, 6, '#f3e6d2']]) pone(L, t => { const c = rampa(k); t.elipse(x, y, w, w * .7, c.b); t.encima(q => { q.vl(x - (w >> 1), y - 4, y + 4, c.s); q.vl(x + (w >> 1), y - 4, y + 4, c.s); q.vl(x, y - 5, y + 5, c.s); }); t.rect(x - 1, r(y - w * .7 - 2), 2, 3, '#6e4a30'); }, '#6e3a20'); },
    figurasHalloween(L) { pone(L, t => { t.elipse(132, 172, 6, 6, '#2e2a33'); t.elipse(132, 162, 4.4, 4, '#2e2a33'); t.poli([[128, 160], [129, 155], [131, 159]], '#2e2a33'); t.poli([[133, 159], [135, 155], [136, 160]], '#2e2a33'); t.px(130, 162, '#e9bd62'); t.px(134, 162, '#e9bd62'); t.linea(138, 176, 142, 168, '#2e2a33'); }, '#100c12'); pone(L, t => { t.elipse(148, 160, 6, 7, '#fbfbfd'); t.rect(142, 160, 13, 14, '#fbfbfd'); for (let x = 142; x < 155; x += 3) t.px(x, 174, '#fbfbfd'); t.px(146, 159, '#2e2a33'); t.px(150, 159, '#2e2a33'); t.rect(147, 163, 2, 2, '#2e2a33'); }, '#b3b0bc'); },
    globoPlumas(L) { pone(L, t => { t.elipse(140, 126, 11, 12, '#eef4fa'); t.encima(q => { for (const [x, y, k] of [[135, 128, '#f7c6d4'], [141, 132, '#fbf8f4'], [145, 124, '#f7c6d4'], [138, 121, oro.l], [143, 130, '#f7c6d4']]) { q.linea(x - 2, y + 1, x + 2, y - 1, k); q.px(x, y + 1, k); } q.px(135, 120, '#ffffff'); q.px(136, 119, '#ffffff'); }); t.poli([[139, 138], [141, 138], [140, 140]], '#eef4fa'); }, '#9aa8b8'); L.linea(140, 140, 138, 178, '#d9c7d2'); pone(L, t => t.rect(135, 174, 8, 5, oro.b), '#a98552'); },
    /* sobre la banca */
    gloss(L) { pone(L, t => { t.rect(90, 117, 3, 9, '#f7a9c3'); t.rect(90, 114, 3, 3, '#2e2a33'); t.vl(91, 118, 124, '#fbd3df'); }, '#b84f73'); },
    // tanda 18: piezas sueltas
    computadora(L, o) { pone(L, t => { t.rect(4, 93, 15, 11, '#e9e6ea'); t.rect(5, 94, 13, 8, o && o.noche ? '#cfe0ff' : '#c9dcf6'); t.rect(7, 96, 5, 3, '#f6c3d2'); t.hl(13, 16, 96, '#fbf8f4'); t.hl(13, 15, 98, '#fbf8f4'); t.rect(10, 104, 3, 4, '#d9d4dc'); t.rect(8, 108, 7, 2, '#d9d4dc'); }, '#6a6470'); },
    tecladoMouse(L) { pone(L, t => { t.rect(3, 107, 13, 3, '#f9dde7'); for (let x = 4; x < 15; x += 2) { t.px(x, 108, '#e7b9c9'); } t.elipse(19, 108.5, 1.6, 1.3, '#f9dde7'); }, '#a8788a'); },
    posavasos(L) { pone(L, t => { t.elipse(68, 148, 3.5, 1, '#c9a27a'); t.elipse(76, 148, 3.5, 1, '#c9a27a'); t.rect(66, 142, 5, 6, '#fbf8f4'); t.vl(71, 143, 145, '#fbf8f4'); t.hl(66, 70, 143, '#f6c3d2'); }, '#8d6a5a'); },
    bandejaDesayuno(L) { pone(L, t => { t.rect(58, 112, 18, 2, '#c49a6c'); t.px(57, 112, '#c49a6c'); t.px(76, 112, '#c49a6c'); t.rect(61, 107, 4, 5, '#fbf8f4'); t.px(65, 108, '#fbf8f4'); t.elipse(70, 110, 3.5, 1.6, '#e6b073'); t.vl(74, 106, 111, '#a9c99a'); t.px(74, 105, '#f58fb0'); }, '#8d6a5a'); },
    charolaBano(L) { pone(L, t => { t.rect(108, 102, 15, 2, '#c9a27a'); t.rect(110, 98, 3, 4, '#fbf8f4'); t.px(111, 97, '#ffd27a'); t.elipse(117, 100, 3, 1.8, '#f6c3d2'); t.rect(120, 100, 2, 2, '#cfe6d8'); }, '#8d7e70'); },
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
  }
  const BANO = {
    tinaBasica(L) {
    pone(L, t => { const c = rampa('#f4f8fb'); t.rect(4, 108, 58, 30, c.b); t.elipse(8, 112, 6, 5, c.b); t.elipse(58, 112, 6, 5, c.b); t.sombrear(0, 1, 2, c.b, c.s); t.rect(4, 106, 58, 4, c.l); t.rect(8, 138, 5, 4, oro.b); t.rect(52, 138, 5, 4, oro.b); }, '#93a3b5');
    pone(L, t => { t.vl(12, 40, 104, '#c3cdd8'); t.vl(13, 40, 104, '#a9b6c8'); t.hl(12, 24, 40, '#c3cdd8'); t.rect(20, 41, 9, 3, '#c3cdd8'); }, '#8796a8');
    pone(L, t => { t.hl(2, 66, 34, oro.b); const c = rampa('#f9d3dd'); t.perfil(36, 124, () => 46, () => 66, c.b); t.encima(q => { for (let x = 48; x < 66; x += 4) q.vl(x, 36, 124, c.s); for (let y = 44; y < 122; y += 9) for (let x = 47 + ((y / 9) & 1) * 4; x < 66; x += 8) q.px(x, y, '#ffffff'); }); }, rampa('#f9d3dd').o);
    },
    lavaboBasico(L) {
    pone(L, t => { const c = rampa('#ffffff'); t.elipse(100, 108, 17, 5, c.b); t.rect(83, 104, 35, 4, c.b); t.rect(95, 112, 10, 26, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.vl(100, 98, 104, '#a9b6c8'); t.hl(100, 103, 98, '#a9b6c8'); }, '#93a3b5');
    },
    espejoBasico(L) {
    pone(L, t => { t.elipse(100, 76, 15, 17, oro.b); t.elipse(100, 76, 13, 15, '#dce9f6'); t.encima(q => { q.linea(93, 80, 103, 64, '#f6fbff'); q.linea(96, 84, 107, 68, '#f6fbff'); }); }, '#b58f5a');
    },
  };
  function banoFondo(L) {
    pone(L, t => { const c = rampa('#ffffff'); t.rect(132, 98, 22, 18, c.b); t.elipse(143, 122, 12, 6, c.b); t.rect(137, 124, 12, 14, c.b); t.sombrear(1, 0, 2, c.b, c.s); t.rect(140, 101, 4, 2, '#a9b6c8'); }, '#93a3b5');
    pone(L, t => { t.rect(130, 54, 24, 2, CREMA); t.rect(133, 46, 4, 8, '#f7b9cc'); t.rect(139, 48, 5, 6, '#cbb7ee'); t.rect(146, 44, 3, 10, '#b4cba9'); }, MALVA);
    pone(L, t => { const c = rampa('#cfe0ee'); t.elipse(96, 168, 34, 9, c.b); t.encima(q => { for (let x = 64; x < 130; x += 5) q.px(x, 166 + (x % 3), c.l); }); t.sombrear(0, 1, 1, c.b, c.s); }, rampa('#cfe0ee').o);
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
    cocina: { pared: ['frase', 'colgante'], piso: [['tocador', 138], ['escritorio', 139], ['silla', 150]], hijos: { escritorio: ['escritorioAdorno'] }, fin: ['perfumes', 'barraCocina'] },
    bano: { pared: ['espejoBano'], piso: [['tina', 140], ['lavabo', 141], ['pisoBano', 180]], hijos: { lavabo: ['lavaboAdorno'] }, fin: [] },
    vestidor: { pared: ['closet', 'tablero'], piso: [['zapatera', 138], ['carrito', 141], ['espejoCuerpo', 140], ['banca', 148], ['ejercicio', 172], ['pisoVestidor', 176]], hijos: { banca: ['bancaAdorno'] }, fin: [] },
    comedor: { pared: [], piso: [['estufa', 138], ['isla', 142], ['mesaComedor', 141]], hijos: { mesaComedor: ['mesaCom'] }, fin: [] },
    sala: { pared: ['paredSala'], piso: [['chimenea', 138], ['rincon', 139], ['sofa', 146], ['sillon', 166], ['mesaCentro', 174], ['pisoSala', 179]], hijos: { mesaCentro: ['mesaSala'] }, fin: [] },
  };
  const hijosDe = p => { for (const v in G) if (G[v].hijos[p]) return G[v].hijos[p]; return []; };
  const padreDe = k => { for (const v in G) for (const p in G[v].hijos) if (G[v].hijos[p].includes(k)) return p; return null; };
  const ordenPiso = (v, o) => G[v].piso.map(([k, b]) => [k, b && b + mueveDe(o, k)[1]]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  // en las camas bajitas, lo que va encima (cobija, cojines, peluche) baja con el colchón
  const bajaHijos = (o, k) => { const id = (o.muebles || {})[k], d = id && BB.MUEBLES[id]; return (d && d.dy) || (k === 'escritorio' && !id ? 2 : 0); };
  const lugarDe = (o, k) => { const p = padreDe(k); return p ? suma(suma(mueveDe(o, p), mueveDe(o, k)), [0, bajaHijos(o, p)]) : mueveDe(o, k); };
  // dibuja algo en su lugar de siempre y lo recorre lo que ella lo movió
  function corrido(L, p, fn) { if (!p[0] && !p[1]) return fn(L); const t = new Capa(DW, DH); fn(t); L.sobre(t, p[0], p[1]); }
  function dibujaGrupo(L, k, o, P) {
    const m = o.muebles || {};
    if (k === 'buro') { if (m.buro) (D[m.buro] || D.buro)(L, P); else if (m.lampara || m.velas) D.cajaBuro(L); }
    else if (k === 'cama') (D[m.cama] || D.camaBasica)(L, P);
    else if (k === 'escritorio') { if (m.escritorio) (D[m.escritorio] || D.escritorio)(L, P); else D.mesaPlegable(L); D.laptop(L, P); }
    else if (k === 'silla') { if (m.silla) (D[m.silla] || D.silla)(L, P); else D.banquito(L); }
    else if (k === 'sofa') (D[m.sofa] || D.sofaBasico)(L, P);
    else if (k === 'banca') { if (m.banca) D[m.banca](L, P); else if (m.bancaAdorno) D.bancaCapitonada(L); }
    else if (k === 'mesaCentro') { if (m.mesaCentro) D[m.mesaCentro](L, P); else if (m.mesaSala) D.mesaCentroBasica(L); }
    else if (k === 'tina') (D[m.tina] || BANO.tinaBasica)(L, P);
    else if (k === 'closet') (D[m.closet] || D.closetBasico)(L, P);
    else if (k === 'mesaComedor') (D[m.mesaComedor] || D.mesaComedorBasica)(L, P);
    else if (k === 'lavabo') (D[m.lavabo] || BANO.lavaboBasico)(L, P);
    else if (k === 'espejoBano') (D[m.espejoBano] || BANO.espejoBasico)(L, P);
    else if (m[k] && D[m[k]]) D[m[k]](L, P);
    const dy = bajaHijos(o, k);
    for (const q of hijosDe(k)) if (m[q] && D[m[q]] && q !== o.sin) corrido(L, suma(mueveDe(o, q), [0, dy]), t => D[m[q]](t, P));
  }
  // qué se puede mover en una vista, con lo que ella tiene puesto (de atrás hacia adelante)
  function movibles(o) {
    const g = G[o.vista], m = o.muebles || {}; if (!g) return [];
    const l = [...g.pared, ...ordenPiso(o.vista, o), ...g.fin].filter(k => m[k] || ['cama', 'escritorio', 'silla', 'sofa', 'lavabo', 'espejoBano', 'mesaComedor'].includes(k) || (k === 'buro' && (m.lampara || m.velas)) || (k === 'mesaCentro' && m.mesaSala) || (k === 'banca' && m.bancaAdorno));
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
    const fondo = vista === 'bano' && !BANO_PISO.includes(o.piso) ? { ...o, piso: 'blanco' } : o, luces = [];
    let T = paredPiso(fondo);
    let V = null; const M = new Capa(DW, DH), va = k => { if (k !== o.sin) corrido(M, mueveDe(o, k), t => dibujaGrupo(t, k, o, P)); }, luz = (k, x, y, f) => { const p = lugarDe(o, k); luces.push([x + p[0], y + p[1], f]); };
    if (vista === 'cuarto') {
      const w = U.ventana(noche, o.ventana); V = w.V; T.sobre(w.F); if (!noche) sol(T);
      if (m.cortinas) { const C = U.cortinas(CORT[m.cortinas] || {}); T.sobre(C); V.quitar(C); }
      G.cuarto.pared.forEach(va); ordenPiso('cuarto', o).forEach(va);
      if (m.lampara) luz('lampara', 56.5, 99); else luces.push([80, 6, .85]);
      if (m.velas) luz('velas', 64, 103, 2); if (m.espejo === 'espejoLuz') luz('espejo', 14, 90, 1.4);
      const lc = m.cama && BB.MUEBLES[m.cama] && BB.MUEBLES[m.cama].luz; if (lc) luz('cama', lc[0], lc[1], 1.2);
      const lr = m.repisa && BB.MUEBLES[m.repisa] && BB.MUEBLES[m.repisa].luz; if (lr) luz('repisa', lr[0], lr[1], 1.2);
    } else if (vista === 'cocina') {
      D.cocineta(M, P); G.cocina.pared.forEach(va); ordenPiso('cocina', o).forEach(va); G.cocina.fin.forEach(va);
      luces.push([118, 90, 1.1]); luz('escritorio', 29, 102, 1.5); if (m.tocador) luz('tocador', 76, 92, 1.4); if (m.frase === 'letreroNeon') luz('frase', 24, 68, 1.6);
    } else if (vista === 'sala') {
      const w = U.ventana(noche, o.ventana), dx = 72; V = new Capa(DW, DH); V.sobre(w.V, dx, 0); T.sobre(w.F, dx, 0);
      G.sala.pared.forEach(va); ordenPiso('sala', o).forEach(va);
      luces.push([80, 6, .85]); for (const k of ['chimenea', 'rincon', 'pisoSala', 'paredSala']) { const lz = m[k] && BB.MUEBLES[m[k]] && BB.MUEBLES[m[k]].luz; if (lz) luz(k, lz[0], lz[1], 1.4); }
    } else if (vista === 'vestidor' || vista === 'comedor') {
      if (vista === 'comedor') { const w = U.ventana(noche, o.ventana); V = new Capa(DW, DH); V.sobre(w.V, 40, 0); T.sobre(w.F, 40, 0); }
      G[vista].pared.forEach(va); ordenPiso(vista, o).forEach(va); luces.push([80, 6, .9]); { const lz = m.mesaCom && BB.MUEBLES[m.mesaCom] && BB.MUEBLES[m.mesaCom].luz; if (lz) luz('mesaCom', lz[0], lz[1], 1.3); }
    } else if (vista === 'entrada') { entrada(M, P); luces.push([38, 62, .75]); luces.push([80, 6, 1.1]); }
    else { bano(M, P); G.bano.pared.forEach(va); ordenPiso('bano', o).forEach(va); banoFondo(M); luces.push([100, 56, .8]); if (m.espejoBano === 'espejoLedBano') luz('espejoBano', 100, 76, 1.3); }
    T.sobre(M);
    tiradero(T, o.suciedad || 0, vista);
    if (ar || ab) { const alta = paredPiso(fondo, ar, ab); alta.sobre(T, 0, ar); T = alta; for (const l of luces) l[1] += ar; }
    if (m.techo && D[m.techo]) luces.push([80, 26, 1.1]);
    if (noche) penumbra(T, luces);
    if (V) { V.quitar(M); T.sobre(V, 0, ar); }
    if (m.luces) { if (D[m.luces]) D[m.luces](T, P); else U.luces(T, noche, m.luces === 'lucesCalidas'); }
    if (m.techo && D[m.techo]) D[m.techo](T, { noche, ar });
    else if (vista === 'entrada' || vista === 'sala' || vista === 'vestidor' || vista === 'comedor' || (!m.lampara && vista === 'cuarto')) { T.vl(80, 0, ar + 5, '#6c6878'); T.elipse(80.5, ar + 8, 2.6, 3, noche ? '#fff3b0' : '#f3ead0'); }
    if (o.ella) {
      const dx = DX[vista] || 0, oy = ar + 183 - BB.ELLA.SUELO, sx = (noche ? 100 : 92) + dx, sy = ar + 184.5, rx = noche ? 22 : 16, ry = noche ? 2.6 : 2;
      for (let y = Math.floor(sy - ry); y <= sy + ry; y++) for (let x = Math.floor(sx - rx); x <= sx + rx; x++) if (Math.pow((x + .5 - sx) / rx, 2) + Math.pow((y + .5 - sy) / ry, 2) < 1) T.px(x, y, mix(T.get(x, y), noche ? '#241e4a' : '#8a6a9a', noche ? .45 : .22));
      if (!o.sinElla) { const fig = BB.ELLA.figura({ ...o.ella, sinSombra: true }); T.sobre(noche ? U.iluminada(fig) : fig, (o.amiga ? 34 : 50) + dx, oy); }
      // (parte 7) en una foto juntas en casa (la selfie), ella a su lado
      if (o.amiga && !o.sinElla) { const fa = BB.ELLA.figura({ ...o.amiga, sinSombra: true }); T.sobre(noche ? U.iluminada(fa) : fa, 74 + dx, oy); }
    }
    return T;
  }
  // miniatura de un mueble: solo su dibujo, recortado
  function mini(id) {
    const L = new Capa(DW, DH), w = BB.MUEBLES[id];
    if (w.lugar === 'luces' && !D[id]) { U.luces(L, false, id === 'lucesCalidas'); L.contorno(MALVA); return L.recorte(2, 0, 34, 14); }
    if (w.lugar === 'cortinas') { L.sobre(U.cortinas(CORT[id] || {})); return L.recorte(14, 10, 79, (CORT[id] || {}).largo ? 126 : 96); }
    if (w.lugar === 'cobija') D.camaBasica(L);
    D[id](L, { noche: false });
    let a = DW, b = 0, c = DH, d = 0; for (let y = 0; y < DH; y++) for (let x = 0; x < DW; x++) if (L.hay(x, y)) { a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }
    return L.recorte(a, c, b - a + 1, d - c + 1);
  }
  BB.DEPA = { casa, mini, toca, movibles, pieza, padreDe, DX, DIBUJOS: D, DW, DH };
})(typeof globalThis !== 'undefined' ? globalThis : this);
