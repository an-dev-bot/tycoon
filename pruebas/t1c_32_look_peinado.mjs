import { cargar, revisa } from './comun.mjs';
export const titulo = 'Los looks guardados también guardan el peinado';

export default async function () {
  const BB = await cargar(), L = BB.L, P = Object.keys(BB.PEINADOS);
  const s = L.nueva({}, '', 9); L.atuendoAzar(s); s.ap.pelo = P[3];
  const ropa = { ...s.ropa }; revisa(L.guardaLook(s, 'Uno').ok && s.looks[0].pelo === P[3], 'guardar un look guarda el peinado que trae');
  L.atuendoAzar(s); s.ap.pelo = P[7];
  revisa(L.poneLook(s, 0).ok && s.ap.pelo === P[3] && JSON.stringify(s.ropa) === JSON.stringify(ropa), 'ponerse el look le pone la ropa y el peinado de ese look');
  // un look viejo (sin peinado) no le cambia el pelo
  s.looks.push({ nombre: 'Viejo', ropa: { ...ropa } }); s.ap.pelo = P[5];
  revisa(L.poneLook(s, 1).ok && s.ap.pelo === P[5], 'un look guardado antes (sin peinado) deja el pelo como está');
  // reemplazar un look guarda el peinado nuevo
  s.ap.pelo = P[9]; L.guardaLook(s, 'Uno', 0);
  revisa(s.looks[0].pelo === P[9], 'al volver a guardar un look se actualiza su peinado');
}
