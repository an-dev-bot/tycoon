import { cargar, revisa, iguales } from './comun.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
export const titulo = 'Tanda 16b del catálogo: 20 estilos de recámara que se ponen de un toque';

export const TANDA16B = ['coquetaPastel', 'minimalNeutra', 'vistaRascacielos', 'oscuraLujo', 'collageFotos', 'navidadNieve', 'piedraMadera', 'lucesPlantas', 'ensuenoRosa', 'rinconNevado',
  'blancaLucecitas', 'nidoCiudad', 'glamRosa', 'cabanaPeludita', 'francesaClasica', 'vintageLambrin', 'mosaicoOctagonal', 'lluviaVentana', 'aticoCabana', 'velasElegante'];

export default async function () {
  const BB = await cargar(), E = BB.ESTILOS, M = BB.MUEBLES, L = BB.L, D = BB.DEPA;
  revisa(TANDA16B.every(id => E[id] && E[id].vista === 'cuarto'), '20 estilos de recámara', TANDA16B.filter(id => !E[id]));
  const malN = Object.keys(E).filter(id => { const t = E[id].nombre + ' ' + E[id].en; return !/\S{3}/.test(E[id].nombre) || !/\S{3}/.test(E[id].en) || 'precio' in E[id] || DINERO.test(t) || MARCAS.some(m => t.toLowerCase().includes(m)); });
  const rep = k => Object.keys(E).filter((id, i, l) => l.findIndex(j => E[j][k].toLowerCase() === E[id][k].toLowerCase()) !== i);
  revisa(!malN.length && !rep('nombre').length && !rep('en').length, 'nombre en español e inglés, sin repetir, sin precio, marcas ni dinero', [...malN, ...rep('nombre'), ...rep('en')]);
  // todo lo que usa existe y va en su lugar: muebles de ese cuarto (o del techo), y la pared, el piso y la ventana existen
  const mal = Object.keys(E).filter(id => { const e = E[id]; return !BB.VISTAS[e.vista] || !BB.PAREDES[e.pared] || !BB.PISOS[e.piso] || !BB.VENTANAS[e.ventana] || Object.entries(e.muebles).some(([l, m]) => !M[m] || M[m].lugar !== l || ![e.vista, 'todas'].includes(M[m].vista)) || Object.keys(e.muebles).length < 6; });
  revisa(!mal.length, 'cada estilo usa piezas que existen, en su lugar y en su cuarto, con al menos 6 muebles', mal);
  const casa = id => D.casa({ tipo: 'estudio', ...E[id] });
  const igual = []; TANDA16B.forEach((a, i) => TANDA16B.slice(i + 1).forEach(b => { if (iguales(casa(a), casa(b))) igual.push(a + ' = ' + b); }));
  revisa(!igual.length, 'ningún estilo se ve igual a otro', igual);
  // ponerlo: quita lo de antes de ese cuarto (queda guardado), deja los otros cuartos y regresa las cosas a su lugar
  const s = L.nueva({}, '', 9); L.ponerMueble(s, 'camaRedonda'); L.ponerMueble(s, 'tapeteYoga'); L.acomodar(s, 'cama', -30, 10); L.ponerMueble(s, 'sofaCurvo' in M ? 'sofaCurvo' : Object.keys(M).find(k => M[k].lugar === 'sofa'));
  const sofa = s.casa.muebles.sofa, r = L.estilo(s, 'francesaClasica'), e = E.francesaClasica;
  revisa(r.ok && Object.entries(e.muebles).every(([l, m]) => s.casa.muebles[l] === m) && !s.casa.muebles.tapete && !s.casa.pos.cama, 'pone todos los muebles del estilo, quita los demás de la recámara y los regresa a su lugar');
  revisa(s.casa.muebles.sofa === sofa && s.casa.tengo.some(t => t.id === 'tapeteYoga') && s.casa.tengo.some(t => t.id === 'camaRedonda'), 'los otros cuartos no cambian y lo de antes se queda guardado');
  revisa(s.casa.pared === e.pared && s.casa.piso === e.piso && s.casa.ventana === e.ventana, 'pinta la pared, el piso y la ventana del estilo');
  const t = L.nueva({}, '', 9), malP = TANDA16B.filter(id => !L.estilo(t, id).ok || !iguales(D.casa({ tipo: 'estudio', vista: 'cuarto', pared: t.casa.pared, piso: t.casa.piso, ventana: t.casa.ventana, muebles: t.casa.muebles, pos: t.casa.pos }), casa(id)));
  revisa(!malP.length && !L.estilo(t, 'nada').ok, 'cada estilo queda igual a su miniatura (y uno que no existe no se pone)', malP);
  revisa(['deco_estilos', 'estilo_n', 'estilo_ninguno', 'estilo_poner', 'estilo_seguro'].every(k => BB.TEXTOS.es[k] && BB.TEXTOS.en[k]) && BB.ICONOS.estilos, 'la pestaña Estilos tiene icono y textos en los dos idiomas');
}
