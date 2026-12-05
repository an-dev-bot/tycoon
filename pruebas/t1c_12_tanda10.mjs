import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 10 del catálogo: 36 peinados nuevos (sueltos, cortos, medias colas, trenzas, colas y chongos)';

// los peinados que trae esta tanda (CATALOGO_FOTOS.md, «Peinado»)
export const TANDA10 = ['ondasSueltas', 'pluma', 'mariposa', 'viento', 'trencita', 'melena', 'flecoHombros', 'bob', 'bobOndas', 'mediaOndas', 'mediaFleco', 'abombada', 'coletitas', 'mediaTrenzas', 'mediaPinzas',
  'corona', 'coletaMono', 'burbujas', 'coletaBaja', 'coletasBajas', 'bailarina', 'pinza', 'colmena', 'chongoBajo', 'chongoPulido', 'chongoLado',
  // las variantes que el inventario juntaba en una fila (liso o rizado, normal o de espiga, con o sin fleco...)
  'chongoRizado', 'mediaSatin', 'mediaMonoFleco', 'coletaPulida', 'pinzaBaja', 'trenzaEspiga', 'espacioFleco', 'chongoLadoLiso', 'melenaCapas', 'trenzasLisas'];

export default async function () {
  const BB = await cargar(), D = BB.PEINADOS, E = BB.ELLA, o = { ...BB.APARIENCIA, ropa: {} };
  revisa(TANDA10.length === 36 && new Set(TANDA10).size === 36 && TANDA10.every(id => D[id]) && Object.keys(D).length >= 48, '36 peinados nuevos (26 y 10 variantes), y al menos 48 en total', TANDA10.filter(id => !D[id]));
  const malN = TANDA10.filter(id => !/\S{3}/.test(D[id].nombre) || !/\S{3}/.test(D[id].en) || !D[id].corto || DINERO.test(D[id].nombre + ' ' + D[id].en) || MARCAS.some(m => (D[id].nombre + ' ' + D[id].en).toLowerCase().includes(m)));
  const rep = k => Object.keys(D).filter((id, i, l) => l.findIndex(j => D[j][k].toLowerCase() === D[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'cada uno con nombre en español e inglés, sin repetir, sin marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);

  // se dibuja en las 4 complexiones y las 3 estaturas, pegado a la cabeza
  const mal = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) for (const estatura of [-5, 0, 5]) {
    const G = E.rig(cuerpo, estatura, o.prop);
    for (const id of TANDA10) {
      const p = E.pelo(G, { ...o, pelo: id }); let n = 0, y0 = 999, y1 = 0;
      for (const L of [p.atras, p.frente]) for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.hay(x, y)) { n++; y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      if (n < 150 || y0 < G.y0 - 16 || y0 > G.y0 + 1) mal.push(`${id} ${cuerpo} ${estatura}: ${n} px, de ${y0 - G.y0} a ${y1 - G.y0}`);
    }
  }
  revisa(!mal.length, '36 × 4 complexiones × 3 estaturas: cada peinado sale completo y pegado a la cabeza', mal.slice(0, 6));

  // el largo va con lo que es: los cortos llegan a los hombros, los sueltos más abajo, los chongos dejan libres los hombros
  const G = E.rig('promedio', 0, o.prop), hasta = id => { const p = E.pelo(G, { ...o, pelo: id }); let y1 = 0; for (const L of [p.atras, p.frente]) for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.hay(x, y)) y1 = Math.max(y1, y); return y1 - G.y0; };
  const largos = { bob: [22, 28], bobOndas: [22, 30], melena: [28, 36], melenaCapas: [28, 36], pinzaBaja: [24, 32], chongoRizado: [10, 26], flecoHombros: [28, 36], ondasSueltas: [55, 66], pluma: [55, 66], bailarina: [10, 26], pinza: [10, 26], colmena: [10, 26], chongoBajo: [24, 32], chongoPulido: [24, 32], corona: [10, 27], coletaBaja: [48, 56], coletasBajas: [45, 53] };
  const malL = Object.entries(largos).filter(([id, [a, b]]) => { const h = hasta(id); return h < a || h > b; }).map(([id]) => id + ' ' + hasta(id));
  revisa(!malL.length, 'los cortos llegan a los hombros, los largos abajo y los chongos dejan libres los hombros', malL);

  // los 38 se distinguen entre sí, de lejos y de cerca, y las luces les pintan mechones
  const ids = Object.keys(D), lejos = ids.map(id => E.figura({ ...o, pelo: id })), cerca = ids.map(id => BB.CERCA.cara({ ...o, pelo: id })), igual = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { if (iguales(lejos[i], lejos[j])) igual.push(ids[i] + ' = ' + ids[j] + ' (lejos)'); if (iguales(cerca[i], cerca[j])) igual.push(ids[i] + ' = ' + ids[j] + ' (cerca)'); }
  revisa(!igual.length, `los ${ids.length} peinados se ven distintos de lejos y de cerca`, igual);
  const sinLuces = TANDA10.filter(id => iguales(E.figura({ ...o, pelo: id }), E.figura({ ...o, pelo: id, luces: 'rubias' })) || iguales(E.figura({ ...o, pelo: id }), E.figura({ ...o, pelo: id, colorPelo: 'negro' })));
  revisa(!sinLuces.length, 'cada uno toma el color del pelo y sus luces', sinLuces);

  // el pelo se mece en la escena, y en la ciudad el monito lleva su peinado
  let roto = []; for (const id of TANDA10) { try { E.figura({ ...o, pelo: id, mecer: 2 }); BB.CIUDAD && BB.CIUDAD.caminante && BB.CIUDAD.caminante({ ...o, pelo: id }, 1); } catch (e) { roto.push(id + ': ' + e.message); } }
  revisa(!roto.length, 'cada uno se mece y sale en la ciudad sin errores', roto);

  // el scrunchie se pone en la liga de cada peinado amarrado (y en la muñeca con los que no tienen liga)
  const C = BB.CATALOGO, sc = pelo => BB.VESTIR.acc(G, C.scrunchie.colores[0], C.scrunchie.q, { ...o, pelo }).cuerpo, alto = L => { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.hay(x, y)) return y - G.y0; };
  const malS = [['bailarina', -6, 2], ['burbujas', -6, 2], ['coletitas', -4, 4], ['coletaBaja', 20, 28], ['coletasBajas', 20, 28], ['chongoLado', 13, 20], ['chongoRizado', -4, 0], ['coletaPulida', -6, 2], ['espacioFleco', -2, 4], ['chongoLadoLiso', 13, 20], ['pinzaBaja', 40, 120], ['pinza', 40, 120]].filter(([id, a, b]) => { const y = alto(sc(id)); return !(y >= a && y <= b); }).map(([id]) => id + ' ' + alto(sc(id)));
  revisa(!malS.length, 'el scrunchie va en la liga del peinado, o en la muñeca si no tiene', malS);
}
