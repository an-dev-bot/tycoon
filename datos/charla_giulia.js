/* Lo que dice Giulia: sus temas por lugar, reacciones, despedidas, abrazo, piropo, coqueta (y sus citas).
   Giulia es la divertida: dramática, chistosa, siempre con planes y chismes inocentes. Su novia es Elke (tranquila,
   estudia música). Todo tierno: ninguna respuesta está mal. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  const o = (tono, es, en, res, ren, broma) => ({ tono, es, en, responde: t(res, ren), ...(broma ? { broma } : {}) });
  const paso = (es, en, ...opciones) => ({ dice: t(es, en), opciones });
  for (const k of ['temaDe', 'reaccionDe', 'despuesDe', 'extranoDe', 'abrazoDe', 'piropoDe', 'coquetaDe', 'temaNovia', 'saludoDe']) pz[k] = pz[k] || {};
  const ID = 'giulia';

  pz.temaDe[ID] = {
    cafe: [
      tm('Tengo un chisme inocente: la barista cambió de peinado. ¡Escándalo en el café! ☕', 'I have innocent gossip: the barista changed her hairstyle. Scandal at the café! ☕',
        ['Seguro le quedó lindísimo.', 'I’m sure it looks lovely on her.'], ['Quiero detalles. ¿Fleco o coleta? ¡Hable!', 'I want details. Bangs or ponytail? Spill!'], ['Qué noticia tan importante. Gracias por avisar.', 'Such important news. Thanks for the heads-up.']),
      tm('Doña Rosa sacó una hojita nueva y yo casi lloro de orgullo. Bueno, casi. 🌱', 'Lady Rose grew a new leaf and I almost cried with pride. Okay, almost. 🌱',
        ['Eres una mamá planta muy cariñosa.', 'You’re such a loving plant mom.'], ['¿Ya tiene su fiesta de bienvenida?', 'Does she get a welcome party?'], ['Qué bien. Se nota que la cuidas.', 'Nice. You can tell you take care of her.']),
      tm('Estoy planeando una fiesta de disfraces. ¿De qué te disfrazarías?', 'I’m planning a costume party. What would you dress up as?',
        ['De lo que tú quieras, para ir juntas.', 'Whatever you want, so we match.'], ['De croissant. Con mucha mantequilla de personalidad.', 'A croissant. With lots of buttery personality.'], ['Quizá de gatita. Es cómodo.', 'Maybe a kitty. It’s comfy.']),
      tm('Esas dos de la mesa de allá están a punto de hacer las paces con un pastel. Qué tensión.', 'Those two at the table over there are about to make up over a cake. So much tension.',
        ['Qué lindo cuando las amigas se reconcilian.', 'It’s so sweet when friends make up.'], ['Yo apuesto a que gana el pastel.', 'My bet is on the cake.'], ['Dejémoslas tranquilas, que lo resuelvan.', 'Let’s give them space, they’ll sort it out.']),
      tm('Mi horóscopo dice que hoy me espera una sorpresa dulce. ¿Serás tú? 🔮', 'My horoscope says a sweet surprise is waiting for me today. Could it be you? 🔮',
        ['Quizá sí. Hoy vine con muchas ganas de verte.', 'Maybe so. I came here really wanting to see you.'], ['Soy la sorpresa y el postre, todo en uno.', 'I’m the surprise and the dessert, all in one.'], ['Ojalá. Lo averiguamos juntas.', 'I hope so. We’ll find out together.']),
      tm('Hice una lista de planes para la semana. Son nueve. ¿Cuál escoges?', 'I made a list of plans for the week. There are nine. Which one do you pick?',
        ['El que más te emocione a ti.', 'The one that excites you most.'], ['El número siete, suena a que hay pastel.', 'Number seven, it sounds like there’s cake.'], ['El que sea más relajado, por favor.', 'The most relaxed one, please.']),
    ],
    parque: [
      tm('Ese señor le habla a su perro con voz de telenovela. 🐕 Lo amo.', 'That man talks to his dog in a soap opera voice. 🐕 I love him.',
        ['Y el perrito lo escucha con mucho cariño.', 'And the doggy listens with so much love.'], ['«¡Firulais, no me abandones!» Jajaja.', '“Don’t leave me, Fluffy!” Hahaha.'], ['Se nota que se quieren mucho.', 'You can tell they really love each other.']),
      tm('Me quiero ir rodando por esa loma. ¿Me acompañas? Es por la dignidad. 🙃', 'I want to roll down that hill. Come with me? It’s a dignity thing. 🙃',
        ['Contigo me tiro por donde sea.', 'With you I’d roll down anywhere.'], ['Dignidad no tenemos ya, adelante.', 'We’ve got no dignity left, go ahead.'], ['Yo te cuido la bolsa desde aquí.', 'I’ll watch your bag from up here.']),
      tm('Hoy traigo tenis cómodos y siento que corro un maratón. Mentira, media cuadra.', 'I’m wearing comfy sneakers and I feel like I could run a marathon. Kidding, half a block.',
        ['Yo te aplaudo en la meta.', 'I’ll cheer for you at the finish line.'], ['Media cuadra ya es medalla olímpica.', 'Half a block is already an Olympic medal.'], ['Caminemos mejor, con calma.', 'Let’s walk instead, nice and easy.']),
      tm('Ese columpio me está llamando por mi nombre. «Giuuulia…» 🎠', 'That swing is calling my name. “Giuuulia…” 🎠',
        ['Te empujo bien alto, ¿sí?', 'I’ll push you up high, okay?'], ['No contestes, es una trampa de nostalgia.', 'Don’t answer, it’s a nostalgia trap.'], ['Ve, yo me siento en el de al lado.', 'Go ahead, I’ll sit on the one next to you.']),
      tm('Hagamos una sesión de fotos dramática entre los árboles, tipo portada de disco. 🎶', 'Let’s do a dramatic photo shoot between the trees, album cover style. 🎶',
        ['Salimos hermosas, seguro.', 'We’ll look beautiful, for sure.'], ['Yo pongo la mirada perdida en el horizonte.', 'I’ll bring the faraway stare.'], ['Está bien, pero con luz bonita.', 'Okay, but with nice light.']),
      tm('Vi a unos abuelitos bailando aquí y se me chispó el corazón. Quiero eso algún día. 💕', 'I saw some grandparents dancing here and my heart skipped. I want that someday. 💕',
        ['Lo vas a tener, te lo mereces.', 'You will, you deserve it.'], ['Con tu karaoke, bailarán hasta los patos.', 'With your karaoke, even the ducks will dance.'], ['Qué escena tan bonita.', 'What a lovely scene.']),
    ],
    probador: [
      tm('Voy a salir con este vestido como si fuera la alfombra roja. Prepárate. 💃', 'I’m coming out in this dress like it’s the red carpet. Brace yourself. 💃',
        ['Ya me imagino lo hermosa que te ves.', 'I can already picture how gorgeous you look.'], ['¡Que alguien traiga flashes y una cámara!', 'Someone bring flashes and a camera!'], ['Aquí te espero. Sin prisa.', 'I’ll wait here. No rush.']),
      tm('¿Crees que me quede el sombrero grande o parezco un hongo? Sé sincera. 🍄', 'Do you think the big hat suits me or do I look like a mushroom? Be honest. 🍄',
        ['Te ves adorable, pareces de cuento.', 'You look adorable, like a storybook.'], ['Un hongo muy elegante, con glamour.', 'A very elegant mushroom, with glamour.'], ['Te queda bien. Tiene mucho estilo.', 'It suits you. It’s got a lot of style.']),
      tm('¡Mira, brillitos! No sabía que necesitaba brillitos hasta este segundo. ✨', 'Look, sparkles! I didn’t know I needed sparkles until this second. ✨',
        ['Los brillitos y tú se llevan hermoso.', 'Sparkles and you go so well together.'], ['Brillitos para ti, brillitos para mí. ¡Para todas!', 'Sparkles for you, sparkles for me. For everyone!'], ['Te van a quedar bien.', 'They’ll look good on you.']),
      tm('Reto: tú te pruebas lo más loco que veas y yo lo que me toque. ¿Aceptas?', 'Challenge: you try on the craziest thing you see and I’ll try whatever I get. Deal?',
        ['Acepto. Con ganas de reírnos juntas.', 'Deal. Ready to laugh together.'], ['Acepto. Prepárate para el pantalón de leopardo.', 'Deal. Get ready for the leopard pants.'], ['Está bien, pero nada de plumas.', 'Okay, but no feathers.']),
      tm('Se me atoró el cierre. No me juzgues, ayúdame. 😅', 'My zipper’s stuck. Don’t judge me, help. 😅',
        ['Ven, yo te ayudo con cuidado.', 'Come here, I’ll help you gently.'], ['Respira. La moda es un deporte extremo.', 'Breathe. Fashion is an extreme sport.'], ['A ver, quédate quieta. Ya casi.', 'Hold still. Almost there.']),
      tm('Cuando me pruebo ropa nueva siento que cambia mi personaje. Hoy soy misteriosa. 🕶️', 'When I try on new clothes I feel my character changes. Today I’m mysterious. 🕶️',
        ['Misteriosa y encantadora, qué combinación.', 'Mysterious and charming, what a combo.'], ['Misteriosa que se ríe fuerte. Muy confuso.', 'A mysterious one who laughs loudly. Very confusing.'], ['Me gusta ese personaje.', 'I like that character.']),
    ],
    salon: [
      tm('Hoy quiero un cambio radical. ¿Fleco más corto? Dime que sí. 😱', 'Today I want a radical change. Shorter bangs? Tell me yes. 😱',
        ['Con lo que te hagas vas a verte linda.', 'Whatever you do, you’ll look lovely.'], ['Sí, y luego dramatizamos el «antes y después».', 'Yes, and then we dramatize the before and after.'], ['Si te hace sentir bien, adelante.', 'If it makes you feel good, go for it.']),
      tm('Mi delineado cumple un mes de salir perfecto. Merece una fiesta. 🎉', 'My eyeliner is celebrating a whole month of coming out perfect. It deserves a party. 🎉',
        ['Brindo por tu delineado y por ti.', 'Cheers to your eyeliner and to you.'], ['¡Felicidades al ojo derecho y al izquierdo!', 'Congrats to the right eye and the left!'], ['Se nota que has practicado mucho.', 'You can tell you’ve practiced a lot.']),
      tm('Si me pinto las uñas rojo pasión, ¿me llega el drama romántico? 💅', 'If I paint my nails passion red, will romantic drama find me? 💅',
        ['Con ese color, el amor ya te encontró.', 'With that color, love already found you.'], ['Solo si traes música de violines.', 'Only if you bring violin music.'], ['Pinta lo que más te guste.', 'Paint whatever you like most.']),
      tm('La chica de las uñas me contó un chisme y no te lo puedo repetir. Bueno, sí. 🤭', 'The nail girl told me gossip and I can’t repeat it. Okay, I can. 🤭',
        ['Cuéntamelo bajito, soy una tumba.', 'Tell me quietly, I’m a vault.'], ['¡Habla! Que me da más curiosidad que el esmalte.', 'Spill! I’m more curious than the polish.'], ['Cuéntamelo si quieres, sin presión.', 'Tell me if you want, no pressure.']),
      tm('Quiero un peinado de villana elegante. ¿Cola alta y mirada fría? 😈', 'I want an elegant villain hairstyle. High ponytail and a cold stare? 😈',
        ['Aun de villana, serías la más tierna.', 'Even as a villain you’d be the sweetest.'], ['Y una risa malvada de fondo. ¡Muajaja!', 'And an evil laugh in the background. Mwahaha!'], ['Te quedaría bien, tienes la cara.', 'It would suit you, you’ve got the face.']),
      tm('Me dan masaje en la cabeza y me quiero quedar a vivir aquí. 😌', 'They’re massaging my head and I want to move in here. 😌',
        ['Te mereces mimos todos los días.', 'You deserve pampering every day.'], ['Yo me traigo mi maleta mañana, avísame.', 'I’ll bring my suitcase tomorrow, just say.'], ['Disfrútalo. Respira hondo.', 'Enjoy it. Take a deep breath.']),
    ],
    telefono: [
      tm('Acabo de ensayar mi discurso para cuando gane un premio. Me salió bellísimo. 🏆', 'I just rehearsed my speech for when I win an award. It came out beautiful. 🏆',
        ['Quiero ser la primera en aplaudir.', 'I want to be the first one clapping.'], ['¿Y a quién le agradeces? Espero que a mí.', 'Who do you thank? I hope it’s me.'], ['Seguro te va a ir muy bien.', 'I’m sure it’ll go great.']),
      tm('Doña Rosa sacó una hojita nueva. ¡Estoy emocionada como mamá primeriza! 🌱', 'Lady Rose grew a new leaf. I’m as excited as a first-time mom! 🌱',
        ['Mándame foto de la bebé.', 'Send me a photo of the baby.'], ['¿Ya le hiciste su álbum de recuerdos?', 'Have you started her memory album yet?'], ['Qué bonito verla crecer.', 'It’s nice to watch her grow.']),
      tm('Dime algo: ¿pijama y pelis o salir a bailar? Yo no decido. 🎬', 'Tell me: pajamas and movies, or going out dancing? I can’t decide. 🎬',
        ['Pijama contigo, aunque sea por mensaje.', 'Pajamas with you, even if it’s over text.'], ['Las dos: bailamos en pijama.', 'Both: we dance in pajamas.'], ['Pijama, hoy me siento tranquila.', 'Pajamas, I’m feeling calm today.']),
      tm('Hoy me tropecé frente a todos y fingí que era un paso de baile. 💃', 'Today I tripped in front of everyone and pretended it was a dance move. 💃',
        ['Seguro te viste muy graciosa y linda.', 'I’m sure you looked funny and cute.'], ['Un diez en actuación, te contrato.', 'Ten out of ten acting, you’re hired.'], ['Qué susto. ¿Estás bien?', 'What a scare. Are you okay?']),
      tm('Estoy practicando para el karaoke. Los vecinos ya conocen todo mi repertorio. 🎤', 'I’m practicing for karaoke. The neighbors already know my whole repertoire. 🎤',
        ['Yo quiero ser tu público.', 'I want to be your audience.'], ['Dales un concierto con coro de vecinos.', 'Give them a concert with a neighbor choir.'], ['Qué buen plan, a mí también me gusta cantar.', 'Great plan, I like singing too.']),
      tm('Te escribo porque me aburrí de mi propia compañía. ¿Qué haces? 😆', 'I’m texting because I got bored of my own company. What are you up to? 😆',
        ['Pensaba en ti. Qué buena coincidencia.', 'I was thinking of you. Nice coincidence.'], ['Aguantándome las ganas de escribirte. Fallé.', 'Holding back from texting you. I failed.'], ['Aquí, con calma. Platícame de tu día.', 'Just here, relaxing. Tell me about your day.']),
    ],
  };

  pz.reaccionDe[ID] = {
    gusta: [
      t('¡JAJAJA! Por eso eres mi favorita. 😂', 'HAHAHA! That’s why you’re my favorite. 😂'),
      t('¡Ay, me muero! Me hiciste el día. 🤣', 'Oh, I’m dying! You made my day. 🤣'),
      t('¡Eso! Tú sí sabes cómo hacerme reír. ✨', 'Yes! You really know how to make me laugh. ✨'),
      t('¡Para! Se me corre el delineado de la risa. 😭', 'Stop! My eyeliner is running from laughing. 😭'),
      t('¡Qué genia! Esa te la voy a robar. 😜', 'You’re a genius! I’m stealing that one. 😜'),
      t('Aplausos de pie para ti. 👏', 'Standing ovation for you. 👏'),
      t('Me encantas cuando sacas tu lado chistoso. 💕', 'I love it when you bring out your funny side. 💕'),
      t('¡Esto merece un premio! Lo anoto en mi discurso. 🏆', 'This deserves an award! Adding it to my speech. 🏆'),
    ],
    otra: [
      t('Ay, qué lindo. Me derrites un poquito. 🥹', 'Aww, so sweet. You’re melting me a little. 🥹'),
      t('Qué bonito lo que dices. Gracias por escucharme. 💗', 'That’s so nice. Thanks for listening to me. 💗'),
      t('Me encanta tu forma de ver las cosas. 😊', 'I love the way you see things. 😊'),
      t('Mmm, tienes razón. Qué buena eres para esto. 😌', 'Mmm, you’re right. You’re so good at this. 😌'),
      t('Ay, me haces sentir tan bien. ¡Gracias! 🤍', 'Aww, you make me feel so good. Thank you! 🤍'),
      t('Qué calmada eres, me contagias la paz. 🌿', 'You’re so calm, you spread the peace to me. 🌿'),
      t('Sabía que ibas a decir algo tierno. 💕', 'I knew you’d say something sweet. 💕'),
      t('Ay, qué bueno que platicamos. Me hace falta esto. ☺️', 'Oh, I’m glad we’re talking. I needed this. ☺️'),
    ],
  };

  pz.despuesDe[ID] = [
    t('¡Qué día tan bonito! Merece su propio capítulo de telenovela. 📺💕', 'What a lovely day! It deserves its own soap opera episode. 📺💕'),
    t('Llegué a casa y sigo sonriendo sola. Gracias por todo. ✨', 'I got home and I’m still smiling by myself. Thank you for everything. ✨'),
    t('Te cuento que Doña Rosa preguntó por ti. Bueno, yo pregunté por ella. 🌱', 'Lady Rose asked about you. Well, I asked about her. 🌱'),
    t('Mi día fue un 10 gracias a ti. Mañana repetimos, ¿sí? 💃', 'My day was a 10 thanks to you. Let’s repeat tomorrow, okay? 💃'),
    t('Ya me acordé de tres chistes de hoy y me río sola. 🤭', 'I just remembered three jokes from today and I’m laughing alone. 🤭'),
    t('Gracias por salir conmigo. Eres de mis mejores planes. 💗', 'Thanks for hanging out with me. You’re one of my best plans. 💗'),
  ];

  pz.extranoDe[ID] = [
    t('¡Han pasado días sin verte! Esto es un drama. ¿Salimos? 😭', 'It’s been days since I saw you! This is a drama. Hang out? 😭'),
    t('Te extraño. Tengo chismes nuevos y nadie con quién compartirlos. 🤫', 'I miss you. I’ve got new gossip and nobody to share it with. 🤫'),
    t('Doña Rosa y yo te extrañamos. ¿Nos visitas? 🌱', 'Lady Rose and I miss you. Will you visit us? 🌱'),
    t('Inventé un plan nuevo y es obvio que tú tienes que venir. 💃', 'I made up a new plan and obviously you have to come. 💃'),
    t('Ya hasta ensayé un karaoke solita. Ven a rescatarme. 🎤', 'I even rehearsed karaoke all alone. Come rescue me. 🎤'),
    t('Oye, ¿te acuerdas de mí? Soy Giulia, tu amiga dramática. 🙃', 'Hey, remember me? I’m Giulia, your dramatic friend. 🙃'),
  ];

  pz.abrazoDe[ID] = [
    t('¡Ay, abrazo sorpresa! Me encanta. 🤗', 'Aww, a surprise hug! I love it. 🤗'),
    t('Nivel de abrazo: excelente. Diez de diez. 💕', 'Hug level: excellent. Ten out of ten. 💕'),
    t('Ahora sí se me arregló el día completo. 🥹', 'Now my whole day is fixed. 🥹'),
    t('Qué calentito. No me sueltes todavía. 🤍', 'So warm. Don’t let go yet. 🤍'),
  ];

  pz.piropoDe[ID] = [
    t('¿Yo? ¿En serio? Ay, me puse roja como mi labial. 😳', 'Me? Really? Oh, I’m red as my lipstick. 😳'),
    t('Dilo otra vez, pero más fuerte, para que escuche el mundo. 📣', 'Say it again, louder, so the whole world hears. 📣'),
    t('Ay, ya, que me va a ganar el drama de la emoción. 🥰', 'Stop, I’m about to get dramatic from the feels. 🥰'),
    t('Gracias, de verdad. Me lo voy a guardar para los días tristes. 💗', 'Thanks, really. I’ll keep that for gloomy days. 💗'),
  ];

  pz.coquetaDe[ID] = [
    t('¿Me estás coqueteando? 😳 Ay, no me hagas sonrojar aquí.', 'Are you flirting with me? 😳 Oh, don’t make me blush here.'),
    t('Espera, espera. Me puse nerviosa y yo nunca me pongo nerviosa. 🙈', 'Wait, wait. I got nervous and I never get nervous. 🙈'),
    t('Eso fue muy bonito… y me dejó sin chistes. Increíble. 😶', 'That was so sweet… and it left me without jokes. Incredible. 😶'),
    t('¡Giulia, compórtate! …Bueno, no. Me gustó. 💕', 'Giulia, behave! …Well, don’t. I liked it. 💕'),
    t('Mi corazón acaba de hacer un número de baile. 💃🥹', 'My heart just did a dance number. 💃🥹'),
    t('¿Qué me hiciste? Estoy sonriendo como tonta. 😊', 'What did you do to me? I’m grinning like a goof. 😊'),
  ];

  /* Elke, su novia (tranquila, estudia música) */
  pz.temaNovia[ID] = [
    tm('Elke me tocó una pieza nueva en el piano de su escuela. Casi me quedo dormida de lo bonito. 🎹', 'Elke played me a new piece on the piano at her school. I almost fell asleep, it was so lovely. 🎹',
      ['Qué suerte que te dedique su música.', 'How lucky that she plays her music for you.'], ['Dile que la próxima toque mi canción de karaoke.', 'Tell Elke to play my karaoke song next.'], ['Suena como una tarde muy tranquila.', 'It sounds like a very peaceful afternoon.']),
    tm('Elke dice que mi risa suena como una nota alta que nadie esperaba. Lo tomo como piropo. 😂', 'Elke says my laugh sounds like a high note nobody expected. I’m taking it as a compliment. 😂',
      ['Lo es. Tu risa es hermosa.', 'It is. Your laugh is beautiful.'], ['Dile a Elke que le pongo el coro si hace falta.', 'Tell Elke I’ll be the backup choir if needed.'], ['Elke sabe de música, se nota que lo dice en serio.', 'Elke knows music, so she means it.']),
    tm('Hoy Elke y yo hicimos una tarde de silencio para estudiar. Yo aguanté diez minutos. 🤫', 'Today Elke and I had a quiet study afternoon. I lasted ten minutes. 🤫',
      ['Diez minutos de amor en silencio. Qué lindo.', 'Ten minutes of quiet love. So sweet.'], ['Récord mundial para ti. Que lo anoten.', 'World record for you. Someone write it down.'], ['Qué bien que se acompañen así.', 'It’s nice that you keep each other company like that.']),
  ];

  /* ---------- sus pláticas de pareja ---------- */
  Object.assign(PL.escritas, {
    'giulia.cita': { pasos: [
      paso('Espera. ¿Esto es una cita? ¿Una cita cita? Me puse mi mejor delineado por si acaso. 😳', 'Wait. Is this a date? A real date? I wore my best eyeliner just in case. 😳',
        o('dulce', 'Sí, es una cita. Y te ves hermosa.', 'Yes, it’s a date. And you look gorgeous.', '¡Ay! Qué nervios bonitos. Gracias. 💗', 'Oh! Such lovely nerves. Thank you. 💗'),
        o('chistosa', 'Cita oficial. Hasta traje mi mejor sonrisa dramática.', 'Official date. I even brought my best dramatic smile.', '¡Jajaja! Entonces nuestro capítulo empieza hoy. 📺', 'Hahaha! Then our episode starts today. 📺'),
        o('tranquila', 'Sí. Tenía ganas de invitarte.', 'Yes. I’ve wanted to ask you out.', 'Yo tenía ganas de que lo hicieras. 😊', 'I was hoping you would. 😊')),
      paso('Estoy tan nerviosa que se me olvidaron todos mis chistes. ¡Eso nunca pasa!', 'I’m so nervous I forgot all my jokes. That never happens!',
        o('dulce', 'Yo también. Pero se me pasa contigo cerca.', 'Me too. But it eases up with you near.', 'A mí igual. Qué bonito. 🥹', 'Same here. How lovely. 🥹'),
        o('chistosa', 'Yo te presto uno: ¿qué hace una croqueta en un café?', 'I’ll lend you one: what does a croquette do at a café?', '¡Jaja! No sé, pero ya se me quitó el miedo.', 'Haha! No idea, but my nerves are gone.'),
        o('tranquila', 'Respira. No tenemos prisa.', 'Breathe. We’re in no rush.', 'Gracias. Contigo se me calma todo.', 'Thanks. You calm everything down for me.')),
      paso('Me la pasé increíble. ¿Hacemos otra cita pronto? Con más chistes, lo prometo. 💃', 'I had an amazing time. Another date soon? With more jokes, I promise. 💃',
        o('dulce', 'Todas las que quieras.', 'As many as you want.', '¡Entonces ya estoy planeando la siguiente! ✨', 'Then I’m already planning the next one! ✨'),
        o('chistosa', 'Solo si hay karaoke al final.', 'Only if there’s karaoke at the end.', '¡Trato! Pero tú cantas conmigo. 🎤', 'Deal! But you sing with me. 🎤'),
        o('tranquila', 'Sí, me encantaría.', 'Yes, I’d love that.', 'Perfecto. Te escribo mañana. 💕', 'Perfect. I’ll text you tomorrow. 💕')),
    ] },
    'giulia.si': { pasos: [
      paso('Tienes cara de que viene noticia importante. ¿Es una telenovela? Dime que es una telenovela. 📺', 'You look like big news is coming. Is it a soap opera? Tell me it’s a soap opera. 📺',
        o('dulce', '¿Quieres ser mi novia?', 'Will you be my girlfriend?', '¡SÍ! ¡Sí, sí, sí! ¡Ay, me muero! 💗', 'YES! Yes, yes, yes! Oh, I’m dying! 💗'),
        o('chistosa', 'Capítulo final: te propongo que seamos novias.', 'Final episode: I propose we become girlfriends.', '¡Jajaja! Acepto. Es el mejor final. 📺💕', 'Hahaha! I accept. Best ending ever. 📺💕'),
        o('tranquila', 'Me gustas mucho. ¿Quieres ser mi novia?', 'I really like you. Will you be my girlfriend?', 'Sí. Lo estaba esperando, en serio. 🌷', 'Yes. I was hoping for this, truly. 🌷')),
      paso('Tengo que contárselo a Doña Rosa. Va a estar tan feliz que echa hojas nuevas. 🌱', 'I have to tell Lady Rose. She’ll be so happy she’ll grow new leaves. 🌱',
        o('dulce', 'Dile que la quiero mucho también.', 'Tell her I love her too.', 'Se lo digo ahora mismo. ¡Qué tierna eres!', 'I’m telling her right now. You’re so sweet!'),
        o('chistosa', 'Que sea la dama de honor de la fiesta.', 'Make her the maid of honor at the party.', '¡Jaja! Ya la veo con su moñito. 🎀', 'Haha! I can already see her with a little bow. 🎀'),
        o('tranquila', 'Me parece bien. Es parte de la familia.', 'Sounds good. She’s part of the family.', 'Lo es. Ya somos tres.', 'She is. Now we’re three.')),
      paso('¡Esto merece celebración! ¿Un abrazo gigante y una foto? 🤗', 'This deserves a celebration! A giant hug and a photo? 🤗',
        o('dulce', 'El abrazo más grande del mundo.', 'The biggest hug in the world.', '🤍 Ay, qué bonito se siente.', '🤍 Aww, this feels so good.'),
        o('chistosa', 'Foto con pose dramática, obviamente.', 'Photo with a dramatic pose, obviously.', '¡Jajaja! La portada de nuestro álbum. 📸', 'Hahaha! The cover of our album. 📸'),
        o('tranquila', 'Sí. Ven.', 'Yes. Come here.', '💕 Qué feliz estoy.', '💕 I’m so happy.')),
    ] },
    'giulia.todavia': { pasos: [
      paso('¿Novias? Ay… todavía no, pero me encantas, de verdad. Quiero ir con calma. 🌷', 'Girlfriends? Oh… not yet, but I really like you, truly. I want to take it slow. 🌷',
        o('dulce', 'Está bien. Me encanta ir a tu ritmo.', 'That’s okay. I love going at your pace.', 'Gracias por entenderme. Eres un sol. 💗', 'Thanks for understanding. You’re a sunshine. 💗'),
        o('chistosa', 'Tranquila, no es una carrera. Bueno, con premio sí.', 'Relax, it’s not a race. Okay, a race with a trophy.', '¡Jajaja! Eres lo máximo.', 'Hahaha! You’re the best.'),
        o('tranquila', 'No hay prisa. Aquí estoy.', 'There’s no rush. I’m here.', 'Eso me hace sentir muy bien.', 'That makes me feel really good.')),
      paso('Sigamos teniendo citas lindas, ¿sí? Prometo no ponerme tan dramática. …Casi. 😅', 'Let’s keep having lovely dates, okay? I promise not to get so dramatic. …Almost. 😅',
        o('dulce', 'Todas las que quieras.', 'As many as you want.', '🌸 Me haces tan feliz.', '🌸 You make me so happy.'),
        o('chistosa', 'No te pongas tranquila, perdería la gracia.', 'Don’t go calm, it would lose the fun.', '¡Jaja! Entonces drama moderado.', 'Haha! Then moderate drama.'),
        o('tranquila', 'Claro que sí.', 'Of course.', 'Me encantas, ¿eh? No se te olvide.', 'I really like you, okay? Don’t forget.')),
      paso('¿Me das la mano un ratito? Así, como si fuera una escena de telenovela. 🎬', 'Will you hold my hand for a bit? Like a scene from a telenovela. 🎬',
        o('dulce', 'Claro. Me encanta tu mano.', 'Of course. I love your hand.', 'Ay… me sonrojé. 🌷', 'Oh… I’m blushing. 🌷'),
        o('chistosa', 'Capítulo uno: las manitas.', 'Episode one: the little hands.', '¡Jaja! Ya quiero ver el capítulo dos.', 'Haha! I can’t wait for episode two.'),
        o('tranquila', 'Aquí está.', 'Here it is.', 'Qué bonito es esto. Gracias. 💗', 'This is so lovely. Thank you. 💗')),
    ] },
    'giulia.celos': { pasos: [
      paso('Oye… te vi con otra chica. No es nada, ¿eh? Solo que soy un poquito celosa. 🙃', 'Hey… I saw you with another girl. It’s nothing, okay? I just get a tiny bit jealous. 🙃',
        o('dulce', 'Tú eres mi novia, Giulia. Solo tú.', 'You’re my girlfriend, Giulia. Only you.', 'Lo sé… gracias por decírmelo bonito. 💗', 'I know… thanks for saying it so sweetly. 💗'),
        o('chistosa', '¿Celosa tú? ¿La reina del drama?', 'You, jealous? The queen of drama?', '¡Jaja! Hasta las reinas se ponen celosas.', 'Haha! Even queens get jealous.'),
        o('tranquila', 'Es una amiga. Te cuento lo que quieras.', 'She’s a friend. I’ll tell you anything you like.', 'Gracias. Ya me siento mejor.', 'Thanks. I feel better already.')),
      paso('Ya, me estoy poniendo muy telenovela. ¿Me das un abrazo y listo? 📺', 'Okay, I’m getting way too soap opera. A hug and we’re good? 📺',
        o('dulce', 'El abrazo más grande.', 'The biggest hug.', '🤍 Ya, ya se me quitó.', '🤍 There, all better.'),
        o('chistosa', 'Abrazo con música de violines incluida.', 'A hug with violin music included.', '¡Jajaja! Me apachurraste, pero me encanta.', 'Hahaha! You squished me, but I love it.'),
        o('tranquila', 'Claro. Ven aquí.', 'Of course. Come here.', 'Gracias por ser así conmigo.', 'Thank you for being like this with me.')),
      paso('Perdón por el numerito. Es que te quiero mucho. 💕', 'Sorry for the little scene. It’s just that I care about you a lot. 💕',
        o('dulce', 'No hay nada que perdonar.', 'There’s nothing to forgive.', '💗 Eres lo mejor que me pasó.', '💗 You’re the best thing that happened to me.'),
        o('chistosa', 'Me encanta tu numerito. Cinco estrellas.', 'I love your little scene. Five stars.', '¡Jaja! Gracias, gracias. *reverencia*', 'Haha! Thank you, thank you. *bows*'),
        o('tranquila', 'Yo también te quiero.', 'I care about you too.', 'Qué bonito escucharlo.', 'So lovely to hear.')),
    ] },
    'giulia.bajo': { pasos: [
      paso('Te extrañé estos días… Creo que es mejor volver a salir con calma, como al principio. 🌷', 'I missed you these days… I think it’s better to go back to dating slowly, like at the start. 🌷',
        o('dulce', 'Perdón por no estar. Quiero empezar de nuevo contigo.', 'Sorry I wasn’t around. I want to start over with you.', 'Me gustaría mucho. Paso a pasito. 💗', 'I’d really like that. Step by step. 💗'),
        o('chistosa', '¿Primera cita otra vez? Esta vez yo pongo el karaoke.', 'First date again? This time I’ll bring the karaoke.', 'Jaja… sí, me hiciste sonreír.', 'Haha… yes, you made me smile.'),
        o('tranquila', 'Te entiendo. Gracias por decírmelo así.', 'I understand. Thanks for telling me this way.', 'Gracias a ti por entender.', 'Thanks for understanding.')),
      paso('No estoy enojada, ¿eh? Solo un poquito apagada. Pero ya se me pasa.', 'I’m not mad, okay? Just a little dim. But it’ll pass.',
        o('dulce', 'Te voy a llenar de planes lindos.', 'I’ll fill your days with lovely plans.', '✨ Eso me encantaría.', '✨ I’d love that.'),
        o('chistosa', 'Te debo un capítulo especial de telenovela.', 'I owe you a special soap opera episode.', 'Jaja, acepto. Con final feliz, ¿sí?', 'Haha, I accept. With a happy ending, okay?'),
        o('tranquila', 'Lo sé. Aquí sigo.', 'I know. I’m still here.', 'Eso es lo que importa.', 'That’s what matters.')),
      paso('Seguimos saliendo, ¿sí? Y seguimos siendo amigas, siempre.', 'We keep dating, okay? And we’re still friends, always.',
        o('dulce', 'Siempre, Giulia.', 'Always, Giulia.', '💕 Siempre.', '💕 Always.'),
        o('chistosa', 'Amigas con drama para siempre.', 'Friends with drama forever.', '¡Jaja! Para siempre.', 'Haha! Forever.'),
        o('tranquila', 'Sí. Vamos con calma.', 'Yes. Let’s take it easy.', 'Con calma y con cariño.', 'Easy and with love.')),
    ] },
    'giulia.aniversario': { pasos: [
      paso('¡Feliz aniversario! 🎉 Hice un letrero con todas nuestras citas, como créditos de película.', 'Happy anniversary! 🎉 I made a sign with all our dates, like movie credits.',
        o('dulce', '¡Es lo más lindo que me han dado!', 'It’s the loveliest thing anyone’s given me!', '💗 Como tú.', '💗 Like you.'),
        o('chistosa', 'Falta mi nombre en letras gigantes.', 'My name is missing in giant letters.', '¡Jajaja! Ya lo agrego con brillitos.', 'Hahaha! I’ll add it with sparkles.'),
        o('tranquila', 'Feliz aniversario, Giulia.', 'Happy anniversary, Giulia.', 'Qué bonito llevar este tiempo juntas.', 'How lovely to have spent this time together.')),
      paso('¿Te acuerdas del karaoke y de la nota alta que nadie ha superado? 🎤', 'Remember karaoke and the high note nobody has gotten over? 🎤',
        o('dulce', 'Fue una noche hermosa, desafinaste con corazón.', 'It was a lovely night, you sang off-key with heart.', 'Mi favorita del mundo. 💕', 'My favorite in the world. 💕', 'karaoke'),
        o('chistosa', 'Los vecinos aún me escriben para pedir otra.', 'The neighbors still text me asking for an encore.', '¡Jajaja! Fue arte, te lo juro.', 'Hahaha! It was art, I swear.', 'karaoke'),
        o('tranquila', 'Me acuerdo de todo.', 'I remember all of it.', 'Yo también.', 'Me too.')),
      paso('Por muchos meses más, ¿sí? Con drama, chistes y Doña Rosa. 🌱', 'Here’s to many more months, okay? With drama, jokes and Lady Rose. 🌱',
        o('dulce', 'Muchos, muchos más.', 'Many, many more.', '💗💗', '💗💗'),
        o('chistosa', 'Y capítulos nuevos cada semana.', 'And new episodes every week.', '¡Prometido! Sin comerciales.', 'Promised! No commercial breaks.'),
        o('tranquila', 'Sí. Contigo, sí.', 'Yes. With you, yes.', '🌷 Te quiero.', '🌷 I love being with you.')),
    ] },
  });

  pz.pareja = pz.pareja || {};
  pz.pareja.termina = pz.pareja.termina || {};
  pz.pareja.regalos = pz.pareja.regalos || {};
  pz.pareja.termina[ID] = t('Gracias por decírmelo con cariño. Seguimos siendo amigas, ¿verdad? Sin drama, lo prometo. 💕', 'Thank you for telling me kindly. We’re still friends, right? No drama, I promise. 💕');
  pz.pareja.regalos[ID] = [
    { nombre: t('Una hojita de Doña Rosa', 'A cutting from Lady Rose'), dice: t('Te hice un esqueje de Doña Rosa en un frasquito. Ahora tienes una hija planta. 🌱', 'I started a cutting of Lady Rose in a little jar. Now you have a plant daughter. 🌱') },
    { nombre: t('Un diploma de mejor amiga', 'A best friend diploma'), dice: t('Te hice un diploma, con estrellitas doradas y todo, que dice «Mejor amiga del universo». 🏆', 'I made you a diploma, with gold stars and everything, that says “Best friend in the universe.” 🏆') },
    { nombre: t('Una pulsera de listones', 'A ribbon bracelet'), dice: t('Trencé una pulsera con listones de colores. Es igual a la mía. 🎀', 'I braided a bracelet from colorful ribbons. It matches mine. 🎀') },
    { nombre: t('Un cartel de nuestra telenovela', 'A poster of our soap opera'), dice: t('Dibujé el cartel de nuestra telenovela. Tú sales en grande, claro. 📺', 'I drew the poster for our soap opera. You’re in big letters, of course. 📺') },
    { nombre: t('Una piedrita brillosa', 'A sparkly little stone'), dice: t('Encontré esta piedrita que brilla como tú cuando te ríes. ✨', 'I found this little stone that sparkles like you when you laugh. ✨') },
  ];

  /* Parte 6: en casa de la jugadora y mudanza. */
  pz.temaDe[ID].casa = [
    tm('¡Tu depa es un set de película! 🎬 Ya me imagino aquí la escena del drama… y el final feliz.', 'Your place is a movie set! 🎬 I can already picture the drama scene here… and the happy ending.',
      ['Y tú eres la estrella de mis días.', 'And you’re the star of my days.'],
      ['Silencio, que estamos grabando.', 'Quiet on set, we’re rolling.'],
      ['Pasa y siéntete como en casa.', 'Come in and make yourself at home.']),
    tm('Necesito saludar a tus plantas. Hola, hola. ¿Ya conocen a Doña Rosa? Es un poco famosa. 🌱', 'I need to say hi to your plants. Hello, hello. Have they met Lady Rose? She’s kind of famous. 🌱',
      ['Les encantaría conocerla.', 'They’d love to meet her.'],
      ['Mis plantas son de pocas palabras.', 'My plants are people of few words.'],
      ['Ven, te las presento.', 'Come on, let me introduce them.']),
    tm('Tu sofá es un abrazo gigante. Me voy a quedar a vivir aquí un ratito, ¿eh?', 'Your couch is one giant hug. I’m going to live here for a little while, okay?',
      ['Quédate todo lo que quieras.', 'Stay as long as you like.'],
      ['Para quedarte, se necesitan palomitas.', 'To stay, popcorn is required.'],
      ['Ponte cómoda, voy por una manta.', 'Get comfy, I’ll grab a blanket.']),
    tm('Yo preparo el chisme y tú la cena, ¿trato? Hoy tengo uno bien picante. 🍝', 'I’ll prepare the gossip and you make dinner, deal? Today I have a really spicy one. 🍝',
      ['Trato. Platícame todo.', 'Deal. Tell me everything.'],
      ['Yo pongo la pasta, tú el drama.', 'I’ll bring the pasta, you bring the drama.'],
      ['Va, así platicamos mientras cocino.', 'Sure, we can chat while I cook.']),
    tm('¿Y si hacemos noche de peli? Yo escojo y tú opinas. Bueno, tú opinas, pero yo escojo. 😌', 'What if we have movie night? I pick and you weigh in. Well, you weigh in, but I pick. 😌',
      ['Elige la que quieras, yo ya gané.', 'Pick any one, I already won.'],
      ['Entonces yo escojo las palomitas.', 'Then I pick the popcorn.'],
      ['Me parece perfecto.', 'Sounds perfect to me.']),
    tm('Me gusta cómo huele tu casa. A café y a sábado por la tarde. ☕', 'I like how your home smells. Like coffee and a Saturday afternoon. ☕',
      ['Es porque tú estás aquí.', 'It’s because you’re here.'],
      ['Es la vela de «tarde de chisme».', 'It’s the “gossip afternoon” candle.'],
      ['Gracias, es mi lugar favorito.', 'Thanks, it’s my favorite place.']),
  ];
  PL.escritas = PL.escritas || {};
  PL.escritas['giulia.mudanza'] = { pasos: [
    paso('¡¿Quieres que viva contigo?! 😭 Dame un segundo, voy a hacer un discurso… ¡SÍ! ¡Mil veces sí!', 'You want me to live with you?! 😭 Give me a second, I’m about to give a speech… YES! A thousand times yes!',
      o('dulce', 'Sabía que dirías que sí.', 'I knew you’d say yes.', '💕 Eres la mejor persona del mundo.', '💕 You’re the best person in the world.'),
      o('chistosa', '¿El discurso va con luces y música?', 'Does the speech come with lights and music?', '¡Jajaja! Ya lo tengo ensayado.', 'Hahaha! I’ve already rehearsed it.'),
      o('tranquila', 'Gracias por decir que sí.', 'Thank you for saying yes.', 'Gracias a ti por pedírmelo.', 'Thank you for asking me.')),
    paso('Llevo mis disfraces, mis listones y a Doña Rosa, ¡que sea la primera en mudarse! 🌱 ¿Dónde pongo todo?', 'I’m bringing my costumes, my ribbons and Lady Rose, she moves in first! 🌱 Where do I put everything?',
      o('dulce', 'Donde quieras, aquí también es tuyo.', 'Wherever you like, this is yours too.', 'Aww, me vas a hacer llorar de felicidad.', 'Aww, you’re going to make me tear up with joy.'),
      o('chistosa', 'Doña Rosa se queda con la mejor ventana.', 'Lady Rose gets the best window.', '¡Jaja! Ya era hora de que la respetaran.', 'Haha! About time someone respected her.'),
      o('tranquila', 'Hay lugar en el estante y junto a la ventana.', 'There’s room on the shelf and by the window.', 'Perfecto, todo cabe. Casi.', 'Perfect, it all fits. Almost.')),
    paso('Nuestra primera noche de peli en casa. Yo escojo la peli, tú las palomitas, y las dos la cobija. 🍿', 'Our first movie night at home. I pick the movie, you pick the popcorn, and we share the blanket. 🍿',
      o('dulce', 'Qué ganas de estrenar nuestra casa así.', 'I can’t wait to start our home like this.', '💕 Va a ser perfecto.', '💕 It’s going to be perfect.'),
      o('chistosa', 'Con tal de que no sea otra telenovela de cuarenta capítulos.', 'As long as it’s not another forty-episode soap.', '¡Jajaja! Ya veremos… 📺', 'Hahaha! We’ll see… 📺'),
      o('tranquila', 'Suena genial. Una noche tranquila.', 'Sounds great. A quiet night.', '🌷 Contigo, mi plan favorito.', '🌷 With you, my favorite plan.')),
  ] };
  /* Parte 7: su cita sorpresa (ella planeó todo). */
  PL.escritas['giulia.sorpresa'] = { pasos: [
    paso('¡Ta-rán! 🎉 Damas y damas: hoy la organizadora oficial soy yo. Planeé TODO. Bueno, casi todo.', 'Ta-da! 🎉 Ladies and ladies: today I’m the official planner. I planned EVERYTHING. Well, almost.',
      o('dulce', 'Me encanta que lo hayas hecho por mí.', 'I love that you did this for me.', '💕 Por ti hago planes hasta de madrugada.', '💕 For you I’d make plans until dawn.'),
      o('chistosa', '¿Qué parte no planeaste? Me preocupa.', 'Which part didn’t you plan? I’m worried.', '¡Jaja! La parte en que me pongo nerviosa.', 'Haha! The part where I get nervous.'),
      o('tranquila', 'Qué bonito. Aquí estoy, lista.', 'How lovely. I’m here, ready.', 'Perfecto, el público ya llegó. 😌', 'Perfect, the audience has arrived. 😌')),
    paso('Te hice un programita a mano, con portada y todo. Acto uno: tú. Acto dos: también tú. 📜', 'I made you a little handmade program, cover and all. Act one: you. Act two: also you. 📜',
      o('dulce', 'Es lo más lindo que me han hecho.', 'It’s the sweetest thing anyone’s made for me.', 'Aww, no me hagas llorar antes del acto tres.', 'Aww, don’t make me cry before act three.'),
      o('chistosa', '¿Y el intermedio? Necesito palomitas.', 'And the intermission? I need popcorn.', '¡Ya estaban en el guion! Por aquí. 🍿', 'They were already in the script! Right this way. 🍿'),
      o('tranquila', 'Lo voy a leer con calma, página por página.', 'I’ll read it slowly, page by page.', 'Así se lee una obra maestra. 😌', 'That’s how you read a masterpiece. 😌')),
    paso('Confieso: ensayé este momento frente al espejo como diez veces. Y aun así me tiemblan las rodillas. 😳', 'Confession: I rehearsed this moment in the mirror like ten times. And my knees are still shaking. 😳',
      o('dulce', 'Te quedó perfecto, de verdad.', 'It turned out perfect, really.', '💕 Entonces valió cada ensayo.', '💕 Then every rehearsal was worth it.'),
      o('chistosa', 'Diez ensayos y nadie te da un premio.', 'Ten rehearsals and still no award.', '¡Jajaja! El premio eres tú. Cursi, pero cierto.', 'Hahaha! You’re the award. Cheesy, but true.'),
      o('tranquila', 'Ven, tómame la mano y descansa.', 'Come, hold my hand and relax.', 'Ya. Así las rodillas se portan bien. 🌷', 'There. Now my knees are behaving. 🌷')),
  ] };
})(typeof globalThis !== 'undefined' ? globalThis : this);
