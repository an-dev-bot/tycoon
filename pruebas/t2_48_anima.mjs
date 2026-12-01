import { cargar, revisa } from './comun.mjs';
export const titulo = 'Fase 2 parte 8: cada actividad tiene su animación cortita (cómo se mueven y qué cosita sale: vapor, páginas, notas, corazones…), también salidas, citas y lo especial';
export const ESPECIALES = ['evento', 'pastel', 'fiesta', 'sorpresa', 'aniversario', 'excursion', 'dormir'];
export const TODAS = BB => { const E = BB.ECO, g = E.gente; return [...new Set([...Object.keys(E.actividades), ...Object.values(g.actividades).flat(), ...g.casa, ...g.familia.casa, ...g.pareja.casa, ...Object.values(g.pareja.citas).flat(), ...ESPECIALES])]; };

export default async function () {
  const BB = await cargar(), A = BB.ANIMA;
  revisa(A && BB.ANIMA_MOV && BB.ANIMA_COSA && typeof BB.animaDe === 'function', 'existe la tabla de animaciones');
  if (!A) return;
  const todas = TODAS(BB), falta = todas.filter(k => !A[k]);
  revisa(!falta.length, `las ${todas.length} actividades, salidas, citas y lo especial tienen su animación`, falta);
  const mal = Object.entries(A).filter(([k, a]) => !BB.ANIMA_MOV.includes(a.mov) || !BB.ANIMA_COSA[a.cosa] || !BB.ICONOS[BB.ANIMA_COSA[a.cosa]]);
  revisa(!mal.length, 'cada una usa un movimiento que existe y una cosita con su dibujo', mal.map(([k]) => k));
  revisa(A.cafe.cosa === 'vapor' && A.leer.cosa === 'paginas' && ['columpio'].includes(A.columpios && A.columpios.mov) && A.dormir.cosa === 'zzz', 'las que dijiste: sorber (vapor), pasar páginas, columpiarse, dormir (zzz)', { cafe: A.cafe, leer: A.leer, columpios: A.columpios });
  revisa(BB.animaDe('loQueSea') && BB.ANIMA_MOV.includes(BB.animaDe('loQueSea').mov), 'algo sin animación propia igual se mueve tantito');
  const usadas = new Set(Object.values(A).map(a => a.cosa)); revisa(usadas.size >= 8, 'variedad: al menos 8 cositas distintas', [...usadas]);
}
