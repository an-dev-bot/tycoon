import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 15a del catálogo: 28 adornos de la recámara (tapetes, lámparas de buró, cojines, cobijas y peluches)';

export const TANDA15A = ['tapeteGris', 'tapetePersa', 'tapeteYute', 'tapeteFlor', 'tapetePuntos', 'tapeteYoga',
  'lamparaPlisada', 'lamparaCampana', 'lamparaHongoRoja', 'lamparaEncaje', 'lamparaVidrio', 'lamparaFlecos', 'lamparaDiamante', 'lamparaBola',
  'cojinesTexturizados', 'cojinesCuadros', 'cojinesPeludos', 'cojinesMonoNegro',
  'cobijaBorrega', 'cobijaCerezas', 'cobijaPeluda', 'edredonFlores', 'edredonEsponjoso', 'cobijaAcanalada', 'mantaGruesa',
  'osito', 'conejitoRosa', 'pelucheCafecito'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(TANDA15A.every(id => M[id] && M[id].vista === 'cuarto' && BB.LUGARES_MUEBLE[M[id].lugar] && D.DIBUJOS[id]), '28 adornos de la recámara, cada uno con su lugar y su dibujo', TANDA15A.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA15A.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  // con buró y cama puestos, para que la lámpara, los cojines, la cobija y el peluche tengan dónde ir
  const base = { buro: 'buroMadera', cama: 'camaCapitonadaCrema' };
  const casa = (m, extra = {}) => D.casa({ tipo: 'estudio', vista: 'cuarto', pared: 'crema', piso: 'miel', muebles: { ...base, ...m }, ...extra });
  const sin = TANDA15A.filter(id => iguales(casa({}), casa({ [M[id].lugar]: id })) || iguales(casa({}, { noche: true }), casa({ [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 6);
  revisa(!sin.length, 'cada uno se ve en la recámara, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (const a of TANDA15A) for (const j of Object.keys(M)) if (j !== a && M[j].lugar === M[a].lugar && D.DIBUJOS[j] && iguales(casa({ [M[a].lugar]: a }), casa({ [M[j].lugar]: j }))) igual.push(a + ' = ' + j);
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // las lámparas alumbran de noche (más luz alrededor del buró que sin lámpara)
  const lum = c => { let s = 0; for (let y = 70; y < 130; y++) for (let x = 30; x < 84; x++) s += BB.lum(c.get(x, y)); return s; };
  const apagadas = TANDA15A.filter(id => M[id].lugar === 'lampara' && lum(casa({ lampara: id }, { noche: true })) <= lum(casa({}, { noche: true })));
  revisa(!apagadas.length, 'cada lámpara alumbra de noche', apagadas);
  // las lámparas quedan sobre el buró (nada debajo de la tapa)
  const malL = TANDA15A.filter(id => M[id].lugar === 'lampara').filter(id => { const c = new BB.Capa(160, 192); D.DIBUJOS[id](c, { noche: false }); for (let y = 113; y < 192; y++) for (let x = 0; x < 160; x++) if (c.hay(x, y)) return true; return false; });
  revisa(!malL.length, 'las lámparas se paran encima del buró', malL);
  const s = L.nueva({}, '', 9), mal = TANDA15A.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length, 'cada uno se pone de un toque', mal);
}
