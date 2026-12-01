/* Lo que dicen mamá, Ilona y las novias (Margit, Solveig, Elke y Maren): reacciones, despedidas, abrazo, piropo, saludos, temas de novia, coqueta y piropos compartidos. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  for (const k of ['temaDe', 'reaccionDe', 'despuesDe', 'extranoDe', 'abrazoDe', 'piropoDe', 'coquetaDe', 'temaNovia', 'saludoDe']) pz[k] = pz[k] || {};

  /* ---------- mamá ---------- */
  pz.reaccionDe.mama = {
    gusta: [
      t('Ay, hija, qué bonito lo dices. Me derrito. 🥹', 'Oh sweetheart, you say it so sweetly. I’m melting. 🥹'),
      t('Eso era justo lo que quería oír. 🤍', 'That’s exactly what I wanted to hear. 🤍'),
      t('Me hiciste el día, mi niña.', 'You made my day, my girl.'),
      t('Qué ternura de hija tengo. 💐', 'What a sweetheart of a daughter I have. 💐'),
      t('Guárdame esas palabras, que las quiero siempre.', 'Save those words for me, I want them forever.'),
      t('Se me puso el corazón calientito.', 'My heart just went all warm.'),
      t('Eres un sol, ¿lo sabías?', 'You’re a ray of sunshine, you know that?'),
      t('Así me gusta platicar contigo, con cariño. 🤍', 'This is how I love to talk with you, with love. 🤍'),
    ],
    otra: [
      t('Jajaja, qué ocurrente eres. ¡Igualita a tu abuela!', 'Hahaha, you’re so witty. Just like your grandma!'),
      t('Tú siempre me haces sonreír, hija.', 'You always make me smile, sweetheart.'),
      t('Me encanta cómo piensas. 🌿', 'I love the way you think. 🌿'),
      t('Pues qué bien, qué bien. Sigue así.', 'Well, how lovely. Keep it up.'),
      t('Qué rico platicar contigo, mi amor.', 'It’s so nice talking with you, my love.'),
      t('Me encanta que me platiques todo. 🤍', 'I love that you tell me everything. 🤍'),
      t('Tienes razón, como siempre.', 'You’re right, as always.'),
      t('Ay, mi niña, qué lista eres.', 'Oh, my girl, you’re so smart.'),
    ],
  };
  pz.despuesDe.mama = [
    t('Qué rico día contigo, hija. Gracias por salir con tu mamá. 🤍', 'What a lovely day with you, sweetheart. Thanks for going out with your mom. 🤍'),
    t('Llegué a casa con una sonrisa enorme. 😊', 'I got home with a huge smile. 😊'),
    t('Hoy me sentí como cuando eras chiquita. Qué bonito.', 'Today I felt like when you were little. So lovely.'),
    t('Ya regué las plantas y pensé en ti todo el rato. 🌿', 'I watered the plants and thought of you the whole time. 🌿'),
    t('Gracias por el paseo, mi niña. Descansa mucho. 🌙', 'Thanks for the outing, my girl. Rest well. 🌙'),
    t('Margit dice que te mande un abrazo. Yo mando dos. 🤗', 'Margit says to send you a hug. I’m sending two. 🤗'),
  ];
  pz.extranoDe.mama = [
    t('Hija, ya hace días que no te veo. ¿Salimos? 🤍', 'Sweetheart, it’s been days since I saw you. Shall we go out? 🤍'),
    t('Te extraño, mi amor. Ven a tomar un té conmigo.', 'I miss you, my love. Come have a tea with me.'),
    t('La casa está muy callada sin tus mensajes. 💐', 'The house is so quiet without your messages. 💐'),
    t('¿Cuándo nos vemos? Tengo muchas cosas que contarte.', 'When do we see each other? I have so much to tell you.'),
    t('Hice galletas y me acordé de ti. Ven a probarlas. 🍪', 'I baked cookies and thought of you. Come try them. 🍪'),
    t('Nada más quería decirte que te quiero mucho. ¿Nos vemos pronto?', 'I just wanted to say I love you very much. See you soon?'),
  ];
  pz.abrazoDe.mama = [
    t('Ay, qué abrazo tan bueno. Como los de antes. 🤗', 'Oh, what a good hug. Like the old ones. 🤗'),
    t('Mmm, así, apretadito. No me sueltes todavía.', 'Mmm, like that, nice and tight. Don’t let go yet.'),
    t('Hueles a ti. Me encanta, hija. 🤍', 'You smell like you. I love it, sweetheart. 🤍'),
    t('Con un abrazo tuyo se me quita todo. 🥹', 'One hug from you and everything melts away. 🥹'),
  ];
  pz.piropoDe.mama = [
    t('¡Ay, hija! Me pusiste colorada. 😊', 'Oh, sweetheart! You made me blush. 😊'),
    t('Eso lo sacaste de mí, seguro. 😌', 'You must have gotten that from me. 😌'),
    t('Qué linda eres. Mi corazón no aguanta. 🤍', 'You’re so sweet. My heart can’t take it. 🤍'),
    t('Me lo voy a acordar todo el día. 💐', 'I’ll remember that all day long. 💐'),
  ];
  pz.temaNovia.mama = [
    tm('Margit se cayó entre las macetas ayer y se rio tan fuerte que los vecinos vinieron a ver. 😂', 'Margit fell into the flowerpots yesterday and laughed so loud the neighbors came to look. 😂',
      ['Qué lindo que se rían juntas.', 'It’s so lovely that you laugh together.'], ['¿Y las macetas? ¿Sobrevivieron? 😂', 'And the pots? Did they survive? 😂'], ['Qué bien que ella no se asusta con nada.', 'It’s great that nothing scares her.']),
    tm('Margit me regaló una rosa que ella misma cultivó. Dice que se llama como yo. 🌹', 'Margit gave me a rose she grew herself. She says it’s named after me. 🌹',
      ['Mamá, qué detalle tan bonito. 🤍', 'Mom, what a lovely gesture. 🤍'], ['Una rosa famosa, qué orgullo. 😂', 'A famous rose, how proud. 😂'], ['Se nota que te quiere mucho.', 'You can tell she loves you a lot.']),
    tm('Margit quiere que vengas a ver su jardín. Dice que ya tiene girasoles altísimos. 🌻', 'Margit wants you to come see her garden. She says the sunflowers are sky-high now. 🌻',
      ['Claro que voy, me encantan los girasoles.', 'Of course I’ll come, I love sunflowers.'], ['¿Altísimos como Margit o como yo? 😂', 'Tall like Margit or tall like me? 😂'], ['Con gusto, suena tranquilo.', 'Gladly, it sounds peaceful.']),
  ];

  /* ---------- Ilona ---------- */
  pz.reaccionDe.mentora = {
    gusta: [
      t('Qué bien lo expresas, querida. Me alegra oírte así.', 'You put that so well, dear. I’m glad to hear you like this.'),
      t('Exacto. Esa es la calma que te quería ver. 🤍', 'Exactly. That’s the calm I wanted to see in you. 🤍'),
      t('Me conmueves, querida. Con palabras sencillas.', 'You move me, dear. With simple words.'),
      t('Eso es sabiduría, aunque no lo creas.', 'That is wisdom, even if you don’t believe it.'),
      t('Qué gusto platicar así contigo. 🌿', 'What a pleasure to talk like this with you. 🌿'),
      t('Guardaré esa frase en mi libreta.', 'I’ll keep that sentence in my notebook.'),
      t('Me recuerdas a mí cuando era joven. En lo bueno.', 'You remind me of myself when I was young. The good parts.'),
      t('Qué bonito. Se siente como un té caliente.', 'How lovely. It feels like a warm tea.'),
    ],
    otra: [
      t('Ja, qué simpática. Me dibujaste una sonrisa.', 'Ha, how charming. You drew a smile on my face.'),
      t('Tienes un modo único de ver las cosas, querida.', 'You have a unique way of seeing things, dear.'),
      t('Interesante. Cada día me sorprendes más.', 'Interesting. You surprise me more each day.'),
      t('Me gusta tu honestidad. Nunca la pierdas.', 'I like your honesty. Never lose it.'),
      t('Qué rico platicar contigo, siempre aprendo algo. 🤍', 'It’s lovely talking with you, I always learn something. 🤍'),
      t('Ay, querida, qué ocurrencias. 😌', 'Oh, dear, what clever ideas. 😌'),
      t('Anotado. Lo pensaré con un té esta noche.', 'Noted. I’ll think about it over tea tonight.'),
      t('Qué bien. Sigue así, con calma.', 'Wonderful. Keep going, calmly.'),
    ],
  };
  pz.despuesDe.mentora = [
    t('Qué tarde tan agradable, querida. Gracias por tu compañía. 🤍', 'What a pleasant afternoon, dear. Thank you for your company. 🤍'),
    t('Llegué a casa y sigo sonriendo. Eso dice mucho.', 'I got home and I’m still smiling. That says a lot.'),
    t('Hoy te vi más segura. Estoy muy contenta por ti. ✨', 'Today I saw you more confident. I’m so happy for you. ✨'),
    t('Solveig te manda saludos. Dice que tienes buena luz. 📷', 'Solveig sends her regards. She says you have good light. 📷'),
    t('Descansa, querida. Mañana será otro día bonito. 🌙', 'Rest, dear. Tomorrow will be another lovely day. 🌙'),
    t('Gracias por salir conmigo. Me hace bien verte.', 'Thank you for going out with me. Seeing you does me good.'),
  ];
  pz.extranoDe.mentora = [
    t('Querida, hace días que no platicamos. ¿Cómo estás? 🤍', 'Dear, we haven’t talked in days. How are you? 🤍'),
    t('Te extraño un poco. ¿Tomamos un té pronto?', 'I miss you a little. Shall we have tea soon?'),
    t('Acabo de ver algo bonito y pensé en ti. ¿Nos vemos?', 'I just saw something lovely and thought of you. Shall we meet?'),
    t('Mi libreta tiene páginas vacías para tus ideas. Ven cuando quieras. 📓', 'My notebook has empty pages for your ideas. Come whenever you like. 📓'),
    t('Salgamos esta semana, querida. Me haría muy bien.', 'Let’s go out this week, dear. It would do me good.'),
    t('Aquí estoy si quieres platicar. Sin prisa. 🌿', 'I’m here if you want to talk. No rush. 🌿'),
  ];
  pz.abrazoDe.mentora = [
    t('Qué abrazo tan cálido, querida. Gracias. 🤍', 'What a warm hug, dear. Thank you. 🤍'),
    t('Hacía falta uno así. Me da paz.', 'I needed one like that. It brings me peace.'),
    t('Mmm. Así, con calma. Sin prisa alguna.', 'Mmm. Like this, calmly. No hurry at all.'),
    t('Tienes un abrazo que consuela. Qué don. 🌿', 'You have a hug that comforts. What a gift. 🌿'),
  ];
  pz.piropoDe.mentora = [
    t('Vaya, querida. Me sonrojaste un poquito. 😊', 'Well, dear. You made me blush a little. 😊'),
    t('Qué gentil eres. Lo acepto con gusto.', 'How kind of you. I accept it gladly.'),
    t('Se lo contaré a Solveig. Se va a reír. 🤍', 'I’ll tell Solveig. She’ll laugh. 🤍'),
    t('A mi edad, un detalle así vale muchísimo. ✨', 'At my age, a kindness like that means so much. ✨'),
  ];
  pz.temaDe.mentora.telefono.push(
    tm('Hoy el cielo estaba de un azul que no veía hace meses. ¿Lo viste?', 'Today the sky was a blue I hadn’t seen in months. Did you see it?',
      ['Lo vi y pensé en ti. 🤍', 'I saw it and thought of you. 🤍'], ['Yo estaba mirando mi pantalla, pero te creo. 😂', 'I was looking at my screen, but I believe you. 😂'], ['Mañana lo miro con calma.', 'Tomorrow I’ll look at it calmly.']));
  pz.temaNovia.mentora = [
    tm('Solveig me tomó una foto sin avisar y salí riéndome. Es mi favorita. 📷', 'Solveig took a photo of me without warning and I came out laughing. It’s my favorite. 📷',
      ['Qué bonito que te vea así.', 'It’s lovely that she sees you like that.'], ['¿Y saliste bien peinada o…? 😂', 'And did you come out well styled or…? 😂'], ['Las mejores fotos son las que no se planean.', 'The best photos are the ones you don’t plan.']),
    tm('Solveig se levantó antes del amanecer para fotografiar la neblina. Volvió feliz.', 'Solveig got up before dawn to photograph the mist. She came back so happy.',
      ['Qué dulce, ella ve belleza en todo.', 'How sweet, she sees beauty in everything.'], ['Yo me levanto con la luz del foco y ya. 😂', 'I just get up under the lamp and that’s it. 😂'], ['Suena como una mañana hermosa.', 'Sounds like a gorgeous morning.']),
    tm('Solveig dice que quiere retratarte algún día. Dice que tienes una luz especial. ✨', 'Solveig says she’d love to photograph you one day. She says you have a special glow. ✨',
      ['Me encantaría, qué honor. 🤍', 'I’d love that, what an honor. 🤍'], ['Me voy a poner mi mejor cara de modelo. 😎', 'I’ll put on my best model face. 😎'], ['Con gusto, cuando ella quiera.', 'Gladly, whenever she likes.']),
  ];

  /* ---------- las novias: Margit, Solveig, Elke y Maren ---------- */
  pz.saludoDe.margit = [
    t('¡Hola, hola! Ya me dijo tu mamá que venías. ¡Qué gusto! 😄', 'Hello, hello! Your mom said you were coming. So happy to see you! 😄'),
    t('¡Mira quién llegó! Ven, huele estas flores. 🌻', 'Look who’s here! Come smell these flowers. 🌻'),
    t('Jajaja, ¡llegaste! Pasa, pasa. 🌿', 'Hahaha, you made it! Come in, come in. 🌿'),
  ];
  pz.abrazoDe.margit = [
    t('¡Abrazo de jardinera! Con tierra y todo. Jajaja. 🤗', 'A gardener’s hug! Dirt and all. Hahaha. 🤗'),
    t('Uy, qué fuerte abrazas. ¡Me encanta! 😄', 'Wow, what a strong hug. I love it! 😄'),
  ];
  pz.piropoDe.margit = [
    t('¡Ja! Me hiciste reír y sonrojar a la vez. 😊', 'Ha! You made me laugh and blush at once. 😊'),
    t('Con eso que dices me crece el jardín entero. 🌷', 'With what you just said my whole garden grows. 🌷'),
  ];
  pz.saludoDe.solveig = [
    t('Hola, qué gusto verte. Ven, la luz está hermosa hoy. 📷', 'Hi, so good to see you. Come, the light is gorgeous today. 📷'),
    t('Qué bien que llegaste. Ilona habla mucho de ti. 🤍', 'I’m glad you came. Ilona talks about you a lot. 🤍'),
    t('Hola, hola. Siéntate, ¿quieres té? 🫖', 'Hello, hello. Sit down, would you like some tea? 🫖'),
  ];
  pz.abrazoDe.solveig = [
    t('Qué abrazo tan lindo. Me quedo con él. 🤍', 'What a lovely hug. I’m keeping it. 🤍'),
    t('Mmm, gracias. Eso fue muy suave y bonito.', 'Mmm, thank you. That was so soft and sweet.'),
  ];
  pz.piropoDe.solveig = [
    t('Gracias, qué dulce eres. Me quedé sin palabras. 😊', 'Thank you, you’re so sweet. I’m lost for words. 😊'),
    t('Eso se siente como el atardecer. Gracias. 🌅', 'That feels like a sunset. Thank you. 🌅'),
  ];
  pz.saludoDe.elke = [
    t('Hola. Qué bueno verte. Estaba practicando una melodía. 🎻', 'Hi. Good to see you. I was practicing a melody. 🎻'),
    t('Hola, llegas justo cuando terminé una pieza. 🎶', 'Hello, you arrive just as I finished a piece. 🎶'),
    t('Hola. Me alegra que vinieras. Siéntate, escucha un poco.', 'Hi. I’m glad you came. Sit down, listen for a bit.'),
  ];
  pz.abrazoDe.elke = [
    t('Oh. Gracias. Un abrazo tranquilo, justo lo que necesitaba. 🤍', 'Oh. Thank you. A calm hug, just what I needed. 🤍'),
    t('Me gusta cómo suena un abrazo: a nada. Puro silencio bonito.', 'I like how a hug sounds: like nothing. Just lovely silence.'),
  ];
  pz.piropoDe.elke = [
    t('Gracias. Me lo guardo como una nota favorita. 🎵', 'Thank you. I’ll keep it like a favorite note. 🎵'),
    t('Qué amable. Se me aceleró el compás. 😊', 'How kind. My tempo just sped up. 😊'),
  ];
  pz.saludoDe.maren = [
    t('¡Hola, hola! Pasa, acabo de sacar pan del horno. 🍞', 'Hi, hi! Come in, I just took bread out of the oven. 🍞'),
    t('¡Qué lindo verte! Huele rico, ¿verdad? 🥖', 'So lovely to see you! It smells good, right? 🥖'),
    t('Hola, mi cielo. Ven, siéntate, te corto un pedacito. 🤍', 'Hello, sweet one. Come, sit down, I’ll cut you a little piece. 🤍'),
  ];
  pz.abrazoDe.maren = [
    t('Ay, qué abrazo tan calientito. Como pan recién hecho. 🤗', 'Aww, what a warm hug. Like fresh bread. 🤗'),
    t('Me encantó. Me dejó el corazón esponjadito. 🥐', 'I loved it. It left my heart all fluffy. 🥐'),
  ];
  pz.piropoDe.maren = [
    t('¡Ay! Me puse roja como el horno. 😊', 'Aww! I turned as red as the oven. 😊'),
    t('Qué dulce eres. Me derrito como mantequilla. 🧈', 'You’re so sweet. I’m melting like butter. 🧈'),
  ];

  /* ---------- compartidos: coqueta y piropos que dice la jugadora ---------- */
  pz.coqueta = [
    t('Me encanta platicar contigo. 😳', 'I love talking with you. 😳'),
    t('Hoy te ves especialmente bonita.', 'You look especially pretty today.'),
    t('Contigo el tiempo se me pasa volando.', 'Time flies when I’m with you.'),
    t('Me gusta cómo me haces sentir.', 'I like how you make me feel.'),
    t('Creo que me sonrojé un poquito. 😊', 'I think I blushed a little. 😊'),
    t('Tu sonrisa me pone nerviosa… en lo bueno.', 'Your smile makes me nervous… in a good way.'),
    t('Sigue hablando, que me gusta escucharte.', 'Keep talking, I like listening to you.'),
    t('Me alegras el día cada vez que te veo.', 'You brighten my day every time I see you.'),
    t('Me da pena decirlo, pero me encantas. 🙈', 'I’m shy to say it, but I really like you. 🙈'),
    t('Estoy muy a gusto aquí, contigo.', 'I’m so comfortable here, with you.'),
    t('Tienes algo que me hace sonreír sola.', 'There’s something about you that makes me smile on my own.'),
    t('Quédate otro ratito, ¿sí? 🤍', 'Stay a little longer, okay? 🤍'),
  ];
  pz.piropo = {
    look: [
      t('Ese look te queda hermoso.', 'That look suits you so well.'),
      t('Me encanta cómo te ves hoy. ✨', 'I love how you look today. ✨'),
      t('Siempre te ves tan linda, hasta sin intentarlo.', 'You always look so pretty, even without trying.'),
    ],
    risa: [
      t('Tu risa es mi sonido favorito.', 'Your laugh is my favorite sound.'),
      t('Cuando te ríes, se me contagia todo.', 'When you laugh, I catch it all.'),
      t('Tienes una risa que alegra cualquier lugar. 😊', 'You have a laugh that brightens any place. 😊'),
    ],
    forma: [
      t('Eres una persona muy especial, ¿lo sabías?', 'You’re such a special person, did you know?'),
      t('Me encanta tu forma de ser, tan cálida. 🤍', 'I love your way of being, so warm. 🤍'),
      t('Haces que todo se sienta más bonito.', 'You make everything feel lovelier.'),
    ],
  };

  /* ---------- parte 6: en casa de la jugadora (temas compartidos) y más temas de mamá ---------- */
  pz.tema = pz.tema || {};
  pz.tema.casa = [
    tm('¡Qué linda tu casa! Se siente muy tú.', 'Your place is so lovely! It feels so you.',
      ['Gracias, la fui armando con cariño.', 'Thanks, I put it together with love.'], ['Es un caos organizado. Más o menos. 😄', 'It’s organized chaos. Sort of. 😄'], ['Me alegra que te guste. Ponte cómoda.', 'I’m glad you like it. Make yourself comfortable.']),
    tm('¿Me enseñas tu cocina? Quiero ver dónde haces la magia.', 'Will you show me your kitchen? I want to see where the magic happens.',
      ['Ven, te preparo algo calientito. 🍲', 'Come, I’ll make you something warm. 🍲'], ['La magia es abrir el refri y esperar un milagro. 😂', 'The magic is opening the fridge and hoping for a miracle. 😂'], ['Claro, es por aquí.', 'Of course, it’s this way.']),
    tm('Tu sillón está suavecito. Me podría quedar horas aquí.', 'Your couch is so soft. I could stay here for hours.',
      ['Quédate el rato que quieras. 🤍', 'Stay as long as you like. 🤍'], ['Cuidado, que ese sillón se traga a la gente. 😂', 'Careful, that couch swallows people. 😂'], ['Es mi lugar favorito de la casa.', 'It’s my favorite spot in the house.']),
    tm('¿Ponemos una peli? Yo me encargo de las palomitas.', 'Shall we put on a movie? I’ll take care of the popcorn.',
      ['Sí, y nos tapamos con la cobija. 🍿', 'Yes, and we cover up with the blanket. 🍿'], ['Escojo yo, pero sin llorar al final. 😂', 'I pick, but no crying at the end. 😂'], ['Buen plan. Apago la luz grande.', 'Good plan. I’ll turn off the big light.']),
    tm('Tus plantas se ven felices. ¿Cuál es su secreto?', 'Your plants look happy. What’s their secret?',
      ['Platicarles y darles mucha luz. 🌿', 'Talking to them and lots of light. 🌿'], ['Miedo. Saben que si no crecen, se acabó. 😂', 'Fear. They know if they don’t grow, that’s it. 😂'], ['Les toco la tierra cada mañana.', 'I check their soil every morning.']),
    tm('Me encantan tus cuadritos de la pared. ¿Dónde los conseguiste?', 'I love the little pictures on your wall. Where did you find them?',
      ['Cada uno me recuerda algo bonito.', 'Each one reminds me of something lovely.'], ['Uno lo pinté yo. Adivina cuál. 😂', 'I painted one myself. Guess which. 😂'], ['Poco a poco, en paseos y mercados.', 'Little by little, on walks and at markets.']),
    tm('Aquí se siente tanta paz. Se me quita todo el cansancio.', 'It feels so peaceful here. All my tiredness melts away.',
      ['Qué bonito que te sientas así aquí.', 'I’m so glad you feel that way here.'], ['Es el efecto de las pantuflas. 😄', 'It’s the slipper effect. 😄'], ['Esa es la idea de mi casa: descansar.', 'That’s the idea of my home: resting.']),
    tm('Qué rico huele. ¿Es el té o la vela?', 'It smells so good. Is it the tea or the candle?',
      ['Las dos. Te sirvo una taza. 🍵', 'Both. I’ll pour you a cup. 🍵'], ['Es mi perfume de «recién limpié». Dura poco. 😂', 'It’s my “just cleaned” scent. Doesn’t last long. 😂'], ['Es la vela de vainilla. Me relaja.', 'It’s the vanilla candle. It relaxes me.']),
  ];

  const mm = pz.temaDe.mama;
  mm.cafe.push(
    tm('Dicen que el café con canela da suerte. Pidamos uno para ti.', 'They say coffee with cinnamon brings luck. Let’s order one for you.',
      ['Contigo ya tengo toda la suerte, mamá.', 'With you I already have all the luck, Mom.'], ['Que sean dos, la suerte es doble. 😄', 'Make it two, luck comes in doubles. 😄'], ['Sí, me encanta con canela.', 'Yes, I love it with cinnamon.']),
    tm('Mueves las manos al hablar igualito que yo. Me da risa.', 'You move your hands when you talk just like me. It makes me laugh.',
      ['Qué bonito parecerme a ti. 🤍', 'It’s sweet to be like you. 🤍'], ['Es herencia. Y la receta secreta también. 😂', 'It’s inherited. So is the secret recipe. 😂'], ['No me había fijado. Qué lindo.', 'I hadn’t noticed. How sweet.']),
    tm('¿Tienes planes este fin de semana? Ven a comer a la casa.', 'Do you have plans this weekend? Come have lunch at the house.',
      ['Claro que sí, mamá. Llevo el postre.', 'Of course, Mom. I’ll bring dessert.'], ['Si hay arroz, ya llegué. 😂', 'If there’s rice, I’m already there. 😂'], ['Me encantaría, gracias.', 'I’d love to, thank you.']),
    tm('Mira esa mesa, qué ambiente tan bonito. Da gusto ver gente contenta.', 'Look at that table, such a nice mood. It’s a joy to see happy people.',
      ['Y aquí estamos nosotras, contentas también.', 'And here we are, happy too.'], ['Nosotras somos las que más ríen. 😂', 'We’re the ones laughing the most. 😂'], ['Sí, es un lugar muy alegre.', 'Yes, it’s a very cheerful place.']));
  mm.parque.push(
    tm('Hoy amanecí con ganas de caminar. Qué bueno que viniste conmigo.', 'I woke up wanting to walk today. I’m so glad you came with me.',
      ['Siempre quiero caminar contigo.', 'I always want to walk with you.'], ['Yo vine por la banca, no por la caminata. 😂', 'I came for the bench, not the walk. 😂'], ['Qué bonito día para salir.', 'What a nice day to go out.']),
    tm('Mira a ese niño con su globo. Tú querías uno de cada color.', 'Look at that little boy with his balloon. You wanted one of every color.',
      ['Y tú siempre me hacías caso. 🎈', 'And you always gave in. 🎈'], ['Aún quiero. No me juzgues. 😄', 'I still want them. Don’t judge. 😄'], ['Qué recuerdo tan lindo.', 'What a lovely memory.']),
    tm('Traje pan para los patos. Bueno, la mitad. La otra es para mí, jeje.', 'I brought bread for the ducks. Well, half. The other half is for me, hehe.',
      ['Te ayudo con la mitad de los patos. 🦆', 'I’ll help with the ducks’ half. 🦆'], ['Los patos y yo vamos a pelear por la tuya. 😂', 'The ducks and I will fight over yours. 😂'], ['Qué ocurrente, mamá.', 'How clever, Mom.']),
    tm('Esta banca tiene sombrita. Siéntate y platícame de tus cosas.', 'This bench has a bit of shade. Sit down and tell me about your things.',
      ['Tengo mucho que contarte, mamá. 🤍', 'I have so much to tell you, Mom. 🤍'], ['¿Todas? Trae té, va a ser larga. 😂', 'All of it? Bring tea, it’ll be a long one. 😂'], ['Con gusto. Estoy bien, de verdad.', 'Gladly. I’m doing well, really.']));
  mm.probador.push(
    tm('¿Y este vestido de flores? Me recuerda al que usaba tu abuela en primavera.', 'And this flowered dress? It reminds me of the one your grandma wore in spring.',
      ['Me lo pruebo por ella. 🌸', 'I’ll try it on for her. 🌸'], ['Con él parezco jardín andante. 😂', 'In it I look like a walking garden. 😂'], ['Qué bonito recuerdo.', 'What a lovely memory.']),
    tm('Pruébatelo, yo te espero sentadita. Sin prisa, hija.', 'Try it on, I’ll wait right here sitting. No rush, sweetheart.',
      ['Gracias, mamá. Ya salgo.', 'Thanks, Mom. Coming right out.'], ['Si me tardo, mándame un té. 😄', 'If I take long, send me a tea. 😄'], ['Voy con calma, entonces.', 'I’ll take my time, then.']),
    tm('Los zapatos cómodos son lo más importante. Te lo digo por experiencia.', 'Comfortable shoes are the most important thing. I’m telling you from experience.',
      ['Escucho a la experta. 🤍', 'I’m listening to the expert. 🤍'], ['Mis zapatos y yo ya somos amigos del sillón. 😂', 'My shoes and I are already couch friends. 😂'], ['Tienes razón, mamá.', 'You’re right, Mom.']),
    tm('Déjame acomodarte el cuello de la blusa. Se te volteó tantito.', 'Let me fix your collar. It flipped over a little.',
      ['Gracias, mamá. Siempre me cuidas.', 'Thanks, Mom. You always look after me.'], ['Sigo tan chiquita para ti. 😂', 'I’m still so little to you. 😂'], ['Listo, ya quedó bien.', 'There, it looks right now.']));
  mm.salon.push(
    tm('Dicen que un corte nuevo cambia el ánimo. ¿Tú qué opinas?', 'They say a new haircut changes your mood. What do you think?',
      ['Contigo, cualquier peinado se ve bonito.', 'Any hairstyle looks lovely on you.'], ['Entonces me corto el flequillo y ya soy otra. 😄', 'Then I cut bangs and I’m a new person. 😄'], ['Puede ser. A veces hace falta un cambio.', 'Maybe. Sometimes a change is good.']),
    tm('De niña me pedías trenzas todas las mañanas. Me encantaba hacerlas.', 'As a little girl you asked for braids every morning. I loved making them.',
      ['Eran las mejores trenzas del mundo.', 'They were the best braids in the world.'], ['Y me las deshacía a los diez minutos. 😂', 'And I undid them within ten minutes. 😂'], ['Qué bonito recuerdo, mamá.', 'What a lovely memory, Mom.']),
    tm('Esa revista tiene peinados hermosos. Mira este, ¿te gusta?', 'That magazine has gorgeous hairstyles. Look at this one, do you like it?',
      ['Sí, te quedaría hermoso. 🤍', 'Yes, it would look gorgeous on you. 🤍'], ['Yo me lo pido igualito. Ya veremos cómo me queda. 😂', 'I’ll ask for the same. We’ll see how it turns out. 😂'], ['Está muy lindo, sí.', 'It’s very nice, yes.']),
    tm('Me da un poquito de pena arreglarme tanto a mi edad. ¿Se me ve bien?', 'I feel a bit shy getting so dolled up at my age. Do I look okay?',
      ['Te ves hermosa, mamá. De verdad.', 'You look beautiful, Mom. Really.'], ['Pareces mi hermana mayor. La mayor mayor. 😂', 'You look like my big sister. The very big sister. 😂'], ['Te ves muy bien, tranquila.', 'You look great, relax.']));
  mm.telefono.push(
    tm('Hoy vi un atardecer hermoso desde el balcón y pensé en ti.', 'Today I saw a lovely sunset from the balcony and thought of you.',
      ['Mándame una foto, mamá. 🌅', 'Send me a photo, Mom. 🌅'], ['Yo vi la pantalla de mi cel. Casi igual. 😂', 'I saw my phone screen. Almost the same. 😂'], ['Qué bonito. Me alegra que lo disfrutaras.', 'How nice. I’m glad you enjoyed it.']),
    tm('Tu tío contó el mismo chiste otra vez. Nos reímos igual. 😂', 'Your uncle told the same joke again. We laughed anyway. 😂',
      ['Quiero estar ahí para reírme contigo.', 'I want to be there laughing with you.'], ['Ya me sé el final. Se lo digo en su cara. 😄', 'I know the ending. I’ll tell him to his face. 😄'], ['Qué bien. Dale un abrazo de mi parte.', 'Nice. Give him a hug from me.']),
    tm('Regué las plantas y les hablé de ti. Dicen que te extrañan.', 'I watered the plants and told them about you. They say they miss you.',
      ['Yo también las extraño, y a ti. 🌿', 'I miss them too, and you. 🌿'], ['Diles que pronto voy, con galletas. 😂', 'Tell them I’m coming soon, with cookies. 😂'], ['Salúdalas de mi parte.', 'Say hi to them for me.']),
    tm('¿Ya cenaste? Mira que se te pasa la hora cuando te emocionas.', 'Have you had dinner? You lose track of time when you get excited.',
      ['Voy a cenar ahorita, mamá. Te lo prometo.', 'I’m about to eat, Mom. I promise.'], ['Cené galletas. ¿Verdad que valen? 😂', 'I had cookies for dinner. They’re a meal, right? 😂'], ['Sí, ya casi. Gracias por acordarte.', 'Yes, almost. Thanks for remembering.']));
  mm.casa.push(
    tm('Esta sala es muy tú. ¿Me enseñas qué libros tienes?', 'This living room is so you. Will you show me what books you have?',
      ['Claro, te presto el que quieras. 📚', 'Of course, I’ll lend you any you like. 📚'], ['Casi todos son de adorno. Shhh. 😂', 'Most are for decoration. Shhh. 😂'], ['Mira, esos son mis favoritos.', 'Look, those are my favorites.']),
    tm('Te traje una maceta de albahaca. Alegra la cocina.', 'I brought you a basil plant. It brightens up the kitchen.',
      ['Qué lindo detalle, mamá. 🌿', 'What a lovely gesture, Mom. 🌿'], ['La voy a cuidar. Creo. Ayúdame. 😂', 'I’ll take care of it. I think. Help me. 😂'], ['La pongo en la ventana. Gracias.', 'I’ll put it by the window. Thank you.']),
    tm('Ven, te ayudo a doblar la ropa. Platicando se hace más rápido.', 'Come, let me help you fold the laundry. It goes faster while we chat.',
      ['Contigo hasta la ropa es divertida.', 'With you even laundry is fun.'], ['Doblar es mucho decir. Yo la acomodo en montañas. 😂', 'Folding is a big word. I stack it in mountains. 😂'], ['Gracias, mamá. Qué buena ayuda.', 'Thanks, Mom. That’s a great help.']),
    tm('Qué rico huele aquí. ¿Prendiste una velita?', 'It smells so good here. Did you light a little candle?',
      ['Sí, la prendí para recibirte. 🕯️', 'Yes, I lit it to welcome you. 🕯️'], ['Es de «olor a casa limpia». Funciona poco. 😂', 'It’s “clean house scent.” Barely works. 😂'], ['Sí, es de vainilla. Me relaja.', 'Yes, it’s vanilla. It relaxes me.']));
})(typeof globalThis !== 'undefined' ? globalThis : this);
