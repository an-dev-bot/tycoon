import { cargar, iguales, revisa } from './comun.mjs';
export const titulo = 'Crear a la chica, y todo lo de belleza abierto y gratis';
export default async function () {
  const BB = await cargar(), L = BB.L, base = { ...BB.APARIENCIA, pelo: 'chongo', piercing: false, ropa: {} };
  const dib = o => [BB.ELLA.figura(o), BB.CERCA.cara(o)], distinto = (a, b) => !iguales(a[0], b[0]) || !iguales(a[1], b[1]);
  // cada opción se ve distinta de todas las demás de su grupo
  const grupo = (nombre, ids, con, dibuja = dib) => { const r = ids.map(id => dibuja(con(id))), mal = []; for (let i = 0; i < r.length; i++) for (let j = 0; j < i; j++) if (!distinto(r[i], r[j])) mal.push(ids[i] + '=' + ids[j]); revisa(!mal.length, `${nombre}: ${ids.length} opciones, todas distintas`, mal); };
  const cs = { piel: ['PIELES', 10], forma: ['FORMAS', 5], ojos_: ['OJOS', 6], iris: ['IRIS', 8], cejas: ['CEJAS', 5], pestanas: ['PESTANAS', 4], nariz: ['NARICES', 5], labios: ['LABIOS', 5], lunar: ['LUNARES', 5], cuerpo: ['CUERPOS', 4], pelo: ['PEINADOS', 68], colorPelo: ['PELOS_COLOR', 15], luces: ['LUCES', 9] };
  for (const k in cs) { const ids = Object.keys(BB[cs[k][0]]); revisa(ids.length === cs[k][1], `${k}: hay ${cs[k][1]}`, ids.length); grupo(k, ids, id => ({ ...base, [k]: id })); }
  grupo('pecas', Object.keys(BB.PECAS), id => ({ ...base, pecas: id }));
  grupo('piercing', [false, true], v => ({ ...base, piercing: v }));
  grupo('estatura', [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], v => ({ ...base, estatura: v }));
  for (const p in BB.PROPORCIONES) grupo('proporción ' + p, [-1, 0, 1], v => ({ ...base, prop: { ...base.prop, [p]: v } }));
  for (const [k, d, n] of [['delineado', 'DELINEADOS', 3], ['pestanas', 'PESTANAS_MK', 4], ['rubor', 'RUBORES', 5], ['labios', 'LABIALES', 8]]) { const ids = Object.keys(BB[d]); revisa(ids.length >= n, `maquillaje ${k}: hay al menos ${n}`, ids.length); grupo('maquillaje ' + k, [null, ...ids], id => ({ ...base, mk: id ? { [k]: id } : {} })); }
  grupo('gloss y mate', ['gloss', 'mate'], a => ({ ...base, mk: { labios: 'rosado', acabado: a } })); for (const k of ['brillo', 'glow']) grupo(k, [false, true], v => ({ ...base, mk: { [k]: v } }));
  const u0 = { color: 'rosa', forma: 'squoval', largo: 'media', acabado: 'brillante', diseno: 'ninguno' };
  for (const z of ['manos', 'pies']) for (const [k, d, n] of [['color', 'UNAS_COLOR', 22], ['forma', 'UNAS_FORMA', 6], ['largo', 'UNAS_LARGO', 3], ['acabado', 'UNAS_ACABADO', 5], ['diseno', 'UNAS_DISENO', 11]]) { const ids = Object.keys(BB[d]); revisa(ids.length === n, `uñas ${k}: ${n}`); grupo(`uñas de ${z}, ${k}`, ids, id => ({ ...base, [z]: { ...u0, [k]: id } }), o => [BB.CERCA[z](o), BB.CERCA[z](o)]); }
  grupo('expresión', ['contenta', 'normal', 'cansada', 'triste'], a => ({ ...base, animo: a })); grupo('granitos', [false, true], v => ({ ...base, granitos: v }));
  grupo('uñas despostilladas', [false, true], v => ({ ...base, manos: { ...u0, rota: v } }), o => [BB.CERCA.manos(o), BB.CERCA.manos(o)]);

  // todo es gratis y está abierto, en cualquier lugar y a cualquier hora
  const s = L.nueva({}, 'Prueba', 3);
  revisa(!('dinero' in s) && !('energia' in s) && !('hambre' in s) && !('propio' in s), 'una partida nueva no tiene dinero, energía, hambre ni cosas «compradas»', Object.keys(s));
  revisa(s.tutorial === 2, 'crearla ya es el paso 1 del tutorial: empieza en el 2');
  for (const [k, v] of [['piel', 'miel'], ['forma', 'redonda'], ['cuerpo', 'curvy'], ['estatura', 4], ['lunar', 'ojo'], ['piercing', true], ['prop', { cadera: 1 }]]) L.cara(s, k, v);
  revisa(s.ap.piel === 'miel' && s.ap.cuerpo === 'curvy' && s.ap.prop.cadera === 1, 'cara y cuerpo se cambian al instante');
  const h0 = s.hora, lugares = ['casa', 'cafe', 'parque', 'probador', 'salon'], malPelo = [];
  for (const k of ['pelo', 'colorPelo', 'luces']) { const D = { pelo: BB.PEINADOS, colorPelo: BB.PELOS_COLOR, luces: BB.LUCES }[k]; Object.keys(D).forEach((v, i) => { s.lugar = lugares[i % 5]; if (!L.pelo(s, k, v).ok || s.ap[k] !== v) malPelo.push(k + ' ' + v); }); }
  revisa(!malPelo.length && s.hora === h0, 'todos los peinados, colores y luces se ponen en cualquier lugar, sin gastar tiempo', malPelo);
  revisa(!L.pelo(s, 'pelo', 'noExiste').ok && !L.cara(s, 'pelo', 'rizos').ok, 'lo que no existe no se pone, y el pelo va por su propio camino');
  s.lugar = 'casa'; L.unas(s, ['manos'], { ...u0, largo: 'corta' }); revisa(s.ap.manos.largo === 'corta' && !s.ap.pies, 'uñas de manos y pies por separado'); L.unas(s, ['manos', 'pies'], { ...u0, diseno: 'corazones' }); revisa(s.ap.pies.diseno === 'corazones' && s.ap.manos.diseno === 'corazones', 'o las dos iguales');
  const mk = []; for (const [k, d] of [['delineado', 'DELINEADOS'], ['pestanas', 'PESTANAS_MK'], ['rubor', 'RUBORES'], ['labios', 'LABIALES']]) for (const v of Object.keys(BB[d])) { L.ponerMk(s, k, v); if (s.ap.mk[k] !== v) mk.push(k + ' ' + v); }
  revisa(!mk.length, 'todo el maquillaje se pone con un toque, sin tener que conseguirlo', mk);
  L.ponerMk(s, 'rubor', s.ap.mk.rubor); revisa(!s.ap.mk.rubor, 'otro toque lo quita');
  L.guardaMk(s); L.dormir(s); revisa(!Object.keys(s.ap.mk).length, 'en la noche se desmaquilla'); L.poneMkLook(s); revisa(s.ap.mk.labios && s.ap.mk.delineado, 'y su look de maquillaje vuelve con un toque');
}
