/* Lo que dice Alina: sus temas por lugar, reacciones, despedidas, abrazo, piropo y coqueta. Elegante, tranquila, toca el piano, se fija en los detalles. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  for (const k of ['temaDe', 'reaccionDe', 'despuesDe', 'extranoDe', 'abrazoDe', 'piropoDe', 'coquetaDe', 'temaNovia', 'saludoDe']) pz[k] = pz[k] || {};
  const ID = 'alina';
  pz.temaDe[ID] = {
    cafe: [
      tm('Me gusta cuando la taza llega tibia a las manos. Es un detalle chiquito.', 'I love when the cup is warm in my hands. It’s such a small detail.',
        ['Contigo todo detalle se siente bonito.', 'With you every little detail feels lovely.'], ['Yo me fijo en que traigan galletita.', 'I notice whether there’s a little cookie.'], ['Tienes razón, es un placer sencillo.', 'You’re right, it’s a simple pleasure.']),
      tm('Escucha el murmullo de este lugar. Casi suena a música.', 'Listen to the murmur in here. It almost sounds like music.',
        ['Con tu voz encima, es mi canción favorita.', 'With your voice on top, it’s my favorite song.'], ['¿Es un vals o es la cafetera?', 'Is that a waltz or the coffee machine?'], ['Sí, tiene su propio compás.', 'Yes, it has its own rhythm.']),
      tm('Hoy toqué una pieza nueva por la mañana. Me quedó el eco en la cabeza.', 'I played a new piece this morning. The echo stayed in my head.',
        ['Algún día tócamela solo a mí.', 'Play it just for me someday.'], ['Cuando seas famosa, quiero tu autógrafo. 😄', 'When you’re famous, I want your autograph. 😄'], ['Suena a una mañana muy bonita.', 'Sounds like a lovely morning.']),
      tm('Me gustan las mesas junto a la ventana. La luz cae justo así.', 'I like the tables by the window. The light falls just like this.',
        ['Con esa luz te ves hermosa.', 'In that light you look gorgeous.'], ['Yo solo pido que no haya sol en mis ojos.', 'I only ask for no sun in my eyes.'], ['La luz de la tarde es la mejor.', 'Afternoon light is the best.']),
      tm('¿Te fijaste en el dibujo de la espuma? Parece una hojita.', 'Did you notice the pattern in the foam? It looks like a little leaf.',
        ['Qué ojos tan lindos para los detalles.', 'What lovely eyes you have for details.'], ['Yo vi un osito. Debo ir al oculista. 😂', 'I saw a teddy bear. I should see an eye doctor. 😂'], ['Sí, tiene hasta nervaduras.', 'Yes, it even has little veins.']),
      tm('Antes de cada concierto me tomo un té. Me ordena los nervios.', 'Before every recital I have a tea. It settles my nerves.',
        ['Yo te tomaría la mano para los nervios.', 'I’d hold your hand through the nerves.'], ['Yo antes de todo me como un pan, para el valor.', 'Before anything I eat a roll, for courage.'], ['Un té así sí que ayuda.', 'A tea like that really helps.']),
    ],
    parque: [
      tm('Aquí el viento mueve las hojas como si fueran teclas.', 'Here the wind moves the leaves like piano keys.',
        ['Y tú eres la música de este paseo.', 'And you’re the music of this walk.'], ['Entonces los patos son el coro. 🦆', 'Then the ducks are the choir. 🦆'], ['Sí, se oye un poquito de melodía.', 'Yes, you can hear a bit of melody.']),
      tm('Mi abuela me enseñó a escuchar los pájaros antes de salir el sol.', 'My grandma taught me to listen to the birds before sunrise.',
        ['Qué bonito recuerdo, Alina.', 'What a lovely memory, Alina.'], ['¿Y se sabía sus nombres? Yo les digo Pepe.', 'Did she know their names? I call them all Pepe.'], ['Me encantaría aprender a escucharlos.', 'I’d love to learn to listen to them.']),
      tm('Me gusta este sendero. Cada piedrita está en su lugar.', 'I like this path. Every little stone is in its place.',
        ['Contigo caminaría por todos los senderos.', 'I’d walk every path with you.'], ['Hasta que me tropiezo con la única suelta.', 'Until I trip over the one loose stone.'], ['Es un camino muy ordenado y tranquilo.', 'It’s a very neat and calm path.']),
      tm('¿Hueles ese jazmín? Hace tiempo que no me detenía a olerlo.', 'Do you smell that jasmine? It’s been a while since I stopped to smell it.',
        ['Huele a ti, bien rico.', 'It smells like you, so nice.'], ['Yo huelo hasta el pan de dos cuadras.', 'I can smell bread from two blocks away.'], ['Sí, es un aroma muy suave.', 'Yes, it’s such a soft scent.']),
      tm('Desde esa banca se ve el lago completo. Es mi lugar para respirar.', 'From that bench you can see the whole lake. It’s my place to breathe.',
        ['Siéntate, yo me quedo a tu lado.', 'Sit down, I’ll stay beside you.'], ['Yo la uso para comer galletas en secreto.', 'I use it to eat cookies in secret.'], ['Vamos, sentémonos un rato.', 'Come on, let’s sit for a while.']),
      tm('Tengo la melodía de un vals dando vueltas. ¿La tarareo bajito?', 'I have a waltz melody going around in my head. May I hum it softly?',
        ['Sí, por favor, quiero escucharla.', 'Yes, please, I want to hear it.'], ['Tararea, yo pongo la coreografía. 💃', 'Hum it, I’ll do the choreography. 💃'], ['Claro, aquí nadie nos oye.', 'Of course, nobody can hear us here.']),
    ],
    probador: [
      tm('Fíjate en la costura de este abrigo. Está hecha con mucho cuidado.', 'Look at the stitching on this coat. It’s made with so much care.',
        ['Se nota que te encantan las cosas bien hechas.', 'You can tell you love things done well.'], ['Yo solo me fijo en si tiene bolsillos.', 'I only check whether it has pockets.'], ['Sí, ese cuidado se aprecia.', 'Yes, that care is appreciated.']),
      tm('El satín me recuerda a una noche de concierto. Me pone nerviosa y feliz.', 'Satin reminds me of a recital night. It makes me nervous and happy.',
        ['Te quedaría perfecto, como siempre.', 'It would suit you perfectly, as always.'], ['Con el satín, hasta las escaleras se ven elegantes.', 'In satin, even stairs look elegant.'], ['Es una tela muy noble.', 'It’s a very noble fabric.']),
      tm('¿Este tono es gris o azul? Depende de la luz.', 'Is this shade gray or blue? It depends on the light.',
        ['Para mí es del color de tus ojos.', 'To me it’s the color of your eyes.'], ['Es gris-azul-misterio.', 'It’s gray-blue-mystery.'], ['Cambia con el día. Me gusta así.', 'It changes with the day. I like that.']),
      tm('Tus perlas combinarían con este cuello. Pruébatelo, por favor.', 'Pearls would go well with this neckline. Try it on, please.',
        ['Me lo pruebo si me ayudas con el cierre.', 'I’ll try it if you help me with the clasp.'], ['Me voy a sentir de la realeza. 👑', 'I’m going to feel like royalty. 👑'], ['Va, vamos a ver cómo queda.', 'Okay, let’s see how it looks.']),
      tm('Me gusta cuando algo cae suave, sin hacer ruido. Como una nota larga.', 'I like when something drapes softly, without a sound. Like a long note.',
        ['Y a ti todo te cae de maravilla.', 'And everything looks wonderful on you.'], ['Lo mío cae con ruido, de preferencia.', 'Mine falls with a lot of noise, usually.'], ['Esa caída se ve muy elegante.', 'That drape looks very elegant.']),
      tm('Estas mangas son un poco largas. Un dobladillo y quedan perfectas.', 'These sleeves are a bit long. A small fold and they’re perfect.',
        ['Qué bien se te dan los detalles.', 'You’re so good with details.'], ['O me arremango y parezco trabajadora. 💪', 'Or I roll them up and look like a worker. 💪'], ['Sí, con un doblez quedan bien.', 'Yes, with a fold they’ll fit well.']),
    ],
    salon: [
      tm('Aquí nos conocimos, ¿te acuerdas? Yo estaba nerviosa y fingí que no.', 'This is where we met, remember? I was nervous and pretended not to be.',
        ['Yo tampoco olvido ese día, Alina.', 'I haven’t forgotten that day either, Alina.'], ['Yo no fingí nada, tenía cara de susto. 😅', 'I didn’t pretend anything, I looked terrified. 😅'], ['Fue un buen día para conocernos.', 'It was a good day to meet.']),
      tm('Prefiero uñas cortas y limpias. Con piano, casi no hay otra opción.', 'I prefer short, clean nails. With piano, there’s hardly any other choice.',
        ['Tus manos son hermosas, de verdad.', 'Your hands are beautiful, truly.'], ['Las mías no las aguanta ni un piano. 😂', 'Mine wouldn’t survive a piano. 😂'], ['Tiene mucho sentido. Muy prácticas.', 'It makes sense. Very practical.']),
      tm('Me recogen el pelo en este chongo cada semana. Es mi pequeño ritual.', 'They put my hair up in this bun every week. It’s my little ritual.',
        ['Te queda divino, siempre.', 'It always looks divine on you.'], ['Yo con chongo parezco alcachofa. 🌿', 'With a bun I look like an artichoke. 🌿'], ['Los rituales chiquitos son muy especiales.', 'Little rituals are very special.']),
      tm('Me gusta el silencio de este lugar. Solo el sonido del agua y las tijeras.', 'I like the quiet in here. Just the sound of water and scissors.',
        ['Contigo hasta el silencio es bonito.', 'With you even silence is lovely.'], ['Y mi estómago, que hace solo de fondo.', 'And my stomach, doing the background solo.'], ['Es muy calmado, sí.', 'It’s very calm, yes.']),
      tm('Cada color de esmalte me suena a una nota distinta. Este es un do suave.', 'Every nail polish color sounds like a different note to me. This one is a soft C.',
        ['¿Y yo qué nota soy? Digo, de curiosidad. 😊', 'And what note am I? Just curious. 😊'], ['Pues el mío es un bemol desafinado.', 'Mine is an off-key flat.'], ['Qué forma tan bonita de ver los colores.', 'What a lovely way to see colors.']),
      tm('Hoy quise algo diferente: un detalle dorado en el borde. Casi no se nota.', 'Today I wanted something different: a gold detail on the edge. You can barely see it.',
        ['A mí me gusta que casi no se note.', 'I like that you can barely see it.'], ['Un detalle espía. Muy elegante. 🕵️', 'A spy detail. Very elegant. 🕵️'], ['Sutil. Me gusta mucho.', 'Subtle. I really like it.']),
    ],
    telefono: [
      tm('Terminé de practicar y se me quedaron las manos cansaditas. ¿Y tu día?', 'I finished practicing and my hands are a little tired. How about your day?',
        ['Mejor ahora que me escribes.', 'Better now that you’re texting me.'], ['El mío no tuvo ni un solo compás.', 'Mine didn’t have a single beat.'], ['Tranquilo. Ya casi descanso.', 'Calm. I’m about to rest.']),
      tm('Afuera llueve y suena como un redoble suave. Me dieron ganas de escribirte.', 'It’s raining outside and it sounds like a soft drumroll. I felt like texting you.',
        ['Ojalá estuviéramos viendo la lluvia juntas.', 'I wish we were watching the rain together.'], ['Aquí llueve también, pero sin ritmo.', 'It’s raining here too, but with no rhythm.'], ['Qué lindo sonido. Lo escucho también.', 'Such a lovely sound. I’m listening too.']),
      tm('Hoy ordené mis partituras por colores. Quedaron divinas.', 'Today I sorted my sheet music by color. It turned out gorgeous.',
        ['Mándame una foto, quiero verlas.', 'Send me a picture, I want to see them.'], ['Yo ordené mis calcetines. Casi igual.', 'I sorted my socks. Almost the same.'], ['Qué ordenadas. Suena muy relajante.', 'How neat. Sounds very relaxing.']),
      tm('Te dejo una melodía en la cabeza: la-la-sol, sol-fa. ¿La tarareas?', 'I’m leaving a melody in your head: la-la-sol, sol-fa. Will you hum it?',
        ['La estoy tarareando ahorita mismo. 🎶', 'I’m humming it right now. 🎶'], ['Ya me quedó pegada. Gracias, creo. 😂', 'It’s stuck now. Thanks, I think. 😂'], ['Sí, suena bonito. Ya la tengo.', 'Yes, it sounds nice. I’ve got it.']),
      tm('¿Qué estás leyendo? Me gusta saber qué hay en tu mesita.', 'What are you reading? I like knowing what’s on your little table.',
        ['Un libro lindo. Te lo presto si quieres.', 'A lovely book. I’ll lend it to you if you want.'], ['Una revista. Pero finjo que es literatura.', 'A magazine. But I’m pretending it’s literature.'], ['Algo suave, para relajarme de noche.', 'Something gentle, to unwind at night.']),
      tm('Se me ocurrió que me gustaría tocar para ti algún día. Con calma.', 'It occurred to me I’d like to play for you someday. Calmly.',
        ['Eso me haría muy feliz, Alina.', 'That would make me very happy, Alina.'], ['Pido primera fila y palomitas. 🍿', 'I want front row and popcorn. 🍿'], ['Me encantaría escucharte.', 'I’d love to hear you.']),
    ],
  };
  pz.reaccionDe[ID] = {
    gusta: [
      t('Qué respuesta tan bonita. Me quedé sonriendo.', 'What a lovely answer. I’m left smiling.'),
      t('Justo eso quería escuchar. Gracias. 🎹', 'That’s exactly what I wanted to hear. Thank you. 🎹'),
      t('Tienes una forma tan serena de decir las cosas.', 'You have such a serene way of saying things.'),
      t('Eso suena a una nota perfecta.', 'That sounds like a perfect note.'),
      t('Me encanta cómo piensas. De verdad.', 'I love the way you think. Truly.'),
      t('Contigo no hay que llenar los silencios. Gracias por eso.', 'With you there’s no need to fill the silences. Thank you for that.'),
      t('Qué bien me siento platicando contigo. 🤍', 'I feel so good talking with you. 🤍'),
      t('Lo guardo como un detalle bonito de hoy.', 'I’ll keep that as a lovely detail of today.'),
    ],
    otra: [
      t('Jaja, qué tierna. Me gustó mucho.', 'Haha, how sweet. I liked that a lot.'),
      t('Me hiciste sonreír. Gracias.', 'You made me smile. Thank you.'),
      t('Qué bonito tu modo de verlo. 🌿', 'What a lovely way you see it. 🌿'),
      t('Me encanta que siempre tengas algo que decir.', 'I love that you always have something to say.'),
      t('Qué ocurrente. Esa me la quedo.', 'How clever. I’m keeping that one.'),
      t('Con una respuesta así, el día mejora.', 'With an answer like that, the day gets better.'),
      t('Eres muy linda, ¿lo sabías?', 'You’re very sweet, did you know?'),
      t('Qué gusto platicar así contigo. 🎶', 'It’s such a joy to chat like this with you. 🎶'),
    ],
  };
  pz.despuesDe[ID] = [
    t('Qué día tan bonito. Todavía tengo la música de hoy en la cabeza. 🎹', 'What a beautiful day. I still have today’s music in my head. 🎹'),
    t('Gracias por hoy. Me quedé con una sonrisa que no se quita.', 'Thank you for today. I’m left with a smile that won’t go away.'),
    t('Llegué a casa y me senté al piano. Salió una melodía nueva, y era de hoy. 🎶', 'I got home and sat at the piano. A new melody came out, and it was from today. 🎶'),
    t('Fue una tarde de esas que se guardan. Gracias, de verdad. 🤍', 'It was one of those afternoons you keep. Thank you, truly. 🤍'),
    t('Me encantó estar contigo. Duerme bonito. 🌙', 'I loved being with you. Sleep well. 🌙'),
    t('Hoy memoricé cada detalle contigo. Nos vemos pronto.', 'Today I memorized every detail with you. See you soon.'),
  ];
  pz.extranoDe[ID] = [
    t('Llevo días sin verte y mi piano suena más triste. ¿Salimos?', 'It’s been days without seeing you and my piano sounds sadder. Shall we go out?'),
    t('Te extraño. ¿Un té pronto? 🍵', 'I miss you. Shall we have tea soon? 🍵'),
    t('Una canción me recordó a ti. ¿Nos vemos para contártela?', 'A song reminded me of you. Shall we meet so I can tell you about it?'),
    t('Hace un ratito que no platicamos. Me hace falta tu voz. 🤍', 'We haven’t talked in a while. I miss your voice. 🤍'),
    t('Pensé en ti toda la semana. ¿Te gustaría salir conmigo?', 'I thought of you all week. Would you like to go out with me?'),
    t('Tengo la tarde despejada y las ganas de verte. ¿Qué dices? 🎶', 'I have an open afternoon and the wish to see you. What do you say? 🎶'),
  ];
  pz.abrazoDe[ID] = [
    t('Ay… qué calentito. Me quedaría así un rato. 🤍', 'Oh… so warm. I could stay like this a while. 🤍'),
    t('Gracias por el abrazo. Lo necesitaba más de lo que creía.', 'Thank you for the hug. I needed it more than I thought.'),
    t('Se siente como un acorde que por fin resuelve.', 'It feels like a chord that finally resolves.'),
    t('Me encantan tus abrazos. Qué tranquilidad. 😊', 'I love your hugs. Such peace. 😊'),
  ];
  pz.piropoDe[ID] = [
    t('Ay, qué cosas dices… y me sonrojo. 😊', 'Oh, the things you say… and I’m blushing. 😊'),
    t('Gracias. Lo voy a recordar toda la tarde.', 'Thank you. I’ll remember it all afternoon.'),
    t('Eres muy amable. Me hiciste el día.', 'You’re very kind. You made my day.'),
    t('Nadie me lo había dicho así. Gracias, de corazón. 🤍', 'Nobody had ever said it to me like that. Thank you, from the heart. 🤍'),
  ];
  pz.coquetaDe[ID] = [
    t('¿Me estás coqueteando? 😳 Estoy roja, ¿se nota?', 'Are you flirting with me? 😳 I’m red, can you tell?'),
    t('Uy… eso me hizo tropezar con el corazón.', 'Oh… that made my heart stumble.'),
    t('Ay, no sé qué decir. Me gustas también. 🤍', 'Oh, I don’t know what to say. I like you too. 🤍'),
    t('Si sigues así, voy a perder el compás. 😊', 'If you keep this up, I’ll lose the beat. 😊'),
    t('Qué bonito. Me late rápido, como en un allegro.', 'How lovely. My heart’s going fast, like an allegro.'),
    t('Me sonrojo y no hay peinado que lo esconda. 🙈', 'I’m blushing and no hairstyle can hide it. 🙈'),
  ];
  const o = (tono, es, en, res, ren, broma) => ({ tono, es, en, responde: t(res, ren), ...(broma ? { broma } : {}) });
  const paso = (es, en, ...opciones) => ({ dice: t(es, en), opciones });
  /* ---------- en casa de la jugadora y mudarse juntas ---------- */
  pz.temaDe[ID].casa = [
    tm('Qué bonita luz entra por tu ventana. Aquí se podría tocar un vals.', 'What lovely light comes through your window. You could play a waltz in here.',
      ['Algún día lo bailamos aquí mismo.', 'Someday we’ll dance it right here.'], ['Con mis muebles de obstáculo, sería un vals extremo. 😄', 'With my furniture as obstacles, it’d be an extreme waltz. 😄'], ['Sí, a esta hora se ve muy linda la sala.', 'Yes, the living room looks lovely at this hour.']),
    tm('Me gusta cómo acomodaste los cojines. Cada uno tiene su lugar.', 'I like how you arranged the cushions. Each one has its place.',
      ['Los acomodé pensando en que te sentaras tú.', 'I arranged them thinking you’d sit here.'], ['En realidad se cayeron así y los dejé. 😂', 'Honestly they fell like that and I left them. 😂'], ['Gracias, me gusta que esté ordenadito.', 'Thanks, I like it tidy.']),
    tm('¿Me prestas tu cobija? La de tonos suaves. Se ve calientita.', 'May I borrow your blanket? The one in soft tones. It looks so warm.',
      ['Claro, y te la acomodo yo. 🤍', 'Of course, and I’ll tuck it around you. 🤍'], ['Solo si me dejas la mitad, yo también tengo frío.', 'Only if you leave me half, I’m cold too.'], ['Toma, está recién lavada.', 'Here, it’s freshly washed.']),
    tm('Tus plantas están contentas. Se nota que las cuidas con cariño.', 'Your plants are happy. You can tell you look after them with love.',
      ['Les hablo todas las mañanas, ¿tú crees? 🌿', 'I talk to them every morning, can you believe it? 🌿'], ['Esa de ahí ya casi se muere, pero no le digas.', 'That one over there is nearly gone, but don’t tell her.'], ['Gracias, cada una tiene su rincón de luz.', 'Thanks, each one has its own corner of light.']),
    tm('Huele a hogar aquí. ¿Pongo agua para un té? Me muevo en tu cocina como en la mía.', 'It smells like home in here. Shall I put water on for tea? I move around your kitchen like my own.',
      ['Hazlo, estás en tu casa también.', 'Please do, this is your home too.'], ['Cuidado, que la estufa tiene carácter. 😂', 'Careful, the stove has a personality. 😂'], ['Sí, gracias. Las tazas están ahí arriba.', 'Yes, thanks. The cups are up there.']),
    tm('¿Y si vemos una peli? Con la luz bajita y algo calientito.', 'What if we watch a movie? With soft light and something warm.',
      ['Me encantaría, pegaditas en el sillón.', 'I’d love that, cuddled up on the couch.'], ['Yo pongo las palomitas, tú la peli que me dé miedo. 🍿', 'I’ll make the popcorn, you pick the one that scares me. 🍿'], ['Buen plan. Escoge tú.', 'Good plan. You choose.']),
  ];
  Object.assign(PL.escritas, {
    'alina.mudanza': { pasos: [
      paso('Sí, quiero vivir contigo. Llevo días imaginándolo y ya me sonrojé tres veces. 🎹', 'Yes, I want to live with you. I’ve been imagining it for days and I’ve already blushed three times. 🎹',
        o('dulce', 'Me haces muy feliz, Alina.', 'You make me so happy, Alina.', 'Y tú a mí. Todo se siente en su sitio.', 'And you, me. Everything feels in its place.'),
        o('chistosa', 'Cuatro sonrojos y te mudas a mi corazón. 😄', 'Four blushes and you move into my heart. 😄', 'Jaja, ese ya lo tenía ocupado. Aquí voy.', 'Haha, I already live there. Here I come.'),
        o('tranquila', 'Qué bonito. Te estaba esperando.', 'How lovely. I was waiting for you.', 'Qué calma me da escucharte decir eso.', 'It calms me so much to hear you say that.')),
      paso('Voy a traer mi teclado, mis partituras y mi taza de siempre. ¿Dónde los pongo?', 'I’ll bring my keyboard, my sheet music and my usual cup. Where do I put them?',
        o('dulce', 'Junto a la ventana, donde entra la luz.', 'By the window, where the light comes in.', 'Perfecto. Ahí tocaré para ti.', 'Perfect. I’ll play for you there.'),
        o('chistosa', 'En donde quieras, menos encima de mis galletas. 🍪', 'Anywhere you like, except on top of my cookies. 🍪', 'Trato hecho. Las galletas son sagradas.', 'Deal. The cookies are sacred.'),
        o('tranquila', 'Haremos un rinconcito solo tuyo.', 'We’ll make a little corner just for you.', 'Gracias. Lo acomodaré con mucho cuidado.', 'Thank you. I’ll arrange it very carefully.')),
      paso('Nuestra primera noche de peli juntas en casa. Yo llevo la cobija, tú escoges la peli.', 'Our first movie night together at home. I’ll bring the blanket, you pick the movie.',
        o('dulce', 'Me encantan las noches contigo. 🤍', 'I love the nights with you. 🤍', 'Y esta será la primera de muchas.', 'And this will be the first of many.'),
        o('chistosa', 'Voy a escoger una donde se asusten los dos. 😂', 'I’ll pick one where we both get scared. 😂', 'Entonces tomaré tu mano. Para los nervios.', 'Then I’ll hold your hand. For the nerves.'),
        o('tranquila', 'Suena perfecto. Té y peli.', 'Sounds perfect. Tea and a movie.', 'Qué tranquilidad tan linda. Gracias.', 'What a lovely calm. Thank you.')),
    ] },
  });
  /* Parte 7: su cita sorpresa (ella planeó todo). */
  PL.escritas['alina.sorpresa'] = { pasos: [
    paso('Hoy quise sorprenderte yo. Lo planeé con calma, cada detalle. Aun así, me tiemblan un poco las manos. 🎹', 'Today I wanted to surprise you. I planned it calmly, every detail. Even so, my hands are shaking a little. 🎹',
      o('dulce', 'Me encanta cómo cuidas cada detalle.', 'I love how you look after every detail.', 'Es que contigo todo importa. 🤍', 'With you, everything matters. 🤍'),
      o('chistosa', 'Manos temblorosas de pianista, qué peligro.', 'A pianist with shaky hands, how dangerous.', 'Jaja, por suerte hoy no toco escalas.', 'Haha, luckily no scales today.'),
      o('tranquila', 'Respira. Todo está perfecto.', 'Breathe. Everything is perfect.', 'Gracias. Tu voz me ayuda.', 'Thank you. Your voice helps.')),
    paso('Compuse una melodía corta para ti y la grabé. Se llama como tú. ¿Quieres escucharla?', 'I composed a short melody for you and recorded it. It’s named after you. Do you want to hear it?',
      o('dulce', 'Sí, quiero escucharla mil veces.', 'Yes, I want to hear it a thousand times.', 'Entonces la tocaré mil veces para ti. 🤍', 'Then I’ll play it a thousand times for you. 🤍'),
      o('chistosa', '¿Tiene una parte donde canto yo? Pobres tus oídos.', 'Is there a part where I sing? Sorry, ears.', 'Hay un huequito justo para tu voz. 😄', 'There’s a little gap just for your voice. 😄'),
      o('tranquila', 'Sí. Escuchémosla juntas, despacio.', 'Yes. Let’s listen together, slowly.', 'Ponte cómoda. Dura tres minutos.', 'Get comfortable. It’s three minutes long.')),
    paso('También traje tu té favorito; me fijé en cuál pides siempre. Quería que todo se sintiera tuyo.', 'I also brought your favorite tea; I noticed which one you always ask for. I wanted everything to feel like yours.',
      o('dulce', 'Te fijas en todo. Me siento muy querida.', 'You notice everything. I feel so loved.', 'Eres muy fácil de querer. 🤍', 'You’re very easy to love. 🤍'),
      o('chistosa', '¿Qué más sabes de mí? Ya me dio miedito. 😂', 'What else do you know about me? Now I’m a bit scared. 😂', 'Solo cosas bonitas, te lo prometo.', 'Only lovely things, I promise.'),
      o('tranquila', 'Gracias, Alina. Está perfecto.', 'Thank you, Alina. It’s perfect.', 'Qué alivio. Ya puedo respirar.', 'What a relief. Now I can breathe.')),
  ] };
})(typeof globalThis !== 'undefined' ? globalThis : this);
