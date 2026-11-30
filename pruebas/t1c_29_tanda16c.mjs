import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 16c del catálogo: 29 estilos de sala, comedor y cocina, baño, escritorio y vestidor';

export const TANDA16C = ['parisinaClasica', 'salaMinimal', 'chaletNevado', 'penthouseNoche', 'salonMusica', 'salaNavidad', 'salaLucecitas', 'penthouseConcreto', 'cremaBorrega', 'rinconLectura', 'rinconTocadiscos', 'cabanaCristal', 'salaMenta',
  'cocinaArcos', 'cocinaBlanca', 'cocinaMar', 'plantaAbierta', 'marmolOscuro', 'azulNavidad', 'maderaBarro', 'cocinitaAcogedora', 'cocinaCampestre', 'comedorIntimo',
  'banoMarmol', 'banoSpa', 'tocadorRomantico', 'trabajoRosa', 'estudioPilates', 'vestidorBlanco'];
const CON_VENTANA = ['cuarto', 'sala', 'comedor'];

export default async function () {
  const BB = await cargar(), E = BB.ESTILOS, M = BB.MUEBLES, L = BB.L, D = BB.DEPA;
  const por = v => TANDA16C.filter(id => E[id] && E[id].vista === v).length;
  revisa(TANDA16C.every(id => E[id]) && por('sala') === 13 && por('comedor') === 10 && por('bano') === 2 && por('cocina') === 2 && por('vestidor') === 2, '13 de sala, 10 de comedor y cocina, 2 de baño, 2 de escritorio y 2 de vestidor', TANDA16C.filter(id => !E[id]));
  const malN = Object.keys(E).filter(id => { const t = E[id].nombre + ' ' + E[id].en; return !/\S{3}/.test(E[id].nombre) || !/\S{3}/.test(E[id].en) || 'precio' in E[id] || DINERO.test(t) || MARCAS.some(m => t.toLowerCase().includes(m)); });
  const rep = k => Object.keys(E).filter((id, i, l) => l.findIndex(j => E[j][k].toLowerCase() === E[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir con ningún otro estilo, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  const mal = TANDA16C.filter(id => { const e = E[id]; return !BB.PAREDES[e.pared] || !BB.PISOS[e.piso] || (CON_VENTANA.includes(e.vista) ? !BB.VENTANAS[e.ventana] : 'ventana' in e) || Object.entries(e.muebles).some(([l, m]) => !M[m] || M[m].lugar !== l || ![e.vista, 'todas'].includes(M[m].vista)) || Object.keys(e.muebles).length < 4; });
  revisa(!mal.length, 'cada estilo usa piezas que existen, en su lugar y en su cuarto (y ventana solo donde hay)', mal);
  const casa = id => D.casa({ tipo: 'estudio', ...E[id] });
  const igual = []; TANDA16C.forEach((a, i) => TANDA16C.slice(i + 1).forEach(b => { if (E[a].vista === E[b].vista && iguales(casa(a), casa(b))) igual.push(a + ' = ' + b); }));
  revisa(!igual.length, 'ningún estilo se ve igual a otro de su cuarto', igual);
  // en el baño, los pisos del estilo se ven (son de loseta)
  revisa(['banoMarmol', 'banoSpa'].every(id => !iguales(casa(id), D.casa({ tipo: 'estudio', ...E[id], piso: 'blanco' }))), 'los baños usan pisos de loseta que sí se ven');
  // ponerlos uno tras otro: cada uno queda igual a su miniatura, y la recámara no se toca
  const t = L.nueva({}, '', 9); L.estilo(t, 'coquetaPastel'); const cama = t.casa.muebles.cama;
  const malP = TANDA16C.filter(id => { if (!L.estilo(t, id).ok) return true; const c = t.casa; return !iguales(D.casa({ tipo: 'estudio', vista: E[id].vista, pared: c.pared, piso: c.piso, ventana: c.ventana, muebles: c.muebles, pos: c.pos }), D.casa({ tipo: 'estudio', ...E[id], ventana: E[id].ventana || c.ventana })); });
  revisa(!malP.length && t.casa.muebles.cama === cama, 'cada estilo queda igual a su miniatura y no toca la recámara', malP);
  const vistas = Object.keys(BB.VISTAS).filter(v => v !== 'entrada');
  revisa(vistas.every(v => Object.keys(E).some(id => E[id].vista === v)), 'todos los cuartos que se decoran ya tienen estilos', vistas.filter(v => !Object.keys(E).some(id => E[id].vista === v)));
}
