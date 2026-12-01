import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 5: qué es cada una para ella (Tu mamá, Tu mentora, Amigas · 💗, Saliendo 💗, Tu novia 💗, tiene novia) en los dos idiomas';

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, I = BB.I;
  if (!G.etiqueta) { revisa(false, 'existe G.etiqueta'); return; }
  I.pon('es');
  const s = L.nueva({}, 'Mía', 1290); for (const id of ['liesel', 'saskia', 'kasia']) s.gente[id].conocida = true;
  const r = id => I.T('g_rango_' + G.rango(s.gente[id].nivel));
  revisa(G.etiqueta(s, 'mama') === 'Tu mamá' && G.etiqueta(s, 'mentora') === 'Tu mentora', 'mamá dice «Tu mamá» e Ilona «Tu mentora»', [G.etiqueta(s, 'mama'), G.etiqueta(s, 'mentora')]);
  revisa(G.etiqueta(s, 'amelie') === r('amelie') + ' · 💗', 'una amiga sin novia: su rango y un corazoncito (se puede enamorar)', G.etiqueta(s, 'amelie'));
  revisa(G.etiqueta(s, 'giulia') === r('giulia') + ' · tiene novia', 'Giulia: su rango y «tiene novia»', G.etiqueta(s, 'giulia'));
  s.gente.liesel.estado = 'saliendo';
  revisa(G.etiqueta(s, 'liesel') === 'Saliendo 💗', 'con la que sale: «Saliendo 💗»', G.etiqueta(s, 'liesel'));
  s.gente.liesel.estado = 'novias';
  revisa(G.etiqueta(s, 'liesel') === 'Tu novia 💗', 'su novia: «Tu novia 💗»', G.etiqueta(s, 'liesel'));
  revisa(G.etiqueta(s, 'amelie') === r('amelie') && G.etiqueta(s, 'saskia') === r('saskia'), 'si ya tiene novia, las demás ya no llevan corazoncito', [G.etiqueta(s, 'amelie'), G.etiqueta(s, 'saskia')]);
  I.pon('en');
  revisa(G.etiqueta(s, 'mama') === 'Your mom' && G.etiqueta(s, 'liesel') === 'Your girlfriend 💗' && G.etiqueta(s, 'giulia').endsWith(' · has a girlfriend'), 'en inglés: Your mom, Your girlfriend 💗, has a girlfriend', [G.etiqueta(s, 'mama'), G.etiqueta(s, 'liesel'), G.etiqueta(s, 'giulia')]);
  s.gente.liesel.estado = 'saliendo';
  revisa(G.etiqueta(s, 'liesel') === 'Dating 💗' && G.etiqueta(s, 'mentora') === 'Your mentor', 'en inglés: Dating 💗, Your mentor');
  I.pon('es');
}
