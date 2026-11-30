import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 15d del catálogo: adornos del escritorio, la barra de la cocina, el baño y el vestidor (6 lugares nuevos, 32 adornos)';

export const TANDA15D = ['calendarioEscritorio', 'lamparaEscritorio', 'libretaAgenda', 'tazaEstampada', 'termoPopote', 'vasoCafe', 'tabletSoporte', 'estucheAudifonos',
  'cafeteraItaliana', 'cafeteraCapsulas', 'hervidor', 'charolasGalletas', 'tazaLatte', 'vasoVidrio',
  'skincare', 'rodilloGuaSha', 'brochasVaso', 'cajaPanuelos', 'orquidea', 'esponjaBano', 'platitoJoyero', 'bascula', 'cestoRopa', 'toallasDobladas',
  'joyeroTerciopelo', 'cepilloPelo', 'espejoMano', 'paletaSombras', 'espejoBolsillo', 'maletaRigida', 'patinesHielo', 'cestoPlegable'];
const NUEVOS = ['escritorioAdorno', 'barraCocina', 'lavaboAdorno', 'pisoBano', 'bancaAdorno', 'pisoVestidor'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(NUEVOS.every(k => BB.LUGARES_MUEBLE[k]) && TANDA15D.every(id => M[id] && BB.VISTAS[M[id].vista] && NUEVOS.includes(M[id].lugar) && D.DIBUJOS[id]), '6 lugares nuevos y 32 adornos con su lugar y su dibujo', TANDA15D.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA15D.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  const casa = (id, m, extra = {}) => D.casa({ tipo: 'estudio', vista: M[id].vista, pared: 'crema', piso: 'miel', muebles: m, ...extra });
  const sin = TANDA15D.filter(id => iguales(casa(id, {}), casa(id, { [M[id].lugar]: id })) || iguales(casa(id, {}, { noche: true }), casa(id, { [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 4);
  revisa(!sin.length, 'cada uno se ve en su cuarto, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (const a of TANDA15D) for (const j of TANDA15D) if (a < j && M[j].lugar === M[a].lugar && iguales(casa(a, { [M[a].lugar]: a }), casa(a, { [M[j].lugar]: j }))) igual.push(a + ' = ' + j);
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // lo de encima va con su mueble: escritorio, lavabo y banca (sin banca sale una sencilla)
  const ok = (k, padre, idP, hijo, vista) => { const o1 = { vista, muebles: { [padre]: idP, [k]: hijo } }, o2 = { ...o1, pos: { [padre]: [6, 4] } }; const a = D.pieza(k, o1), b = D.pieza(k, o2); return b.x - a.x === 6 && b.y - a.y === 4; };
  revisa(ok('escritorioAdorno', 'escritorio', 'escritorio', 'tazaEstampada', 'cocina') && ok('lavaboAdorno', 'lavabo', 'lavaboMarmol', 'skincare', 'bano') && ok('bancaAdorno', 'banca', 'bancaMadera', 'joyeroTerciopelo', 'vestidor'), 'lo que va encima se mueve con su escritorio, lavabo o banca');
  revisa(!iguales(D.casa({ vista: 'vestidor', muebles: {} }), D.casa({ vista: 'vestidor', muebles: { bancaAdorno: 'cepilloPelo' } })) && D.casa({ vista: 'vestidor', muebles: { bancaAdorno: 'cepilloPelo' } }).hay(100, 140), 'sin banca, lo de encima sale sobre una banca sencilla');
  // nada flota: justo abajo de cada cosa encima hay mueble
  const flota = TANDA15D.filter(id => ['escritorioAdorno', 'lavaboAdorno', 'bancaAdorno'].includes(M[id].lugar)).filter(id => { const sola = new BB.Capa(160, 192); D.DIBUJOS[id](sola, {}); let yb = 0, xs = []; for (let y = 0; y < 192; y++) for (let x = 0; x < 160; x++) if (sola.hay(x, y)) { if (y > yb) { yb = y; xs = []; } if (y === yb) xs.push(x); } const c = casa(id, { [M[id].lugar]: id }); return !xs.some(x => c.hay(x, yb + 1) && c.get(x, yb + 1) !== casa(id, {}).get(x, yb + 1) || c.hay(x, yb + 1)); });
  revisa(!flota.length, 'lo de encima se apoya en su mueble', flota);
  const s = L.nueva({}, '', 9), mal = TANDA15D.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length, 'cada uno se pone de un toque', mal);
}
