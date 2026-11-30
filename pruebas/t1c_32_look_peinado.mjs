import { cargar, revisa } from './comun.mjs';
export const titulo = 'Los looks guardados también guardan el peinado, el color de pelo, las luces y las uñas';

export default async function () {
  const BB = await cargar(), L = BB.L, P = Object.keys(BB.PEINADOS), C = Object.keys(BB.PELOS_COLOR), Lz = Object.keys(BB.LUCES);
  const K = ['color', 'forma', 'largo', 'acabado', 'diseno'], dis = u => u && K.map(k => u[k]).join('|');
  const s = L.nueva({}, '', 9); L.atuendoAzar(s); s.ap.pelo = P[3]; s.ap.colorPelo = C[2]; s.ap.luces = Lz[4];
  const ropa = { ...s.ropa }, manos = dis(s.unas.manos), pies = dis(s.unas.pies);
  revisa(L.guardaLook(s, 'Uno').ok && s.looks[0].pelo === P[3] && s.looks[0].colorPelo === C[2] && s.looks[0].luces === Lz[4] && dis(s.looks[0].unas.manos) === manos && dis(s.looks[0].unas.pies) === pies, 'guardar un look guarda el peinado, el color, las luces y las uñas que trae');
  // se cambia todo y luego se pone el look
  let n = 0; do { L.atuendoAzar(s); n++; } while (n < 20 && (dis(s.unas.manos) === manos || s.ap.colorPelo === C[2]));
  s.ap.pelo = P[7]; s.ap.luces = Lz[1]; s.unas.manos.dias = 5;
  revisa(L.poneLook(s, 0).ok && s.ap.pelo === P[3] && s.ap.colorPelo === C[2] && s.ap.luces === Lz[4] && JSON.stringify(s.ropa) === JSON.stringify(ropa), 'ponerse el look le pone la ropa, el peinado, el color de pelo y las luces de ese look');
  revisa(dis(s.unas.manos) === manos && dis(s.unas.pies) === pies && dis(s.ap.manos) === manos && dis(s.ap.pies) === pies && !s.unas.manos.rota, 'y también las uñas de manos y pies: color, forma, largo, acabado y diseño');
  // un look con las uñas al natural se las quita
  L.quitarUnas(s, 'manos'); L.quitarUnas(s, 'pies'); L.guardaLook(s, 'Sin uñas'); L.atuendoAzar(s);
  revisa(L.poneLook(s, 1).ok && !s.unas.manos && !s.unas.pies, 'un look guardado sin uñas pintadas las deja al natural');
  // un look viejo (solo ropa) no le cambia el pelo ni las uñas
  s.looks.push({ nombre: 'Viejo', ropa: { ...ropa } }); L.atuendoAzar(s); s.ap.pelo = P[5];
  const antes = JSON.stringify([s.ap.colorPelo, s.ap.luces, dis(s.unas.manos), dis(s.unas.pies)]);
  revisa(L.poneLook(s, 2).ok && s.ap.pelo === P[5] && JSON.stringify([s.ap.colorPelo, s.ap.luces, dis(s.unas.manos), dis(s.unas.pies)]) === antes, 'un look guardado antes (sin esos datos) deja el pelo y las uñas como están');
  // reemplazar un look guarda lo nuevo
  s.ap.pelo = P[9]; s.ap.colorPelo = C[5]; L.guardaLook(s, 'Uno', 0);
  revisa(s.looks[0].pelo === P[9] && s.looks[0].colorPelo === C[5], 'al volver a guardar un look se actualiza');
  revisa(JSON.parse(JSON.stringify(s.looks[0])).unas.manos !== undefined, 'el look se guarda bien en la partida');
}
