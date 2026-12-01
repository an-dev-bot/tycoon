/* Iconitos en pixeles de los botones. Agregar uno = agregar su dibujo aquí. Cada letra es un color de BB.ICONO_COLOR. */
(function (root) {
  'use strict';
  const BB = root.BB = root.BB || {};
  BB.ICONO_COLOR = { o: '#f58fb0', b: '#ffd9e4', a: '#ffffff', r: '#d96f93', y: '#f2c057', g: '#7cbf95', c: '#8fbdf0', p: '#b9a3ea', m: '#b98a68', k: '#8d7394' };
  BB.ICONOS = {
    /* pestañas, barras y teléfono */
    ella: ['...ooo...', '..ooooo..', '.ooaaaoo.', '.oaaaaao.', '.ooaaaoo.', '.oo.a.oo.', '..bbbbb..', '.bbbbbbb.'],
    casa: ['....o....', '...ooo...', '..ooooo..', '.ooooooo.', '..bbbbb..', '..bbabb..', '..bbabb..', '..bbabb..'],
    ciudad: ['...oo....', '...oo.bb.', '.b.oo.bb.', '.b.oo.bb.', '.boooobb.', '.boaoabb.', '.booooab.', '.boaoabb.'],
    telefono: ['..ooooo..', '..obbbo..', '..obabo..', '..obbbo..', '..obabo..', '..obbbo..', '..ooaoo..', '..ooooo..'],
    animo: ['.oo.oo.', 'ooooooo', 'oaooooo', '.ooooo.', '..ooo..', '...o...'],
    mensajes: ['.ooooooo.', 'ooooooooo', 'oaoaoaoao', 'ooooooooo', '.ooooooo.', '..oo.....', '..o......'],
    calendario: ['.o.....o.', 'ooooooooo', 'obbbbbbbo', 'obabababo', 'obbbbbbbo', 'obabababo', 'ooooooooo'],
    fotos: ['..ooo....', 'ooooooooo', 'ooobbbooo', 'oobaaaboo', 'oobaaaboo', 'ooobbbooo', 'ooooooooo'],
    notas: ['.ooooooo.', '.obbbbbo.', '.obaaabo.', '.obbbbbo.', '.obaaabo.', '.obbbbbo.', '.ooooooo.'],
    ajustes: ['...o.o...', '.ooooooo.', '.oobbboo.', 'oobb.bboo', '.oobbboo.', '.ooooooo.', '...o.o...'],
    /* lo que hace en casa */
    dormir: ['..yyy....', '.yyy...p.', 'yyy......', 'yyy.....p', 'yyy......', 'yyyy...y.', '.yyyyyyy.', '..yyyyy..'],
    siesta: ['ppppp....', '...p.....', '..p......', '.ppppp...', '.....oooo', '.......o.', '......o..', '.....oooo'],
    descansar: ['..ooooo..', '.ooooooo.', 'rrobbborr', 'rrobbborr', 'rrrrrrrrr', 'rrrrrrrrr', '.m.....m.'],
    pastel: ['....y....', '....r....', '.bbbbbbb.', '.ooooooo.', '.bbbbbbb.', 'ooooooooo', 'ooooooooo', '.aaaaaaa.'],
    cocinar: ['...b..b..', '..b..b...', '....r....', '.ooooooo.', 'rrrrrrrrr', '.ooooooo.', '.ooooooo.', '..ooooo..'],
    banarse: ['...kkk...', '..kkkkk..', '.kkkkkkk.', '.........', '.c..c..c.', '...c..c..', '.c..c..c.', '...c..c..'],
    skincare: ['...yyy...', '...yyy...', '..bbbbb..', '.bboobbb.', '.boooobb.', '.bboobbb.', '.bbbbbbb.', '..bbbbb..'],
    limpiar: ['.......m.', '......m..', '.....m...', '....m....', '..ooo....', '.yyyyy...', 'yyyyyyy..', 'y.y.y.y..'],
    serie: ['.ppppppp.', '.pcccccp.', '.pcaaccp.', '.pcccocp.', '.ppppppp.', 'kkkkkkkkk'],
    salir: ['.ooooooo.', '.obbbbbo.', '.obbbbbo.', '.obbbbbo.', '.obbbybo.', '.obbbbbo.', '.obbbbbo.', '.obbbbbo.'],
    ropa: ['.oo...oo.', 'ooobbbooo', 'ooooooooo', 'b.ooooo.b', '..ooooo..', '..ooooo..', '..rrrrr..'],
    /* decorar */
    decorar: ['ooooooo..', 'ooooooooo', 'ooooooo.o', '........o', '....ooooo', '....o....', '....m....', '....m....'],
    muebles: ['..ooooo..', '..obbbo..', '..obbbo..', '..ooooo..', '..rrrrr..', '..m...m..', '..m...m..'],
    pared: ['ooooooooo', 'obobobobo', 'ooooooooo', 'bobobobob', 'ooooooooo', 'obobobobo', 'ooooooooo'],
    estilos: ['....y....', '...yay...', '.ooooooo.', '.obbobbo.', '.ooooooo.', '.mmmmmmm.', '.m.....m.'],
    ventana: ['kkkkkkkkk', 'kccckcyck', 'kccckccck', 'kkkkkkkkk', 'kgcckccgk', 'kgggkgggk', 'kkkkkkkkk'],
    piso: ['mmmmmmmmm', 'myyyymyyy', 'mmmmmmmmm', 'yymyyyymy', 'mmmmmmmmm', 'myyyymyyy', 'mmmmmmmmm'],
    regresar: ['..o......', '.oo......', 'ooooooo..', '.oo....o.', '..o....o.', '.......o.', '...oooo..'],
    quitar: ['oo...oo', 'ooo.ooo', '.ooooo.', '..ooo..', '.ooooo.', 'ooo.ooo', 'oo...oo'],
    listo: ['.......gg', '......ggg', 'gg...ggg.', 'ggg.ggg..', '.ggggg...', '..ggg....', '...g.....'],
    /* ella */
    looks: ['....o....', '....o....', '...ooo...', 'ooooooooo', '.ooooooo.', '..ooooo..', '..oo.oo..', '.oo...oo.'],
    cara: ['.mmmmmmm.', 'mmbbbbbmm', 'mbbbbbbbm', 'mbkbbbkbm', 'mbbbbbbbm', 'm.brrrb.m', '...bbb...'],
    cuerpo: ['...bb...', '...bb...', '..oooo..', '.oooooo.', '.b.oo.b.', '..oooo..', '..b..b..', '..b..b..', '..r..r..'],
    pelo: ['ppppppppp', 'ppppppppp', 'p.p.p.p.p', 'p.p.p.p.p', 'p.p.p.p.p', 'p.p.p.p.p'],
    mk: ['....r..', '...rr..', '...rr..', '...rr..', '..yyyy.', '..pppp.', '..pppp.', '..pppp.'],
    unas: ['...pp...', '...pp...', '...pp...', '..oooo..', '.oaoooo.', '.oaoooo.', '.oooooo.', '.oooooo.'],
    /* ciudad */
    mapa: ['..ooooo..', '.ooaaaoo.', '.oaaaaao.', '.ooaaaoo.', '..ooooo..', '...ooo...', '....o....'],
    cafe: ['..b..b...', '...b..b..', 'ooooooo..', 'oooooooo.', 'ooooooo.o', 'oooooooo.', '.ooooo...'],
    desayunoCafe: ['..mmmmm..', '.mmyyymm.', 'mmy...ymm', 'my.....ym', 'mm.....mm', '.m.....m.'],
    /* varios */
    /* misiones y lugares de la ciudad */
    mision: ['....y....', '...yyy...', 'yyyyayyyy', '.yyyyyyy.', '..yyyyy..', '.yyy.yyy.', '.yy...yy.'],
    escribir: ['.......kk', '......kyk', '.....yyk.', '....yyy..', '...yyy...', '..oyy....', '.ooo.....', 'kk.......'],
    pasear: ['..oo.....', '.oooo....', '.oooo....', '..oo.....', '.....oo..', '....oooo.', '....oooo.', '.....oo..'],
    picnic: ['...mmm...', '..m...m..', 'rrrrrrrrr', 'raarraarr', 'rrrrrrrrr', '.raarraa.', '.rrrrrrr.'],
    leer: ['.ooo.ooo.', 'oaaaoaaao', 'oabaoabao', 'oaaaoaaao', 'oabaoabao', '.ooo.ooo.', '....o....'],
    probarse: ['....k....', '...k.k...', '.....k...', '....k....', '..kk.kk..', '.k.....k.', 'kkkkkkkkk'],
    consentirse: ['....o....', '....o....', '.o..o..o.', '..o.o.o..', 'oooobbooo', '..o.o.o..', '.o..o..o.', '....o....'],
    mas: ['...oo...', '...oo...', '...oo...', 'oooooooo', 'oooooooo', '...oo...', '...oo...', '...oo...'],
    flechaI: ['....oo', '...oo.', '..oo..', '.oo...', '..oo..', '...oo.', '....oo'],
    flechaD: ['oo....', '.oo...', '..oo..', '...oo.', '..oo..', '.oo...', 'oo....'],
    claro: ['....y....', '.y.....y.', '...yyy...', '..yyyyy..', 'y.yyyyy.y', '..yyyyy..', '...yyy...', '.y.....y.', '....y....'],
    oscuro: ['...ppp...', '..ppp....', '.ppp.....', '.ppp...b.', '.ppp.....', '.pppp...p', '..pppppp.', '...pppp..'],
    auto: ['..yyyppp.', '.yyyypppp', 'yyyyyppp.', 'yyyyypp..', 'yyyyypp..', 'yyyyyppp.', '.yyyypppp', '..yyyppp.'],
    exportar: ['....g....', '...ggg...', '..ggggg..', '....g....', '....g....', 'k.......k', 'kkkkkkkkk'],
    importar: ['....c....', '....c....', '..ccccc..', '...ccc...', '....c....', 'k.......k', 'kkkkkkkkk'],
    look: ['.oo.oo.', 'ooooooo', 'ooooooo', '.ooooo.', '..ooo..', '...o...'],
    invitar: ['.oo...oo.', 'oooo.oooo', 'oooo.oooo', '.oo...oo.', '.........', 'ooooooooo', 'ooooooooo', 'ooooooooo'],
    favorito: ['....y....', '...yyy...', '...yyy...', 'yyyyayyyy', '.yyyyyyy.', '..yyyyy..', '..yy.yy..', '.yy...yy.'],
    noFavorito: ['....k....', '...k.k...', '...k.k...', 'kkkk...kk', '.k.....k.', '..k...k..', '..k.k.k..', '.kk...kk.'],
    buscar: ['..kkk....', '.k...k...', 'k..a..k..', 'k.....k..', 'k.....k..', '.k...k...', '..kkkkk..', '......kk.', '.......kk'],
    azar: ['ooooooo', 'oaoooao', 'ooooooo', 'oooaooo', 'ooooooo', 'oaoooao', 'ooooooo'],
    corazon: ['.oo.oo.', 'oaooooo', 'ooooooo', 'ooooooo', '.ooooo.', '..ooo..', '...o...'],
    estrellas: ['...y.....', '..yyy..y.', '...y.....', '.......c.', '..c...ccc', '.ccc...c.', '..c..y...', '....yyy..', '.....y...'],
    abrazo: ['.oo...pp.', 'oaoo.ppap', 'oooopppp.', '.oooppp..', '..oopp...', '..ooppp..', '.oo..ppp.'],
    flores: ['.o...p.', 'oyo.pyp', '.o...p.', '.g...g.', '..g.g..', '...g...', '...g...'],
    regalo: ['..o.o..', '...o...', 'yyyoyyy', 'yyyoyyy', 'yyyoyyy', 'yyyoyyy'],
    guardar: ['ooooooo','oobbboo', 'oobbboo', 'ooooooo', 'obbbbbo', 'obaaabo', 'obbbbbo'],
  };
  // las salidas con una amiga, en Momentos
  const I = BB.ICONOS; Object.assign(I, { sal_tomar: I.cafe, sal_vestir: I.ropa, sal_unasJuntas: I.unas, sal_pasearJuntas: I.pasear, sal_fotoJuntas: I.fotos, sal_te: I.cafe, fiesta: I.pastel, regaloCumple: I.ropa, sal_cocinarJuntas: I.cocinar, evento_salon: I.consentirse, evento_cafe: I.leer, evento_probador: I.probarse, evento_parque: I.pasear });
  // (parte 6) lo que hacen en casa
  Object.assign(I, { sal_peli: I.serie, sal_teCasa: I.cafe, sal_unasCasa: I.unas, sal_cenaCasa: I.cocinar, sal_estrellas: I.estrellas, sal_hornear: I.pastel, sal_maraton: I.serie, sal_fuerte: I.descansar, sal_cafeManana: I.cafe, sal_plantas: I.flores, juntas: I.corazon, mudanza: I.casa });
  // (parte 7) citas nuevas
  Object.assign(I, { sal_malteada: I.desayunoCafe, sal_notitas: I.notas, sal_estrellasParque: I.estrellas, sal_bici: I.pasear, sal_patos: I.picnic, sal_picnicAtardecer: I.picnic, sal_maquillarnos: I.mk, sal_peinadosIguales: I.pelo, sal_teVisteElla: I.ropa, sal_siestaJuntas: I.siesta, sal_banoJuntas: I.banarse });
  Object.assign(I, { sal_sorpresa: I.regalo, sal_excursion: I.mapa, sal_aniversario: I.corazon, excursion_lago: I.mapa, excursion_montana: I.mapa, excursion_costa: I.mapa });
  // las citas y los momentos de pareja
  Object.assign(I, { sal_cena: I.cafe, sal_postre: I.desayunoCafe, sal_flores: I.flores, sal_atardecer: I.pasear, sal_picnicCita: I.picnic, sal_fotoCita: I.fotos, sal_spa: I.consentirse, sal_aJuego: I.ropa, beso: I.corazon, novias: I.corazon, primeraCita: I.corazon, regalo: I.regalo });
})(typeof globalThis !== 'undefined' ? globalThis : this);
