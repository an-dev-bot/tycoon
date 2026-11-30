import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 15b del catálogo: 23 adornos en lugares que ya había (cortinas, lucecitas, cuadros, fotos, frases, plantas, velas y perfumes)';

export const TANDA15B = ['cortinasTul', 'cortinasLargas', 'cortinasBeige', 'cortinaLuces', 'lucesFotos', 'lucesLed', 'cuadroAbstracto', 'cuadroGaleria', 'posterModa',
  'fotosVintage', 'notasPegadas', 'fraseDorada', 'letreroNeon', 'plantaCanasta', 'pampas', 'plantaNegra', 'velaVaso', 'velasPilar', 'velasConicas', 'farol', 'velaBurbuja', 'frascoPerfume', 'charolaEspejo'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(TANDA15B.every(id => M[id] && BB.LUGARES_MUEBLE[M[id].lugar] && D.DIBUJOS[id]), '23 adornos, cada uno con su lugar y su dibujo', TANDA15B.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA15B.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  const vistaDe = id => M[id].vista === 'todas' ? 'cuarto' : M[id].vista, base = { buro: 'buroMadera' };
  const casa = (id, m, extra = {}) => D.casa({ tipo: 'estudio', vista: vistaDe(id), pared: 'crema', piso: 'miel', muebles: { ...base, ...m }, ...extra });
  const sin = TANDA15B.filter(id => iguales(casa(id, {}), casa(id, { [M[id].lugar]: id })) || iguales(casa(id, {}, { noche: true }), casa(id, { [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 6);
  revisa(!sin.length, 'cada uno se ve en su cuarto, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (const a of TANDA15B) for (const j of Object.keys(M)) if (j !== a && M[j].lugar === M[a].lugar && iguales(casa(a, { [M[a].lugar]: a }), casa(a, { [M[j].lugar]: j }))) igual.push(a + ' = ' + j);
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // las lucecitas nuevas se ven en todos los cuartos
  const noLuz = ['cortinaLuces', 'lucesFotos', 'lucesLed'].filter(id => Object.keys(BB.VISTAS).some(v => iguales(D.casa({ vista: v, muebles: {} }), D.casa({ vista: v, muebles: { luces: id } }))));
  revisa(M.cortinaLuces.vista === 'todas' && !noLuz.length, 'las lucecitas nuevas se ven en todos los cuartos', noLuz);
  // las cortinas largas llegan al piso y las de tul dejan ver la ventana
  const ct = id => { const c = new BB.Capa(160, 192); D.DIBUJOS[id](c); return c; };
  revisa(ct('cortinasLargas').hay(25, 130) && !ct('cortinasTul').hay(25, 130) && [...Array(10)].some((_, i) => !ct('cortinasTul').hay(24 + i, 60)), 'las cortinas largas llegan al piso y las de tul son transparentes');
  // de noche, las velas y el neón dan luz
  const lum = (c, x0, y0) => { let s = 0; for (let y = y0 - 20; y < y0 + 20; y++) for (let x = x0 - 20; x < x0 + 20; x++) s += BB.lum(c.get(x, y)); return s; };
  const apag = ['velaVaso', 'velasPilar', 'velasConicas', 'farol', 'velaBurbuja', 'letreroNeon'].filter(id => { const [x, y] = id === 'letreroNeon' ? [28, 68] : [60, 100]; return lum(casa(id, { [M[id].lugar]: id }, { noche: true }), x, y) <= lum(casa(id, {}, { noche: true }), x, y); });
  revisa(!apag.length, 'las velas y el letrero de neón alumbran de noche', apag);
  const s = L.nueva({}, '', 9), mal = TANDA15B.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length, 'cada uno se pone de un toque', mal);
}
