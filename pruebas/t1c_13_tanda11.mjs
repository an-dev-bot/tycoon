import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 11 del catálogo: colores de pelo nuevos (castaño medio, rubio cenizo, caoba ciruela) y luces naturales';

// lo que trae esta tanda (CATALOGO_FOTOS.md, «Color de pelo»): los 3 colores nuevos; las mechas rojas se quitaron (la dueña pidió solo luces naturales)
export const COLORES11 = ['castano', 'rubioCenizo', 'ciruela'];

export default async function () {
  const BB = await cargar(), C = BB.PELOS_COLOR, Lz = BB.LUCES, E = BB.ELLA, o = { ...BB.APARIENCIA, ropa: {} };
  revisa(COLORES11.every(id => C[id]) && Object.keys(C).length === 15 && Object.keys(Lz).length === 9 && Object.keys(Lz).filter(k => Lz[k].c).every(k => Lz[k].en), '3 colores nuevos (15 en total) y 9 tipos de luces naturales');
  const nuevos = [...COLORES11.map(id => C[id]), ...['babylights', 'doradas', 'beige', 'cenizas', 'chocolate', 'balayage'].map(k => Lz[k])];
  const malN = nuevos.filter(d => !/\S{3}/.test(d.nombre) || !/\S{3}/.test(d.en) || DINERO.test(d.nombre + ' ' + d.en) || MARCAS.some(m => (d.nombre + ' ' + d.en).toLowerCase().includes(m))).map(d => d.nombre);
  const rep = (D, k) => Object.keys(D).filter((id, i, l) => l.findIndex(j => D[j][k].toLowerCase() === D[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep(C, 'nombre').length && !rep(C, 'en').length && !rep(Lz, 'nombre').length && !rep(Lz, 'en').length, 'nombre en español e inglés, sin repetir, sin marcas ni dinero', [...malN, ...rep(C, 'nombre'), ...rep(C, 'en')]);

  // cada color tiene sus 4 tonos (luz, base, sombra, contorno) de claro a oscuro, y se distingue de los demás
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), lum = h => { const [r, g, b] = rgb(h); return r * .3 + g * .59 + b * .11; };
  const malT = COLORES11.filter(id => { const c = C[id]; return ![c.l, c.m, c.d, c.o].every(h => /^#[0-9a-f]{6}$/i.test(h)) || !(lum(c.l) > lum(c.m) && lum(c.m) > lum(c.d) && lum(c.d) > lum(c.o)); });
  const cerca = [];
  for (const a of COLORES11) for (const b of Object.keys(C)) if (a !== b) { const p = rgb(C[a].m), q = rgb(C[b].m), d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (d < 22) cerca.push(`${a} ~ ${b} (${d | 0})`); }
  revisa(!malT.length && !cerca.length, 'cada color va de claro a oscuro y no se confunde con otro', [...malT, ...cerca]);

  // se ve en todos los peinados, de lejos y de cerca, y los 15 colores son distintos entre sí
  const ids = Object.keys(BB.PEINADOS), malP = [];
  for (const pelo of ids) for (const c of COLORES11) {
    if (iguales(E.figura({ ...o, pelo, colorPelo: c }), E.figura({ ...o, pelo, colorPelo: 'miel' }))) malP.push(pelo + ' ' + c + ' (lejos)');
  }
  for (const c of COLORES11) if (iguales(BB.CERCA.cara({ ...o, colorPelo: c }), BB.CERCA.cara({ ...o, colorPelo: 'miel' }))) malP.push(c + ' (cerca)');
  revisa(!malP.length, `cada color nuevo se ve en los ${ids.length} peinados, de lejos y de cerca`, malP.slice(0, 6));
  const cs = Object.keys(C), figs = cs.map(c => E.figura({ ...o, colorPelo: c })), igual = [];
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) if (iguales(figs[i], figs[j])) igual.push(cs[i] + ' = ' + cs[j]);
  revisa(!igual.length, 'los 15 colores se ven distintos', igual);

  // las luces naturales se notan en todos los peinados (sobre castaño; las de chocolate, sobre rubio), de lejos y de cerca; el balayage, como las puntas claras, no se ve en el pelo recogido
  const NAT = ['babylights', 'doradas', 'beige', 'cenizas', 'chocolate', 'balayage'], sinLuz = [];
  for (const luces of NAT) { const colorPelo = luces === 'chocolate' ? 'rubio' : 'cafe'; for (const pelo of ids) if (iguales(E.figura({ ...o, pelo, colorPelo }), E.figura({ ...o, pelo, colorPelo, luces })) && !(BB.LUCES[luces].ombre && iguales(E.figura({ ...o, pelo, colorPelo }), E.figura({ ...o, pelo, colorPelo, luces: 'puntas' })))) sinLuz.push(luces + ' ' + pelo); if (iguales(BB.CERCA.cara({ ...o, colorPelo }), BB.CERCA.cara({ ...o, colorPelo, luces }))) sinLuz.push(luces + ' de cerca'); }
  revisa(!sinLuz.length && NAT.every(k => BB.LUCES[k]) && !['miel', 'rosas', 'rojas'].some(k => BB.LUCES[k]), `las luces naturales se ven en los ${ids.length} peinados, de lejos y de cerca (y ya no hay rojas, miel ni rosadas)`, sinLuz.slice(0, 6));
  const cuenta = luces => { const a = E.pelo(E.rig('promedio', 0, o.prop), { ...o, colorPelo: 'negro', luces }), base = E.pelo(E.rig('promedio', 0, o.prop), { ...o, colorPelo: 'negro' }); let n = 0; for (const k of ['atras', 'frente']) for (let y = 0; y < a[k].h; y++) for (let x = 0; x < a[k].w; x++) if (a[k].hay(x, y) && a[k].get(x, y) !== base[k].get(x, y)) n++; return n; };
  revisa(cuenta('babylights') !== cuenta('rubias') && cuenta('balayage') !== cuenta('beige'), 'las babylights y el balayage se ven distintos de las luces de siempre');

  // en la ciudad el monito sale con su color, y nada truena con ninguna combinación
  const roto = [];
  for (const c of COLORES11) for (const luces of Object.keys(Lz)) try { E.figura({ ...o, colorPelo: c, luces, mecer: 1 }); BB.CIUDAD && BB.CIUDAD.caminante && BB.CIUDAD.caminante({ ...o, colorPelo: c, luces }, 1); } catch (e) { roto.push(c + ' ' + luces + ': ' + e.message); }
  revisa(!roto.length, 'cada color con cada tipo de luces sale en la escena y en la ciudad sin errores', roto);
}
