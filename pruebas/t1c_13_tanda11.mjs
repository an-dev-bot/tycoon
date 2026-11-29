import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 11 del catálogo: colores de pelo nuevos (castaño medio, rubio cenizo, caoba ciruela) y mechas rojas';

// lo que trae esta tanda (CATALOGO_FOTOS.md, «Color de pelo»): los 3 colores nuevos y las mechas rojas sobre pelo oscuro
export const COLORES11 = ['castano', 'rubioCenizo', 'ciruela'];

export default async function () {
  const BB = await cargar(), C = BB.PELOS_COLOR, Lz = BB.LUCES, E = BB.ELLA, o = { ...BB.APARIENCIA, ropa: {} };
  revisa(COLORES11.every(id => C[id]) && Object.keys(C).length === 15 && Lz.rojas && Lz.rojas.c && Object.keys(Lz).length === 6, '3 colores nuevos (15 en total) y las mechas rojas (6 tipos de luces)');
  const nuevos = [...COLORES11.map(id => C[id]), Lz.rojas];
  const malN = nuevos.filter(d => !/\S{3}/.test(d.nombre) || !/\S{3}/.test(d.en) || DINERO.test(d.nombre + ' ' + d.en) || MARCAS.some(m => (d.nombre + ' ' + d.en).toLowerCase().includes(m))).map(d => d.nombre);
  const rep = (D, k) => Object.keys(D).filter((id, i, l) => l.findIndex(j => D[j][k].toLowerCase() === D[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep(C, 'nombre').length && !rep(C, 'en').length && !rep(Lz, 'nombre').length && !rep(Lz, 'en').length, 'nombre en español e inglés, sin repetir, sin marcas ni dinero', [...malN, ...rep(C, 'nombre'), ...rep(C, 'en')]);

  // cada color tiene sus 4 tonos (luz, base, sombra, contorno) de claro a oscuro, y se distingue de los demás
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), lum = h => { const [r, g, b] = rgb(h); return r * .3 + g * .59 + b * .11; };
  const malT = COLORES11.filter(id => { const c = C[id]; return ![c.l, c.m, c.d, c.o].every(h => /^#[0-9a-f]{6}$/i.test(h)) || !(lum(c.l) > lum(c.m) && lum(c.m) > lum(c.d) && lum(c.d) > lum(c.o)); });
  const cerca = [];
  for (const a of COLORES11) for (const b of Object.keys(C)) if (a !== b) { const p = rgb(C[a].m), q = rgb(C[b].m), d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (d < 22) cerca.push(`${a} ~ ${b} (${d | 0})`); }
  revisa(!malT.length && !cerca.length, 'cada color va de claro a oscuro y no se confunde con otro', [...malT, ...cerca]);

  // se ve en los 48 peinados, de lejos y de cerca, y los 15 colores son distintos entre sí
  const ids = Object.keys(BB.PEINADOS), malP = [];
  for (const pelo of ids) for (const c of COLORES11) {
    if (iguales(E.figura({ ...o, pelo, colorPelo: c }), E.figura({ ...o, pelo, colorPelo: 'miel' }))) malP.push(pelo + ' ' + c + ' (lejos)');
  }
  for (const c of COLORES11) if (iguales(BB.CERCA.cara({ ...o, colorPelo: c }), BB.CERCA.cara({ ...o, colorPelo: 'miel' }))) malP.push(c + ' (cerca)');
  revisa(!malP.length, 'cada color nuevo se ve en los 48 peinados, de lejos y de cerca', malP.slice(0, 6));
  const cs = Object.keys(C), figs = cs.map(c => E.figura({ ...o, colorPelo: c })), igual = [];
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) if (iguales(figs[i], figs[j])) igual.push(cs[i] + ' = ' + cs[j]);
  revisa(!igual.length, 'los 15 colores se ven distintos', igual);

  // las mechas rojas se notan sobre pelo oscuro en los 48 peinados, y se combinan con cualquier color
  const sinRojas = [];
  for (const pelo of ids) for (const colorPelo of ['negro', 'cafe']) if (iguales(E.figura({ ...o, pelo, colorPelo }), E.figura({ ...o, pelo, colorPelo, luces: 'rojas' }))) sinRojas.push(pelo + ' ' + colorPelo);
  if (iguales(BB.CERCA.cara({ ...o, colorPelo: 'negro' }), BB.CERCA.cara({ ...o, colorPelo: 'negro', luces: 'rojas' }))) sinRojas.push('de cerca');
  revisa(!sinRojas.length, 'las mechas rojas se ven sobre pelo oscuro en los 48 peinados, de lejos y de cerca', sinRojas.slice(0, 6));
  // son mechas gruesas: pintan más pelo que las luces finas
  const cuenta = luces => { const a = E.pelo(E.rig('promedio', 0, o.prop), { ...o, colorPelo: 'negro', luces }), base = E.pelo(E.rig('promedio', 0, o.prop), { ...o, colorPelo: 'negro' }); let n = 0; for (const k of ['atras', 'frente']) for (let y = 0; y < a[k].h; y++) for (let x = 0; x < a[k].w; x++) if (a[k].hay(x, y) && a[k].get(x, y) !== base[k].get(x, y)) n++; return n; };
  revisa(cuenta('rojas') > cuenta('miel') * 1.2, 'las mechas rojas son más gruesas que las luces finas', [cuenta('rojas'), cuenta('miel')]);

  // en la ciudad el monito sale con su color, y nada truena con ninguna combinación
  const roto = [];
  for (const c of COLORES11) for (const luces of Object.keys(Lz)) try { E.figura({ ...o, colorPelo: c, luces, mecer: 1 }); BB.CIUDAD && BB.CIUDAD.caminante && BB.CIUDAD.caminante({ ...o, colorPelo: c, luces }, 1); } catch (e) { roto.push(c + ' ' + luces + ': ' + e.message); }
  revisa(!roto.length, 'cada color con cada tipo de luces sale en la escena y en la ciudad sin errores', roto);
}
