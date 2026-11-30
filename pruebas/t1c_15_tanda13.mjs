import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 13 del catálogo: uñas (6 colores, formas ovalada y stiletto, acabado perlado, pedrería y líneas)';

export const TANDA13 = { UNAS_COLOR: ['grisAzulado', 'gris', 'dorado', 'plateado', 'frambuesa', 'terracota'], UNAS_FORMA: ['ovalada', 'stiletto'], UNAS_ACABADO: ['perlado'], UNAS_DISENO: ['pedreria', 'lineas'] };
const CLAVE = { UNAS_COLOR: 'color', UNAS_FORMA: 'forma', UNAS_ACABADO: 'acabado', UNAS_DISENO: 'diseno' };

export default async function () {
  const BB = await cargar(), L = BB.L, E = BB.ELLA, o = { ...BB.APARIENCIA, ropa: {} }, u0 = { color: 'nude', forma: 'almendra', largo: 'media', acabado: 'brillante', diseno: 'ninguno' };
  const faltan = Object.entries(TANDA13).flatMap(([d, ids]) => ids.filter(id => !BB[d][id]).map(id => d + '.' + id));
  revisa(!faltan.length, '6 colores, 2 formas, 1 acabado y 2 diseños nuevos', faltan);
  const malN = Object.entries(TANDA13).flatMap(([d, ids]) => ids.map(id => BB[d][id]).filter(x => !/\S{3}/.test(x.nombre) || !/\S{3}/.test(x.en) || x.casa || DINERO.test(x.nombre + ' ' + x.en) || MARCAS.some(m => (x.nombre + ' ' + x.en).toLowerCase().includes(m))).map(x => x.nombre));
  const rep = D => Object.keys(D).filter((id, i, l) => l.findIndex(j => D[j].nombre.toLowerCase() === D[id].nombre.toLowerCase() || D[j].en.toLowerCase() === D[id].en.toLowerCase()) !== i);
  revisa(!malN.length && !Object.keys(TANDA13).some(d => rep(BB[d]).length), 'nombres en español e inglés, sin repetir, sin marcas ni dinero, y se hacen en el salón (no en casa)', malN);

  // cada cosa nueva se ve de cerca en manos y pies, y los colores y diseños también de lejos
  const sin = [];
  for (const [d, ids] of Object.entries(TANDA13)) for (const id of ids) for (const z of ['manos', 'pies']) {
    const k = CLAVE[d], b = { ...o, [z]: { ...u0, color: d === 'UNAS_COLOR' ? 'rosa' : 'nude' } }, con = { ...o, [z]: { ...b[z], [k]: id } };
    if (iguales(BB.CERCA[z](b), BB.CERCA[z](con))) sin.push(id + ' de cerca en ' + z);
    if (d !== 'UNAS_FORMA' && iguales(E.figura(b), E.figura(con))) sin.push(id + ' de lejos en ' + z);
  }
  revisa(!sin.length, 'cada cosa nueva se ve de cerca en manos y pies, y los colores, el perlado y los diseños también de lejos', sin);

  // las formas nuevas se notan con los 3 largos, y cualquier combinación se dibuja sin tronar
  const malF = [];
  for (const forma of TANDA13.UNAS_FORMA) for (const largo of Object.keys(BB.UNAS_LARGO)) for (const otra of Object.keys(BB.UNAS_FORMA)) if (otra !== forma && iguales(BB.CERCA.manos({ ...o, manos: { ...u0, largo, forma } }), BB.CERCA.manos({ ...o, manos: { ...u0, largo, forma: otra } }))) malF.push(`${forma} = ${otra} (${largo})`);
  revisa(!malF.length, 'ovalada y stiletto se distinguen de las demás formas en los 3 largos', malF);
  const roto = [];
  for (const color of TANDA13.UNAS_COLOR) for (const acabado of Object.keys(BB.UNAS_ACABADO)) for (const diseno of Object.keys(BB.UNAS_DISENO)) try { const u = { color, forma: 'stiletto', largo: 'larga', acabado, diseno }; BB.CERCA.manos({ ...o, manos: u }); BB.CERCA.pies({ ...o, pies: { ...u, forma: 'ovalada', largo: 'corta' } }); E.figura({ ...o, manos: u, pies: u }); } catch (e) { roto.push(color + ' ' + acabado + ' ' + diseno + ': ' + e.message); }
  revisa(!roto.length, 'cada color nuevo con cada acabado y cada diseño se dibuja en manos y pies', roto.slice(0, 4));
  // los metálicos brillan distinto a un color liso del mismo tono
  const metal = ['dorado', 'plateado'].filter(c => { const C = BB.UNAS_COLOR[c]; BB.UNAS_COLOR.__p = { ...C, metal: false }; const a = BB.CERCA.manos({ ...o, manos: { ...u0, color: c } }), b = BB.CERCA.manos({ ...o, manos: { ...u0, color: '__p' } }); delete BB.UNAS_COLOR.__p; return iguales(a, b); });
  revisa(!metal.length, 'el dorado y el plateado se ven metálicos', metal);

  // se pintan en el salón, en manos y pies por separado o iguales
  const s = L.nueva(); s.lugar = 'casa';
  L.unas(s, ['manos'], { color: 'frambuesa', forma: 'stiletto', largo: 'larga', acabado: 'perlado', diseno: 'pedreria' });
  L.unas(s, ['pies'], { color: 'terracota', forma: 'ovalada', largo: 'corta', acabado: 'brillante', diseno: 'lineas' });
  revisa(s.ap.manos && s.ap.manos.forma === 'stiletto' && s.ap.manos.diseno === 'pedreria' && s.ap.pies && s.ap.pies.color === 'terracota' && s.ap.pies.diseno === 'lineas', 'se ponen en manos y en pies por separado');
}
