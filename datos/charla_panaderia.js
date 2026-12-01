/* Pláticas de la panadería (parte 9): temas de siempre, los de cada una y el plan del grupo. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.tema = pz.tema || {};
  pz.temaDe = pz.temaDe || {};

  // temas de siempre en la panadería: lo que dice ella y una respuesta de cada tono
  pz.tema.panaderia = [
    tm('Huele a pan recién horneado. 🍞 Me quiero quedar a vivir aquí.', 'It smells like fresh-baked bread. 🍞 I want to live here.',
      ['Entonces me quedo contigo.', 'Then I’m staying with you.'], ['Yo pido la mesita junto al horno.', 'I call the little table by the oven.'], ['Es el olor más calientito del mundo.', 'It’s the coziest smell in the world.']),
    tm('¿Compartimos una concha? Yo me quedo con la parte del azúcar.', 'Share a concha? I’ll take the sugary top.',
      ['Te doy la mitad más grande.', 'I’ll give you the bigger half.'], ['¿Y a mí me toca el pan sin chiste? 😂', 'And I get the plain bottom? 😂'], ['Mitad y mitad, como siempre.', 'Half and half, like always.']),
    tm('Tienes harina en la nariz. 😄', 'You’ve got flour on your nose. 😄',
      ['Déjala, así combino contigo.', 'Leave it, now we match.'], ['Es maquillaje de panadera, está de moda.', 'It’s baker’s makeup, very trendy.'], ['Ups. ¿Me ayudas a quitarla?', 'Oops. Can you help me wipe it off?']),
    tm('¿Decoramos cupcakes? Yo traigo el betún rosa. 🧁', 'Shall we decorate cupcakes? I’ve got the pink frosting. 🧁',
      ['¡Sí! Te hago uno con tu nombre.', 'Yes! I’ll make one with your name on it.'], ['Le pongo tantas chispas que ya no se verá el cupcake.', 'I’ll add so many sprinkles you won’t see the cupcake.'], ['Me encanta, despacito y con calma.', 'I love it, nice and slow.']),
    tm('La panadera escribió en el pizarrón: «Hoy, rollos de canela». 📝', 'The baker wrote on the chalkboard: “Today, cinnamon rolls.” 📝',
      ['Es una señal: hoy va a ser un día dulce.', 'It’s a sign: today’s going to be a sweet day.'], ['Nada más de leerlo ya huelo a canela.', 'Just reading it, I can smell cinnamon.'], ['Qué rico, con un chocolate caliente.', 'Lovely, with a hot chocolate.']),
    tm('Junto al horno se está calientito. Ya no tengo frío.', 'It’s so warm by the oven. I’m not cold anymore.',
      ['Ven, acércate más. Te guardé lugar.', 'Come closer. I saved you a spot.'], ['Me siento como un cuernito en el horno.', 'I feel like a croissant in the oven.'], ['Es el rincón más acogedor de la ciudad.', 'It’s the coziest corner in town.']),
    tm('Mira la vitrina: no sé si quiero un cuernito o una concha.', 'Look at the glass case: I can’t pick between a croissant and a concha.',
      ['Agarramos uno de cada uno y compartimos.', 'Let’s grab one of each and share.'], ['¿Por qué no los dos? Es la regla.', 'Why not both? That’s the rule.'], ['El cuernito, que está recién horneado.', 'The croissant, it’s fresh from the oven.']),
    tm('¿Algún día horneamos pan juntas? Yo amaso. 🥖', 'Shall we bake bread together someday? I’ll knead. 🥖',
      ['¡Sí! Y le damos forma de corazón.', 'Yes! And we’ll shape it like a heart.'], ['Yo me encargo de probar la masa.', 'I’ll be in charge of tasting the dough.'], ['Me encantaría. Una mañana tranquila, con harina.', 'I’d love that. A quiet morning, with flour.']),
  ];

  // los temas de cada una en la panadería (las respuestas son tuyas)
  for (const [id, l] of Object.entries({
    amelie: [
      tm('Decoré este cupcake con florecitas de betún. 🌸 ¿Te gusta?', 'I decorated this cupcake with little frosting flowers. 🌸 Do you like it?',
        ['Es el más bonito de la vitrina.', 'It’s the prettiest one in the glass case.'], ['Me da pena comérmelo. Bueno, poquita.', 'I feel bad eating it. Well, only a little.'], ['Qué delicado te quedó.', 'It came out so delicate.']),
      tm('¿Existirá una concha rosa? Hoy quiero una rosita. 💗', 'Is there such a thing as a pink concha? Today I want a pink one. 💗',
        ['Si no existe, la inventamos juntas.', 'If it doesn’t exist, we’ll invent it together.'], ['Le pedimos a la panadera que la pinte con betún.', 'We’ll ask the baker to paint one with frosting.'], ['Mira, ahí hay una de fresa.', 'Look, there’s a strawberry one.']),
      tm('Hice una galleta en forma de corazón para ti. 🍪', 'I made a heart-shaped cookie for you. 🍪',
        ['Me la voy a guardar para siempre.', 'I’m keeping it forever.'], ['La quiero mucho, pero me la voy a comer. Perdón.', 'I love it, but I’m going to eat it. Sorry.'], ['Gracias. Qué detalle tan dulce.', 'Thank you. What a sweet gesture.']),
      tm('Me encanta cómo se empañan los vidrios con el calor del horno.', 'I love how the windows fog up from the oven’s warmth.',
        ['Te dibujo un corazoncito en el vidrio.', 'I’ll draw a little heart on the glass for you.'], ['Ahora sí parecemos un cuento de invierno.', 'Now we really look like a winter fairy tale.'], ['Se siente muy acogedor aquí adentro.', 'It feels so cozy in here.']),
    ],
    giulia: [
      tm('Chisme urgente: la panadera hizo rollos de canela extra. ¡Escándalo! 🥐', 'Urgent gossip: the baker made extra cinnamon rolls. Scandal! 🥐',
        ['Seguro los hizo pensando en nosotras.', 'She surely made them thinking of us.'], ['Esto merece una edición especial del noticiero.', 'This deserves a special news bulletin.'], ['Qué buena noticia. Vamos por uno.', 'Great news. Let’s go get one.']),
      tm('Mi horóscopo decía «algo dulce te alegrará el día». Era este cuernito. 🔮', 'My horoscope said “something sweet will brighten your day.” It was this croissant. 🔮',
        ['O tal vez era yo. 💗', 'Or maybe it was me. 💗'], ['Las estrellas saben de pan, quién lo diría.', 'The stars know about bread, who knew.'], ['Pues acertó. Se ve delicioso.', 'Well, it got it right. It looks delicious.']),
      tm('Este cupcake está tan bonito que merece un retrato al óleo. 🧁', 'This cupcake is so pretty it deserves an oil portrait. 🧁',
        ['Y tú posas junto a él.', 'And you pose next to it.'], ['Lo firmamos y lo mandamos a un museo.', 'We sign it and send it to a museum.'], ['Una foto también funciona.', 'A photo works too.']),
      tm('Plan de hoy: probar todo lo de la vitrina, uno por uno. ¿Te apuntas?', 'Today’s plan: try everything in the glass case, one by one. You in?',
        ['Contigo, a todo que sí.', 'With you, yes to everything.'], ['Traigo mi libreta para calificarlos. 😂', 'I brought my notebook to rate them. 😂'], ['Mejor de a poquito, para disfrutarlo.', 'Better a little at a time, to enjoy it.']),
    ],
    freja: [
      tm('Estoy dibujando la vitrina. Los cuernitos son difíciles: tienen muchas curvitas.', 'I’m drawing the glass case. Croissants are tricky: so many little curves.',
        ['Te están quedando hermosos.', 'They’re turning out lovely.'], ['Dibuja uno mordido, es más fácil. 😂', 'Draw one with a bite missing, it’s easier. 😂'], ['Tómate tu tiempo, no se van a ir.', 'Take your time, they’re not going anywhere.']),
      tm('Me gusta ver cómo sube la masa. Es como respirar muy despacio.', 'I like watching the dough rise. It’s like breathing very slowly.',
        ['Contigo hasta el pan se ve poético.', 'With you, even bread looks poetic.'], ['La masa medita mejor que yo.', 'The dough meditates better than I do.'], ['Sí, sin prisa. Me gusta.', 'Yes, no rush. I like that.']),
      tm('La luz de la ventana hace brillar el azúcar de las conchas. ✨', 'The light from the window makes the sugar on the conchas sparkle. ✨',
        ['¿Me la dibujas? La guardaría siempre.', 'Will you draw it for me? I’d keep it forever.'], ['Parecen conchas vestidas para una fiesta.', 'They look like conchas dressed for a party.'], ['Qué bonito detalle. No lo había visto.', 'What a lovely detail. I hadn’t noticed.']),
      tm('Aquí el silencio huele a pan. Me gusta quedarme callada contigo.', 'The quiet here smells like bread. I like being quiet with you.',
        ['A mí también, se siente muy bonito.', 'Me too, it feels so lovely.'], ['Shhh… el pan nos está escuchando.', 'Shhh… the bread is listening.'], ['Sí. Solo respirar y estar.', 'Yes. Just breathing and being here.']),
    ],
    kasia: [
      tm('Ese cupcake tiene mejor paleta de colores que media ciudad. Lavanda y crema. 🧐', 'That cupcake has a better color palette than half the city. Lavender and cream. 🧐',
        ['Tú lo habrías decorado igual de bonito.', 'You’d have decorated it just as beautifully.'], ['Que lo suban a una pasarela.', 'Put it on a runway.'], ['Sí, es una combinación muy suave.', 'Yes, it’s a really soft combo.']),
      tm('Vine de negro y ahora tengo harina en todo el abrigo. Error de principiante.', 'I came in black and now there’s flour all over my coat. Rookie mistake.',
        ['Te ayudo a sacudirlo. Sigues guapísima.', 'I’ll help you brush it off. You still look gorgeous.'], ['Dilo con seguridad: es el estampado de la temporada.', 'Say it with confidence: it’s this season’s print.'], ['Con un cepillito queda como nuevo.', 'A little brush and it’s good as new.']),
      tm('Sinceramente: el cuernito es el bolso de mano de los panes. Elegante y práctico.', 'Honestly: the croissant is the clutch bag of breads. Elegant and practical.',
        ['Y tú eres la que mejor lo luce.', 'And you wear it best.'], ['Entonces la concha es el sombrero.', 'Then the concha is the hat.'], ['Tiene sentido. Combina con todo.', 'Makes sense. It goes with everything.']),
      tm('Te guardé un rollo de canela. No preguntes, sé que es tu favorito.', 'I saved you a cinnamon roll. Don’t ask, I know it’s your favorite.',
        ['Me conoces demasiado bien. Gracias. 💗', 'You know me too well. Thank you. 💗'], ['Ya sabía que me espiabas. 😂', 'I knew you were spying on me. 😂'], ['Gracias. Llegó justo a tiempo.', 'Thanks. Right on time.']),
    ],
    liesel: [
      tm('Traje una ramita de lavanda para la mesa. Combina con el olor a pan. 🌿', 'I brought a sprig of lavender for the table. It goes with the bread smell. 🌿',
        ['Todo lo haces más bonito.', 'You make everything prettier.'], ['Ahora la mesa huele a pan de jardín.', 'Now the table smells like garden bread.'], ['Huele a calma. Me encanta.', 'It smells like calm. I love it.']),
      tm('La panadera me dejó poner florecitas de azúcar en los cupcakes. 🌸', 'The baker let me put little sugar flowers on the cupcakes. 🌸',
        ['Florista y repostera. Eres un tesoro.', 'Florist and baker. You’re a treasure.'], ['¿Y se riegan con betún? 😂', 'And do you water them with frosting? 😂'], ['Les quedaron hermosas.', 'They turned out beautiful.']),
      tm('El pan de vainilla me recuerda las mañanas en casa de mi abuela.', 'Vanilla bread reminds me of mornings at my grandma’s house.',
        ['Entonces hoy hacemos una mañana así, juntas.', 'Then let’s have a morning like that today, together.'], ['¿Tu abuela también tenía harina en la nariz?', 'Did your grandma have flour on her nose too?'], ['Qué recuerdo tan bonito.', 'What a lovely memory.']),
      tm('Se me llenó la trenza de harina. Ahora parezco un pancito. 🥖', 'My braid is full of flour. Now I look like a little bun. 🥖',
        ['El pancito más tierno que he visto.', 'The sweetest little bun I’ve ever seen.'], ['Cuidado, la panadera te va a poner en la vitrina.', 'Careful, the baker will put you in the glass case.'], ['Ven, te la sacudo con cuidado.', 'Come here, I’ll gently brush it out.']),
    ],
    saskia: [
      tm('Aposté conmigo misma a que me como un rollo de canela sin mancharme. Voy perdiendo. 😂', 'I bet myself I could eat a cinnamon roll without getting messy. I’m losing. 😂',
        ['Te ves adorable con canela en la cara.', 'You look adorable with cinnamon on your face.'], ['Revancha: ahora con una concha.', 'Rematch: now with a concha.'], ['Toma, aquí hay una servilleta.', 'Here, have a napkin.']),
      tm('Foto rápida: el pan recién horneado con todo y vapor. ¡No te muevas! 📸', 'Quick photo: fresh-baked bread, steam and all. Don’t move! 📸',
        ['Sal tú en la foto también, porfa.', 'You get in the photo too, please.'], ['Estoy posando como pan. ¿Se nota?', 'I’m posing like a loaf. Can you tell?'], ['Quedó hermosa, con todo y vapor.', 'It came out lovely, steam and all.']),
      tm('Me levanté tempranísimo para ver cuando abren el horno. ¡Valió la pena! 🌅', 'I got up super early to watch them open the oven. It was worth it! 🌅',
        ['La próxima vez me despiertas y vengo contigo.', 'Next time wake me up and I’ll come with you.'], ['Yo llegué a la hora del cuernito, que es más civilizada.', 'I came at croissant o’clock, much more civilized.'], ['Debe oler increíble a esa hora.', 'It must smell amazing at that hour.']),
      tm('¡Shhh! Hay una ardilla mirando por la ventana. ¡Quiere un cuernito! 🐿️', 'Shhh! There’s a squirrel peeking in the window. She wants a croissant! 🐿️',
        ['Le guardamos una migajita.', 'Let’s save her a little crumb.'], ['Tiene buen gusto, es de las nuestras.', 'She has good taste, she’s one of us.'], ['Qué ternura. Hasta ella siente el olor.', 'So cute. Even she can smell it.']),
    ],
    alina: [
      tm('Escucha: el horno hace un zumbido suave, casi como una nota grave.', 'Listen: the oven hums softly, almost like a low note.',
        ['Contigo hasta el horno suena bonito.', 'With you, even the oven sounds lovely.'], ['¿Y la batidora sería la soprano? 😂', 'And the mixer would be the soprano? 😂'], ['Sí, lo escucho. Es muy relajante.', 'Yes, I hear it. It’s very relaxing.']),
      tm('Me gusta cómo la panadera dobla la masa. Tiene ritmo, como un vals.', 'I like how the baker folds the dough. It has rhythm, like a waltz.',
        ['Tú encuentras música en todo. Me encanta.', 'You find music in everything. I love that.'], ['Uno, dos, tres… cuernito.', 'One, two, three… croissant.'], ['Sí, se nota que lo hace con calma.', 'Yes, you can tell she does it calmly.']),
      tm('Este cuernito tiene las capas perfectas. Cada una en su lugar.', 'This croissant has perfect layers. Each one in its place.',
        ['Como tú: todo con cuidado.', 'Like you: everything done with care.'], ['Las mías siempre terminan en mi suéter. 😅', 'Mine always end up on my sweater. 😅'], ['Se nota el cuidado. Huele delicioso.', 'You can tell it was made with care. It smells delicious.']),
      tm('Una tarde de lluvia, un té y pan tibio. No necesito nada más.', 'A rainy afternoon, tea and warm bread. I need nothing else.',
        ['Y compañía, ¿verdad? 💗', 'And company, right? 💗'], ['Bueno, quizá un segundo pancito.', 'Well, maybe a second bun.'], ['Coincido. Es perfecto así.', 'I agree. It’s perfect like this.']),
    ],
    mama: [
      tm('¿Ya desayunaste, hija? Aquí hay pan recién horneado, no tienes excusa.', 'Have you had breakfast, sweetheart? There’s fresh-baked bread here, no excuses.',
        ['Contigo desayuno lo que sea, mamá. 🤍', 'With you I’ll eat anything, Mom. 🤍'], ['Desayuné… un cuernito. ¿Eso vale? 😂', 'I had… a croissant. Does that count? 😂'], ['Ahorita, mamá. Una concha y un chocolate.', 'Right now, Mom. A concha and a hot chocolate.']),
      tm('Cuando eras chiquita le quitabas el azúcar a las conchas y dejabas el pan.', 'When you were little you’d pick the sugar off the conchas and leave the bread.',
        ['Y tú siempre me dejabas hacerlo. 🤍', 'And you always let me. 🤍'], ['Sigo igual, no he cambiado nada. 😂', 'I’m the same, nothing’s changed. 😂'], ['Qué bonito que te acuerdes.', 'So sweet that you remember.']),
      tm('Te enseño la receta de mi pan de plátano, hija. Así lo haces en tu casa.', 'I’ll teach you my banana bread recipe, sweetheart. So you can make it at home.',
        ['¡Sí! Y luego lo horneamos juntas.', 'Yes! And then we’ll bake it together.'], ['¿Y si se me quema? ¿Me sigues queriendo? 😂', 'And if I burn it? Will you still love me? 😂'], ['Me encantaría, mamá.', 'I’d love that, Mom.']),
      tm('Llévate unos cuernitos para la semana, hija. Para que no comas puras galletas.', 'Take some croissants for the week, sweetheart. So you don’t eat only cookies.',
        ['Gracias, mamá. Siempre me cuidas. 🤍', 'Thanks, Mom. You always look after me. 🤍'], ['Cuernitos y galletas: el menú ideal. 😂', 'Croissants and cookies: the ideal menu. 😂'], ['Sí, los guardo para el desayuno.', 'Yes, I’ll save them for breakfast.']),
    ],
    mentora: [
      tm('El buen pan no se apura, querida. Igual que las cosas bonitas.', 'Good bread can’t be rushed, dear. Same as all beautiful things.',
        ['Gracias, lo voy a recordar. 🤍', 'Thank you, I’ll remember that. 🤍'], ['Entonces yo soy pan de masa madre.', 'Then I’m a sourdough loaf.'], ['Tiene mucho sentido.', 'That makes a lot of sense.']),
      tm('Me gusta venir temprano, cuando la panadería aún está en silencio.', 'I like coming early, when the bakery is still quiet.',
        ['Un día vengo contigo, si me dejas.', 'One day I’ll come with you, if you’ll let me.'], ['Yo a esa hora sigo soñando con pan. 😴', 'At that hour I’m still dreaming of bread. 😴'], ['Debe ser muy tranquilo.', 'It must be so peaceful.']),
      tm('Un consejo: comparte siempre la mitad más grande. Regresa al doble.', 'A piece of advice: always share the bigger half. It comes back twice over.',
        ['Entonces hoy la mitad grande es tuya. 🤍', 'Then today the bigger half is yours. 🤍'], ['¿Y si las dos mitades son iguales? 😂', 'And if both halves are the same? 😂'], ['Qué bonita forma de verlo.', 'What a lovely way to see it.']),
      tm('Las manos con harina siempre guardan historias de cariño.', 'Floury hands always hold stories of love.',
        ['Las tuyas deben guardar muchas.', 'Yours must hold so many.'], ['Las mías ahora guardan betún también. 😂', 'Mine are holding frosting now too. 😂'], ['Me gusta mucho esa idea.', 'I really like that idea.']),
    ],
  })) (pz.temaDe[id] = pz.temaDe[id] || {}).panaderia = l;

  // chat de grupo: invitación a la panadería (vive en PL.piezas.grupo.plan)
  if (pz.grupo && pz.grupo.plan) {
    pz.grupo.plan.panaderia = [
      t('¿Vamos hoy a la panadería? Huele a pan recién horneado. 🥐', 'Bakery today? It smells like fresh-baked bread. 🥐'),
      t('¡Plan! Hoy decoramos cupcakes en la panadería, ¿quién viene? 🧁', 'Plan! Cupcake decorating at the bakery today, who’s in? 🧁'),
    ];
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
