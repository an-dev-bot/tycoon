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
  // (parte 8) cosas nuevas en cada lugar y las cositas que salen en las animaciones
  Object.assign(BB.ICONOS, {
    columpios: ['kkkkkkkkk', '.k.....k.', '.k.....k.', '.k.....k.', '.k.....k.', '.ooooooo.', '.rrrrrrr.', '.........'],
    papalote: ['....o....', '...ooo...', '..oobaa..', '.oobbbaa.', '..oobaa..', '...ooo...', '....k....', '.....k.k.'],
    mascarilla: ['..ggggg..', '.ggggggg.', '.gaagaag.', '.ggggggg.', '.gggrggg.', '.ggggggg.', '..ggggg..', '.........'],
    yoga: ['....o....', '.r..r..r.', '..rrrrr..', '....r....', '....r....', '...r.r...', '..r...r..', 'ppppppppp'],
    // (parte 9) la panadería
    desayunoPan: ['.........', '...mmm...', '.mmyyymm.', 'myymyymym', 'myyyyyyym', '.mmyyymm.', 'mm.....mm', '.........'],
    decorarCupcake: ['....r....', '...ooo...', '..obobo..', '.ooooooo.', '.mmmmmmm.', '..m.m.m..', '..mmmmm..', '.........'],
    olerPan: ['..k...k..', '.k...k...', '..k...k..', '.........', '.mmmmmmm.', 'myymymyym', 'myyyyyyym', '.mmmmmmm.'],
    // (parte 10) la florería
    armarRamo: ['..o.p.r..', '.oyopyry.', '..o.p.r..', '...ggg...', '...bgb...', '..bbgbb..', '..bbbbb..', '...bbb...'],
    coronaFlores: ['.........', '..ogyrp..', '.g.....g.', 'o.......r', 'g.......g', '.p.....y.', '..rgogp..', '.........'],
    olerFlores: ['...a.a...', '....a....', '..ooooo..', '.ooyyyoo.', '..ooooo..', '....g....', '..ggg....', '....g....'],
    // (parte 11) la biblioteca
    leerNovela: ['.........', 'rrrr.cccc', 'raaa.aaac', 'raaa.aaac', 'raaa.aaac', 'rrrrrcccc', '....k....', '.........'],
    buscarLibro: ['mmmmmmmmm', '.rcpyog..', '.rcpyog..', '.rcpyog..', 'mmmmmmmmm', '..ycr.p..', '..ycr.p..', 'mmmmmmmmm'],
    poesia: ['......kk.', '.....kk..', 'aaaakaaa.', 'a..k...a.', 'a.k.pp.a.', 'a......a.', 'a.pppp.a.', 'aaaaaaaa.'],
    // (parte 12) el estudio de arte
    pintarCuadro: ['.aaaaaaa.', '.acccyya.', '.accyyya.', '.aggggga.', '.aaaaaaa.', '..m...m..', '.m.....m.', 'm.......m'],
    ceramica: ['.........', '.oooooo..', '.obbbbooo', '.obbbbo.o', '.obbbbo.o', '.obbbbooo', '.oooooo..', '..mmmm...'],
    dibujarBoceto: ['aaaaaaa..', 'a.....a..', 'a.kk..a.y', 'a.kkk.ay.', 'a..k.ay..', 'a....yaa.', 'aaaayaa..', '...m.....'],
    // (parte 13) el cine
    verPelicula: ['kkkkkkkkk', 'kccacccck', 'kccaaccck', 'kccaaacck', 'kccaaccck', 'kccacccck', 'kkkkkkkkk', '..k...k..'],
    palomitas: ['.a.ay.a..', 'aayaayaa.', '.rararar.', '.rararar.', '.rararar.', '..rarar..', '..rarar..', '..rarar..'],
    verCartelera: ['.kkkkkkk.', '.koooook.', '.kooyook.', '.koyyyok.', '.kpppppk.', '.kpaaapk.', '.kkkkkkk.', '...k.k...'],
    // (parte 14) el centro comercial
    verAparadores: ['....k....', '...kkk...', '..oo.oo..', '..ooooo..', '...ooo...', '..ooooo..', '.ooooooo.', 'ooooooooo'],
    helado: ['...ppp...', '..ppppp..', '..ooooo..', '.ooooooo.', '.yyyyyyy.', '..yyyyy..', '...yyy...', '....y....'],
    escaleras: ['......kkk', '......ccc', '....kkc..', '....ccc..', '..kkc....', '..ccc....', 'kkc......', 'ccc......'],
    // (parte 15) el arcade
    jugarMaquinitas: ['.kkkkkkk.', '.kccccck.', '.kcaccck.', '.kccccck.', '.kkkkkkk.', '.kykkrkk.', '.kkkkkkk.', '.kk...kk.'],
    garra: ['.mm...mm.', '.mmmmmmm.', '.mkmmmkm.', '.mmmbmmm.', '..mmmmm..', '.mmmmmmm.', '.mm...mm.', '.........'],
    fotoCabina: ['..kkkkk..', '..kbbbk..', '..kbobk..', '..kkkkk..', '..kbbbk..', '..kbobk..', '..kkkkk..', '.........'],
    // (parte 16) la playa
    nadar: ['.....yy..', '....yyyy.', '.....yy..', '.........', '.c...c...', 'ccc.ccc.c', 'ccccccccc', '.ccccccc.'],
    castilloArena: ['....o....', '....oo...', '....m....', '.m.mmm.m.', '.mmmmmmm.', '.mmmkmmm.', '.mmmkmmm.', '.........'],
    conchitas: ['.........', '...ooo...', '..obobo..', '.obobobo.', '.obobobo.', '..ooooo..', '...ror...', '.........'],
    pelotaPlaya: ['...ooo...', '..oyyyo..', '.ccyyycc.', '.cccbccc.', '.oobybbo.', '..oyyyo..', '...ooo...', '.........'],
    juegoMesa: ['.bbbbbbb.', '.brbbbrb.', '.bbbbbbb.', '.bbbrbbb.', '.bbbbbbb.', '.brbbbrb.', '.bbbbbbb.', '.........'],
    a_vapor: ['..k..k...', '.k..k....', '..k..k...', '...k..k..', '..k..k...', '.k..k....', '.........', '.........'],
    a_nota: ['....ppp..', '....p.pp.', '....p....', '....p....', '..ppp....', '.pppp....', '..pp.....', '.........'],
    a_burbuja: ['..ccc....', '.c.a.c...', '.c...c...', '..ccc....', '......cc.', '.....c.ac', '......cc.', '.........'],
    a_brillo: ['....y....', '....y....', '..yyyyy..', '....y....', '....y....', '.y.....y.', 'yyy...yyy', '.y.....y.'],
    a_hoja: ['......gg.', '....gggg.', '...ggggg.', '..gggggg.', '..ggggg..', '..gggg...', '.g.......', 'g........'],
    a_zzz: ['.....pppp', '.......p.', '......p..', '.....pppp', 'ppp......', '..p......', '.p.......', 'ppp......'],
    a_miga: ['.........', '..m......', '......m..', '...m.....', '.m....m..', '....m....', '..m...m..', '.........'] });
  // cómo se mueven (CSS: .mov-<mov>) y qué cosita sale sobre ellas mientras hacen algo
  BB.ANIMA_MOV = ['mece', 'rebota', 'columpio', 'baila', 'quieta'];
  BB.ANIMA_COSA = { vapor: 'a_vapor', paginas: 'leer', pincel: 'escribir', notas: 'a_nota', corazones: 'corazon', burbujas: 'a_burbuja', brillos: 'a_brillo', hojas: 'a_hoja', zzz: 'a_zzz', migas: 'a_miga', estrellas: 'estrellas', flores: 'flores' };
  const an = (mov, cosa) => ({ mov, cosa }), V = (l, a) => Object.fromEntries(l.split(' ').map(k => [k, a]));
  BB.ANIMA = {
    ...V('cafe desayunoCafe tomar teCasa te cafeManana verGente', an('mece', 'vapor')), ...V('cocinar hornearSola cocinarJuntas hornear hornearAmigas', an('rebota', 'vapor')),
    ...V('siesta siestaJuntas dormir', an('quieta', 'zzz')), ...V('banarse banoJuntas', an('mece', 'burbujas')), ...V('mascarilla spa', an('quieta', 'burbujas')),
    ...V('descansar skincare unasJuntas unasCasa maquillarnos yoga', an('quieta', 'brillos')), ...V('limpiar probarse vestir aJuego teVisteElla pasarela', an('baila', 'brillos')), ...V('consentirse trenza trenzasJuntas peinadosIguales', an('mece', 'brillos')),
    ...V('serie peli maraton estrellas estrellasParque', an('quieta', 'estrellas')), ...V('fotoJuntas fotoCita pastel papalote juegoMesa', an('rebota', 'estrellas')),
    ...V('escribir diario notitas', an('quieta', 'pincel')), leer: an('quieta', 'paginas'),
    ...V('pasear pasearJuntas bici excursion', an('baila', 'hojas')), ...V('columpios columpiosJuntas', an('columpio', 'hojas')), plantas: an('mece', 'hojas'),
    ...V('picnic picnicCita', an('mece', 'migas')), ...V('alimentarPatos patos', an('rebota', 'migas')),
    ...V('arteLatte cenaCasa cena postre malteada atardecer picnicAtardecer aniversario', an('mece', 'corazones')), ...V('fuerte sorpresa', an('rebota', 'corazones')), flores: an('mece', 'flores'),
    evento: an('rebota', 'notas'), fiesta: an('baila', 'notas') };
  Object.assign(BB.ANIMA, { desayunoPan: an('mece', 'vapor'), olerPan: an('quieta', 'vapor'), decorarCupcake: an('rebota', 'brillos'), compartirPostre: an('mece', 'migas'), clasePasteles: an('rebota', 'vapor'), cupcakeDos: an('rebota', 'corazones'), pastelCorazon: an('mece', 'corazones') });
  Object.assign(BB.ANIMA, { armarRamo: an('mece', 'flores'), coronaFlores: an('rebota', 'flores'), olerFlores: an('quieta', 'flores'), ramosJuntas: an('mece', 'flores'), coronasJuntas: an('baila', 'flores'), ramoNovia: an('mece', 'corazones'), florPelo: an('mece', 'corazones') });
  Object.assign(BB.ANIMA, { leerNovela: an('quieta', 'paginas'), buscarLibro: an('baila', 'paginas'), poesia: an('mece', 'paginas'), clubLectura: an('quieta', 'paginas'), leerJuntas: an('quieta', 'paginas'), notaLibro: an('mece', 'corazones'), leerHombro: an('quieta', 'corazones') });
  Object.assign(BB.ANIMA, { pintarCuadro: an('quieta', 'pincel'), ceramica: an('mece', 'brillos'), dibujarBoceto: an('quieta', 'pincel'), pintarJuntas: an('mece', 'pincel'), ceramicaJuntas: an('rebota', 'brillos'), retratoNovia: an('mece', 'corazones'), tazasIguales: an('mece', 'corazones') });
  Object.assign(BB.ANIMA, { verPelicula: an('quieta', 'estrellas'), palomitas: an('mece', 'migas'), verCartelera: an('quieta', 'estrellas'), peliJuntas: an('mece', 'estrellas'), comediaJuntas: an('rebota', 'brillos'), peliRomantica: an('mece', 'corazones'), palomitasDos: an('mece', 'corazones') });
  Object.assign(BB.ANIMA, { verAparadores: an('quieta', 'brillos'), helado: an('mece', 'brillos'), escaleras: an('rebota', 'notas'), aparadoresJuntas: an('quieta', 'brillos'), outfitsJuntas: an('rebota', 'estrellas'), paseoDeLaMano: an('mece', 'corazones'), heladoDos: an('mece', 'corazones') });
  Object.assign(BB.ANIMA, { jugarMaquinitas: an('rebota', 'estrellas'), garra: an('mece', 'brillos'), fotoCabina: an('quieta', 'brillos'), carreritasJuntas: an('rebota', 'estrellas'), fotosJuntas: an('quieta', 'brillos'), cabinaDos: an('mece', 'corazones'), baileDos: an('rebota', 'corazones') });
  Object.assign(BB.ANIMA, { nadar: an('mece', 'burbujas'), castilloArena: an('mece', 'brillos'), conchitas: an('quieta', 'brillos'), voleibolJuntas: an('rebota', 'estrellas'), olasJuntas: an('rebota', 'burbujas'), orillaDos: an('mece', 'corazones'), castilloDos: an('quieta', 'corazones') });
  BB.animaDe = k => BB.ANIMA[k] || an('mece', 'corazones');
  const I = BB.ICONOS; Object.assign(I, { sal_tomar: I.cafe, sal_vestir: I.ropa, sal_unasJuntas: I.unas, sal_pasearJuntas: I.pasear, sal_fotoJuntas: I.fotos, sal_te: I.cafe, fiesta: I.pastel, regaloCumple: I.ropa, sal_cocinarJuntas: I.cocinar, evento_salon: I.consentirse, evento_cafe: I.leer, evento_probador: I.probarse, evento_parque: I.pasear });
  // (parte 9) en la panadería, con amigas y con su novia
  Object.assign(I, { sal_compartirPostre: I.pastel, sal_clasePasteles: I.decorarCupcake, sal_cupcakeDos: I.decorarCupcake, sal_pastelCorazon: I.pastel });
  // (parte 10) en la florería
  Object.assign(I, { sal_ramosJuntas: I.armarRamo, sal_coronasJuntas: I.coronaFlores, sal_ramoNovia: I.armarRamo, sal_florPelo: I.flores });
  // (parte 11) en la biblioteca
  Object.assign(I, { sal_clubLectura: I.buscarLibro, sal_leerJuntas: I.leerNovela, sal_notaLibro: I.notas, sal_leerHombro: I.corazon });
  // (parte 12) en el estudio de arte
  Object.assign(I, { sal_pintarJuntas: I.pintarCuadro, sal_ceramicaJuntas: I.ceramica, sal_retratoNovia: I.pintarCuadro, sal_tazasIguales: I.ceramica });
  // (parte 13) en el cine
  Object.assign(I, { sal_peliJuntas: I.verPelicula, sal_comediaJuntas: I.verPelicula, sal_peliRomantica: I.verPelicula, sal_palomitasDos: I.palomitas });
  // (parte 14) en el centro comercial
  Object.assign(I, { sal_aparadoresJuntas: I.verAparadores, sal_outfitsJuntas: I.verAparadores, sal_paseoDeLaMano: I.sal_pasearJuntas, sal_heladoDos: I.helado });
  // (parte 15) en el arcade
  Object.assign(I, { sal_carreritasJuntas: I.jugarMaquinitas, sal_fotosJuntas: I.fotoCabina, sal_cabinaDos: I.fotoCabina, sal_baileDos: I.jugarMaquinitas });
  // (parte 16) en la playa
  Object.assign(I, { sal_voleibolJuntas: I.pelotaPlaya, sal_olasJuntas: I.nadar, sal_orillaDos: I.conchitas, sal_castilloDos: I.castilloArena });
  // (parte 17) el perchero de la ropa nueva de la semana: un gancho con un brillito
  Object.assign(I, { novedades: ['.......y.', '...oo.yyy', '..o..o.y.', '.....o...', '....o....', '...o.o...', '..o...o..', '.o.....o.', 'ooooooooo'] });
  // (parte 6) lo que hacen en casa
  Object.assign(I, { sal_peli: I.serie, sal_teCasa: I.cafe, sal_unasCasa: I.unas, sal_cenaCasa: I.cocinar, sal_estrellas: I.estrellas, sal_hornear: I.pastel, sal_maraton: I.serie, sal_fuerte: I.descansar, sal_cafeManana: I.cafe, sal_plantas: I.flores, juntas: I.corazon, mudanza: I.casa });
  // (parte 7) citas nuevas
  Object.assign(I, { sal_malteada: I.desayunoCafe, sal_notitas: I.notas, sal_estrellasParque: I.estrellas, sal_bici: I.pasear, sal_patos: I.picnic, sal_picnicAtardecer: I.picnic, sal_maquillarnos: I.mk, sal_peinadosIguales: I.pelo, sal_teVisteElla: I.ropa, sal_siestaJuntas: I.siesta, sal_banoJuntas: I.banarse, arteLatte: I.cafe, verGente: I.ella, alimentarPatos: I.picnic, trenza: I.pelo, hornearSola: I.cocinar, diario: I.notas, pasarela: I.probarse, sal_juegoMesa: I.juegoMesa, sal_columpiosJuntas: I.columpios, sal_trenzasJuntas: I.pelo, sal_hornearAmigas: I.cocinar });
  Object.assign(I, { sal_sorpresa: I.regalo, sal_excursion: I.mapa, sal_aniversario: I.corazon, excursion_lago: I.mapa, excursion_montana: I.mapa, excursion_costa: I.mapa });
  // las citas y los momentos de pareja
  Object.assign(I, { sal_cena: I.cafe, sal_postre: I.desayunoCafe, sal_flores: I.flores, sal_atardecer: I.pasear, sal_picnicCita: I.picnic, sal_fotoCita: I.fotos, sal_spa: I.consentirse, sal_aJuego: I.ropa, beso: I.corazon, novias: I.corazon, primeraCita: I.corazon, regalo: I.regalo });
})(typeof globalThis !== 'undefined' ? globalThis : this);
