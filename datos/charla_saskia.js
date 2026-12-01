/* Lo que dice Saskia: sus temas por lugar, reacciones, despedidas, abrazo, piropo, coqueta (y sus citas). */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  for (const k of ['temaDe', 'reaccionDe', 'despuesDe', 'extranoDe', 'abrazoDe', 'piropoDe', 'coquetaDe', 'temaNovia', 'saludoDe']) pz[k] = pz[k] || {};
  const ID = 'saskia';

  pz.temaDe[ID] = {
    cafe: [
      tm('Quiero una foto de mi taza antes de tomármela. Dame un segundo. 📸', 'I want a photo of my cup before I drink it. Give me a second. 📸',
        ['Espero lo que quieras, se ve hermosa.', 'I’ll wait as long as you like, it looks lovely.'], ['Tu taza ya tiene más fotos que yo.', 'Your cup has more photos than I do.'], ['Con esa luz de la ventana va a quedar bien.', 'With that window light it’ll look great.']),
      tm('¿Viste la espuma? Parece un osito. ¡Un osito! 🐻', 'Did you see the foam? It looks like a little bear. A bear! 🐻',
        ['¡Es tan tierno que me da pena tomarlo!', 'It’s so cute I feel bad drinking it!'], ['Yo veo una nube enojada.', 'I see an angry cloud.'], ['Sí, se le notan hasta las orejitas.', 'Yes, you can even see the little ears.']),
      tm('Hoy me levanté a las cinco para ver el amanecer. Y me volví a dormir aquí. 😴', 'I got up at five to watch the sunrise. And now I’m falling back asleep here. 😴',
        ['Qué valiente. Me hubiera gustado ir contigo.', 'So brave. I wish I’d gone with you.'], ['El amanecer te vio y se rindió.', 'The sunrise saw you and gave up.'], ['Vale la pena, aunque luego den ganas de siesta.', 'Worth it, even if a nap calls afterwards.']),
      tm('Apuesto a que adivino qué vas a pedir. A ver… ¿algo con canela?', 'I bet I can guess what you’ll order. Let’s see… something with cinnamon?',
        ['¡Ya me conoces demasiado bien!', 'You already know me too well!'], ['Casi. Era con canela y con crema, eres buena.', 'Close. It was cinnamon with whipped cream, you’re good.'], ['Pues sí, ni modo, soy predecible.', 'Well, yes, I guess I’m predictable.']),
      tm('Mi plan de hoy: café, parque y ver qué pasa. Sin horario. ¿Te apuntas?', 'My plan today: café, park and see what happens. No schedule. Coming along?',
        ['¡Contigo, a donde sea!', 'With you, anywhere!'], ['Mi parte favorita es el «ver qué pasa».', 'My favorite part is the “see what happens”.'], ['Me gusta un plan sin prisa.', 'I like a plan with no rush.']),
      tm('El mesero me prometió que hoy sí hay ese pan con almendras. Estoy temblando de emoción. 🥐', 'The waiter promised me they have that almond bread today. I’m shaking with excitement. 🥐',
        ['Si queda uno, es tuyo. Yo me conformo con un pedacito.', 'If there’s one left, it’s yours. I’ll settle for a little piece.'], ['Si no hay, hacemos una protesta con pancartas.', 'If there isn’t any, we start a protest with signs.'], ['Ojalá haya. Con este día se antoja.', 'I hope so. It sounds perfect for today.']),
      tm('Tengo mil fotos en el teléfono y casi ninguna me la tomé yo en la foto. Qué cosas. 😂', 'I have a thousand photos on my phone and I’m in almost none. Funny, right? 😂',
        ['Hoy te saco una donde salgas tú.', 'Today I’ll take one where you’re in it.'], ['Eres la fantasma de tu propio álbum.', 'You’re the ghost of your own album.'], ['A veces uno prefiere mirar que salir.', 'Sometimes you’d rather look than be in the shot.']),
      tm('Esta mesa tiene una grieta con forma de río. Le voy a poner nombre. 🏞️', 'This table has a crack shaped like a river. I’m going to name it. 🏞️',
        ['Algo bonito, que nos acordemos siempre.', 'Something pretty, so we always remember it.'], ['Río Tazón. Ya quedó.', 'Cup River. Done.'], ['Me gusta que veas cosas donde nadie más las ve.', 'I like that you see things where nobody else does.']),
    ],
    parque: [
      tm('¡Shhh! Mira ahí, en la rama… ¡es mi ardilla! ¡Está posando! 🐿️', 'Shhh! Look there, on the branch… it’s my squirrel! She’s posing! 🐿️',
        ['Qué suerte, ya te quiere como amiga.', 'How lucky, she already likes you as a friend.'], ['Pide autógrafo antes de que se vaya.', 'Ask for an autograph before she leaves.'], ['Hay que quedarnos quietas para no espantarla.', 'Let’s stay still so we don’t scare her.']),
      tm('Conozco un rincón detrás de los sauces donde la luz se pone dorada. ¿Vamos? ✨', 'I know a spot behind the willows where the light turns golden. Shall we go? ✨',
        ['Con tal de ir contigo, claro.', 'As long as it’s with you, of course.'], ['Si nos perdemos, yo soy la del mapa al revés.', 'If we get lost, I’m the one with the upside-down map.'], ['Vamos, con calma, que se ve bonito.', 'Let’s go, nice and easy, it sounds lovely.']),
      tm('Aposté conmigo misma a que hoy encontraba un trébol de cuatro hojas. Voy perdiendo. 🍀', 'I made a bet with myself that I’d find a four-leaf clover today. I’m losing. 🍀',
        ['Yo ya me encontré la suerte: tú.', 'I already found my luck: you.'], ['Lleva tres, no es tan malo. Redondeamos.', 'It has three, that’s not so bad. We’ll round up.'], ['Sigamos buscando, sin prisa.', 'Let’s keep looking, no rush.']),
      tm('Esa fuente me ha visto reír más veces que mi familia. 💦', 'That fountain has seen me laugh more times than my family has. 💦',
        ['Hay que venir más para que te vea sonreír otra vez.', 'We should come more so it sees you smile again.'], ['La fuente es testigo de todos tus chistes malos.', 'The fountain is a witness to all your bad jokes.'], ['Es un lugar que te hace sentir bien.', 'It’s a place that makes you feel good.']),
      tm('¿Y si hacemos una carrera hasta el árbol grande? ¡Ya! ¡Una, dos y… ya! 🏃‍♀️', 'What if we race to the big tree? Go! One, two and… go! 🏃‍♀️',
        ['¡Te dejo ganar, pero solo hoy!', 'I’ll let you win, but only today!'], ['Salgo con ventaja, tengo tenis nuevos. Mentira.', 'I’m starting ahead, I have new sneakers. Lie.'], ['Mejor caminamos rápido y platicamos.', 'Maybe we walk fast and chat instead.']),
      tm('Hay un montón de hojas por todos lados. Quiero tirarme encima y hacer una foto desde arriba. 🍂', 'There are leaves everywhere. I want to lie down in them and take a photo from above. 🍂',
        ['Te ayudo a sacarte las hojas del pelo después.', 'I’ll help you get the leaves out of your hair afterwards.'], ['Haz el ángel de hojas, yo grabo.', 'Make a leaf angel, I’ll take the picture.'], ['Se oyen muy bonito al pisarlas.', 'They sound so nice when you step on them.']),
      tm('Hoy el cielo está tan azul que no lo cree ni mi cámara. 🌤️', 'The sky is so blue today that even my camera doesn’t believe it. 🌤️',
        ['Se ve igual de bonito contigo al lado.', 'It looks just as pretty with you next to me.'], ['Le pondría filtro, pero le quedaría peor.', 'I’d add a filter, but it’d only look worse.'], ['Qué día tan limpio. Da paz.', 'What a clear day. It feels peaceful.']),
      tm('¿Te acuerdas de cuando nos conocimos? Yo ni sabía que tenía a alguien tan padre cerca. 💛', 'Remember when we first met? I had no idea someone so great was nearby. 💛',
        ['Yo tampoco. Me alegra que llegaras.', 'Neither did I. I’m glad you showed up.'], ['Fui yo la que se te cruzó en la foto, ¿no?', 'I was the one who walked into your photo, right?'], ['Fue un buen día, sí.', 'It was a good day, yes.']),
    ],
    probador: [
      tm('Este abrigo me queda enorme. Parezco un oso en uniforme de explorador. 🐻', 'This coat is huge on me. I look like a bear in an explorer’s uniform. 🐻',
        ['Un osito muy guapo, la verdad.', 'A very handsome little bear, honestly.'], ['Te falta la brújula y ya eres líder de la expedición.', 'You just need a compass and you’re leading the expedition.'], ['Se ve cómodo, eso importa.', 'It looks comfortable, and that matters.']),
      tm('Busco algo para ir de aventura: que aguante lodo, charcos y fotos. ¿Existe? 🥾', 'I’m looking for something for adventures: it has to handle mud, puddles and photos. Does it exist? 🥾',
        ['Seguro hay algo y te va a quedar lindo.', 'There must be something and it’ll look lovely on you.'], ['Un traje de buzo, quizá.', 'A diving suit, maybe.'], ['Busquemos algo cómodo, con bolsillos.', 'Let’s look for something comfy, with pockets.']),
      tm('¿Rayas con cuadros? Todos dicen que no, yo digo que sí. Sé sincera. 🙈', 'Stripes with plaid? Everybody says no, I say yes. Be honest. 🙈',
        ['Si tú lo llevas, queda bien.', 'If you wear it, it works.'], ['Es un look de «me vestí con luz apagada», pero me gusta.', 'It’s a “got dressed with the lights off” look, but I like it.'], ['Pruébatelo y vemos en el espejo.', 'Try it and we’ll check in the mirror.']),
      tm('Mira esta gorra con orejitas. ¿Me la pruebo o es mucho? 🧢', 'Look at this cap with little ears. Should I try it on or is it too much? 🧢',
        ['Pruébatela, seguro estás adorable.', 'Try it on, I bet you’ll be adorable.'], ['Lo mucho me parece poquito en ti.', 'Too much sounds like not enough on you.'], ['Se ve divertida. Va con tu forma de ser.', 'It looks fun. It fits your personality.']),
      tm('Quiero que me tomes una foto saliendo de la cortina, como en las películas. 🎬', 'I want you to take a photo of me stepping out of the curtain, like in the movies. 🎬',
        ['¡Claro! Sales como una estrella.', 'Of course! You step out like a star.'], ['Un, dos, tres… ¡acción!', 'One, two, three… action!'], ['Listo, con buen ángulo.', 'Ready, with a good angle.']),
      tm('Esta chamarra tiene como veinte bolsillos. Ya sé dónde guardar todos mis tesoros. 🗝️', 'This jacket has like twenty pockets. Now I know where to keep all my treasures. 🗝️',
        ['Y uno secreto para algo de nosotras.', 'And a secret one for something of ours.'], ['Guarda ahí una ardilla, por si acaso.', 'Keep a squirrel in there, just in case.'], ['Qué práctica, parece hecha para ti.', 'So practical, it looks made for you.']),
      tm('Me da risa probarme cosas que nunca usaría. Es como jugar a disfrazarse. 🎭', 'I love trying on things I’d never wear. It’s like playing dress-up. 🎭',
        ['Contigo todo es un juego bonito.', 'With you everything is a lovely game.'], ['Entonces yo soy la reina de las capas.', 'Then I’m the queen of capes.'], ['Es bueno salirse un poco de lo de siempre.', 'It’s good to step out of the usual a little.']),
      tm('¿Crees que me quedan bien los colores fuertes? Siempre me visto de café y azul. 🧡', 'Do you think bright colors suit me? I always wear brown and blue. 🧡',
        ['Todo te queda bien, pero el naranja brilla contigo.', 'Everything suits you, but orange glows on you.'], ['Con el café no te pierdes en el bosque, es táctico.', 'With brown you don’t get lost in the woods, it’s tactical.'], ['Probemos uno, a ver qué tal.', 'Let’s try one and see how it goes.']),
    ],
    salon: [
      tm('Quiero algo diferente en el pelo, pero no sé qué. Una aventura chiquita. ✂️', 'I want something different with my hair, but I’m not sure what. A little adventure. ✂️',
        ['Algo suave, que combine con tu sonrisa.', 'Something soft that matches your smile.'], ['Un mechón azul, ¿por qué no?', 'A blue streak, why not?'], ['Lo que te haga sentir cómoda.', 'Whatever makes you feel comfortable.']),
      tm('Me encanta el sonido de las tijeras: tic tic tic. Me da sueño de lo rico. 😌', 'I love the sound of the scissors: snip snip snip. It makes me sleepy in a good way. 😌',
        ['Y con tu mano cerquita, aún mejor.', 'And with your hand nearby, even better.'], ['Cuidado, que te quedas dormida en pleno corte.', 'Careful, you’ll fall asleep mid-haircut.'], ['Es un ruido muy tranquilo.', 'It’s a very calm sound.']),
      tm('¿De qué color me pinto las uñas? Algo que pegue con mi cámara nueva. 💅', 'What color should I paint my nails? Something that goes with my new camera. 💅',
        ['El verde menta, te va a quedar bellísimo.', 'Mint green, it’ll look gorgeous on you.'], ['Negro, para que no se note la tierra del parque.', 'Black, so the park dirt doesn’t show.'], ['Algo suave, de esos que combinan con todo.', 'Something soft, the kind that goes with everything.']),
      tm('Aquí tienen una revista con fotos de montañas. Ya me imagino ahí. ⛰️', 'They have a magazine here with mountain photos. I can already picture myself there. ⛰️',
        ['Algún día vamos juntas, ¿verdad?', 'Someday we’ll go together, right?'], ['Yo me imagino en la cabaña, con chocolate caliente.', 'I picture myself in the cabin, with hot chocolate.'], ['Se ve un lugar muy tranquilo.', 'It looks like a very peaceful place.']),
      tm('La señora de la mascarilla me dijo que tengo cara de exploradora. ¿Eso es bueno? 🧖‍♀️', 'The lady with the face mask told me I have an explorer’s face. Is that good? 🧖‍♀️',
        ['Es lo mejor que te pudo decir.', 'It’s the best thing she could have said.'], ['Sí, de las que se pierden y salen en las noticias.', 'Yes, the kind who get lost and end up in the news.'], ['Creo que sí, te queda.', 'I think so, it suits you.']),
      tm('Si me hago trenzas, ¿me haces una foto desde atrás? Quiero ver cómo quedan. 🌾', 'If I get braids, will you take a photo from behind? I want to see how they look. 🌾',
        ['Con gusto, y te las admiro todo el día.', 'Gladly, and I’ll admire them all day.'], ['Foto de espaldas, como detective misteriosa.', 'Photo from behind, like a mysterious detective.'], ['Claro, así las vemos bien.', 'Sure, that way we’ll see them well.']),
      tm('Este champú huele a naranja. Quiero que mi cabeza huela así toda la semana. 🍊', 'This shampoo smells like orange. I want my head to smell like this all week. 🍊',
        ['Y yo me voy a quedar cerquita para olerlo.', 'And I’ll stay close to smell it.'], ['Vas a atraer a todas las abejas del parque.', 'You’ll attract every bee in the park.'], ['Es un aroma muy fresco.', 'It’s a very fresh scent.']),
      tm('Soñé que pintaba el cielo con esmalte. Quedó rosa y mandarina. ¿Qué dice eso de mí? 🌅', 'I dreamed I painted the sky with nail polish. It came out pink and tangerine. What does that say about me? 🌅',
        ['Que ves el mundo en colores bonitos.', 'That you see the world in pretty colors.'], ['Que necesitas más tiempo en el salón, claramente.', 'That you clearly need more salon time.'], ['Que tienes mucha imaginación.', 'That you have a big imagination.']),
    ],
    telefono: [
      tm('¡Te mando una foto! Es una nube con forma de pato. Todo el mundo lo ve, ¿cierto? ☁️🦆', 'Sending you a photo! It’s a cloud shaped like a duck. Everyone can see it, right? ☁️🦆',
        ['Lo veo, y qué tierno está.', 'I see it, and he’s so sweet.'], ['Para mí es un pato con complejo de dragón.', 'To me it’s a duck with a dragon complex.'], ['Sí, tiene hasta pico.', 'Yes, it even has a beak.']),
      tm('Hoy salí a caminar sin rumbo y terminé en una calle que no conocía. Me encantó. 🗺️', 'Today I went for a walk with no plan and ended up on a street I didn’t know. I loved it. 🗺️',
        ['Qué bonito. Llévame un día.', 'How lovely. Take me one day.'], ['Seguro con el mapa al revés, como siempre.', 'Surely with the map upside down, as always.'], ['A veces perderse un poco hace bien.', 'Sometimes getting a little lost is good for you.']),
      tm('Se me cayó el teléfono en un charco y sigue funcionando. ¡Soy invencible! 💦', 'I dropped my phone in a puddle and it still works. I’m invincible! 💦',
        ['Menos mal. Cuídate, ¿sí?', 'Thank goodness. Take care, okay?'], ['El charco lo respetó, es mejor que tú.', 'The puddle respected it, it’s tougher than you.'], ['Qué susto. Qué bueno que está bien.', 'What a scare. Glad it’s fine.']),
      tm('Estoy editando fotos y salí en todas con los ojos cerrados. ¿Cómo lo logro? 🙈', 'I’m editing photos and I have my eyes closed in all of them. How do I do it? 🙈',
        ['Aun así sales linda, tranquila.', 'You still look lovely, don’t worry.'], ['Eres la reina de la siesta fotográfica.', 'You’re the queen of the photo nap.'], ['Ya saldrá una buena, ya verás.', 'A good one will turn up, you’ll see.']),
      tm('Mañana me voy temprano a ver si encuentro un lugar nuevo para fotos. ¿Me deseas suerte? 🌄', 'Tomorrow I’m heading out early to find a new photo spot. Wish me luck? 🌄',
        ['Mucha suerte, y me platicas todo.', 'Lots of luck, and tell me everything.'], ['Que no te persiga ningún ganso.', 'May no goose chase you.'], ['Con calma y buen ánimo, te va a ir bien.', 'Take it easy and stay cheerful, it’ll go well.']),
      tm('Me quedé dormida en el parque con la cámara en la cara. Tengo marca de lente en la mejilla. 😂', 'I fell asleep in the park with my camera on my face. I have a lens mark on my cheek. 😂',
        ['Una marquita muy adorable.', 'A very adorable little mark.'], ['Es tu nueva firma artística.', 'It’s your new artistic signature.'], ['Se te va a quitar pronto. Descansa.', 'It’ll fade soon. Get some rest.']),
      tm('Estoy haciendo una lista de lugares que quiero conocer contigo. Ya van veintidós. 📝', 'I’m making a list of places I want to see with you. Already at twenty-two. 📝',
        ['Me encanta ser parte de tus planes.', 'I love being part of your plans.'], ['Veintidós y uno es la fuente. Siempre la fuente.', 'Twenty-two and one is the fountain. Always the fountain.'], ['Me gustan todas. Vamos poco a poco.', 'I like them all. We’ll go little by little.']),
      tm('Mi vecino cree que soy detective porque siempre ando con cámara. No lo he corregido. 🕵️‍♀️', 'My neighbor thinks I’m a detective because I always carry a camera. I haven’t corrected him. 🕵️‍♀️',
        ['Qué buena detective serías, tienes buen ojo.', 'You’d be a great detective, you have a good eye.'], ['Caso resuelto: la ardilla se robó las nueces.', 'Case solved: the squirrel took the nuts.'], ['Déjalo, le da emoción a su día.', 'Let him, it adds some excitement to his day.']),
    ],
  };

  pz.reaccionDe[ID] = {
    gusta: [
      t('¡JAJAJA! Esa estuvo buenísima. Me hiciste el día. 😂', 'HAHAHA! That one was so good. You made my day. 😂'),
      t('¡No puedo! Me dolió la panza de la risa. Eres única.', 'I can’t! My stomach hurts from laughing. You’re one of a kind.'),
      t('Ay, qué buena. Le voy a contar eso a la ardilla. 🐿️', 'Oh, that’s so good. I’m telling the squirrel that one. 🐿️'),
      t('Eso sí es hablar mi idioma. ¡Me encantas!', 'Now that’s speaking my language. I love it!'),
      t('Me estoy riendo sola en medio de la gente. Gracias por eso. 😄', 'I’m laughing by myself in front of everybody. Thanks for that. 😄'),
      t('¡Ja! Lo apunto para mi libreta de frases geniales. 📒', 'Ha! I’m writing that in my notebook of genius lines. 📒'),
      t('Siempre sabes qué decir para que me muera de risa. ✨', 'You always know what to say to make me crack up. ✨'),
      t('Eso fue de campeonato. Medalla de oro para ti. 🥇', 'That was championship level. Gold medal for you. 🥇'),
    ],
    otra: [
      t('Qué bonito lo que dices. Me quedé sonriendo.', 'What a sweet thing to say. I’m just smiling now.'),
      t('Me gusta cómo piensas. Siempre me sorprendes.', 'I like how you think. You always surprise me.'),
      t('Ay, qué lindo. Eso me alegra el día. 💛', 'Aw, that’s lovely. It brightens my day. 💛'),
      t('Qué bien se siente platicar contigo, de verdad.', 'It feels so good to talk with you, really.'),
      t('Tienes una forma bien bonita de decir las cosas. 🌼', 'You have such a lovely way of saying things. 🌼'),
      t('Eso me hizo pensar. Qué suerte tener a alguien como tú.', 'That got me thinking. I’m lucky to have someone like you.'),
      t('Mmm, me quedo con esa respuesta. Es perfecta.', 'Mmm, I’m keeping that answer. It’s perfect.'),
      t('Gracias por escucharme siempre. Me haces sentir tranquila.', 'Thanks for always listening to me. You make me feel calm.'),
    ],
  };

  pz.despuesDe[ID] = [
    t('¡Qué bonito día, de verdad! Ya estoy revisando las fotos y todas me hacen sonreír. 📸', 'What a lovely day, really! I’m going through the photos and every one makes me smile. 📸'),
    t('Llegué a casa y sigo riéndome de lo de hoy. Gracias por la aventura. ✨', 'I got home and I’m still laughing about today. Thanks for the adventure. ✨'),
    t('Hoy fue de mis días favoritos. ¿Repetimos pronto?', 'Today was one of my favorite days. Can we do it again soon?'),
    t('Le conté a mi ardilla lo bien que lo pasé. Dice que quiere más. 🐿️', 'I told my squirrel how great it was. She says she wants more. 🐿️'),
    t('Estoy tan feliz que hasta me tropecé con la alfombra. Gracias por el día. 💛', 'I’m so happy I even tripped over the rug. Thanks for the day. 💛'),
    t('Se me quedó tu risa en la cabeza toda la tarde. Descansa, ¿sí? 🌙', 'Your laugh stayed in my head all afternoon. Get some rest, okay? 🌙'),
  ];

  pz.extranoDe[ID] = [
    t('Oye, llevo días con ganas de platicarte algo y no te veo. ¿Salimos? 📸', 'Hey, I’ve been wanting to tell you something for days and I haven’t seen you. Shall we go out? 📸'),
    t('Hace rato que no hacemos plan. Te extraño, ¿sabías?', 'We haven’t made plans in a while. I miss you, you know?'),
    t('La ardilla preguntó por ti. Yo también quiero verte. 🐿️', 'The squirrel asked about you. I want to see you too. 🐿️'),
    t('Pasé por la fuente y me acordé de ti. ¿Nos vemos pronto?', 'I passed by the fountain and thought of you. See you soon?'),
    t('Se me acabó el plan de hoy… sin ti no tiene gracia. ¿Vamos a algún lado?', 'My plan for today ran out… it’s no fun without you. Want to go somewhere?'),
    t('Te extraño un montón. ¿Un café y un paseo esta semana? 💛', 'I miss you a lot. A café and a walk this week? 💛'),
  ];

  pz.abrazoDe[ID] = [
    t('¡Ay! Qué abrazo tan rico. Me quedo así un ratito más. 🤗', 'Aw! What a great hug. I’m staying like this a little longer. 🤗'),
    t('Me abrazas y se me olvida todo lo demás. Gracias.', 'You hug me and I forget everything else. Thanks.'),
    t('¡Abrazo de oso! Pero de uno chiquito y feliz. 🐻', 'Bear hug! But from a small, happy bear. 🐻'),
    t('Mmm… qué calentito. Me hacía falta eso. 💛', 'Mmm… so warm. I needed that. 💛'),
  ];

  pz.piropoDe[ID] = [
    t('¿Yo? Ay, me dio risita nerviosa. Qué lindo lo que dices. 😳', 'Me? Oh, I got the nervous giggles. That’s so sweet. 😳'),
    t('Me lo guardo para siempre. Gracias, de verdad.', 'I’m keeping that forever. Thank you, truly.'),
    t('Se me subieron los colores hasta las orejas. Eres muy buena para eso. ☺️', 'I’m blushing all the way to my ears. You’re really good at this. ☺️'),
    t('Eso me hace sonreír como tonta. No pares, ¿eh? 😄', 'That makes me smile like a fool. Don’t stop, okay? 😄'),
  ];

  pz.coquetaDe[ID] = [
    t('¿Me estás coqueteando? 😳 Me quedé sin palabras… y eso casi nunca pasa.', 'Are you flirting with me? 😳 I’m speechless… and that almost never happens.'),
    t('Jaja, ay no, me sonrojé. Pero me gustó. Mucho. 🙈', 'Haha, oh no, I’m blushing. But I liked it. A lot. 🙈'),
    t('Espera, tengo que tomar aire… ¿puedes repetirlo más lento? 😊', 'Wait, I need to catch my breath… can you say that again, slower? 😊'),
    t('Me acabas de dejar con una sonrisa que no se me quita. 💛', 'You just left me with a smile that won’t go away. 💛'),
    t('Si me sigues diciendo eso, voy a salir corriendo… pero de emoción. 😳', 'If you keep saying that I’ll run off… out of excitement. 😳'),
    t('Mira nada más, me puse roja. Y tú tan tranquila. Me gustas, ¿sabías? 🌼', 'Look at that, I turned red. And you’re so calm. I like you, you know? 🌼'),
  ];

  // ---- Parte 6: en casa de la jugadora y mudarse juntas ----
  const o = (tono, es, en, res, ren, broma) => ({ tono, es, en, responde: t(res, ren), ...(broma ? { broma } : {}) });
  const paso = (es, en, ...opciones) => ({ dice: t(es, en), opciones });

  pz.temaDe[ID].casa = [
    tm('¡Qué luz tan buena entra por tu ventana! Voy a sacar mi cámara, no te muevas. 📸', 'What great light comes through your window! I’m getting my camera, don’t move. 📸',
      ['Me quedo quietita, solo por ti.', 'I’ll stay still, just for you.'],
      ['Soy una modelo muy profesional: cero movimiento.', 'I’m a very professional model: zero movement.'],
      ['Va, aprovecha la luz antes de que cambie.', 'Go on, use the light before it changes.']),
    tm('Hice un fuerte con tus cojines. Es oficial: ahora este rincón es mío. 🏕️', 'I built a fort with your cushions. It’s official: this corner is mine now. 🏕️',
      ['Con gusto te lo regalo. ¿Me dejas entrar?', 'Gladly, it’s yours. Can I come in?'],
      ['Pido permiso para entrar al reino de los cojines.', 'Requesting permission to enter the cushion kingdom.'],
      ['Se ve muy cómodo, quédate ahí.', 'It looks really comfy, stay there.']),
    tm('¿Y esta plantita? Creo que se parece a mi ardilla. Tiene la misma cara de curiosa. 🪴', 'And this little plant? I think it looks like my squirrel. Same curious face. 🪴',
      ['Entonces la cuidaremos juntas.', 'Then we’ll take care of it together.'],
      ['Le voy a poner Ardilla Segunda.', 'I’ll name it Squirrel the Second.'],
      ['Sí, tiene su personalidad.', 'Yes, it has its own personality.']),
    tm('Me ofrezco a hacer chocolate caliente en tu cocina. Prometo no derramar nada. Casi. ☕', 'I volunteer to make hot chocolate in your kitchen. I promise not to spill anything. Almost. ☕',
      ['Sí, y lo tomamos juntas bajo la cobija.', 'Yes, and we’ll drink it together under the blanket.'],
      ['Tengo trapos listos para el «casi».', 'I have rags ready for the “almost”.'],
      ['Claro, te muestro dónde está todo.', 'Sure, I’ll show you where everything is.']),
    tm('Mira el techo, tiene una mancha con forma de isla. Le voy a poner nombre: Isla Saskia. 🏝️', 'Look at the ceiling, there’s a spot shaped like an island. I’ll name it: Saskia Island. 🏝️',
      ['Qué buen nombre. Ahora es oficial.', 'What a good name. Now it’s official.'],
      ['Entonces ya tengo vecina: la isla.', 'So now I have a neighbor: the island.'],
      ['Jaja, nunca me había fijado, qué bien.', 'Haha, I’d never noticed, nice.']),
    tm('¿Hacemos noche de peli? Yo traigo la manta de exploradora y una linterna, por si acaso. 🔦', 'Shall we do a movie night? I’ll bring my explorer’s blanket and a flashlight, just in case. 🔦',
      ['Me encanta la idea, y me siento cerquita de ti.', 'I love the idea, and I’ll sit close to you.'],
      ['¿Linterna para qué? ¿Hay monstruos en la peli?', 'Flashlight for what? Are there monsters in the movie?'],
      ['Sí, pongamos algo tranquilo y nos arropamos.', 'Yes, let’s put on something quiet and bundle up.']),
  ];

  PL.escritas['saskia.mudanza'] = { pasos: [
    paso('¿Que me mude contigo? ¡SÍ! Perdón, grité. Es que estoy feliz hasta los zapatos. 🥹', 'Move in with you? YES! Sorry, I yelled. I’m just happy all the way down to my shoes. 🥹',
      o('dulce', 'Quiero que mi casa sea nuestra casa.', 'I want my home to be our home.', 'Ay, me derrito. Nuestra casa… qué bonito suena. 💛', 'Aww, I’m melting. Our home… it sounds so lovely. 💛'),
      o('chistosa', 'Ya le avisé a tu ardilla, está de acuerdo.', 'I already told your squirrel, she agrees.', '¡Jajaja! Entonces ya es oficial. 🐿️', 'Hahaha! Then it’s official. 🐿️'),
      o('tranquila', 'Me da gusto que quieras. Lo hacemos con calma.', 'I’m glad you want to. We’ll take it easy.', 'Gracias. Contigo todo se siente tranquilo. 🌿', 'Thanks. With you everything feels calm. 🌿')),
    paso('Traigo mi cámara, mil fotos impresas y una mochila de tesoros. ¿Dónde los acomodo? 🎒', 'I’m bringing my camera, a thousand printed photos and a backpack of treasures. Where do I put them? 🎒',
      o('dulce', 'Hay una pared perfecta para tus fotos.', 'There’s a perfect wall for your photos.', '¡Una pared de recuerdos! Ya me emocioné. 📸', 'A wall of memories! I’m excited already. 📸'),
      o('chistosa', 'Los tesoros, bajo el sofá; las fotos, por todos lados.', 'Treasures under the couch; photos everywhere.', 'Aceptado: la casa será un museo. 😂', 'Accepted: the house will be a museum. 😂'),
      o('tranquila', 'Pon cada cosa donde te guste. Es tu casa también.', 'Put everything wherever you like. It’s your home too.', 'Qué bueno oírlo. Voy a empezar por la ventana. ✨', 'So good to hear. I’ll start with the window. ✨')),
    paso('Primera noche: peli, chocolate caliente y la manta de exploradora. ¿Te late? 🍫', 'First night: a movie, hot chocolate and the explorer’s blanket. Sound good? 🍫',
      o('dulce', 'Será mi noche favorita, porque estás tú.', 'It’ll be my favorite night, because you’re in it.', 'Ay, qué linda eres. Yo igual, de verdad. 💛', 'Aww, you’re so lovely. Me too, truly. 💛'),
      o('chistosa', 'Me toca elegir la peli. Será de ardillas.', 'My turn to pick the movie. It’ll be about squirrels.', 'Con tal de que tenga final feliz, lo acepto. 😂', 'As long as it has a happy ending, I accept. 😂'),
      o('tranquila', 'Suena ideal. Pongamos una peli suave.', 'Sounds ideal. Let’s put on something gentle.', 'Sí, y nos quedamos juntitas en el sofá. 🌙', 'Yes, and we stay snug together on the couch. 🌙')),
  ] };
  /* Parte 7: su cita sorpresa (ella planeó todo). */
  PL.escritas['saskia.sorpresa'] = { pasos: [
    paso('¡Misión sorpresa cumplida! 📸 Lo planeé como una expedición: con mapa, lista y nervios incluidos.', 'Surprise mission complete! 📸 I planned it like an expedition: map, checklist and nerves included.',
      o('dulce', 'La mejor exploradora del mundo.', 'The best explorer in the world.', '¡Ay, para! Me vas a hacer reír de nervios. 💛', 'Oh, stop! You’ll make me laugh from nerves. 💛'),
      o('chistosa', '¿El mapa tiene una X donde estoy yo?', 'Does the map have an X where I am?', '¡Sí! Tú eres el tesoro, obvio. 🗺️', 'Yes! You’re the treasure, obviously. 🗺️'),
      o('tranquila', 'Qué bonito. Platícame tu plan.', 'How lovely. Tell me your plan.', 'Paso uno: verte. Ya lo cumplí. ✨', 'Step one: see you. Done already. ✨')),
    paso('Traje la cámara y un álbum vacío. La idea es llenarlo hoy, solo con fotos de las dos. 📷', 'I brought my camera and an empty album. The plan is to fill it today, only with photos of us two. 📷',
      o('dulce', 'Quiero que sea el primero de muchos.', 'I want it to be the first of many.', 'Ya tengo hojas para el segundo. 💛', 'I already have pages for the second one. 💛'),
      o('chistosa', 'Aviso: en todas salgo parpadeando.', 'Warning: I blink in every single one.', '¡Esas son las mejores! 😂', 'Those are the best ones! 😂'),
      o('tranquila', 'Me gusta. Una foto a la vez.', 'I like that. One photo at a time.', 'Sin prisa. Que cada una sea especial. 🌿', 'No rush. Let each one be special. 🌿')),
    paso('Confieso que ensayé con una ardilla y ni me peló. Pero tu carita ahora lo vale todo. 🐿️', 'Confession: I rehearsed with a squirrel and she ignored me. But your face right now makes it all worth it. 🐿️',
      o('dulce', 'Yo sí te hago caso, siempre.', 'I’ll always listen to you.', 'Lo sé, y por eso te quiero tanto. 💛', 'I know, and that’s why I love you so much. 💛'),
      o('chistosa', 'La ardilla tiene mal gusto, claramente.', 'The squirrel clearly has bad taste.', '¡Jajaja! Se lo voy a decir. 🐿️', 'Hahaha! I’ll tell her. 🐿️'),
      o('tranquila', 'Lo hiciste increíble. Gracias, Saskia.', 'You did amazing. Thank you, Saskia.', 'Gracias a ti por dejarte sorprender. ✨', 'Thank you for letting me surprise you. ✨')),
  ] };
})(typeof globalThis !== 'undefined' ? globalThis : this);
