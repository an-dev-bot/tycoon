import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Fase 2 parte 18: 20 peinados nuevos (3 sueltos, 3 cortos, 3 medias colas, 3 trenzas, 4 colas y 4 chongos)';

// los peinados que trae esta parte, por familia, y el peinado de antes tras el que va cada familia
const FAMILIAS = {
  sueltos: ['trencita', ['rizosFleco', 'ondasLado', 'hime']],
  cortos: ['bobOndas', ['lobo', 'bobFrances', 'pixie']],
  medias: ['mediaPinzas', ['mediaEspacio', 'mediaCorona', 'mediaGarra']],
  trenzas: ['corona', ['holandesas', 'cascada', 'coletaTrenzada']],
  colas: ['coletasBajas', ['coletasAltas', 'coletaFleco', 'coletaPanuelo', 'coletaEnvuelta']],
  chongos: ['chongoLadoLiso', ['frances', 'chongoMechones', 'chongoTrenzado', 'chongosBajos']],
};
export const NUEVOS18 = Object.values(FAMILIAS).flatMap(([, l]) => l);

export default async function () {
  const BB = await cargar(), D = BB.PEINADOS, E = BB.ELLA, o = { ...BB.APARIENCIA, ropa: {} }, ids = Object.keys(D);
  revisa(NUEVOS18.length === 20 && new Set(NUEVOS18).size === 20 && NUEVOS18.every(id => D[id]) && ids.length >= 68, `20 peinados nuevos, ${ids.length} en total`, NUEVOS18.filter(id => !D[id]));
  const fuera = Object.entries(FAMILIAS).filter(([, [antes, l]]) => l.some((id, i) => ids.indexOf(id) !== ids.indexOf(antes) + 1 + i)).map(([f]) => f);
  revisa(!fuera.length, 'cada uno va dentro de su familia, en el orden de la lista (sueltos, cortos, medias colas, trenzas, colas, chongos)', fuera);
  const malN = NUEVOS18.filter(id => !/\S{3}/.test(D[id].nombre) || !/\S{3}/.test(D[id].en) || !D[id].corto || D[id].corto.length > 18 || /'/.test(D[id].nombre + D[id].en) || DINERO.test(D[id].nombre + ' ' + D[id].en) || MARCAS.some(m => (D[id].nombre + ' ' + D[id].en).toLowerCase().includes(m)));
  const rep = k => ids.filter((id, i, l) => l.findIndex(j => D[j][k].toLowerCase() === D[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'cada uno con nombre en español e inglés y etiqueta corta, sin repetir, sin marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  const MINIS = [undefined, 'corto', 'chongo', 'coleta', 'espacio', 'bajo'];
  revisa(NUEVOS18.every(id => MINIS.includes(D[id].mini)), 'el monito de la ciudad sabe cómo dibujar cada uno', NUEVOS18.filter(id => !MINIS.includes(D[id].mini)));

  // se dibuja en las 4 complexiones y las 3 estaturas, pegado a la cabeza
  const mal = [];
  for (const cuerpo of Object.keys(BB.CUERPOS)) for (const estatura of [-5, 0, 5]) {
    const G = E.rig(cuerpo, estatura, o.prop);
    for (const id of NUEVOS18) {
      const p = E.pelo(G, { ...o, pelo: id }); let n = 0, y0 = 999, y1 = 0;
      for (const L of [p.atras, p.frente]) for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.hay(x, y)) { n++; y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      if (n < 150 || y0 < G.y0 - 16 || y0 > G.y0 + 1) mal.push(`${id} ${cuerpo} ${estatura}: ${n} px, de ${y0 - G.y0} a ${y1 - G.y0}`);
    }
  }
  revisa(!mal.length, '20 × 4 complexiones × 3 estaturas: cada peinado sale completo y pegado a la cabeza', mal.slice(0, 6));

  // el largo va con lo que es: los cortos no pasan de los hombros, los sueltos y las medias colas bajan, los chongos dejan libres los hombros
  const G = E.rig('promedio', 0, o.prop), hasta = id => { const p = E.pelo(G, { ...o, pelo: id }); let y1 = 0; for (const L of [p.atras, p.frente]) for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.hay(x, y)) y1 = Math.max(y1, y); return y1 - G.y0; };
  const largos = { rizosFleco: [48, 60], ondasLado: [55, 66], hime: [55, 66], lobo: [32, 42], bobFrances: [18, 26], pixie: [14, 22], mediaEspacio: [52, 64], mediaCorona: [52, 64], mediaGarra: [52, 64], holandesas: [44, 54], cascada: [55, 66], coletaTrenzada: [38, 50], coletasAltas: [22, 32], coletaFleco: [32, 44], coletaPanuelo: [32, 44], coletaEnvuelta: [28, 40], frances: [10, 26], chongoMechones: [18, 28], chongoTrenzado: [10, 26], chongosBajos: [20, 30] };
  const malL = NUEVOS18.filter(id => { const [a, b] = largos[id] || [0, -1], h = hasta(id); return h < a || h > b; }).map(id => id + ' ' + hasta(id));
  revisa(!malL.length, 'el pixie y el bob quedan cortos, los sueltos y las medias colas bajan y los chongos dejan libres los hombros', malL);

  // todos los peinados se distinguen entre sí, de lejos y de cerca, y las luces les pintan mechones
  const lejos = ids.map(id => E.figura({ ...o, pelo: id })), cerca = ids.map(id => BB.CERCA.cara({ ...o, pelo: id })), igual = [];
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) { if (iguales(lejos[i], lejos[j])) igual.push(ids[i] + ' = ' + ids[j] + ' (lejos)'); if (iguales(cerca[i], cerca[j])) igual.push(ids[i] + ' = ' + ids[j] + ' (cerca)'); }
  revisa(!igual.length, `los ${ids.length} peinados se ven distintos de lejos y de cerca`, igual);
  const sinLuces = NUEVOS18.filter(id => iguales(E.figura({ ...o, pelo: id }), E.figura({ ...o, pelo: id, luces: 'rubias' })) || iguales(E.figura({ ...o, pelo: id }), E.figura({ ...o, pelo: id, colorPelo: 'negro' })) || iguales(BB.CERCA.cara({ ...o, pelo: id }), BB.CERCA.cara({ ...o, pelo: id, luces: 'rubias' })));
  revisa(!sinLuces.length, 'cada uno toma el color del pelo y sus luces, de lejos y de cerca', sinLuces);

  // el pelo se mece en la escena, y en la ciudad el monito lleva su peinado
  const roto = []; for (const id of NUEVOS18) { try { E.figura({ ...o, pelo: id, mecer: 2 }); BB.CIUDAD && BB.CIUDAD.caminante && BB.CIUDAD.caminante({ ...o, pelo: id }, 1); } catch (e) { roto.push(id + ': ' + e.message); } }
  revisa(!roto.length, 'cada uno se mece y sale en la ciudad sin errores', roto);

  // el scrunchie se pone en la liga de cada peinado amarrado (y en la muñeca con los que no tienen liga)
  const C = BB.CATALOGO, sc = pelo => BB.VESTIR.acc(G, C.scrunchie.colores[0], C.scrunchie.q, { ...o, pelo }).cuerpo, alto = L => { for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (L.hay(x, y)) return y - G.y0; };
  const malS = [['mediaEspacio', -4, 2], ['coletaTrenzada', -6, 2], ['coletasAltas', -6, 2], ['coletaFleco', -6, 2], ['chongoMechones', -6, 2], ['chongoTrenzado', -6, 2], ['chongosBajos', 14, 20], ['pixie', 40, 120], ['hime', 40, 120], ['coletaEnvuelta', 40, 120]].filter(([id, a, b]) => { const y = alto(sc(id)); return !(y >= a && y <= b); }).map(([id]) => id + ' ' + alto(sc(id)));
  revisa(!malS.length, 'el scrunchie va en la liga del peinado, o en la muñeca si no tiene', malS);
}
