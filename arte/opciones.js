/* Todo lo que se puede elegir de ella: cara por rasgos, piel, pelo, maquillaje y uñas.
   Cada opción trae su nombre en español (nombre) y en inglés (en). Agregar una opción es agregar su dato aquí. */
(function (root) {
  'use strict';
  const BB = root.BB;

  /* ---------- piel (10) ---------- */
  Object.assign(BB.PIELES.clara, { nombre: 'Clara', en: 'Fair' });
  Object.assign(BB.PIELES.miel, { nombre: 'Miel', en: 'Honey' });
  Object.assign(BB.PIELES.morena, { nombre: 'Morena', en: 'Brown' });
  const P = BB.PIELES;
  BB.PIELES = {
    porcelana: { nombre: 'Porcelana', en: 'Porcelain', l: '#fff8f2', b: '#fdeae0', s: '#f3cfc3', d: '#dfb2a6', o: '#ab7c7a', rubor: '#ff9db0', labio: '#e88595' },
    rosada: { nombre: 'Rosada', en: 'Rosy', l: '#ffece8', b: '#fcd5cf', s: '#f0b6b2', d: '#da9a98', o: '#a56a70', rubor: '#ff8ba2', labio: '#e0718a' },
    clara: P.clara,
    beige: { nombre: 'Beige', en: 'Beige', l: '#fde6cf', b: '#f4cfb2', s: '#e3b096', d: '#cb9179', o: '#96645a', rubor: '#fb8a8e', labio: '#da7480' },
    miel: P.miel,
    dorada: { nombre: 'Dorada', en: 'Golden', l: '#eec592', b: '#d9a472', s: '#c2875c', d: '#a66c48', o: '#75483a', rubor: '#ec7666', labio: '#c25c60' },
    canela: { nombre: 'Canela', en: 'Cinnamon', l: '#d9a57c', b: '#c08860', s: '#a66e4c', d: '#8c563c', o: '#633a30', rubor: '#e76f62', labio: '#b5545c' },
    morena: P.morena,
    cacao: { nombre: 'Cacao', en: 'Cocoa', l: '#9c6a4c', b: '#845238', s: '#6d402d', d: '#593225', o: '#3d221e', rubor: '#cf5850', labio: '#943e4c' },
    ebano: { nombre: 'Ébano', en: 'Ebony', l: '#7c5240', b: '#643c2e', s: '#512e25', d: '#41241f', o: '#2c1817', rubor: '#b84a4a', labio: '#80323f' },
  };

  /* ---------- cara: formas, ojos, cejas, pestañas, narices, labios ---------- */
  const A = [[0, 4], [1, 6.8], [2.6, 8.9]];
  BB.FORMAS = {
    ovalada: { nombre: 'Ovalada', en: 'Oval', forma: BB.CARAS.dulce.forma },
    alargada: { nombre: 'Alargada', en: 'Long', forma: BB.CARAS.almendra.forma },
    redonda: { nombre: 'Redonda', en: 'Round', forma: BB.CARAS.tierna.forma },
    corazon: { nombre: 'Corazón', en: 'Heart', forma: [...A, [5.2, 10.7], [8.4, 11.2], [13, 10.9], [16.5, 9.7], [19.4, 7.7], [21.6, 5.2], [23.2, 2.9], [24, 1.2]] },
    cuadrada: { nombre: 'Cuadrada suave', en: 'Soft square', forma: [...A, [5.2, 10.5], [8.4, 11], [14.5, 11], [17.7, 10.8], [20.2, 10], [22.1, 7.8], [23.3, 5.4], [24, 3]] },
  };
  BB.OJOS = {
    redondos: { nombre: 'Redondos', en: 'Round', ojo: ['.LLL.', 'LwhIw', '.wImw'], ojoY: 13, cerca: { w: 11, hT: 3.9, hB: 2.5, tilt: .7, iris: 3.5, irisY: -.4 } },
    almendrados: { nombre: 'Almendrados', en: 'Almond', ojo: ['.LLLL', 'LwhIw', '..Im.'], ojoY: 13, cerca: { w: 12, hT: 3.4, hB: 2.2, tilt: 1.2, iris: 3.3, irisY: -.3 } },
    grandes: { nombre: 'Grandes', en: 'Big', ojo: ['.LLL.', 'LwhIw', '.wImw', '..ww.'], ojoY: 13, cerca: { w: 11.4, hT: 4.4, hB: 3, tilt: .4, iris: 3.9, irisY: -.3 } },
    gatunos: { nombre: 'Gatunos', en: 'Cat', ojo: ['L....', '.LLLL', '.whIw', '..Im.'], ojoY: 12, cerca: { w: 12.4, hT: 3.5, hB: 2, tilt: 2.2, iris: 3.3, irisY: -.2 } },
    dormilones: { nombre: 'Dormilones', en: 'Sleepy', ojo: ['..LLL', 'LLhIw', '.wImw'], ojoY: 13, cerca: { w: 11.6, hT: 3, hB: 2.6, tilt: -.6, iris: 3.4, irisY: -.1 } },
    rasgados: { nombre: 'Rasgados', en: 'Monolid', ojo: ['.....', 'LLLLL', '.hIm.'], ojoY: 13, cerca: { w: 12.2, hT: 2.6, hB: 1.8, tilt: 1, iris: 3.1, irisY: 0 } },
  };
  Object.assign(BB.IRIS, { miel: { d: '#6a421c', m: '#b5782f', l: '#e9bd6a' }, azulgris: { d: '#465a70', m: '#87a5b8', l: '#cfe2e8' }, oscuro: { d: '#2b1a17', m: '#4f3026', l: '#82553f' } });
  const nomIris = { cafe: ['Café', 'Brown'], miel: ['Miel', 'Honey'], avellana: ['Avellana', 'Hazel'], verde: ['Verde', 'Green'], gris: ['Gris', 'Gray'], azul: ['Azul', 'Blue'], azulgris: ['Gris azulado', 'Blue gray'], oscuro: ['Café oscuro', 'Dark brown'] };
  BB.IRIS = Object.fromEntries(Object.keys(nomIris).map(k => [k, { ...BB.IRIS[k], nombre: nomIris[k][0], en: nomIris[k][1] }]));
  BB.CEJAS = {
    suaves: { nombre: 'Suaves', en: 'Soft', ceja: ['.BBB', 'B...'], cerca: { largo: 11.5, grosor: 1.6, arco: 1.2, inclin: -.5, y: -8.6 } },
    arqueadas: { nombre: 'Arqueadas', en: 'Arched', ceja: ['.BB.', 'B..B'], cerca: { largo: 12, grosor: 1.7, arco: 2.4, inclin: -.6, y: -8.2 } },
    rectas: { nombre: 'Rectas', en: 'Straight', ceja: ['....', 'BBBB'], cerca: { largo: 11.5, grosor: 1.8, arco: .1, inclin: .1, y: -8 } },
    delgadas: { nombre: 'Delgadas', en: 'Thin', ceja: ['.BB.', 'B...'], cerca: { largo: 10.5, grosor: 1.1, arco: 1.6, inclin: -.4, y: -9 } },
    tupidas: { nombre: 'Tupidas', en: 'Full', ceja: ['.BBB', 'BBBB'], cerca: { largo: 12, grosor: 2.5, arco: 1, inclin: -.6, y: -8.6 } },
  };
  // pestañas: f = dónde va cada pico (0 centro, 1 rabillo), alto en pixeles, abajo = picos de abajo
  BB.PESTANAS = {
    cortas: { nombre: 'Cortas', en: 'Short', f: [], alto: 0, abajo: [], cuerpo: 0 },
    medianas: { nombre: 'Medianas', en: 'Medium', f: [.45, .85], alto: 1, abajo: [], suave: 1, cuerpo: 1 },
    largas: { nombre: 'Largas', en: 'Long', f: [.1, .45, .8, 1], alto: 1, abajo: [.85], cuerpo: 2 },
    picos: { nombre: 'En picos', en: 'Spiky', f: [-.1, .4, .85], alto: 2, abajo: [.2, .75], suave: 1, cuerpo: 3 },
  };
  // pestañas de maquillaje
  BB.PESTANAS_MK = {
    natural: { nombre: 'Natural', en: 'Natural', f: [.15, .5, .85], alto: 2, abajo: [.5, .85], cuerpo: 2 },
    wispy: { nombre: 'Wispy', en: 'Wispy', f: [-.2, .15, .5, .85], alto: 2, abajo: [.7], suave: 1, cuerpo: 2 },
    manga: { nombre: 'Manga', en: 'Manga', f: [-.3, .25, .8], alto: 3, abajo: [-.2, .3, .8], cuerpo: 3 },
    dramaticas: { nombre: 'Dramáticas', en: 'Dramatic', f: [-.4, -.1, .2, .5, .8, 1], alto: 2, abajo: [.5, .85], cuerpo: 3 },
    // parte 18
    rizadas: { nombre: 'Rizadas', en: 'Curled', f: [0, .3, .6, .9], alto: 2, abajo: [], cuerpo: 2 },
    muneca: { nombre: 'De muñeca', en: 'Doll', f: [0, .35, .7, .95], alto: 3, abajo: [.45, .85], suave: 1, abajoSuave: 1, cuerpo: 2 },   // parte 19: más ligeras (4 arriba y 2 sueltas abajo)
  };
  // nariz: cuerpo = pixeles de lejos; an = ancho, largo = puente, sube = qué tan arriba queda, punta = brillo
  BB.NARICES = {
    boton: { nombre: 'De botón', en: 'Button', nariz: [[0, 18]], cerca: { an: 3, largo: 4, sube: 0, punta: 2 } },
    recta: { nombre: 'Recta', en: 'Straight', nariz: [[0, 16], [0, 18]], cerca: { an: 3, largo: 9, sube: 0, punta: 1 } },
    fina: { nombre: 'Fina', en: 'Slim', nariz: [[0, 17]], cerca: { an: 2, largo: 6, sube: 0, punta: 1 } },
    ancha: { nombre: 'Ancha', en: 'Wide', nariz: [[-1, 18], [1, 18]], cerca: { an: 4, largo: 5, sube: 0, punta: 2 } },
    respingada: { nombre: 'Respingada', en: 'Upturned', nariz: [[-1, 17], [0, 17]], cerca: { an: 3, largo: 5, sube: 1, punta: 3 } },
  };
  BB.LABIOS = {
    suaves: { nombre: 'Suaves', en: 'Soft', boca: ['u..u', '.og.'], cerca: { w: 14, hU: 3.9, hL: 5, arco: 1.2, sonrisa: 1 } },
    llenos: { nombre: 'Llenitos', en: 'Full', boca: ['uuuu', '.og.'], cerca: { w: 14.5, hU: 4.8, hL: 6, arco: 1.4, sonrisa: .8 } },
    corazon: { nombre: 'Corazón', en: 'Heart', boca: ['.uu.', '.og.'], cerca: { w: 11.5, hU: 4.6, hL: 5.4, arco: 2, sonrisa: .7 } },
    finos: { nombre: 'Finos', en: 'Thin', boca: ['u..u', '.oo.'], cerca: { w: 14, hU: 2.6, hL: 3.4, arco: .7, sonrisa: 1.2 } },
    anchos: { nombre: 'Anchos', en: 'Wide', boca: ['u...u', '.oog.'], cerca: { w: 17, hU: 3.6, hL: 4.8, arco: 1, sonrisa: 1.6 } },
  };
  // pecas: lejos y cerca (pixeles desde el centro de la cara); hombros = también en hombros
  const pecasNariz = [[-6, 18], [-4, 17], [3, 17], [5, 18]], cercaNariz = [[-14, -2], [-11, -4], [-8, -2], [-5, -5], [-2, -7], [2, -7], [5, -5], [8, -3], [11, -4], [14, -2]];
  BB.PECAS = {
    ninguna: { nombre: 'Sin pecas', en: 'None', lejos: [], cerca: [] },
    ligeras: { nombre: 'Ligeras', en: 'Light', lejos: [[-5, 17], [4, 17]], cerca: [[-11, -4], [-6, -5], [-2, -7], [3, -6], [7, -4], [12, -3]] },
    nariz: { nombre: 'Nariz y mejillas', en: 'Nose & cheeks', lejos: pecasNariz, cerca: cercaNariz },
    cara: { nombre: 'Toda la cara', en: 'All over', lejos: [...pecasNariz, [-7, 20], [7, 20], [-3, 11], [4, 10], [-8, 16]], cerca: [...cercaNariz, [-18, -1], [18, -1], [-12, 4], [13, 5], [-8, 8], [9, 9], [-6, -34], [2, -37], [9, -34], [-14, -32], [-16, 3], [16, 3]] },
    hombros: { nombre: 'Cara y hombros', en: 'Face & shoulders', lejos: pecasNariz, cerca: cercaNariz, hombros: true },
  };
  BB.LUNARES = {
    ninguno: { nombre: 'Sin lunar', en: 'None' },
    mejilla: { nombre: 'Mejilla', en: 'Cheek', lejos: [6, 19], cerca: [15, 5] },
    labio: { nombre: 'Junto al labio', en: 'By the lip', lejos: [4, 20], cerca: [10, 5] },
    ojo: { nombre: 'Bajo el ojo', en: 'Under the eye', lejos: [-7, 18], cerca: [-9, -6] },
    barbilla: { nombre: 'Barbilla', en: 'Chin', lejos: [-2, 22], cerca: [-5, 13] },
  };

  /* ---------- pelo ---------- */
  // en orden de familia: sueltos, cortos, medias colas, trenzas, colas y chongos.
  // mini: cómo se ve en el monito de la ciudad (suelto si no dice; corto, chongo, coleta, espacio o bajo = sólo la cabeza)
  BB.PEINADOS = {
    lacio: { nombre: 'Largo lacio', en: 'Long straight', corto: 'Lacio', casa: true },
    ondas: { nombre: 'Ondas con fleco cortina', en: 'Waves, curtain bangs', corto: 'Ondas' },
    ondasSueltas: { nombre: 'Ondas largas sueltas', en: 'Long loose waves', corto: 'Ondas sueltas' },
    fleco: { nombre: 'Lacio con fleco', en: 'Straight with bangs', corto: 'Fleco' },
    capas: { nombre: 'Capas con volumen', en: 'Blowout layers', corto: 'Capas' },
    pluma: { nombre: 'Capas largas tipo pluma', en: 'Long feathered layers', corto: 'Pluma' },
    mariposa: { nombre: 'Capas mariposa con fleco de lado', en: 'Butterfly layers, side bangs', corto: 'Mariposa' },
    rizos: { nombre: 'Rizos grandes', en: 'Big curls', corto: 'Rizos' },
    viento: { nombre: 'Suelto con viento', en: 'Windswept', corto: 'Viento' },
    trencita: { nombre: 'Trencita con pasadores', en: 'Accent braid with clips', corto: 'Trencita' },
    rizosFleco: { nombre: 'Rizos largos con fleco', en: 'Long curls with bangs', corto: 'Rizos fleco' },
    ondasLado: { nombre: 'Ondas con raya de lado', en: 'Deep side part waves', corto: 'Raya de lado' },
    hime: { nombre: 'Corte hime', en: 'Hime cut', corto: 'Hime' },
    melena: { nombre: 'Melena a los hombros', en: 'Shoulder-length lob', corto: 'Melena', mini: 'corto' },
    flecoHombros: { nombre: 'Fleco recto a los hombros', en: 'Blunt bangs, shoulder length', corto: 'Fleco corto', mini: 'corto' },
    bob: { nombre: 'Bob lacio', en: 'Straight bob', corto: 'Bob', mini: 'corto' },
    melenaCapas: { nombre: 'Melena en capas', en: 'Layered lob', corto: 'Melena capas', mini: 'corto' },
    bobOndas: { nombre: 'Bob ondulado', en: 'Wavy bob', corto: 'Bob ondas', mini: 'corto' },
    lobo: { nombre: 'Corte lobo', en: 'Wolf cut', corto: 'Lobo', mini: 'corto' },
    bobFrances: { nombre: 'Bob francés con fleco', en: 'French bob with bangs', corto: 'Bob francés', mini: 'corto' },
    pixie: { nombre: 'Corte pixie', en: 'Pixie cut', corto: 'Pixie', mini: 'bajo' },
    mediacola: { nombre: 'Media cola con moño', en: 'Half-up with bow', corto: 'Media cola', casa: true },
    mediaSatin: { nombre: 'Media cola con moño de satín', en: 'Half-up with satin bow', corto: 'Moño satín' },
    mediaMonoFleco: { nombre: 'Media cola con moño y fleco', en: 'Half-up with bow and bangs', corto: 'Moño y fleco' },
    mediaOndas: { nombre: 'Media cola ondulada', en: 'Wavy half-up', corto: 'Media ondas' },
    mediaFleco: { nombre: 'Media cola con fleco', en: 'Half-up with bangs', corto: 'Media fleco' },
    abombada: { nombre: 'Media cola abombada', en: 'Bouffant half-up', corto: 'Abombada' },
    topknot: { nombre: 'Media cola con chongo', en: 'Half-up top knot', corto: 'Top knot', mini: 'chongo' },
    coletitas: { nombre: 'Media cola con dos coletitas', en: 'Half-up mini pigtails', corto: 'Coletitas' },
    mediaTrenzas: { nombre: 'Media cola con trenzas', en: 'Half-up side braids', corto: 'Media trenzas' },
    mediaPinzas: { nombre: 'Media cola con mini pinzas', en: 'Half-up mini clips', corto: 'Mini pinzas' },
    mediaEspacio: { nombre: 'Media cola con dos chonguitos', en: 'Half-up space buns', corto: 'Media chonguitos' },
    mediaCorona: { nombre: 'Media corona torcida', en: 'Twisted half crown', corto: 'Media corona' },
    mediaGarra: { nombre: 'Media cola con pinza de garra', en: 'Half-up claw clip', corto: 'Media pinza' },
    trenza: { nombre: 'Trenza de lado', en: 'Side braid', corto: 'Trenza', casa: true },
    trenzaEspiga: { nombre: 'Trenza de espiga de lado', en: 'Side fishtail braid', corto: 'Espiga' },
    trenzas: { nombre: 'Dos trenzas con moñitos', en: 'Two braids with bows', corto: 'Trenzas' },
    trenzasLisas: { nombre: 'Dos trenzas sencillas', en: 'Two simple braids', corto: 'Trenzas sencillas' },
    corona: { nombre: 'Trenza corona', en: 'Crown braid', corto: 'Corona', mini: 'bajo' },
    holandesas: { nombre: 'Dos trenzas holandesas', en: 'Dutch braids', corto: 'Holandesas' },
    cascada: { nombre: 'Trenza cascada', en: 'Waterfall braid', corto: 'Cascada' },
    coletaTrenzada: { nombre: 'Coleta alta trenzada', en: 'Braided high ponytail', corto: 'Coleta trenzada', mini: 'coleta' },
    coleta: { nombre: 'Coleta alta', en: 'High ponytail', corto: 'Coleta', casa: true, mini: 'coleta' },
    coletaPulida: { nombre: 'Coleta alta pulida', en: 'Sleek high ponytail', corto: 'Coleta pulida', mini: 'coleta' },
    coletaMono: { nombre: 'Coleta con listón', en: 'Ribbon ponytail', corto: 'Coleta listón', mini: 'coleta' },
    burbujas: { nombre: 'Coleta de burbujas', en: 'Bubble ponytail', corto: 'Burbujas', mini: 'coleta' },
    coletaBaja: { nombre: 'Coleta baja de lado', en: 'Low side ponytail', corto: 'Coleta baja', mini: 'bajo' },
    coletasBajas: { nombre: 'Dos coletas bajas', en: 'Low pigtails', corto: 'Coletas', mini: 'bajo' },
    coletasAltas: { nombre: 'Dos coletas altas', en: 'High pigtails', corto: 'Coletas altas', mini: 'espacio' },
    coletaFleco: { nombre: 'Coleta alta con fleco', en: 'High ponytail with bangs', corto: 'Coleta fleco', mini: 'coleta' },
    coletaPanuelo: { nombre: 'Coleta con pañoleta', en: 'Ponytail with headscarf', corto: 'Pañoleta', mini: 'coleta' },
    coletaEnvuelta: { nombre: 'Coleta de fuente envuelta en trenza', en: 'Braid-wrapped fountain ponytail', corto: 'Coleta envuelta', mini: 'coleta' },
    chongo: { nombre: 'Chongo desordenado', en: 'Messy bun', corto: 'Chongo', casa: true, mini: 'chongo' },
    chongoRizado: { nombre: 'Chongo alto rizado', en: 'Curly high bun', corto: 'Chongo rizado', mini: 'chongo' },
    bailarina: { nombre: 'Chongo de bailarina', en: 'Ballerina bun', corto: 'Bailarina', mini: 'chongo' },
    pinza: { nombre: 'Chongo con pinza', en: 'Claw-clip bun', corto: 'Pinza', mini: 'chongo' },
    pinzaBaja: { nombre: 'Pinza baja', en: 'Low claw-clip twist', corto: 'Pinza baja', mini: 'bajo' },
    colmena: { nombre: 'Chongo alto con fleco', en: 'Beehive with bangs', corto: 'Colmena', mini: 'chongo' },
    chongoBajo: { nombre: 'Chongo bajo despeinado', en: 'Messy low bun', corto: 'Chongo bajo', mini: 'bajo' },
    chongoPulido: { nombre: 'Chongo bajo pulido', en: 'Sleek low bun', corto: 'Pulido', mini: 'bajo' },
    chongoLado: { nombre: 'Chongo de lado con trenza', en: 'Side bun with braid', corto: 'De lado', mini: 'bajo' },
    chongoLadoLiso: { nombre: 'Chongo bajo de lado', en: 'Low side bun', corto: 'Chongo de lado', mini: 'bajo' },
    frances: { nombre: 'Chongo francés', en: 'French twist', corto: 'Francés', mini: 'bajo' },
    chongoMechones: { nombre: 'Chongo alto con mechones sueltos', en: 'Top bun with face-framing strands', corto: 'Mechones', mini: 'chongo' },
    chongoTrenzado: { nombre: 'Chongo trenzado despeinado', en: 'Messy braided bun', corto: 'Chongo trenzado', mini: 'chongo' },
    chongosBajos: { nombre: 'Dos chongos bajos', en: 'Two low buns', corto: 'Chongos bajos', mini: 'bajo' },
    espacio: { nombre: 'Dos chonguitos', en: 'Space buns', corto: 'Chonguitos', mini: 'espacio' },
    espacioFleco: { nombre: 'Dos chonguitos con fleco', en: 'Space buns with bangs', corto: 'Chonguitos fleco', mini: 'espacio' },
  };
  Object.assign(BB.PELOS_COLOR, {
    platino: { nombre: 'Rubio platino', l: '#fffdf0', m: '#f1e2bd', d: '#d5bd90', o: '#a08560' },
    cafe: { nombre: 'Café oscuro', l: '#8d6450', m: '#5a3b2f', d: '#432b24', o: '#2b1b18' },
    hongo: { nombre: 'Café hongo', l: '#b5a598', m: '#80706a', d: '#655653', o: '#423738' },
    rosado: { nombre: 'Café rosado', l: '#e0b0a4', m: '#b07a72', d: '#8f5c5a', o: '#5f3b40' },
    dorado: { nombre: 'Rubio dorado', l: '#f4d596', m: '#cfa05c', d: '#ad7c41', o: '#78522c' },
    cobrizo: { nombre: 'Cobrizo', l: '#eca877', m: '#bf6a41', d: '#9b4f33', o: '#682f26' },
    rosa: { nombre: 'Rosa pastel', l: '#ffe3ea', m: '#f4b6c8', d: '#d98fa8', o: '#a05f7c' },
    // tanda 11 (CATALOGO_FOTOS.md, «Color de pelo»)
    castano: { nombre: 'Castaño medio', l: '#bd8d6c', m: '#875c42', d: '#6a4532', o: '#432b22' },
    rubioCenizo: { nombre: 'Rubio cenizo', l: '#f0e5cc', m: '#cdb994', d: '#a69471', o: '#74674f' },
    ciruela: { nombre: 'Caoba ciruela', l: '#b46c88', m: '#7d3854', d: '#5e2a41', o: '#3b1a2b' },
  });
  const enPelo = { miel: 'Honey chestnut', ceniza: 'Ash brown', rubio: 'Blonde', chocolate: 'Chocolate', negro: 'Soft black', platino: 'Platinum', cafe: 'Dark brown', hongo: 'Mushroom brown', rosado: 'Rosy brown', dorado: 'Golden blonde', cobrizo: 'Copper', rosa: 'Pastel pink', castano: 'Medium brown', rubioCenizo: 'Ash blonde', ciruela: 'Plum mahogany' };
  for (const k in enPelo) BB.PELOS_COLOR[k].en = enPelo[k];
  for (const k of ['miel', 'chocolate', 'negro', 'rubio', 'cafe', 'castano']) BB.PELOS_COLOR[k].casa = true;      // tintes que se consiguen para hacerlo en casa
  BB.LUCES = {
    ninguna: { nombre: 'Sin luces', en: 'None' },
    rubias: { nombre: 'Rubias', en: 'Blonde', c: '#f0d9a2' },
    puntas: { nombre: 'Puntas claras', en: 'Light ends', c: '#eed6a6', ombre: true },
    // luces naturales (sin colores de fantasía)
    babylights: { nombre: 'Babylights finitas', en: 'Fine babylights', c: '#ead6ae', ancho: .6, cada: 3, fuerza: .6 },
    doradas: { nombre: 'Doradas suaves', en: 'Soft golden', c: '#e3c48c', fuerza: .6 },
    beige: { nombre: 'Beige', en: 'Beige', c: '#e2d2b8' },
    cenizas: { nombre: 'Cenizas', en: 'Ash', c: '#cfc6b8' },
    chocolate: { nombre: 'Chocolate (más oscuras)', en: 'Chocolate lowlights', c: '#6e4a38', fuerza: .7 },
    balayage: { nombre: 'Balayage castaño claro', en: 'Light brown balayage', c: '#c49a70', ombre: true },
  };

  /* ---------- maquillaje ---------- */
  BB.DELINEADOS = { suave: { nombre: 'Suave', en: 'Soft' }, fino: { nombre: 'Fino', en: 'Fine' }, alado: { nombre: 'Alado', en: 'Winged' },
    // parte 18: formas nuevas (línea flotante en el pliegue, de color lila y de perrito, con el rabillo hacia abajo)
    flotante: { nombre: 'Línea flotante', en: 'Floating line' }, color: { nombre: 'De color lila', en: 'Lilac liner', c: '#8a6fd6' }, perrito: { nombre: 'Ojo de perrito', en: 'Puppy liner' } };
  BB.RUBORES = {
    rosa: { nombre: 'Rosa', en: 'Pink', c: '#ff8fa8', f: .65 },
    coral: { nombre: 'Coral', en: 'Coral', c: '#ff8a6e', f: .65 },
    malva: { nombre: 'Malva', en: 'Mauve', c: '#c97a9e', f: .7 },
    frio: { nombre: 'Carita fría', en: 'Cold girl', c: '#ff6f8f', f: .85, nariz: true },
    durazno: { nombre: 'Durazno', en: 'Peach', c: '#ffa184', f: .6 },
    lavanda: { nombre: 'Lavanda', en: 'Lavender', c: '#c896e0', f: .7 },
    bronce: { nombre: 'Bronceado', en: 'Bronzed', c: '#cf8758', f: .75 },
    frambuesa: { nombre: 'Frambuesa', en: 'Raspberry', c: '#e24c7c', f: .6 },
  };
  BB.LABIALES = {
    rosado: { nombre: 'Rosado', en: 'Rosy', c: '#e8788f' }, nude: { nombre: 'Nude', en: 'Nude', c: '#cf8d7f' }, cereza: { nombre: 'Cereza', en: 'Cherry', c: '#bb3148' },
    coral: { nombre: 'Coral', en: 'Coral', c: '#f07a66' }, vino: { nombre: 'Vino', en: 'Wine', c: '#8a2b45' }, malva: { nombre: 'Malva', en: 'Mauve', c: '#b86a8c' },
    durazno: { nombre: 'Durazno', en: 'Peach', c: '#f29b7e' }, rojo: { nombre: 'Rojo clásico', en: 'Classic red', c: '#cf2a3c' },
    // parte 18
    fresa: { nombre: 'Fresa', en: 'Strawberry', c: '#ef5a76' }, ciruela: { nombre: 'Ciruela', en: 'Plum', c: '#7a3159' }, terracota: { nombre: 'Terracota', en: 'Terracotta', c: '#c0634a' },
    lila: { nombre: 'Lila', en: 'Lilac', c: '#b88bd2' }, chicle: { nombre: 'Rosa chicle', en: 'Bubblegum pink', c: '#f685b9' }, canela: { nombre: 'Canela', en: 'Cinnamon', c: '#a65b49' },
  };
  // tanda 12 (CATALOGO_FOTOS.md, «Maquillaje»): sombra de ojos suave, detalles que se ponen con un toque y un look listo
  BB.SOMBRAS = { rosa: { nombre: 'Rosa', en: 'Pink', c: '#f09ab4' }, cafe: { nombre: 'Café', en: 'Brown', c: '#9a6a55' }, durazno: { nombre: 'Durazno brillante', en: 'Shimmery peach', c: '#f6ad86', brilla: true },
    // parte 18: más colores; brilla = destellitos, glitter = destellos de color más tupidos, ahumada = sube más y oscurece el rabillo
    lila: { nombre: 'Lila', en: 'Lilac', c: '#c3a4ea' }, celeste: { nombre: 'Azul cielo', en: 'Sky blue', c: '#94c4f0' }, menta: { nombre: 'Menta', en: 'Mint', c: '#9fdcc0' },
    dorado: { nombre: 'Dorado con glitter', en: 'Gold glitter', c: '#e0b65a', brilla: true, glitter: '#fff1b0' }, perla: { nombre: 'Plata perlada', en: 'Pearly silver', c: '#aab3d0', brilla: true },
    frutos: { nombre: 'Frutos rojos', en: 'Berry', c: '#b2507c' }, champana: { nombre: 'Champaña brillante', en: 'Champagne shimmer', c: '#c99f72', brilla: true },
    humo: { nombre: 'Gris ahumado', en: 'Smoky gray', c: '#76727f', ahumada: true }, coral: { nombre: 'Coral', en: 'Coral', c: '#f4977c' } };
  BB.MK_EXTRAS = {
    nariz: { nombre: 'Rubor en la nariz', en: 'Blushed nose' }, narizBrillo: { nombre: 'Brillo en la nariz', en: 'Nose highlight' },
    lagrimal: { nombre: 'Brillo en el lagrimal', en: 'Inner-corner highlight' }, gemas: { nombre: 'Gemitas en la cara', en: 'Face gems' },
    pestAbajo: { nombre: 'Pestañas de abajo', en: 'Defined lower lashes' }, delinAbajo: { nombre: 'Delineado abajo difuminado', en: 'Smudged lower liner' },
    cejasArriba: { nombre: 'Cejas peinadas hacia arriba', en: 'Brushed-up brows' }, perfilado: { nombre: 'Delineador de labios', en: 'Lip liner' },
    // parte 18
    destellos: { nombre: 'Destellos dorados bajo los ojos', en: 'Gold under-eye sparkles' }, pecasPintadas: { nombre: 'Pecas pintadas', en: 'Painted freckles' },
    corazon: { nombre: 'Corazoncito junto al ojo', en: 'Tiny heart by the eye' }, iluminador: { nombre: 'Iluminador en los pómulos', en: 'Cheekbone highlighter' },
  };
  BB.MK_LOOKS = { sonrojado: { nombre: 'Natural sonrojado', en: 'Natural flushed', mk: { rubor: 'durazno', pestanas: 'natural', labios: 'nude', acabado: 'gloss', nariz: true } },
    // parte 18: looks completos con lo nuevo y lo de antes
    rosaDiario: { nombre: 'Rosa de diario', en: 'Everyday pink', mk: { sombra: 'rosa', delineado: 'suave', pestanas: 'rizadas', rubor: 'rosa', labios: 'rosado', acabado: 'gloss' } },
    fiesta: { nombre: 'Fiesta con glitter', en: 'Glitter party', mk: { sombra: 'dorado', delineado: 'alado', pestanas: 'dramaticas', rubor: 'frambuesa', labios: 'fresa', acabado: 'glitter', destellos: true, lagrimal: true } },
    atardecer: { nombre: 'Atardecer coral', en: 'Sunset coral', mk: { sombra: 'coral', delineado: 'flotante', pestanas: 'natural', rubor: 'coral', labios: 'coral', acabado: 'ombre', iluminador: true } },
    sonador: { nombre: 'Lila de ensueño', en: 'Dreamy lilac', mk: { sombra: 'lila', delineado: 'color', pestanas: 'muneca', rubor: 'lavanda', labios: 'lila', acabado: 'gloss', corazon: true } },
    noche: { nombre: 'Noche de frutos rojos', en: 'Berry evening', mk: { sombra: 'frutos', delineado: 'alado', pestanas: 'dramaticas', rubor: 'malva', labios: 'ciruela', acabado: 'mate', perfilado: true } },
    fresco: { nombre: 'Fresco y luminoso', en: 'Fresh and dewy', mk: { glow: true, sombra: 'champana', pestanas: 'rizadas', rubor: 'durazno', labios: 'chicle', acabado: 'gloss', narizBrillo: true, lagrimal: true, pecasPintadas: true } },
    otono: { nombre: 'Otoño acogedor', en: 'Cozy autumn', mk: { sombra: 'cafe', delineado: 'perrito', pestanas: 'natural', rubor: 'bronce', labios: 'terracota', acabado: 'mate', delinAbajo: true } },
  };
  BB.ACABADOS_LABIO = { gloss: { nombre: 'Gloss', en: 'Gloss' }, mate: { nombre: 'Mate', en: 'Matte' },
    ombre: { nombre: 'Degradado', en: 'Ombré' }, glitter: { nombre: 'Gloss con brillitos', en: 'Glitter gloss' } };
  // lo nuevo de la parte 18 en números para los dibujos (cerca.js y ella.js lo juntan con BB.maq)
  BB.maqMas = o => {
    const m = o.mk || {}, sb = BB.SOMBRAS[m.sombra], dl = BB.DELINEADOS[m.delineado];
    return { acabado: m.labios && BB.LABIALES[m.labios] ? m.acabado || 'gloss' : null, sombraGlitter: (sb && sb.glitter) || null, sombraAhumada: !!(sb && sb.ahumada), delinC: (dl && dl.c) || null,
      destellos: !!m.destellos, pecasPintadas: !!m.pecasPintadas, corazon: !!m.corazon, iluminador: !!m.iluminador };
  };

  /* ---------- uñas ---------- */
  BB.UNAS_FORMA = { cuadrada: { nombre: 'Cuadrada', en: 'Square', casa: true }, squoval: { nombre: 'Squoval', en: 'Squoval', casa: true }, almendra: { nombre: 'Almendra', en: 'Almond' }, coffin: { nombre: 'Coffin', en: 'Coffin' }, ovalada: { nombre: 'Ovalada', en: 'Oval' }, stiletto: { nombre: 'Stiletto', en: 'Stiletto' } };
  BB.UNAS_LARGO = { corta: { nombre: 'Cortas', en: 'Short', casa: true }, media: { nombre: 'Medianas', en: 'Medium' }, larga: { nombre: 'Largas', en: 'Long' } };
  const uc = (nombre, en, c, casa) => ({ nombre, en, c, casa: !!casa });
  BB.UNAS_COLOR = {
    nude: uc('Nude', 'Nude', '#ecc3b4', 1), lechoso: uc('Blanco lechoso', 'Milky white', '#fbf1ec', 1), rosaLechoso: uc('Rosa lechoso', 'Milky pink', '#f9d3d8', 1), rosa: uc('Rosa', 'Pink', '#f58fb0', 1),
    malva: uc('Malva rosado', 'Rosy mauve', '#c48a9c', 1), vino: uc('Vino', 'Wine', '#8c2740', 1), rojo: uc('Rojo', 'Red', '#d23a4e', 1), negro: uc('Negro suave', 'Soft black', '#3a2f3f', 1),
    cereza: uc('Cereza', 'Cherry', '#a8283f'), lila: uc('Lila', 'Lilac', '#b9a3ea'), lilaGris: uc('Lila grisáceo', 'Gray lilac', '#a9a0bd'), azulBebe: uc('Azul bebé', 'Baby blue', '#a9cdf0'),
    chocolate: uc('Chocolate', 'Chocolate', '#6b4136'), salvia: uc('Verde salvia', 'Sage', '#a9c5a4'), coral: uc('Coral', 'Coral', '#f58a74'), champana: uc('Champaña', 'Champagne', '#e6cfa0'),
    // tanda 13 (CATALOGO_FOTOS.md, «Uñas»)
    grisAzulado: uc('Gris azulado', 'Blue gray', '#7f93b0'), gris: uc('Gris', 'Gray', '#9b9b9e'), dorado: { ...uc('Dorado', 'Gold', '#d6ab4f'), metal: true }, plateado: { ...uc('Plateado', 'Silver', '#c4cad6'), metal: true },
    frambuesa: uc('Frambuesa', 'Raspberry', '#c42d62'), terracota: uc('Terracota', 'Terracotta', '#c2643f'),
  };
  BB.UNAS_ACABADO = { brillante: { nombre: 'Brillante', en: 'Glossy', casa: true }, jelly: { nombre: 'Jelly', en: 'Jelly' }, mate: { nombre: 'Mate', en: 'Matte' }, glitter: { nombre: 'Glitter', en: 'Glitter' }, perlado: { nombre: 'Perlado', en: 'Pearl shimmer' } };
  BB.UNAS_DISENO = {
    ninguno: { nombre: 'Liso', en: 'Plain', casa: true }, frenchBlanco: { nombre: 'French blanco', en: 'White French', french: '#ffffff' }, frenchNegro: { nombre: 'French negro', en: 'Black French', french: '#3a2f3f' },
    frenchColor: { nombre: 'French de color', en: 'Color French', french: 'color' }, corazones: { nombre: 'Corazones', en: 'Hearts', dib: ['h.h', 'hhh', '.h.'] }, mariposas: { nombre: 'Mariposas', en: 'Butterflies', dib: ['h.h', '.h.', 'h.h'] },
    monito: { nombre: 'Moñito', en: 'Bow', dib: ['h.h', 'hhh', 'h.h'] }, puntitos: { nombre: 'Puntitos', en: 'Dots', puntos: true }, glaseado: { nombre: 'Glaseado', en: 'Glazed', glaseado: true },
    pedreria: { nombre: 'Pedrería', en: 'Gems', pedreria: true }, lineas: { nombre: 'Líneas', en: 'Line art', lineas: true },
  };

  /* ---------- cuerpo ---------- */
  BB.PROPORCIONES = {      // rangos naturales, en pixeles por paso (-1, 0, +1)
    hombros: { nombre: 'Hombros', en: 'Shoulders', d: { hom: .7, busto: .3 } },
    cintura: { nombre: 'Cintura', en: 'Waist', d: { cintura: .7, bajo: .4 } },
    cadera: { nombre: 'Cadera', en: 'Hips', d: { cadera: .7, muslo: .5 } },
    piernas: { nombre: 'Piernas', en: 'Legs', d: { muslo: .5, rod: .3, pant: .5 } },
  };
  Object.assign(BB.CUERPOS.delgada, { en: 'Slim' });
  Object.assign(BB.CUERPOS.promedio, { en: 'Average', hom: 13.9, brazo: 5.1, ante: 4.2, cuello: 3.2, busto: 9, bajo: 8, cintura: 7.3, cadera: 10.5, muslo: 10.6, rod: 6.7, pant: 7.6 });      // más separada de la delgada
  Object.assign(BB.CUERPOS.atletica, { en: 'Athletic' });
  Object.assign(BB.CUERPOS.curvy, { en: 'Curvy', cadera: 13.1, muslo: 12.9 });

  // Una apariencia completa, la que usa el juego.
  // cara y cuerpo de todas las chicas del juego (decisión de la dueña): ella empieza así y las demás son así;
  // todo lo demás (ojos, pestañas, pecas, pelo, ropa, maquillaje, uñas) puede variar
  BB.CARA_BASE = { piel: 'porcelana', forma: 'corazon', ojos_: 'redondos', cejas: 'tupidas', nariz: 'fina', labios: 'corazon', cuerpo: 'delgada', estatura: 0, prop: { hombros: -1, cintura: 1, cadera: 1, piernas: 1 } };
  BB.APARIENCIA = {
    iris: 'cafe', pestanas: 'medianas',
    ...BB.CARA_BASE, prop: { ...BB.CARA_BASE.prop }, pecas: 'ninguna', lunar: 'ninguno', piercing: false,
    pelo: 'lacio', colorPelo: 'miel', luces: 'ninguna', mk: {}, manos: null, pies: null,
  };
  // rasgos: junta las piezas de la cara (o usa una cara completa de la prueba de arte)
  BB.rasgos = o => {
    if (!o.forma) { const F = BB.CARAS[o.cara]; return { ...F, pest: BB.PESTANAS.medianas, pecasD: (o.pecas !== undefined ? o.pecas : F.pecas) ? BB.PECAS.nariz : BB.PECAS.ninguna, cerca: { ...F.cerca, nariz: BB.NARICES.boton.cerca } }; }
    const f = BB.FORMAS[o.forma], e = BB.OJOS[o.ojos_], c = BB.CEJAS[o.cejas], n = BB.NARICES[o.nariz], l = BB.LABIOS[o.labios];
    return { forma: f.forma, ojo: e.ojo, ojoY: e.ojoY, ceja: c.ceja, cejaY: 9, nariz: n.nariz, boca: l.boca, bocaY: 20, iris: o.iris, pest: BB.PESTANAS[o.pestanas], pecasD: BB.PECAS[o.pecas] || BB.PECAS.ninguna, lunar: BB.LUNARES[o.lunar], cerca: { ojo: e.cerca, ceja: c.cerca, labio: l.cerca, nariz: n.cerca } };
  };
  // maquillaje puesto, en números que entienden los dibujos
  BB.maq = o => {
    if (!o.mk) { const m = BB.MAQUILLAJE[o.maquillaje || 'natural'], g = m.delineado > 0; return { ...m, delin: g ? 'fino' : null, pest: g ? BB.PESTANAS_MK.natural : null, glow: true }; }
    const m = o.mk, rb = BB.RUBORES[m.rubor], lb = m.labios && BB.LABIALES[m.labios];
    return { rubor: rb ? rb.f : .18, ruborC: rb && rb.c, ruborNariz: !!((rb && rb.nariz) || m.nariz), delin: m.delineado || null, pest: BB.PESTANAS_MK[m.pestanas] || null, sombra: BB.SOMBRAS[m.sombra] ? BB.SOMBRAS[m.sombra].c : null, sombraBrilla: !!(BB.SOMBRAS[m.sombra] && BB.SOMBRAS[m.sombra].brilla),
      narizBrillo: !!m.narizBrillo, lagrimal: !!m.lagrimal, gemas: !!m.gemas, pestAbajo: !!m.pestAbajo, delinAbajo: !!m.delinAbajo, cejasArriba: !!m.cejasArriba, perfilado: !!m.perfilado, labio: lb ? lb.c : null, mate: m.acabado === 'mate', gloss: lb ? (m.acabado === 'mate' ? 0 : .7) : .2, brillo: !!m.brillo, glow: !!(m.glow || o.glowPiel), glowFuerte: !!m.glow };
  };
  // uñas puestas -> color y detalle para el cuerpo completo
  BB.unasLejos = u => {
    if (!u) return { color: null, toque: null };
    const c = BB.UNAS_COLOR[u.color].c, d = BB.UNAS_DISENO[u.diseno] || {};
    return { color: c, rota: u.rota, toque: d.french ? (d.french === 'color' ? c : d.french) : d.dib || d.puntos || d.lineas ? '#ffffff' : d.pedreria ? '#eef4ff' : u.acabado === 'glitter' ? '#fff4c8' : u.acabado === 'perlado' ? BB.mix(c, '#f8f0ff', .6) : null };
  };
  // uñas puestas -> datos para la vista de cerca
  BB.unasCerca = u => {
    if (!u) return { forma: 'squoval', largo: 'corta', color: null, acabado: 'natural' };
    const c = BB.UNAS_COLOR[u.color].c, d = BB.UNAS_DISENO[u.diseno] || {}, n = { forma: u.forma, largo: u.largo, color: c, acabado: u.acabado, rota: !!u.rota };
    if (d.french) { n.french = d.french === 'color' ? c : d.french; n.frenchLargo = 3.2; if (d.french === 'color' || BB.lum(d.french) < 120 || BB.lum(c) > 235) n.color = '#f6d6cf'; if (d.french !== 'color') n.color = BB.lum(c) > 235 ? '#f6d6cf' : c; }
    if (d.dib) n.dib = { filas: d.dib, c: BB.lum(c) > 200 ? '#f58fb0' : '#ffffff' };
    if (d.puntos) n.puntos = BB.lum(c) > 200 ? '#f58fb0' : '#ffffff';
    if (d.glaseado) n.glaseado = true;
    if (d.pedreria) n.pedreria = BB.UNAS_COLOR[u.color].metal || BB.lum(c) > 200 ? '#ffffff' : '#e9c46a';
    if (d.lineas) n.lineas = BB.lum(c) > 200 ? '#8a6a9a' : '#ffffff';
    if (BB.UNAS_COLOR[u.color].metal) n.metal = true;
    return n;
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
