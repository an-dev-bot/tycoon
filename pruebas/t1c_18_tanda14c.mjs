import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'Tanda 14c del catálogo: el baño con lugares propios (tina o regadera, lavabo y espejo) y 8 muebles';

export const TANDA14C = ['tinaExenta', 'tinaRosa', 'regaderaLluvia', 'lavaboPiedra', 'lavaboMarmol', 'espejoRedondo', 'espejoBarroco', 'espejoLedBano'];

export default async function () {
  const BB = await cargar(), M = BB.MUEBLES, D = BB.DEPA, L = BB.L;
  revisa(TANDA14C.every(id => M[id] && M[id].vista === 'bano' && BB.LUGARES_MUEBLE[M[id].lugar] && D.DIBUJOS[id]), '8 muebles de baño con su lugar y su dibujo');
  revisa(!TANDA14C.some(id => DINERO.test(M[id].nombre + ' ' + M[id].en)) && TANDA14C.every(id => /\S{3}/.test(M[id].nombre) && /\S{3}/.test(M[id].en)), 'nombre en español e inglés, sin dinero');
  const casa = (muebles, extra = {}) => D.casa({ tipo: 'estudio', vista: 'bano', pared: 'crema', piso: 'claro', muebles, ...extra });
  const sin = TANDA14C.filter(id => iguales(casa({}), casa({ [M[id].lugar]: id })) || D.mini(id).w < 8);
  revisa(!sin.length, 'cada uno se ve en el baño y tiene miniatura', sin);
  const igual = []; for (const lugar of ['tina', 'lavabo', 'espejoBano']) { const ids = TANDA14C.filter(id => M[id].lugar === lugar), fs = ids.map(id => casa({ [lugar]: id })); for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) if (iguales(fs[i], fs[j])) igual.push(ids[i] + ' = ' + ids[j]); }
  revisa(!igual.length, 'ninguno se ve igual a otro de su lugar', igual);
  // el baño vacío se ve igual que antes de esta tanda: tina con cortina, lavabo, espejo, inodoro, repisa y tapete
  const b = casa({}); let n = 0; for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (b.get(x, y) !== casa({}, { pared: 'gris' }).get(x, y)) n++;
  revisa(D.toca({ vista: 'bano' }).some(z => z.k === 'regadera') && b.hay(34, 120) && b.hay(100, 108) && b.hay(143, 122), 'el baño sencillo sigue con su tina, su lavabo y su inodoro, y la regadera se sigue tocando');
  const mv = D.movibles({ vista: 'bano', muebles: { lavabo: 'lavaboPiedra', espejoBano: 'espejoBarroco' } });
  revisa(mv.includes('lavabo') && mv.includes('espejoBano') && D.pieza('lavabo', { vista: 'bano', muebles: { lavabo: 'lavaboPiedra' } }).w > 10, 'el lavabo y el espejo se pueden acomodar', mv);
  const s = L.nueva({}, '', 9), mal = TANDA14C.filter(id => { const r = L.ponerMueble(s, id); return !r.ok || s.casa.muebles[M[id].lugar] !== id; });
  revisa(!mal.length, 'cada uno se pone de un toque', mal);
}
