/* Pláticas sobre lo que acaban de hacer (parte 9): después de una cosa nueva, el primer tema es sobre eso. */
(function (root) {
  'use strict';
  const BB = root.BB, pz = BB.PLATICAS.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.temaAct = {
    // ── café ──
    arteLatte: [
      tm('¡Mira! Me salió un corazoncito en el latte. ☕💗', 'Look! I made a little heart in the latte. ☕💗',
        ['Es el corazón más lindo que he visto.', 'It’s the cutest heart I’ve ever seen.'], ['Lo voy a enmarcar… después de tomármelo. 😂', 'I’ll frame it… right after I drink it. 😂'], ['Te quedó perfecto, con mucha calma.', 'It came out perfect, so steady.']),
      tm('El corazón de mi latte parece más una nube. 😅', 'The heart in my latte looks more like a cloud. 😅',
        ['Una nube hecha con cariño. Me encanta.', 'A cloud made with love. I adore it.'], ['Es arte moderno. Muy adelantado a su tiempo.', 'It’s modern art. Way ahead of its time.'], ['El próximo te queda perfecto, ya verás.', 'The next one will be perfect, you’ll see.']),
      tm('Dibujar en la crema del latte contigo fue lo mejor del día.', 'Drawing in the milk foam with you was the best part of my day.',
        ['Para mí también. Hagámoslo otra vez pronto.', 'Mine too. Let’s do it again soon.'], ['Ya somos baristas profesionales. Casi.', 'We’re professional baristas now. Almost.'], ['Sí, fue un rato muy tranquilo y bonito.', 'Yes, it was such a calm, lovely moment.']),
    ],
    verGente: [
      tm('Qué divertido ver pasar a la gente desde la ventana del café. 👀', 'So fun watching people go by from the café window. 👀',
        ['Lo mejor era la vista de adentro: tú.', 'The best view was inside: you.'], ['Ya les inventé una historia a todos los que pasaron.', 'I made up a story for everyone who walked by.'], ['Sí, me relaja mucho. Como ver una película lenta.', 'Yes, it’s so relaxing. Like watching a slow movie.']),
      tm('¿Viste al perrito con suéter que pasó por la ventana? 🐶', 'Did you see the little dog in a sweater pass the window? 🐶',
        ['¡Sí, qué ternura! Casi tanta como tú.', 'Yes, so cute! Almost as cute as you.'], ['Iba mejor vestido que yo. No es justo.', 'He was better dressed than me. Not fair.'], ['Iba muy feliz. Me alegró la tarde.', 'He looked so happy. It made my afternoon.']),
      tm('Me gustó quedarnos calladitas viendo la calle con un café.', 'I liked sitting quietly together, watching the street with a coffee.',
        ['Contigo hasta el silencio se siente bonito.', 'With you, even silence feels lovely.'], ['Callada yo no estaba, iba narrando todo. 😂', 'I wasn’t quiet, I was narrating everything. 😂'], ['Sí, a veces no hace falta decir nada.', 'Yes, sometimes there’s no need to say anything.']),
    ],
    juegoMesa: [
      tm('¡Te gané en el juego de mesa! Bueno… por poquito. 🎲', 'I beat you at the board game! Well… barely. 🎲',
        ['Gane quien gane, lo mejor fue jugar contigo.', 'Win or lose, the best part was playing with you.'], ['Exijo la revancha, y esta vez no me distraigo.', 'I demand a rematch, and this time I won’t get distracted.'], ['Bien jugado. Fue una partida muy reñida.', 'Well played. It was a close game.']),
      tm('Casi tiro todas las fichas de la risa. 😂', 'I almost knocked over all the pieces from laughing. 😂',
        ['Me encanta cuando te ríes así.', 'I love it when you laugh like that.'], ['Fue una estrategia secreta, ¿verdad?', 'That was a secret strategy, right?'], ['Fue muy divertido. Hay que jugar más seguido.', 'It was so fun. We should play more often.']),
      tm('Me gusta jugar contigo: piensas cada jugada con calma.', 'I like playing with you: you think every move through calmly.',
        ['Y tú lo haces todo más divertido.', 'And you make everything more fun.'], ['En realidad estaba pensando en pastel. 🍰', 'Honestly, I was thinking about cake. 🍰'], ['Me gusta ir despacito. Así se disfruta más.', 'I like going slowly. It’s more fun that way.']),
    ],

    // ── parque ──
    columpios: [
      tm('¡Te columpiaste altísimo! Parecía que volabas. 🌤️', 'You swung so high! It looked like you were flying. 🌤️',
        ['Y tú me echabas porras desde abajo. Gracias.', 'And you were cheering me on from below. Thank you.'], ['Casi llego a las nubes. Ya les iba a decir hola.', 'I almost reached the clouds. I nearly said hi.'], ['Se sentía el aire fresquito en la cara.', 'The cool air felt so nice on my face.']),
      tm('Los columpios me hacen sentir como niña otra vez.', 'The swings make me feel like a little girl again.',
        ['A mí también. Y contigo, más todavía.', 'Me too. And even more with you.'], ['Solo faltó pelearnos por el columpio rojo. 😂', 'All we needed was to fight over the red swing. 😂'], ['Sí, es una alegría muy sencilla.', 'Yes, it’s such a simple joy.']),
      tm('¡Qué risa cuando gritaste en la parte más alta del columpio! 😆', 'So funny when you squealed at the very top of the swing! 😆',
        ['Grité de felicidad, lo prometo.', 'I squealed from happiness, I promise.'], ['Era mi grito de guerrera del parque.', 'That was my park-warrior cry.'], ['Es que se siente un cosquilleo en la panza.', 'You get a little tickle in your tummy.']),
    ],
    papalote: [
      tm('¡Nuestro papalote llegó altísimo! 🪁', 'Our kite flew so high! 🪁',
        ['Volaba feliz, igual que yo contigo.', 'It flew happy, just like me with you.'], ['Casi le pido que nos mandara una postal.', 'I almost asked it to send us a postcard.'], ['El viento estuvo perfecto hoy.', 'The wind was perfect today.']),
      tm('Casi se nos enreda el papalote en el árbol. 😅', 'Our kite almost got tangled in the tree. 😅',
        ['Menos mal que lo rescatamos juntas.', 'Good thing we rescued it together.'], ['El árbol solo quería jugar también.', 'The tree just wanted to play too.'], ['Al final todo salió bien. Tienes buena mano.', 'It all worked out in the end. You’ve got a good touch.']),
      tm('Me gustó ver el papalote bailar con el viento.', 'I loved watching the kite dance in the wind.',
        ['Y a mí me gustó verte sonreír mirándolo.', 'And I loved watching you smile at it.'], ['Bailaba mejor que yo, la verdad.', 'It danced better than me, honestly.'], ['Sí, era muy relajante verlo allá arriba.', 'Yes, it was so relaxing watching it up there.']),
    ],
    alimentarPatos: [
      tm('¡Los patitos nos siguieron por todo el estanque! 🦆', 'The ducklings followed us all around the pond! 🦆',
        ['Hasta ellos saben que eres especial.', 'Even they know you’re special.'], ['Ya somos sus mamás oficiales.', 'We’re their official moms now.'], ['Qué bonitos, nadando en fila.', 'So sweet, swimming in a little line.']),
      tm('Un pato me miró muy serio porque le di poquita avena. 😂', 'One duck gave me a very serious look because I gave him too few oats. 😂',
        ['Seguro solo quería estar cerca de ti.', 'He probably just wanted to be near you.'], ['Ese pato tiene carácter. Lo respeto.', 'That duck has attitude. I respect him.'], ['Mañana le traemos un poquito más.', 'Tomorrow we’ll bring him a little more.']),
      tm('Me encantó darles de comer a los patos contigo, en la orilla del estanque.', 'I loved feeding the ducks with you by the edge of the pond.',
        ['A mí también. Fue una tarde muy tierna.', 'Me too. It was such a sweet afternoon.'], ['Los patos y nosotras: el mejor club del parque.', 'The ducks and us: the best club in the park.'], ['Sí, el agua y los patos dan mucha paz.', 'Yes, the water and the ducks are so peaceful.']),
    ],
    columpiosJuntas: [
      tm('¡Nos columpiamos al mismo ritmo! Como sincronizadas. 🎶', 'We swung in perfect rhythm! Totally in sync. 🎶',
        ['Es que estamos conectadas.', 'That’s because we’re connected.'], ['Deberíamos hacer un número de circo.', 'We should start a circus act.'], ['Fue muy bonito ir al mismo tiempo.', 'It was lovely swinging at the same time.']),
      tm('Intentamos chocar las manos en los columpios y casi nos caemos. 😂', 'We tried to high-five on the swings and almost fell off. 😂',
        ['Valió la pena. Fue el mejor intento.', 'Worth it. Best attempt ever.'], ['Era un truco avanzado. Muy avanzado.', 'That was an advanced trick. Very advanced.'], ['La próxima vez lo intentamos más despacito.', 'Next time we’ll try it slower.']),
      tm('Columpiarnos juntas mientras se metía el sol fue perfecto. 🌅', 'Swinging together while the sun went down was perfect. 🌅',
        ['Contigo los atardeceres se ven más bonitos.', 'Sunsets look prettier with you.'], ['El sol se fue porque no podía competir con nosotras.', 'The sun left because it couldn’t compete with us.'], ['Sí, el cielo estaba hermoso.', 'Yes, the sky was beautiful.']),
    ],

    // ── salón de belleza ──
    mascarilla: [
      tm('Qué rico se sintió la mascarilla. Tengo la cara suavecita. ✨', 'That face mask felt amazing. My face is so soft. ✨',
        ['Siempre te ves hermosa, pero hoy brillas.', 'You always look lovely, but today you glow.'], ['Con la mascarilla verde parecías una ranita. 🐸', 'With the green mask you looked like a little frog. 🐸'], ['Fue muy relajante, me hacía falta.', 'It was so relaxing, I needed it.']),
      tm('No me podía reír con la mascarilla puesta y tú haciéndome caras. 😂', 'I couldn’t laugh with the mask on and you making faces at me. 😂',
        ['Perdón, es que me encanta tu risa.', 'Sorry, I just love your laugh.'], ['Era parte del tratamiento: terapia de risa.', 'It was part of the treatment: laughter therapy.'], ['Ya, ya, me porto bien la próxima vez.', 'Okay, okay, I’ll behave next time.']),
      tm('Las rodajas de pepino en los ojos con la mascarilla fueron lo mejor. 🥒', 'The cucumber slices on our eyes with the face mask were the best part. 🥒',
        ['Lo mejor fue tenerte al lado.', 'The best part was having you next to me.'], ['Casi me como las mías, no te voy a mentir.', 'I almost ate mine, not gonna lie.'], ['Sí, se sentían fresquitas y suaves.', 'Yes, they felt so cool and soft.']),
    ],
    trenza: [
      tm('¡Tu trenza quedó hermosa! Te queda perfecta. 💇‍♀️', 'Your braid came out beautiful! It suits you perfectly. 💇‍♀️',
        ['Gracias. Me la hice pensando que te gustaría.', 'Thank you. I got it thinking you’d like it.'], ['Ahora soy oficialmente una princesa de cuento.', 'Now I’m officially a fairy-tale princess.'], ['Gracias. La estilista tiene manos de oro.', 'Thanks. The stylist has golden hands.']),
      tm('Me quedé hipnotizada viendo cómo te hacían la trenza.', 'I got hypnotized watching them braid your hair.',
        ['Y yo feliz de tenerte ahí conmigo.', 'And I was happy to have you there with me.'], ['Yo también, y eso que era mi pelo. 😂', 'Me too, and it was my own hair. 😂'], ['Sí, es muy relajante, como un arrullo.', 'Yes, it’s so relaxing, like a lullaby.']),
      tm('¿Me enseñas a hacer una trenza así? Quiero una igualita.', 'Will you teach me to do a braid like that? I want one just the same.',
        ['Claro. Y luego te la hago yo.', 'Of course. And then I’ll do yours.'], ['Te enseño, pero te advierto que yo solo sé mirar.', 'I’ll teach you, but fair warning: I only know how to watch.'], ['Sí, vamos poco a poco, mechón por mechón.', 'Yes, let’s go step by step, strand by strand.']),
    ],
    trenzasJuntas: [
      tm('Me encantó trenzarte el pelo mientras tú me trenzabas el mío. 💕', 'I loved braiding your hair while you braided mine. 💕',
        ['Fue como de pijamada. Me sentí muy cerca de ti.', 'It felt like a sleepover. I felt so close to you.'], ['La mía quedó un poquito chueca, pero con estilo.', 'Mine came out a little crooked, but stylish.'], ['Sí, fue un rato muy tranquilo.', 'Yes, it was such a peaceful time.']),
      tm('Ahora tenemos trenzas iguales. ¡Somos gemelas! 👯‍♀️', 'Now we have matching braids. We’re twins! 👯‍♀️',
        ['Me encanta combinar contigo.', 'I love matching with you.'], ['Nadie nos va a distinguir. Gran plan.', 'No one will be able to tell us apart. Great plan.'], ['Se ven muy bonitas juntas.', 'They look so pretty together.']),
      tm('Perdón si te jalé el pelo un poquito al trenzarte. 🙈', 'Sorry if I pulled your hair a little while braiding it. 🙈',
        ['Ni lo sentí. Tus manos son muy suaves.', 'I didn’t even feel it. Your hands are so gentle.'], ['Sí lo sentí, pero te perdono por la trenza tan linda.', 'I did feel it, but I forgive you for such a cute braid.'], ['Tranquila, quedó hermosa.', 'Don’t worry, it came out beautiful.']),
    ],

    // ── probador ──
    pasarela: [
      tm('¡Qué pasarela hiciste en el probador! Toda una modelo. 👗', 'What a runway walk you did in the fitting room! A real model. 👗',
        ['Contigo de público, me sentí la más bonita.', 'With you watching, I felt like the prettiest girl there.'], ['Casi me tropiezo en la vuelta, pero con elegancia.', 'I almost tripped on the turn, but gracefully.'], ['Fue muy divertido probarnos de todo.', 'It was so fun trying everything on.']),
      tm('Tu vuelta final en la pasarela con el vestido fue lo mejor. 💫', 'Your final spin on the runway in that dress was the best. 💫',
        ['Y tus aplausos fueron mi parte favorita.', 'And your applause was my favorite part.'], ['Ensayé esa vuelta toda mi vida. Bueno, dos minutos.', 'I practiced that spin my whole life. Well, two minutes.'], ['Ese vestido se mueve muy bonito.', 'That dress moves so beautifully.']),
      tm('Me reí tanto cuando las dos salimos a la pasarela con el mismo sombrero. 😂', 'I laughed so hard when we both walked out in the same hat. 😂',
        ['Es que pensamos igual. Me encanta.', 'We think alike. I love that.'], ['Gemelas de moda, eso somos.', 'Fashion twins, that’s us.'], ['Y a las dos nos quedaba muy bien.', 'And it looked great on both of us.']),
    ],

    // ── casa ──
    hornearAmigas: [
      tm('Tu casa todavía debe oler a galletas. 🍪', 'Your place must still smell like cookies. 🍪',
        ['Huele a galletas y a que estuviste aquí.', 'It smells like cookies and like you were here.'], ['Ya no quedan galletas. No preguntes quién fue.', 'There are no cookies left. Don’t ask who did it.'], ['Sí, huele muy rico y calientito.', 'Yes, it smells so warm and lovely.']),
      tm('Perdón por llenar tu cocina de harina mientras horneábamos. 😅', 'Sorry for covering your kitchen in flour while we baked. 😅',
        ['Ni te disculpes, me encantó tenerte aquí.', 'Don’t apologize, I loved having you here.'], ['Ahora mi cocina parece que nevó.', 'Now my kitchen looks like it snowed.'], ['Tranquila, se limpia en un ratito.', 'No worries, it cleans up in no time.']),
      tm('Las galletas con forma de estrella nos quedaron perfectas. ⭐', 'Our star-shaped cookies came out perfect. ⭐',
        ['Como tú, que eres una estrellita.', 'Like you, a little star.'], ['Bueno, una parecía más pulpo que estrella.', 'Well, one looked more like an octopus than a star.'], ['Sí, se doraron justo a tiempo.', 'Yes, they browned just in time.']),
    ],

    // ── panadería ──
    desayunoPan: [
      tm('Qué rico desayunar una concha recién horneada contigo. 🍞', 'Such a lovely breakfast, a fresh concha with you. 🍞',
        ['Contigo cualquier mañana es más bonita.', 'Any morning is lovelier with you.'], ['Tienes azúcar de concha en la nariz. 😂', 'You’ve got concha sugar on your nose. 😂'], ['Estaba tibiecita. Perfecta con el chocolate.', 'It was still warm. Perfect with hot chocolate.']),
      tm('Siempre se me cae el azúcar de la concha en el regazo. 😅', 'The concha sugar always ends up in my lap. 😅',
        ['Así te ves todavía más dulce.', 'It makes you look even sweeter.'], ['Es la mejor parte: el postre para después.', 'That’s the best part: dessert for later.'], ['Toma una servilleta, aquí tengo.', 'Here, I’ve got a napkin.']),
      tm('¿Desayunamos pan juntas otra vez mañana? 🥐', 'Pastry breakfast together again tomorrow? 🥐',
        ['Sí, todos los días que quieras.', 'Yes, every day you want.'], ['Mañana, pasado y el siguiente. Ya es tradición.', 'Tomorrow, the day after and the next. It’s tradition now.'], ['Me encantaría. Una mañana tranquila.', 'I’d love that. A quiet morning.']),
    ],
    decorarCupcake: [
      tm('¡Le pusiste tantas chispitas a tu cupcake! 🧁', 'You put so many sprinkles on your cupcake! 🧁',
        ['Una chispita por cada cosa que me gusta de ti.', 'One sprinkle for every little thing I like about you.'], ['Son chispitas con un poquito de cupcake abajo.', 'It’s sprinkles with a little cupcake underneath.'], ['Quedó muy colorido. Me gusta.', 'It came out so colorful. I like it.']),
      tm('El betún de mi cupcake se derritió un poquito, pero se ve tierno.', 'The frosting on my cupcake melted a little, but it looks cute.',
        ['Se ve perfecto porque lo hiciste tú.', 'It looks perfect because you made it.'], ['Es un cupcake relajado. Está de vacaciones.', 'It’s a relaxed cupcake. It’s on vacation.'], ['Igual va a saber delicioso.', 'It’ll still taste delicious.']),
      tm('Me gustó decorar cupcakes contigo, despacito y con música.', 'I loved decorating cupcakes with you, slowly and with music.',
        ['A mí también. Fue un rato muy dulce.', 'Me too. It was such a sweet time.'], ['Y solo me comí tres chispitas a escondidas. O treinta.', 'And I only snuck three sprinkles. Or thirty.'], ['Sí, fue muy relajante.', 'Yes, it was very relaxing.']),
    ],
    olerPan: [
      tm('Nada como oler el pan junto al horno. 🥖 Qué paz.', 'Nothing like smelling the bread by the oven. 🥖 So peaceful.',
        ['Y contigo al lado, todavía mejor.', 'And even better with you next to me.'], ['Si pudiera, usaría perfume de pan.', 'If I could, I’d wear bread perfume.'], ['Sí, ese olor calientito relaja mucho.', 'Yes, that warm smell is so soothing.']),
      tm('Cerramos los ojos para oler el pan y casi me quedo dormida. 😴', 'We closed our eyes to smell the bread and I almost fell asleep. 😴',
        ['Te veías tan tranquila que no quería despertarte.', 'You looked so peaceful I didn’t want to wake you.'], ['La panadera casi te pone en la vitrina.', 'The baker almost put you in the glass case.'], ['Es que el calorcito del horno arrulla.', 'The oven’s warmth is like a lullaby.']),
      tm('¿A qué te recordó el olor del pan recién horneado?', 'What did the smell of fresh-baked bread remind you of?',
        ['A mañanas bonitas, como esta contigo.', 'Lovely mornings, like this one with you.'], ['A que ya era hora de comer otra vez. 😂', 'That it was time to eat again. 😂'], ['A casa. A algo calientito y seguro.', 'Home. Something warm and safe.']),
    ],
    compartirPostre: [
      tm('Postre mitad y mitad, como debe ser. 🍰', 'Dessert half and half, just how it should be. 🍰',
        ['Todo sabe mejor si lo comparto contigo.', 'Everything tastes better when I share it with you.'], ['Tu mitad se veía más grande, eh. 😂', 'Your half looked bigger, just saying. 😂'], ['Estaba delicioso. Gracias por compartir.', 'It was delicious. Thanks for sharing.']),
      tm('Me dejaste la fresita de arriba del postre. Eso es amistad de verdad. 🍓', 'You left me the strawberry on top of the dessert. That’s true friendship. 🍓',
        ['Te la mereces, eres un amor.', 'You deserve it, you’re a sweetheart.'], ['Fue el sacrificio más grande de mi vida.', 'It was the biggest sacrifice of my life.'], ['Con gusto. Sé que te encantan.', 'Happy to. I know you love them.']),
      tm('Partimos el postre justo a la mitad, sin pelear.', 'We split the dessert right down the middle, no arguing.',
        ['Contigo nunca hay pleito, solo cariño.', 'With you there’s never a fight, only love.'], ['Yo medí con regla, por si acaso.', 'I used a ruler, just in case.'], ['Así da gusto. Todo parejito.', 'That’s how it should be. All even.']),
    ],
    clasePasteles: [
      tm('¡Sobrevivimos a la clase de pasteles! 🎂', 'We survived the baking class! 🎂',
        ['Contigo de compañera, todo fue más fácil.', 'With you as my partner, everything was easier.'], ['Sobrevivimos, pero mi delantal no.', 'We survived, but my apron didn’t.'], ['Aprendimos un montón. Estuvo muy bien.', 'We learned so much. It was great.']),
      tm('La maestra de la clase dijo que nuestro pastel quedó hermoso. ¡Lo logramos! 🌟', 'The teacher said our cake came out beautiful. We did it! 🌟',
        ['Es que lo hicimos con cariño.', 'Because we made it with love.'], ['Seguro lo dijo por el betún que traía en la cara.', 'She probably said it because of the frosting on my face.'], ['Qué gusto. Valió la pena la paciencia.', 'So nice. The patience was worth it.']),
      tm('Batir la crema a mano en la clase me dejó los brazos cansados. 💪', 'Whisking the cream by hand in class left my arms so tired. 💪',
        ['La próxima vez yo bato y tú descansas.', 'Next time I’ll whisk and you rest.'], ['Ahora tenemos brazos de panaderas profesionales.', 'Now we have professional-baker arms.'], ['Valió la pena, la crema quedó perfecta.', 'Worth it, the cream came out perfect.']),
    ],

    // ── panadería, citas con tu novia ──
    cupcakeDos: [
      tm('Decorar un solo cupcake entre las dos fue lo más tierno del día. 🧁💗', 'Decorating one cupcake together was the sweetest part of my day. 🧁💗',
        ['Eres más dulce que el betún, ¿sabías?', 'You’re sweeter than the frosting, you know?'], ['Nuestras manos chocaron con la manga de betún cien veces. 😂', 'Our hands bumped on the piping bag a hundred times. 😂'], ['Me encantó hacerlo despacito, contigo.', 'I loved doing it slowly, with you.']),
      tm('Tú pusiste el betún y yo las chispitas. Somos buen equipo, amor. 🧁', 'You did the frosting and I did the sprinkles. We make a good team, love. 🧁',
        ['El mejor equipo. Te quiero mucho.', 'The best team. I love you so much.'], ['Y las dos nos lo comemos. Equipo completo.', 'And we both eat it. Full team effort.'], ['Sí, nos quedó con mucho cariño.', 'Yes, we made it with so much love.']),
      tm('Me da pena comernos el cupcake. Lo decoramos de la mano. 💕', 'I don’t want to eat our cupcake. We decorated it hand in hand. 💕',
        ['Lo partimos a la mitad y me das la mano otra vez.', 'Let’s split it in half, and you hold my hand again.'], ['Le tomamos una foto y luego al ataque.', 'Let’s take a photo, then attack.'], ['Comámoslo despacito, recargadas una en la otra.', 'Let’s eat it slowly, leaning on each other.']),
    ],
    pastelCorazon: [
      tm('Nuestro pastelito de corazón salió del horno perfecto. ❤️', 'Our little heart cake came out of the oven perfect. ❤️',
        ['Como el mío cuando estoy contigo.', 'Just like mine when I’m with you.'], ['Es lo único con forma de corazón que he horneado sin quemar.', 'It’s the only heart-shaped thing I’ve ever baked without burning.'], ['Se doró parejito. Qué bonito nos quedó.', 'It browned so evenly. It turned out lovely.']),
      tm('Me gustó recargarme en tu hombro mientras se horneaba nuestro pastelito.', 'I loved leaning on your shoulder while our little cake baked.',
        ['Mi hombro es tuyo siempre que lo quieras.', 'My shoulder is yours whenever you want it.'], ['Te juro que el horno tardó más a propósito.', 'I swear the oven took longer on purpose.'], ['Fue la espera más tranquila del mundo.', 'It was the calmest wait in the world.']),
      tm('Escribimos nuestras iniciales en el betún del pastel de corazón. 💌', 'We wrote our initials in the frosting on our heart cake. 💌',
        ['Así sabe a nosotras dos.', 'Now it tastes like the two of us.'], ['Mi letra quedó un poco chueca. Fueron los nervios. 😳', 'My letter came out a bit wobbly. It was the nerves. 😳'], ['Quedó hermoso. Lo hicimos juntas.', 'It turned out beautiful. We made it together.']),
    ],
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
