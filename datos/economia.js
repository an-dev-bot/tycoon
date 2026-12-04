/* Los tiempos del juego: cuánto dura cada cosa que hace (en horas del juego) y cuánto le sube el ánimo.
   El ánimo es la única barra: nunca baja del piso y solo cambia su cara y su humor. */
(function (root) {
  'use strict';
  const BB = root.BB;
  BB.ECO = {
    inicio: { hora: 8, animo: 70 },
    animo: { piso: 30, tope: 100, diaSinNada: -4, porHora: 1, salida: 6,
      // (ánimo suave) a veces, al llegar a un lugar, un detallito: −3 a −5, con un mensaje amable; uno al día como mucho
      suceso: { prob: .15, min: 3, max: 5, lista: { llovizna: ['cafe', 'parque', 'salon', 'probador', 'panaderia', 'floreria', 'biblioteca', 'estudio', 'cine', 'centro', 'arcade', 'playa'], cuernitos: ['panaderia'], regadera: ['floreria'], silencio: ['biblioteca'], pintura: ['estudio'], aplauso: ['cine'], musica: ['centro'], record: ['arcade'], delfines: ['playa'], agujeta: '*', manga: ['cafe'], fila: ['cafe'], viento: ['parque'], paloma: ['parque'], esperar: ['salon'], ocupado: ['probador'], llaves: ['casa'], tostado: ['casa'] } },
      triste: 42, contenta: 75, estreno: 5, novedad: 4, mision: 6, mueble: 3, pintar: 4, nota: 3, foto: 2 },
    dormir: { tarde: 24, limite: 26, despierta: 7.5, despiertaTarde: 9 },
    // lugar: dónde se hace. Repetirla el mismo día sube menos el ánimo (nunca lo baja)
    actividades: {
      descansar: { horas: 2, animo: 6, lugar: 'casa' }, siesta: { horas: 1.5, animo: 4, lugar: 'casa' }, banarse: { horas: .5, animo: 5, lugar: 'casa' },
      skincare: { horas: .5, animo: 3, lugar: 'casa' }, limpiar: { horas: 1.5, animo: 5, lugar: 'casa' }, cocinar: { horas: 1, animo: 6, lugar: 'casa' }, serie: { horas: 1.5, animo: 6, lugar: 'casa' },
      cafe: { horas: .5, animo: 5, lugar: 'cafe' }, desayunoCafe: { horas: 1, animo: 7, lugar: 'cafe' }, escribir: { horas: 1.5, animo: 6, lugar: 'cafe' },
      pasear: { horas: 1, animo: 6, lugar: 'parque' }, picnic: { horas: 1.5, animo: 8, lugar: 'parque' }, leer: { horas: 1, animo: 6, lugar: 'parque' },
      // (parte 8) cosas nuevas en cada lugar
      arteLatte: { horas: .5, animo: 5, lugar: 'cafe' }, verGente: { horas: 1, animo: 5, lugar: 'cafe' },
      columpios: { horas: .5, animo: 6, lugar: 'parque' }, papalote: { horas: 1, animo: 7, lugar: 'parque' }, alimentarPatos: { horas: .5, animo: 5, lugar: 'parque' },
      mascarilla: { horas: 1, animo: 6, lugar: 'salon' }, trenza: { horas: 1, animo: 5, lugar: 'salon' }, pasarela: { horas: .5, animo: 5, lugar: 'probador' },
      hornearSola: { horas: 1.5, animo: 7, lugar: 'casa' }, yoga: { horas: 1, animo: 6, lugar: 'casa' }, diario: { horas: .5, animo: 4, lugar: 'casa' },
      // (parte 9) la panadería: aquí nada se compra; se escoge, se comparte, se hornea
      desayunoPan: { horas: 1, animo: 7, lugar: 'panaderia' }, decorarCupcake: { horas: 1, animo: 6, lugar: 'panaderia' }, olerPan: { horas: .5, animo: 4, lugar: 'panaderia' },
      // (parte 10) la florería: las flores se escogen, se arreglan y se regalan
      armarRamo: { horas: 1, animo: 7, lugar: 'floreria' }, coronaFlores: { horas: 1, animo: 6, lugar: 'floreria' }, olerFlores: { horas: .5, animo: 4, lugar: 'floreria' },
      // (parte 11) la biblioteca: los libros se piden prestados y se leen ahí
      leerNovela: { horas: 1.5, animo: 7, lugar: 'biblioteca' }, buscarLibro: { horas: .5, animo: 4, lugar: 'biblioteca' }, poesia: { horas: 1, animo: 6, lugar: 'biblioteca' },
      // (parte 12) el estudio de arte: se pinta y se hace barro; lo que hace se lo lleva
      pintarCuadro: { horas: 1.5, animo: 7, lugar: 'estudio' }, ceramica: { horas: 1, animo: 6, lugar: 'estudio' }, dibujarBoceto: { horas: .5, animo: 4, lugar: 'estudio' },
      // (parte 13) el cine: una peli, palomitas y los carteles de lo que viene
      verPelicula: { horas: 2, animo: 8, lugar: 'cine' }, palomitas: { horas: .5, animo: 4, lugar: 'cine' }, verCartelera: { horas: .5, animo: 3, lugar: 'cine' },
      // (parte 14) el centro comercial: solo ver aparadores, un helado y las escaleras eléctricas
      verAparadores: { horas: 1, animo: 6, lugar: 'centro' }, helado: { horas: .5, animo: 4, lugar: 'centro' }, escaleras: { horas: .5, animo: 3, lugar: 'centro' },
      // (parte 15) el arcade: maquinitas, la máquina de peluches y la cabina de fotos (se juega sin fichas)
      jugarMaquinitas: { horas: 1, animo: 7, lugar: 'arcade' }, garra: { horas: .5, animo: 4, lugar: 'arcade' }, fotoCabina: { horas: .5, animo: 5, lugar: 'arcade' },
      // (parte 16) la playa: nadar, un castillo de arena y buscar conchitas
      nadar: { horas: 1, animo: 7, lugar: 'playa' }, castilloArena: { horas: 1, animo: 6, lugar: 'playa' }, conchitas: { horas: .5, animo: 4, lugar: 'playa' },
      probarse: { horas: 1, animo: 6, lugar: 'probador' }, consentirse: { horas: 1.5, animo: 8, lugar: 'salon' },
    },
    // ir a un lugar: el camino, y la primera visita del día (un rato ahí, sube el ánimo y queda en su álbum)
    viaje: { horas: .5, cierra: 22 },
    visitas: { cafe: { horas: 1, animo: 4 }, parque: { horas: 1, animo: 5 }, probador: { horas: 1, animo: 4 }, salon: { horas: 1, animo: 4 }, panaderia: { horas: 1, animo: 5 }, floreria: { horas: 1, animo: 5 }, biblioteca: { horas: 1, animo: 5 }, estudio: { horas: 1, animo: 5 }, cine: { horas: 1, animo: 5 }, centro: { horas: 1, animo: 5 }, arcade: { horas: 1, animo: 5 }, playa: { horas: 1, animo: 6 } },
    suciedadDia: 9, unasDias: 21, skincareGlow: 3, skincareGranitos: 4,
    ausente: { horasPorDia: 3, maxDias: 3, frases: 4 },
    // la amistad (0–100): niveles conocidas, amigas, buenas amigas, mejores amigas; se enfría sin contacto
    gente: { inicial: 30, niveles: [25, 50, 75], salida: 8, platica: 4, tono: 3, contenta: 1.25, enfria: { dias: 3, baja: 2, piso: 25 }, conocer: { desde: 2, prob: .5, nivel: 5 }, salidaHoras: 1.5, recientes: 9, abrazo: 1.5, piropo: 1.5,
      // las novias de ellas: a veces llegan con su pareja; algunas quedan solteras (con cariño) tal día
      // (parte 6) en casa: se invita hasta las 22 h y se puede estar juntas hasta medianoche; lo que hacen con amigas
      casaHasta: 22, casaCierra: 24, casa: ['peli', 'cocinarJuntas', 'teCasa', 'unasCasa', 'hornearAmigas'],
      noviasDe: { visita: .4, evento: .5, invitar: .25, separan: { kasia: 40 } },
      // la pareja: amistad para la primera cita, cariño para ser novias, el cariño se enfría más rápido (de 50 a 0 en ~7 días)
      pareja: { abrazo: 2, piropo: 2,
        // (parte 6) a solas con su novia (o con quien sale) en casa; algunas solo a ciertas horas
        casa: ['cenaCasa', 'estrellas', 'peli', 'cocinarJuntas', 'hornear', 'maraton', 'fuerte', 'cafeManana', 'plantas', 'siestaJuntas', 'banoJuntas'], dormirJuntas: 2, soloJuntas: ['siestaJuntas', 'banoJuntas'], horas: { estrellas: [19, 24], cafeManana: [0, 11], estrellasParque: [19, 24], picnicAtardecer: [17, 20], excursion: [0, 10] },
        // (parte 7) momentitos, cita sorpresa, excursión (rota el destino) y cita de aniversario
        momento: 2, sorpresa: { desde: 5, prob: .2, cada: 6, lugares: ['cafe', 'parque', 'salon', 'probador', 'panaderia', 'floreria', 'biblioteca', 'estudio', 'cine', 'centro', 'arcade', 'playa'], sube: 1.5 }, excursion: { horas: 8, cada: 1, destinos: ['lago', 'montana', 'costa'] }, aniversarioSube: 2,
        // mudarse juntas: novias desde hace 14 días y con cariño
        mudanza: { dias: 14, carino: 70 }, cita: 50, inicial: 30, citaSube: 12, platica: 3, novia: 60, enfria: { dias: 2, baja: 9 }, celos: 6, grupoSube: 4, aniversario: 30, regaloCada: 3, aJuegoNo: ['bralette', 'braDeportivo', 'camiEncaje', 'shortOsitos'], buenosDias: .35,
        citas: { cafe: ['cena', 'postre', 'flores', 'malteada', 'notitas'], parque: ['atardecer', 'picnicCita', 'fotoCita', 'flores', 'estrellasParque', 'bici', 'patos', 'picnicAtardecer'], salon: ['spa', 'unasJuntas', 'maquillarnos', 'peinadosIguales'], probador: ['aJuego', 'vestir', 'teVisteElla'], panaderia: ['cupcakeDos', 'pastelCorazon'], floreria: ['ramoNovia', 'florPelo'], biblioteca: ['notaLibro', 'leerHombro'], estudio: ['retratoNovia', 'tazasIguales'], cine: ['peliRomantica', 'palomitasDos'], centro: ['paseoDeLaMano', 'heladoDos'], arcade: ['cabinaDos', 'baileDos'], playa: ['orillaDos', 'castilloDos'] } },
      // mamá e Ilona: ya la conocen (buenas amigas); mamá escribe seguido
      familia: { inicial: 60, mamaEscribe: .5, visita: .15, visitaCada: 5, visitaDesde: 3, visitaHoras: [10, 20], casa: ['te', 'cocinarJuntas'],
        evento: .18, eventoCada: 7, eventoDesde: 4, eventoHasta: 20, eventos: ['salon', 'cafe', 'probador', 'parque'] },
      grupoMax: 3,
      // (parte 7) repetir: cada vez del mismo día cuenta base^n (la primera completo), nunca menos que min
      repite: { base: .6, min: .15 },
      // el año del juego: 60 días; ella cumple cada 60 (día 61, 121…) y su fiesta sorpresa es en el café
      cumple: { anio: 60, fiesta: 'cafe', fiestaAnimo: 12 },
      lookDias: 3, telHasta: 23, grupo: { prob: .6, gana: 1.5 }, cambio: { cada: [4, 8] },
      actividades: { cafe: ['tomar', 'juegoMesa'], probador: ['vestir'], salon: ['unasJuntas', 'trenzasJuntas'], parque: ['pasearJuntas', 'fotoJuntas', 'columpiosJuntas'], panaderia: ['compartirPostre', 'clasePasteles'], floreria: ['ramosJuntas', 'coronasJuntas'], biblioteca: ['clubLectura', 'leerJuntas'], estudio: ['pintarJuntas', 'ceramicaJuntas'], cine: ['peliJuntas', 'comediaJuntas'], centro: ['aparadoresJuntas', 'outfitsJuntas'], arcade: ['carreritasJuntas', 'fotosJuntas'], playa: ['voleibolJuntas', 'olasJuntas'] } },
    misionesDia: 3, looksMax: 12, fotosMax: 80, albumMax: 200, mensajesMax: 400, mensajesHilo: 80,
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
