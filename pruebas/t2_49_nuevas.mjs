import { cargar, revisa } from './comun.mjs';
import { MARCAS } from './t1b_03_catalogo.mjs';
import { DINERO } from './t1b_09_telefono.mjs';
export const titulo = 'Fase 2 parte 8: cosas nuevas en cada lugar: arte en el latte, ver pasar a la gente, columpios, papalote, patos, mascarilla, trenza, hornear, yoga, diario, pasarela; y con amigas: juego de mesa, columpios, trenzas, hornear';
export const SOLAS = { cafe: ['arteLatte', 'verGente'], parque: ['columpios', 'papalote', 'alimentarPatos'], salon: ['mascarilla', 'trenza'], casa: ['hornearSola', 'yoga', 'diario'], probador: ['pasarela'] };
export const AMIGAS = { cafe: 'juegoMesa', parque: 'columpiosJuntas', salon: 'trenzasJuntas', casa: 'hornearAmigas' };

export default async function () {
  const BB = await cargar(), L = BB.L, G = BB.GENTE, E = BB.ECO, T = BB.TEXTOS;
  // 1. sola: existen, en su lugar, y suben el ánimo más de lo que pasa el tiempo
  { const mal = [];
    for (const [lugar, ks] of Object.entries(SOLAS)) for (const k of ks) { const a = E.actividades[k];
      if (!a || a.lugar !== lugar || !(a.animo > a.horas * E.animo.porHora)) mal.push(k + ' datos');
      if (!T.es['act_' + k] || !T.en['act_' + k] || !BB.ICONOS[k] || !BB.ANIMA[k]) mal.push(k + ' nombre/icono/animación');
      if (lugar !== 'casa' && (!T.es['al_' + k] || !T.en['al_' + k])) mal.push(k + ' recuerdo'); }
    revisa(!mal.length, 'cada una: en su lugar, nombre, iconito, animación y recuerdo, en los dos idiomas', mal); }
  // 2. hacerlas: suben el ánimo; las de la ciudad quedan en el álbum
  { const mal = [];
    for (const [lugar, ks] of Object.entries(SOLAS)) for (const k of ks) { const s = L.nueva({}, 'Mía', 4901); s.tutorial = 0; s.lugar = lugar; s.hora = 12; s.animo = 50; s.casa.suciedad = 0; const al = s.album.length, r = L.actividad(s, k);
      if (!r.ok || !(s.animo > 50)) mal.push(k + ' ' + JSON.stringify(r)); if (lugar !== 'casa' && (s.album.length !== al + 1 || s.album[0].k !== k)) mal.push(k + ' álbum'); }
    revisa(!mal.length, 'las nuevas suben el ánimo y las de la ciudad quedan en el álbum', mal); }
  // 3. con amigas
  { const mal = [];
    for (const [lugar, k] of Object.entries(AMIGAS)) { const s = L.nueva({}, 'Mía', 4902); s.tutorial = 0; s.hora = 9; if (lugar !== 'casa') L.ir(s, lugar); s.hora = 12; s.platica = null; s.conQuien = null; s.tambien = []; s.gente.amelie.conocida = true; G.invitar(s, 'amelie'); s.platica = null;
      const l = G.lista(s), n = s.gente.amelie.nivel, r = l.includes(k) ? G.salir(s, k) : { ok: false };
      if (!r.ok || !(s.gente.amelie.nivel > n) || s.album[0].k !== 'sal_' + k) mal.push(lugar + ':' + k + ' ' + JSON.stringify(l));
      if (!T.es['act_' + k] || !T.en['act_' + k] || !T.es['al_sal_' + k] || !T.en['al_sal_' + k] || !BB.ICONOS['sal_' + k] || !BB.ANIMA[k]) mal.push(k + ' textos'); }
    revisa(!mal.length, 'con una amiga: juego de mesa, columpios, trenzas y hornear juntas', mal); }
  // 4. textos limpios
  { const ks = [...Object.values(SOLAS).flat().flatMap(k => ['act_' + k, 'al_' + k]), ...Object.values(AMIGAS).flatMap(k => ['act_' + k, 'al_sal_' + k])], txt = ks.flatMap(k => [T.es[k], T.en[k]]).filter(Boolean);
    const mal = txt.filter(x => DINERO.test(x) || MARCAS.some(m => x.toLowerCase().includes(m)) || x.includes("'"));
    revisa(!mal.length, 'sin dinero, sin marcas y con el apóstrofo bonito', mal); }
}
