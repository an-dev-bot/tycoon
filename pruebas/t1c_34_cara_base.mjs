import { cargar, revisa } from './comun.mjs';
export const titulo = 'Todas las chicas tienen la misma cara y cuerpo base; ella empieza así y lo demás puede variar';

export default async function () {
  const BB = await cargar(), L = BB.L, C = BB.CARA_BASE;
  const D = { piel: BB.PIELES, forma: BB.FORMAS, ojos_: BB.OJOS, cejas: BB.CEJAS, nariz: BB.NARICES, labios: BB.LABIOS, cuerpo: BB.CUERPOS };
  const esperado = { piel: 'porcelana', forma: 'corazon', ojos_: 'redondos', cejas: 'tupidas', nariz: 'fina', labios: 'corazon', cuerpo: 'delgada', estatura: 0, prop: { hombros: -1, cintura: 1, cadera: 1, piernas: 1 } };
  revisa(C && JSON.stringify(C) === JSON.stringify(esperado) && Object.keys(D).every(k => D[k][C[k]]), 'la cara y el cuerpo base: porcelana, corazón, ojos redondos, cejas tupidas, nariz fina, labios de corazón, delgada, estatura media, hombros −1, cintura, cadera y piernas +1');
  const s = L.nueva({}, '', 9), mal = Object.keys(esperado).filter(k => JSON.stringify(s.ap[k]) !== JSON.stringify(esperado[k]));
  revisa(!mal.length, 'una partida nueva empieza con esa cara y cuerpo', mal);
  // la jugadora la puede cambiar, y cambiarla no toca la base de las demás
  const t = L.nueva({ piel: 'cacao', forma: 'ovalada', prop: { hombros: 1, cintura: 0, cadera: 0, piernas: 0 } }, '', 9); t.ap.prop.cintura = -1;
  revisa(t.ap.piel === 'cacao' && t.ap.forma === 'ovalada' && BB.APARIENCIA.prop.cintura === 1 && C.prop.cintura === 1 && C.piel === 'porcelana', 'se puede cambiar al crearla sin mover la base');
  // la figura se dibuja con la base en las 3 estaturas
  let roto = ''; for (const estatura of [-5, 0, 5]) try { BB.ELLA.figura({ ...BB.APARIENCIA, estatura, ropa: {} }); } catch (e) { roto = e.message; }
  revisa(!roto, 'se dibuja bien', roto);
}
