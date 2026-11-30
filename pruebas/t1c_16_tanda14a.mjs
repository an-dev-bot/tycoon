import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 14a del catálogo: 13 camas y 7 burós y mesitas';

export const TANDA14A = ['camaCapitonadaCrema', 'camaCapitonadaGris', 'camaPlataforma', 'camaDosel', 'camaCanales', 'camaNube', 'camaPeluda', 'camaTerciopelo', 'camaFrancesa', 'camaArco', 'camaCajones', 'camaRedonda', 'camaLed',
  'buroFlores', 'buroMadera', 'comoda', 'mesitaTronco', 'mesitaRedonda', 'mesaMarmol', 'mesaEspejo'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(TANDA14A.every(id => M[id] && D.DIBUJOS[id]), '20 muebles nuevos, cada uno con su dibujo', TANDA14A.filter(id => !M[id] || !D.DIBUJOS[id]));
  const malN = TANDA14A.filter(id => !/\S{3}/.test(M[id].nombre) || !/\S{3}/.test(M[id].en) || 'precio' in M[id] || DINERO.test(M[id].nombre + ' ' + M[id].en) || MARCAS.some(m => (M[id].nombre + ' ' + M[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(M).filter((id, i, l) => l.findIndex(j => M[j][k].toLowerCase() === M[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);

  // cada uno se ve en su cuarto, de día y de noche, con miniatura, y ninguno es igual a otro de su lugar
  const casa = (muebles, extra = {}) => D.casa({ tipo: 'estudio', vista: 'cuarto', pared: 'gris', piso: 'gastado', muebles, ...extra });
  const sin = TANDA14A.filter(id => iguales(casa({}), casa({ [M[id].lugar]: id })) || iguales(casa({}, { noche: true }), casa({ [M[id].lugar]: id }, { noche: true })) || D.mini(id).w < 8);
  revisa(!sin.length, 'cada uno se ve en el cuarto, de día y de noche, y tiene miniatura', sin);
  const igual = []; for (const lugar of ['cama', 'buro']) { const ids = Object.keys(M).filter(id => M[id].lugar === lugar), fs = ids.map(id => casa({ [lugar]: id })); for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) if (iguales(fs[i], fs[j])) igual.push(ids[i] + ' = ' + ids[j]); }
  revisa(!igual.length, 'ninguna cama ni buró se ve igual a otro', igual);

  // en las camas bajitas la cobija, los cojines y el peluche bajan con el colchón
  const alto = (cama, hijo) => { const p = D.pieza(hijo, { vista: 'cuarto', muebles: { cama, [hijo]: { cobija: 'cobijaPuntos', cojines: 'cojinesCorazon', peluche: 'peluche' }[hijo] } }); return p.y; };
  const malB = []; for (const id of TANDA14A.filter(id => M[id].lugar === 'cama')) for (const h of ['cobija', 'cojines', 'peluche']) if (alto(id, h) !== alto('camaCapitonada', h) + (M[id].dy || 0)) malB.push(id + ' ' + h);
  revisa(!malB.length, 'la cobija, los cojines y el peluche quedan sobre el colchón en cada cama', malB);
  // en cada buró la lámpara y las velas quedan encima, sin flotar ni hundirse
  const malL = TANDA14A.filter(id => M[id].lugar === 'buro').filter(id => { const T = casa({ buro: id, lampara: 'lamparaMesa' }), B = casa({ buro: id }); let tapa = 999; for (let y = 100; y < 140; y++) if (B.get(56, y) !== casa({}).get(56, y)) { tapa = y; break; } return tapa < 108 || tapa > 114 || iguales(T, B); });
  revisa(!malL.length, 'la tapa de cada buró queda a la altura de la lámpara', malL);
  // las camas con luz se prenden de noche
  const malLuz = TANDA14A.filter(id => M[id].luz).filter(id => { const n = casa({ cama: id }, { noche: true }), b = casa({ cama: 'camaCapitonada' }, { noche: true }), x = M[id].luz[0], y = M[id].luz[1] - 6; return BB.lum(n.get(x, y)) <= BB.lum(b.get(x, y)); });
  revisa(!malLuz.length, 'las camas con luz alumbran de noche', malLuz);

  // se ponen desde el primer día, se cambian por otra del mismo lugar, y con otro toque se guardan
  const s = L.nueva({}, '', 9), mal = [];
  for (const id of TANDA14A) { const r = L.ponerMueble(s, id); if (!r.ok || s.casa.muebles[M[id].lugar] !== id) mal.push(id); }
  revisa(!mal.length && s.casa.muebles.cama === 'camaLed' && s.casa.muebles.buro === 'mesaEspejo', 'cada uno se pone de un toque y reemplaza al de su lugar', mal);
  L.ponerMueble(s, 'mesaEspejo'); revisa(s.casa.muebles.buro === null && s.casa.tengo.some(t => t.id === 'mesaEspejo'), 'otro toque lo guarda');
  // se pueden mover como los demás
  const mv = D.movibles({ vista: 'cuarto', muebles: { cama: 'camaRedonda', buro: 'comoda', cojines: 'cojinesCorazon' } });
  revisa(mv.includes('cama') && mv.includes('buro') && mv.includes('cojines'), 'la cama, el buró y lo de encima se pueden acomodar', mv);
}
