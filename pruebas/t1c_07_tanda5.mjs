import { revisa, iguales } from './comun.mjs';
import { revisaTanda } from './tanda_comun.mjs';
export const titulo = 'Tanda 5 del catálogo: 15 calzados (tenis, sandalias, pantuflas, botas, mocasines y patines)';

// las piezas que trae esta tanda (CATALOGO_FOTOS.md, «Calzado»)
export const TANDA5 = {
  calzado: ['tenisGruesos', 'sandaliasTiras', 'pantuflasBorrega', 'pantuflasAnimal', 'flatsListones', 'botasAguadas', 'botasNieve', 'sandaliaCuna', 'sandaliaTacon', 'mocasines', 'sandaliaDedo', 'pantuflasSatin', 'botasLluvia', 'zuecos', 'patines'],
};

export default async function () {
  const { BB } = await revisaTanda(TANDA5), C = BB.CATALOGO, E = BB.ELLA, V = BB.VESTIR;
  revisa(TANDA5.calzado.length === 15, '15 calzados nuevos, como dice el inventario');
  revisa(TANDA5.calzado.every(id => C[id].capa === 'pies'), 'todos van en los pies');

  // cada detalle nuevo del dibujo se nota, en los 4 cuerpos
  const mal = [], detalles = [['pantuflasAnimal', 'carita'], ['flatsListones', 'listones'], ['botasAguadas', 'aguada'], ['mocasines', 'bocado'], ['patines', 'cuchilla'], ['sandaliaCuna', 'cuna']];
  for (const cuerpo of Object.keys(BB.CUERPOS)) {
    const G = E.rig(cuerpo, 0, BB.APARIENCIA.prop), dib = (id, q) => V[C[id].dibujo](G, C[id].colores[0], q, {}).cuerpo;
    for (const [id, k] of detalles) if (iguales(dib(id, C[id].q), dib(id, { ...C[id].q, [k]: undefined }))) mal.push(`${id} (${k}) ${cuerpo}`);
    if (iguales(dib('sandaliaTacon', C.sandaliaTacon.q), dib('sandaliaTacon', { ...C.sandaliaTacon.q, tacon: 1 }))) mal.push('tacón cuadrado ' + cuerpo);
    if (iguales(dib('sandaliaDedo', C.sandaliaDedo.q), dib('sandaliaDedo', { ...C.sandaliaDedo.q, tipo: 'tiras' }))) mal.push('sandalia de dedo ' + cuerpo);
  }
  revisa(!mal.length, 'carita de ovejita, listones, arrugas de bota aguada, bocado del mocasín, cuchilla del patín, cuña, tacón cuadrado y tira de dedo se ven', mal);

  // las botas de caña van sobre los calentadores; las abiertas dejan ver las uñas (lo revisa también la prueba de pies)
  const cana = TANDA5.calzado.filter(id => C[id].q.cana === 'media' || C[id].q.cana === 'alta');
  revisa(cana.every(id => C[id].alto), 'las botas de caña media o alta van por encima de los calentadores', cana.filter(id => !C[id].alto));
  const ROJO = BB.col('#d23a4e'), abiertas = TANDA5.calzado.filter(id => C[id].dibujo === 'sandalia'), sinUnas = [];
  for (const id of abiertas) { const f = E.figura({ ...BB.APARIENCIA, pies: { color: 'rojo' }, ropa: { pies: { id, color: C[id].colores[0] } }, sinSombra: true }); let n = 0; for (let y = E.SUELO - 8; y < E.H; y++) for (let x = 0; x < E.W; x++) if (f.d[y * E.W + x] === ROJO) n++; if (n < 6) sinUnas.push(id + ' ' + n); }
  revisa(abiertas.length === 5 && !sinUnas.length, 'las 5 sandalias y pantuflas abiertas dejan ver las uñas pintadas', sinUnas);
}
