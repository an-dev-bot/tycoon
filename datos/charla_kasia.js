/* Lo que dice Kasia: sus temas por lugar, reacciones, despedidas, abrazo, piropo, coqueta (y sus citas). Directa, sincera y fashionista. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  const o = (tono, es, en, res, ren, broma) => ({ tono, es, en, responde: t(res, ren), ...(broma ? { broma } : {}) });
  const paso = (es, en, ...opciones) => ({ dice: t(es, en), opciones });
  for (const k of ['temaDe', 'reaccionDe', 'despuesDe', 'extranoDe', 'abrazoDe', 'piropoDe', 'coquetaDe', 'temaNovia', 'saludoDe']) pz[k] = pz[k] || {};
  const ID = 'kasia';

  pz.temaDe[ID] = {
    cafe: [
      tm('Mira ese cardigan de la mesa de al lado. Tela buena, color equivocado. 🧐', 'Look at that cardigan at the next table. Good fabric, wrong color. 🧐',
        ['Tú sí le habrías elegido el color perfecto.', 'You’d have picked the perfect color for it.'], ['Voy a pasarle tu opinión por escrito.', 'I’ll hand her your opinion in writing.'], ['Cada quien su gusto. Ella se ve contenta.', 'To each their own. She looks happy.']),
      tm('Pedí un latte que combina con mi abrigo. Fue a propósito.', 'I ordered a latte that matches my coat. On purpose.',
        ['Eres la única que lo planea así. Me encanta.', 'You’re the only one who plans it like that. I love it.'], ['Qué disciplina. Yo pedí lo que me quedaba cerca.', 'Such discipline. I ordered whatever was closest.'], ['Se ve muy bien junto.', 'It looks great together.']),
      tm('Siempre me siento junto a la ventana: la luz hace que todo se vea mejor.', 'I always sit by the window: the light makes everything look better.',
        ['Entonces aquí nos sentamos siempre.', 'Then this is where we always sit.'], ['¿Y yo también me veo mejor?', 'And do I look better too?'], ['Buena luz, buen café. Perfecto.', 'Good light, good coffee. Perfect.']),
      tm('Dime la verdad: ¿me queda mejor el pelo así o más largo?', 'Tell me the truth: does my hair look better like this or longer?',
        ['Así, el bob es tu estilo. Te ves hermosa.', 'Like this, the bob is your style. You look beautiful.'], ['Largo o corto, mandas tú. Pero el bob gana.', 'Long or short, you rule. But the bob wins.'], ['Así te queda muy bien, tiene personalidad.', 'It suits you like this, it has personality.']),
      tm('Estrené zapatos y ya me duelen. Por la moda, claro. 😅', 'I wore new shoes and they already hurt. For fashion, of course. 😅',
        ['Te presto mi hombro… y una silla.', 'I’ll lend you my shoulder… and a chair.'], ['El dolor es temporal, el estilo es eterno.', 'Pain is temporary, style is forever.'], ['Quítatelos un rato bajo la mesa. No digo nada.', 'Slip them off under the table. I won’t say a thing.']),
      tm('El chico de la barra dijo que mi café parecía de revista. Obvio. 😌', 'The guy at the counter said my coffee looked like a magazine photo. Obviously. 😌',
        ['Tienes razón, contigo todo luce bonito.', 'You’re right, everything looks pretty with you.'], ['Es el café más fotogénico del lugar.', 'It’s the most photogenic coffee in the place.'], ['Se ve muy bien. Y huele rico.', 'It looks great. And it smells good.']),
    ],
    parque: [
      tm('Esa señora trae un sombrero de paja increíble. Quiero uno igual.', 'That lady has an amazing straw hat. I want one just like it.',
        ['Te lo imagino con listón. Te quedaría hermoso.', 'I picture it with a ribbon. It’d look beautiful on you.'], ['¿Le pedimos el sombrero prestado, o qué?', 'Should we ask to borrow it, or what?'], ['Se ve fresquito. Buen detalle para el sol.', 'It looks airy. A good touch for the sun.']),
      tm('Hoy hay sol: día de gafas grandes. Es obligatorio.', 'It’s sunny: big sunglasses day. It’s mandatory.',
        ['Con gafas te ves como estrella de cine.', 'In sunglasses you look like a movie star.'], ['Las mías son tan grandes que parezco mosca.', 'Mine are so big I look like a fly.'], ['Buen plan. El sol está fuerte.', 'Good plan. The sun is strong.']),
      tm('Vine con tenis, pero mi alma pedía botas. Dilema de parque.', 'I wore sneakers, but my soul wanted boots. Park dilemma.',
        ['Los tenis también te quedan lindos.', 'Sneakers look cute on you too.'], ['Tu alma tiene buen gusto, pero tus pies mandan.', 'Your soul has good taste, but your feet are in charge.'], ['Tenis para caminar, botas para las fotos.', 'Sneakers for walking, boots for photos.']),
      tm('Mira esos patos. Van en fila, bien organizados. Me caen bien.', 'Look at those ducks. In a line, so organized. I like them.',
        ['Parecen un desfile de patitos.', 'They look like a parade of ducklings.'], ['Seguro tienen su pasarela en el lago.', 'They surely have their own runway on the lake.'], ['Siguen a la líder. Qué ordenados.', 'They follow the leader. So orderly.']),
      tm('Tengo el presentimiento de que hoy alguien se va a tropezar. Yo, tal vez.', 'I have a feeling someone will trip today. Maybe me.',
        ['No te preocupes, yo te agarro.', 'Don’t worry, I’ve got you.'], ['Con estilo, por favor. Cae con pose.', 'With style, please. Fall with a pose.'], ['Camina despacio y listo.', 'Walk slowly and you’ll be fine.']),
      tm('Qué bonito se ve el atardecer entre los árboles. Hoy no tengo ni una opinión de moda. Raro.', 'The sunset looks so pretty through the trees. I have zero fashion opinions today. Weird.',
        ['A veces solo mirar es suficiente.', 'Sometimes just looking is enough.'], ['¡Milagro! Kasia sin opinión.', 'A miracle! Kasia with no opinion.'], ['Disfrútalo. Yo también me callo.', 'Enjoy it. I’ll be quiet too.']),
    ],
    probador: [
      tm('Este pantalón me queda perfecto de la cintura y fatal de los tobillos. Sincera.', 'These pants fit perfectly at the waist and terribly at the ankles. Honest take.',
        ['Qué lástima. Seguro hay otro perfecto.', 'What a pity. There’s surely a perfect one out there.'], ['Úsalo con botas y nadie lo sabrá.', 'Wear them with boots and nobody will know.'], ['Prueba otro corte, quizá te favorece más.', 'Try another cut, it might suit you more.']),
      tm('Pruébate el verde. No preguntes, hazlo.', 'Try on the green one. Don’t ask, just do it.',
        ['Si tú lo dices, me lo pruebo feliz.', 'If you say so, I’ll happily try it.'], ['Sí, mi general.', 'Yes, ma’am.'], ['Está bien, a ver cómo me queda.', 'Okay, let’s see how it looks.']),
      tm('La luz del probador es la más dura del mundo. Y aun así me veo bien. 😌', 'Fitting room lighting is the harshest in the world. And I still look good. 😌',
        ['Contigo hasta la luz mala se ve bonita.', 'With you even bad lighting looks pretty.'], ['Eso es seguridad o delirio. Me gusta.', 'That’s confidence or delusion. I like it.'], ['Entonces con otra luz serás espectacular.', 'Then in better light you’ll be spectacular.']),
      tm('Mira esta chaqueta de mezclilla con parches. Es un poco mucho. Me encanta.', 'Look at this denim jacket with patches. It’s a bit much. I love it.',
        ['Un poco mucho es justo tu estilo.', 'A bit much is exactly your style.'], ['Mucho y más. Así se hace.', 'Much and more. That’s how it’s done.'], ['Tiene carácter. Pruébala.', 'It has character. Try it on.']),
      tm('Me tocó el probador con la cortina que no cierra. Moda y suspenso.', 'I got the fitting room with the curtain that won’t close. Fashion and suspense.',
        ['Yo vigilo la cortina, tranquila.', 'I’ll watch the curtain, relax.'], ['Tu desfile privado… con público.', 'Your private runway show… with an audience.'], ['Pídele otro probador a la encargada.', 'Ask the attendant for another fitting room.']),
      tm('Tengo una regla: si no puedo sentarme, abrazar o bailar con la prenda, no va.', 'I have a rule: if I can’t sit, hug or dance in it, it’s a no.',
        ['Qué buena regla. Yo bailo con casi todo.', 'Great rule. I dance in almost everything.'], ['Entonces mi pijama pasa la prueba.', 'Then my pajamas pass the test.'], ['Buena regla. La comodidad también es estilo.', 'Good rule. Comfort is style too.']),
    ],
    salon: [
      tm('Voy a cortarme solo las puntas. Me da pavor cambiar mucho mi bob.', 'I’m only trimming the ends. I’m terrified of changing my bob too much.',
        ['Tu bob siempre te queda lindo.', 'Your bob always looks lovely.'], ['Una puntita y listo. Sin dramas.', 'Just a little trim and done. No drama.'], ['Las puntas lo agradecen. Buena decisión.', 'The ends will thank you. Good call.']),
      tm('El nude es elegante, pero hoy quiero rojo cereza. 💅', 'Nude is elegant, but today I want cherry red. 💅',
        ['El rojo cereza te va a encantar.', 'You’re going to love cherry red.'], ['Rojo cereza: el color oficial de la valentía.', 'Cherry red: the official color of bravery.'], ['Me gusta. Combina con tu abrigo.', 'I like it. It goes with your coat.']),
      tm('La chica de la silla de al lado se hizo un cambio total. Valiente.', 'The girl in the next chair did a total makeover. Brave.',
        ['Seguro se siente linda.', 'I bet she feels pretty.'], ['Mañana somos nosotras. Pelo violeta.', 'Tomorrow it’s us. Purple hair.'], ['Cambiar es bonito cuando uno quiere.', 'Changing is nice when you want to.']),
      tm('Me encanta cuando te dan masaje en la cabeza al lavar el pelo. Casi me duermo.', 'I love it when they massage your head while washing your hair. I almost fell asleep.',
        ['Qué rico, te mereces ese mimo.', 'So nice, you deserve that pampering.'], ['Yo me dormí y desperté con otro peinado.', 'I dozed off and woke up with a different hairdo.'], ['Es lo mejor del salón.', 'It’s the best part of the salon.']),
      tm('Quiero un cobrizo más intenso. Mi cobre merece más cobre.', 'I want a more intense copper. My copper deserves more copper.',
        ['Va a brillar con el sol.', 'It’s going to shine in the sun.'], ['Vas a quedar como tetera de cobre. Elegante.', 'You’ll look like a copper teapot. Elegant.'], ['Un tono intenso te favorece.', 'An intense shade suits you.']),
      tm('Un peinado nuevo es como un cambio de temporada. Hay que celebrarlo.', 'A new hairdo is like a change of season. It deserves a celebration.',
        ['Vamos a celebrarlo con helado.', 'Let’s celebrate with ice cream.'], ['Y con selfie de rigor.', 'And with the obligatory selfie.'], ['Me gusta esa idea.', 'I like that idea.']),
    ],
    telefono: [
      tm('Acabo de ver un suéter amarillo mostaza y casi me desmayo de lo bonito. 🧡', 'I just saw a mustard-yellow sweater and almost fainted at how pretty it was. 🧡',
        ['Mándame foto, quiero verlo.', 'Send me a photo, I want to see it.'], ['¿Te desmayaste con estilo?', 'Did you faint with style?'], ['Qué buen color. Te quedaría genial.', 'What a great color. It’d look great on you.']),
      tm('Hice limpieza de clóset: tres bolsas de ropa para regalar. Me siento ligera.', 'I cleaned out my closet: three bags of clothes to give away. I feel light.',
        ['Qué bonito gesto. Alguien la va a querer.', 'What a lovely gesture. Someone will love them.'], ['¿Ya encontraste los calcetines con sandalias? 🧦🚫', 'Did you find the socks and sandals? 🧦🚫'], ['Se siente bien soltar cosas.', 'It feels good to let things go.']),
      tm('Vi una peli y me emocioné en la parte feliz. No me juzgues. 🎬', 'I watched a movie and got emotional at the happy part. Don’t judge me. 🎬',
        ['Nunca. Me encanta que te emociones.', 'Never. I love that you get emotional.'], ['Yo me emociono hasta con los créditos.', 'I get emotional even at the credits.'], ['Es bonito sentir así.', 'It’s nice to feel like that.']),
      tm('Estoy escogiendo outfit para el fin de semana y tengo 12 opciones. Ayúdame.', 'I’m picking an outfit for the weekend and I have 12 options. Help me.',
        ['Mándame las 12, una por una.', 'Send me all 12, one by one.'], ['Elige la que te dé más ganas de bailar.', 'Pick the one that makes you want to dance most.'], ['Cierra los ojos y escoge la primera que veas.', 'Close your eyes and pick the first one you see.']),
      tm('Hoy me dijeron que soy muy directa. Les contesté: gracias. 😌', 'Today someone told me I’m very direct. I answered: thank you. 😌',
        ['Es una de las cosas que me encantan de ti.', 'It’s one of the things I love about you.'], ['Directa y con estilo, qué combinación.', 'Direct and stylish, what a combo.'], ['Es mejor saber lo que piensas.', 'It’s better to know what you think.']),
      tm('Voy a hacer pasta con mucha albahaca. Mi cocina ya huele a verano. 🌿', 'I’m making pasta with lots of basil. My kitchen already smells like summer. 🌿',
        ['Guárdame un plato.', 'Save me a plate.'], ['Huele rico, pero ¿combina con tu outfit?', 'Smells great, but does it match your outfit?'], ['Qué rico. Disfrútala.', 'Sounds delicious. Enjoy it.']),
    ],
  };

  /* cuando le contestas en su tono favorito (chistosa) y cuando no */
  pz.reaccionDe[ID] = {
    gusta: [
      t('¡Jajaja! Esa estuvo buena. Me la anoto.', 'Hahaha! That was good. I’m writing that down.'),
      t('Me hiciste reír en serio. 😂', 'You really made me laugh. 😂'),
      t('Contigo no hay que fingir la risa. Qué rico.', 'With you I never have to fake a laugh. So nice.'),
      t('Eres igual de rápida que yo. Me gusta.', 'You’re as quick as I am. I like it.'),
      t('Esa respuesta merece aplauso. 👏', 'That answer deserves applause. 👏'),
      t('Ya me dolió la panza de la risa. Gracias.', 'My tummy hurts from laughing. Thanks.'),
      t('Con humor así, no necesitas accesorios.', 'With humor like that, you don’t need accessories.'),
      t('Anótalo: hoy ganaste el mejor comentario del día.', 'Mark it down: you won best comment of the day.'),
    ],
    otra: [
      t('Qué linda respuesta. Te lo agradezco.', 'What a lovely answer. Thank you.'),
      t('Eso no me lo esperaba. Me gustó.', 'I didn’t see that coming. I liked it.'),
      t('Qué bonito lo dices. Me cae muy bien tu forma de ser.', 'You say it so nicely. I really like how you are.'),
      t('Gracias por decírmelo así. De verdad.', 'Thanks for telling me like that. Really.'),
      t('Siempre sabes qué contestar. Me encanta.', 'You always know what to say. I love it.'),
      t('Eso me dejó pensando, pero en el buen sentido.', 'That got me thinking, in a good way.'),
      t('Me caes bien, ¿lo sabías?', 'I like you, did you know?'),
      t('Tomo nota, y con cariño. 💅', 'Noted, and with affection. 💅'),
    ],
  };

  pz.despuesDe[ID] = [
    t('Hoy estuvo genial. Ya tengo ganas del próximo día de looks. 💅', 'Today was great. I’m already looking forward to our next look day. 💅'),
    t('Gracias por el día. Fue de esos que se quedan guardados.', 'Thanks for today. It was one of those days you keep.'),
    t('Llegué a casa y sigo sonriendo. Ni yo me lo creo.', 'I got home and I’m still smiling. I can’t believe it either.'),
    t('Qué bonita tarde. Hasta mi abrigo está feliz. 🧥', 'What a lovely afternoon. Even my coat is happy. 🧥'),
    t('Fue un día de diez. Y te lo digo yo, que soy dura.', 'It was a ten out of ten day. And I’m telling you, tough critic that I am.'),
    t('Buenas noches. Hoy me reí mucho. Eso es raro en mí. 😌', 'Good night. I laughed so much today. That’s rare for me. 😌'),
  ];

  pz.extranoDe[ID] = [
    t('Oye, desaparecida. Ya extraño opinar de tus looks. ¿Salimos?', 'Hey, stranger. I miss giving my opinion on your outfits. Want to hang out?'),
    t('Te extraño. Hasta mi clóset pregunta por ti.', 'I miss you. Even my closet asks about you.'),
    t('Llevo días sin verte y tengo mil cosas que contarte. ¿Nos vemos?', 'It’s been days and I have a thousand things to tell you. Can we meet?'),
    t('Hoy vi un abrigo que era para ti. Me dieron ganas de verte. 🧥', 'Today I saw a coat that was made for you. It made me want to see you. 🧥'),
    t('Te extraño, ¿eh? Dime cuándo y yo llevo las ideas.', 'I miss you, okay? Tell me when and I’ll bring the ideas.'),
    t('Mucho tiempo sin vernos. ¿Te armo un look nuevo? 💅', 'It’s been too long. Want me to put together a new look for you? 💅'),
  ];

  pz.abrazoDe[ID] = [
    t('Ay… avisa. Ya me despeinaste. Pero no me sueltes. 🤍', 'Oh… warn me. You messed up my hair. But don’t let go. 🤍'),
    t('Un abrazo así vale más que mil opiniones de moda.', 'A hug like this is worth more than a thousand fashion opinions.'),
    t('Mmm, qué abrazo tan bueno. Dame uno más.', 'Mmm, what a good hug. Give me one more.'),
    t('Me quedé rígida de la sorpresa, pero me encanta. 🥹', 'I went stiff from surprise, but I love it. 🥹'),
  ];

  pz.piropoDe[ID] = [
    t('Qué linda. Casi nunca me quedo sin palabras. Hoy sí.', 'How sweet. I’m almost never speechless. Today I am.'),
    t('Gracias. Lo dices en serio y se nota. Me encanta.', 'Thank you. You mean it and it shows. I love that.'),
    t('Anda, ahora sí me sonrojé. 😳', 'Come on, now I’m really blushing. 😳'),
    t('Te lo agradezco. De ti suena mejor que de nadie.', 'Thank you. It sounds better coming from you than from anyone.'),
  ];

  pz.coquetaDe[ID] = [
    t('¿Me estás coqueteando? 😳 Qué atrevida.', 'Are you flirting with me? 😳 How bold.'),
    t('Oye… eso me sonrojó. Y yo no me sonrojo. 🙈', 'Hey… that made me blush. And I don’t blush. 🙈'),
    t('Ay, no. Me dio calor en las mejillas. ¿Se nota?', 'Oh no. My cheeks got warm. Is it obvious?'),
    t('Me dejaste sin respuesta. Eso no pasa. 😳', 'You left me with no answer. That never happens. 😳'),
    t('Uy. Esa fue directa. Me gusta cuando eres directa.', 'Whoa. That was direct. I like it when you’re direct.'),
    t('Qué lindura. Me dejaste sin un solo chiste, ¿eh? 😊', 'How sweet. You left me without a single joke, huh? 😊'),
  ];

  /* ella todavía está con Maren: solo aquí habla de su novia */
  pz.temaNovia[ID] = [
    tm('Maren hizo pan de masa madre y toda la casa olió a gloria. Qué suerte tengo. 🍞', 'Maren baked sourdough and the whole house smelled amazing. I’m so lucky. 🍞',
      ['Qué ternura, Maren. Guárdame una rebanada.', 'Aww, Maren. Save me a slice.'], ['Dile a Maren que me adopte por el pan.', 'Tell Maren to adopt me for the bread.'], ['Suena a un domingo hermoso.', 'Sounds like a lovely Sunday.']),
    tm('Le dije a Maren que su delantal no combinaba con su blusa. Se rio y dijo que le daba igual. La adoro.', 'I told Maren her apron didn’t match her blouse. She laughed and said she didn’t care. I adore her.',
      ['Qué dulce Maren, así se quiere.', 'Sweet Maren, that’s how you love.'], ['Ahí Maren te ganó, con calma y todo.', 'Maren got you there, calm and all.'], ['Maren sabe lo que importa.', 'Maren knows what matters.']),
    tm('Maren me dejó una notita con una galleta en la bolsa. Qué detalle, ¿no? 💕', 'Maren left me a little note with a cookie in my bag. Such a sweet gesture, right? 💕',
      ['Es una ternura. Se nota que te quiere.', 'It’s so sweet. You can tell Maren loves you.'], ['Maren te cuida por el estómago.', 'Maren takes care of you through your stomach.'], ['Qué bonito detalle de Maren.', 'What a lovely gesture from Maren.']),
  ];

  /* ---------- sus citas: ahora también se puede enamorar ---------- */
  Object.assign(PL.escritas, {
    'kasia.cita': { pasos: [
      paso('Bueno… esto es una cita, ¿no? Me probé tres looks antes de este. Tres. 👗', 'Okay… this is a date, right? I tried on three outfits before this one. Three. 👗',
        o('dulce', 'Sí, es una cita. Y elegiste el mejor.', 'Yes, it’s a date. And you picked the best one.', 'Qué lindo. Me quedo con ese comentario.', 'Aww. I’m keeping that one.'),
        o('chistosa', '¿Tres? Me siento el evento del año.', 'Three? I feel like the event of the year.', 'Lo eres. No lo voy a repetir.', 'You are. I won’t say it twice.'),
        o('tranquila', 'Sí, es una cita. Estoy contenta de estar aquí.', 'Yes, it’s a date. I’m happy to be here.', 'Yo también. Ya me siento más tranquila.', 'Me too. I already feel calmer.')),
      paso('Te voy a ser sincera: estoy nerviosa. Soy directa con todos, pero contigo me tiembla la voz.', 'I’ll be honest: I’m nervous. I’m direct with everyone, but with you my voice shakes.',
        o('dulce', 'A mí también. Pero contigo se siente bien.', 'Me too. But with you it feels good.', 'Gracias por decirlo. Ya respiro mejor.', 'Thanks for saying so. I’m breathing easier.'),
        o('chistosa', 'Kasia nerviosa: la versión más tierna.', 'Nervous Kasia: the cutest version.', 'Anotado. Prohibido contárselo a nadie. 😌', 'Noted. You’re forbidden to tell anyone. 😌'),
        o('tranquila', 'Tómate tu tiempo. Aquí estoy.', 'Take your time. I’m here.', 'Qué calma me das. Gracias.', 'You give me so much calm. Thank you.')),
      paso('Me encantó esta cita. ¿Salimos otra vez pronto? Sin vueltas.', 'I loved this date. Shall we go out again soon? No beating around the bush.',
        o('dulce', 'Todas las que quieras, Kasia.', 'As many as you want, Kasia.', 'Entonces ya tengo plan para el próximo look. 💅', 'Then I already have a plan for the next look. 💅'),
        o('chistosa', 'Solo si eliges mi outfit.', 'Only if you pick my outfit.', 'Hecho. Y sin calcetines con sandalias. 🧦🚫', 'Done. And no socks with sandals. 🧦🚫', 'calcetines'),
        o('tranquila', 'Sí, me encantaría.', 'Yes, I’d love that.', 'Perfecto. Yo te escribo.', 'Perfect. I’ll text you.')),
    ] },
    'kasia.si': { pasos: [
      paso('Tienes cara de traer un anuncio. Suéltalo, no aguanto la intriga. 😅', 'You look like you’re about to make an announcement. Spill it, I can’t stand the suspense. 😅',
        o('dulce', 'Kasia, ¿quieres ser mi novia?', 'Kasia, will you be my girlfriend?', '¡Sí! ¡Claro que sí! 💗 Me tiemblan las manos.', 'Yes! Of course! 💗 My hands are shaking.'),
        o('chistosa', 'Propuesta: tú y yo, novias, look a juego.', 'Proposal: you and me, girlfriends, matching looks.', '¡Jaja! Acepto. Con look a juego y todo. 💅', 'Haha! I accept. Matching looks and all. 💅'),
        o('tranquila', 'Me gustas mucho. ¿Quieres ser mi novia?', 'I really like you. Will you be my girlfriend?', 'Sí. Me gustas mucho también. Lo digo en serio.', 'Yes. I really like you too. I mean it.')),
      paso('Estoy sonriendo como tonta. Dime que no se nota.', 'I’m smiling like a fool. Tell me it’s not obvious.',
        o('dulce', 'Se nota, y te ves hermosa.', 'It’s obvious, and you look beautiful.', 'Ay… basta, me vas a sonrojar.', 'Oh… stop, you’ll make me blush.'),
        o('chistosa', 'Se nota desde el otro lado de la ciudad.', 'It shows from across the city.', '¡Jajaja! Mi cara siempre me delata.', 'Hahaha! My face always gives me away.'),
        o('tranquila', 'No pasa nada, a mí también me pasa.', 'It’s okay, it’s happening to me too.', 'Qué lindo no estar sola en esto.', 'How nice not to be alone in this.')),
      paso('Oye… ¿me tomas de la mano un ratito? Para que sea oficial. 🤍', 'Hey… will you hold my hand for a bit? To make it official. 🤍',
        o('dulce', 'Claro. Tómala el tiempo que quieras.', 'Of course. Hold it as long as you like.', '💗 Perfecta. Justo a mi medida.', '💗 Perfect. Just my size.'),
        o('chistosa', 'Oficial y con testigos.', 'Official and with witnesses.', '¡Jaja! Con testigos y todo. Ven.', 'Haha! Witnesses and all. Come here.'),
        o('tranquila', 'Sí. Ven.', 'Yes. Come here.', '🤍 Gracias. Se siente muy bien.', '🤍 Thank you. This feels really good.')),
    ] },
    'kasia.todavia': { pasos: [
      paso('Voy a ser directa, como siempre: todavía no estoy lista para ser novias. Pero me encantas, de verdad.', 'I’ll be direct, as always: I’m not ready to be girlfriends yet. But I really like you.',
        o('dulce', 'Gracias por decírmelo. Te espero con gusto.', 'Thanks for telling me. I’ll gladly wait.', 'Eres un cielo. Prometo que valdrá la pena. 💗', 'You’re an angel. I promise it’ll be worth it. 💗'),
        o('chistosa', 'Directa y tierna. Qué combinación peligrosa.', 'Direct and sweet. What a dangerous combo.', 'Jaja, mi especialidad. 😌', 'Haha, my specialty. 😌'),
        o('tranquila', 'Está bien. No hay prisa.', 'It’s okay. There’s no rush.', 'Gracias por entenderme. Me siento ligera.', 'Thank you for understanding. I feel light.')),
      paso('Quiero seguir viéndote, ¿ok? Más citas, más looks, más de todo.', 'I want to keep seeing you, okay? More dates, more outfits, more of everything.',
        o('dulce', 'Todas las citas que quieras.', 'As many dates as you want.', 'Entonces ya estoy pensando en el próximo outfit.', 'Then I’m already thinking about the next outfit.'),
        o('chistosa', 'Más de todo, menos calcetines con sandalias.', 'More of everything, fewer socks with sandals.', '¡Jaja! Eso sí lo firmo. 🧦🚫', 'Haha! That I’ll sign. 🧦🚫', 'calcetines'),
        o('tranquila', 'Claro. A tu ritmo.', 'Of course. At your pace.', 'Tú sí sabes cómo hablarme. Gracias.', 'You really know how to talk to me. Thank you.')),
      paso('Y no cambia nada entre nosotras, ¿eh? Sigo siendo tu amiga de siempre.', 'And nothing changes between us, okay? I’m still your friend, same as always.',
        o('dulce', 'Lo sé. Me siento muy cuidada contigo.', 'I know. I feel really looked after with you.', 'Es lo que quiero: que te sientas así.', 'That’s what I want: for you to feel that way.'),
        o('chistosa', 'Mi amiga con derecho a opinar de mi ropa.', 'My friend with the right to judge my clothes.', 'Con derecho vitalicio. 😌', 'Lifetime rights. 😌'),
        o('tranquila', 'Gracias. Lo valoro mucho.', 'Thank you. It means a lot.', 'Y yo a ti. Mucho.', 'And you to me. A lot.')),
    ] },
    'kasia.celos': { pasos: [
      paso('Te vi con otra chica. Te lo digo porque soy directa, no porque esté enojada. Me dieron un poquito de celos. 🙈', 'I saw you with another girl. I’m telling you because I’m direct, not because I’m upset. I got a tiny bit jealous. 🙈',
        o('dulce', 'Eres mi novia, Kasia. Solo tú.', 'You’re my girlfriend, Kasia. Only you.', 'Lo sé. Gracias por decírmelo bonito. 💗', 'I know. Thanks for saying it nicely. 💗'),
        o('chistosa', '¿Celosa tú? ¿La más segura del mundo?', 'Jealous, you? The most confident girl in the world?', 'Hasta las seguras, a veces. Qué pena, ¿eh? 😂', 'Even confident girls, sometimes. How embarrassing, huh? 😂'),
        o('tranquila', 'Es una amiga. Te cuento lo que quieras.', 'She’s a friend. I’ll tell you anything you want.', 'Gracias. Con eso me basta.', 'Thanks. That’s enough for me.')),
      paso('No es drama, ¿eh? Es solo que me gustas muchísimo y me pongo tonta.', 'It’s not drama, okay? It’s just that I like you so much and I get silly.',
        o('dulce', 'Y tú a mí, muchísimo.', 'And I like you so much too.', '💗 Ya, ya se me pasó.', '💗 There, it’s already gone.'),
        o('chistosa', 'Tonta y guapísima, paquete completo.', 'Silly and gorgeous, the full package.', 'Jajaja, con eso me ganaste.', 'Hahaha, you win me over with that.'),
        o('tranquila', 'Es normal. Está bien sentirlo.', 'It’s normal. It’s okay to feel it.', 'Gracias por entenderme.', 'Thank you for understanding me.')),
      paso('¿Un abrazo? Es lo único que arregla esto.', 'A hug? It’s the only thing that fixes this.',
        o('dulce', 'El más grande.', 'The biggest one.', '🤍 Listo. Ya estoy mejor.', '🤍 There. I’m better already.'),
        o('chistosa', 'Abrazo de oso con pose de pasarela.', 'Bear hug with a runway pose.', '¡Jaja! Me despeinaste, pero vale. ✨', 'Haha! You messed up my hair, but it’s worth it. ✨', 'pasarela'),
        o('tranquila', 'Claro. Ven.', 'Of course. Come here.', 'Gracias. Contigo me siento tranquila.', 'Thank you. I feel calm with you.')),
    ] },
    'kasia.bajo': { pasos: [
      paso('Estos días nos vimos poco y se me hizo un nudo. Prefiero decírtelo: ¿volvemos a salir despacito, como al inicio?', 'We’ve barely seen each other lately and it tied me in knots. I’d rather say it: can we go back to dating slowly, like at the start?',
        o('dulce', 'Perdón por no estar más. Quiero empezar de nuevo.', 'Sorry I wasn’t around more. I want to start over.', 'Me encantaría. Paso a paso. 💗', 'I’d love that. Step by step. 💗'),
        o('chistosa', '¿Primera cita otra vez? Yo elijo el outfit de las dos.', 'First date again? I’ll pick both our outfits.', 'Jaja… trato. Mientras no sea con calcetines.', 'Haha… deal. As long as there are no socks involved.'),
        o('tranquila', 'Te entiendo. Gracias por decírmelo.', 'I understand. Thank you for telling me.', 'Gracias a ti por escucharme.', 'Thank you for listening to me.')),
      paso('No estoy enojada, ¿eh? Solo quiero que estemos bien.', 'I’m not upset, okay? I just want us to be okay.',
        o('dulce', 'Lo sé. Lo voy a cuidar más.', 'I know. I’ll take better care of it.', 'Eso me hace muy feliz. 🤍', 'That makes me really happy. 🤍'),
        o('chistosa', 'Te escribo una carta con tipografía elegante.', 'I’ll write you a letter in elegant lettering.', 'Jajaja, con tipografía y todo. Acepto.', 'Hahaha, lettering and all. I accept.'),
        o('tranquila', 'Gracias por ser tan sincera.', 'Thank you for being so honest.', 'Es lo único que sé ser.', 'It’s the only thing I know how to be.')),
      paso('Y pase lo que pase, somos amigas. Eso no se mueve.', 'And whatever happens, we’re friends. That doesn’t change.',
        o('dulce', 'Siempre, Kasia.', 'Always, Kasia.', '💅💗 Siempre.', '💅💗 Always.'),
        o('chistosa', 'Amigas con estilo hasta los noventa.', 'Stylish friends until we’re ninety.', '¡Y a los noventa todavía opinando! 😌', 'And at ninety still giving opinions! 😌'),
        o('tranquila', 'Sí. Eso es seguro.', 'Yes. That’s for sure.', 'Qué alivio. Gracias.', 'What a relief. Thanks.')),
    ] },
    'kasia.aniversario': { pasos: [
      paso('¡Feliz mes de novias! 💅 Te hice un collage con todos nuestros looks. Mira.', 'Happy one month together! 💅 I made a collage of all our outfits. Look.',
        o('dulce', '¡Es hermoso! Lo voy a colgar en mi pared.', 'It’s beautiful! I’ll hang it on my wall.', 'Era el plan. Tu pared lo merece. 💗', 'That was the plan. Your wall deserves it. 💗'),
        o('chistosa', 'Faltó el día de los calcetines con sandalias.', 'The socks-and-sandals day is missing.', 'Ese lo quemé. Jaja. 🧦🚫', 'I burned that one. Haha. 🧦🚫', 'calcetines'),
        o('tranquila', 'Feliz mes, Kasia. Me encanta.', 'Happy one month, Kasia. I love it.', 'Gracias. Fue un buen mes.', 'Thanks. It was a good month.')),
      paso('Te voy a decir algo directo: eres la mejor parte de mis semanas.', 'I’ll tell you something straight: you’re the best part of my weeks.',
        o('dulce', 'Y tú de las mías.', 'And you’re the best part of mine.', '🥹 Ay, no. Me vas a hacer sonrojar.', '🥹 Oh no. You’re going to make me blush.'),
        o('chistosa', 'Guárdalo para mi dedicatoria.', 'Save it for my dedication.', 'Jaja, ya lo estoy escribiendo.', 'Haha, I’m already writing it.'),
        o('tranquila', 'Qué bonito. Yo siento lo mismo.', 'How lovely. I feel the same.', 'Lo sé. Me encanta que lo sepamos.', 'I know. I love that we both know.')),
      paso('Por muchos meses más, ¿sí? Y por muchos looks más.', 'To many more months, okay? And many more outfits.',
        o('dulce', 'Muchos, muchos más.', 'Many, many more.', '💗💗', '💗💗'),
        o('chistosa', 'Y por muchos probadores más.', 'And many more fitting rooms.', '¡Brindo por eso! 💅', 'I’ll toast to that! 💅'),
        o('tranquila', 'Sí. Contigo, sí.', 'Yes. With you, yes.', 'Perfecto. Me quedo tranquila.', 'Perfect. That sets my mind at ease.')),
    ] },

    /* ella y Maren se quedan como amigas, tranquilas y sin drama */
    'kasia.soltera': { pasos: [
      paso('Quería contarte algo con calma. Maren y yo decidimos quedarnos como amigas.', 'I wanted to tell you something calmly. Maren and I decided to stay friends.',
        o('dulce', 'Gracias por contármelo. ¿Cómo estás?', 'Thanks for telling me. How are you?', 'Bien, de verdad. Fue una decisión tranquila. 💗', 'Good, really. It was a calm decision. 💗'),
        o('chistosa', 'Amigas con pan incluido, entonces.', 'Friends with bread included, then.', 'Jaja, eso sí: el pan sigue. 🍞', 'Haha, that part stays: the bread stays. 🍞'),
        o('tranquila', 'Gracias por decírmelo. Aquí estoy.', 'Thanks for telling me. I’m here.', 'Lo sé. Eso me hace bien.', 'I know. That helps me.')),
      paso('No hubo pleito ni nada. Nos queremos mucho, solo que así estamos mejor.', 'There was no fight or anything. We care about each other a lot, we’re just better this way.',
        o('dulce', 'Qué bonito que se cuiden así.', 'It’s lovely that you look after each other like that.', 'Sí. Maren es una gran persona.', 'Yes. Maren is a wonderful person.'),
        o('chistosa', 'Qué madurez. Yo ni a mi clóset le hablo así.', 'So mature. I don’t even talk to my closet like that.', 'Jaja, a tu clóset le hablas fatal.', 'Haha, you talk to your closet terribly.'),
        o('tranquila', 'Se nota que se respetan.', 'You can tell you respect each other.', 'Mucho. Y eso me da paz.', 'A lot. And that gives me peace.')),
      paso('Estoy bien, ¿eh? Y la verdad me alegra tenerte cerca. 💅', 'I’m okay, you know? And honestly I’m glad to have you close. 💅',
        o('dulce', 'A mí también me alegra tenerte.', 'I’m glad to have you too.', 'Gracias. Eres un cielo.', 'Thanks. You’re an angel.'),
        o('chistosa', 'Entonces hoy toca un look nuevo para estrenar etapa.', 'Then today calls for a new look to start this chapter.', '¡Eso! Nada de drama, solo estilo.', 'Yes! No drama, just style.'),
        o('tranquila', 'Aquí voy a estar, siempre.', 'I’ll be here, always.', 'Gracias. De verdad.', 'Thank you. Really.')),
    ] },
  });

  pz.pareja = pz.pareja || {};
  pz.pareja.termina = pz.pareja.termina || {};
  pz.pareja.regalos = pz.pareja.regalos || {};
  pz.pareja.termina[ID] = t('Gracias por decírmelo directo; eso sí lo valoro. Seguimos siendo amigas, ¿verdad? Y yo sigo opinando de tus looks. 💅', 'Thanks for telling me straight; that I do value. We’re still friends, right? And I’m still giving opinions on your outfits. 💅');
  pz.pareja.regalos[ID] = [
    { nombre: t('Un look dibujado a mano', 'A hand-drawn outfit'), dice: t('Dibujé un look pensado para ti. Con botas altas, obvio. ✏️', 'I sketched an outfit just for you. With tall boots, obviously. ✏️') },
    { nombre: t('Un pañuelo de seda que encontré', 'A silk scarf I found'), dice: t('Encontré este pañuelo en una caja vieja y pensé en ti. 🧣', 'I found this scarf in an old box and thought of you. 🧣') },
    { nombre: t('Un llavero de botones', 'A button keychain'), dice: t('Hice un llavero con botones de prendas viejas mías. 🪡', 'I made a keychain with buttons from my old clothes. 🪡') },
    { nombre: t('Un marcador de tela', 'A fabric bookmark'), dice: t('Un marcador con un retazo de seda. Suave y elegante, como tú. 📖', 'A bookmark from a scrap of silk. Soft and elegant, like you. 📖') },
    { nombre: t('Una lista de tus mejores looks', 'A list of your best outfits'), dice: t('Te escribí una lista de tus mejores looks. Es larga. 📝', 'I wrote you a list of your best outfits. It’s long. 📝') },
  ];

  /* En casa de la jugadora (su depa) y mudarse juntas. */
  pz.temaDe[ID].casa = [
    tm('Tu sala tiene buena luz. Con dos cojines nuevos quedaría de revista. 🛋️', 'Your living room has great light. With two new cushions it would look like a magazine spread. 🛋️',
      ['Tú me ayudas a elegirlos, ¿sí?', 'You’ll help me pick them, right?'], ['Me fascina que ya tengas plan para mi sala.', 'I love that you already have a plan for my living room.'], ['Me parece buena idea.', 'Sounds like a good idea.']),
    tm('Voy a ser sincera: tu clóset necesita una revisión. Con cariño, ¿eh?', 'I’ll be honest: your closet needs a review. With love, okay?',
      ['Contigo lo hago con gusto.', 'I’ll gladly do it with you.'], ['Solo si me das un trofeo de jurado. 🏆', 'Only if I get a judge’s trophy. 🏆'], ['Está bien, lo hacemos con calma.', 'Alright, we’ll do it calmly.']),
    tm('Me gusta cómo tienes los libros. Por colores. Al fin alguien con criterio. 📚', 'I like how you arranged your books. By color. Finally someone with taste. 📚',
      ['Lo hice pensando en ti, jeje.', 'I did it thinking of you, hehe.'], ['Cero lectura, pero se ven espectaculares.', 'Zero reading, but they look spectacular.'], ['Se ven muy ordenados.', 'They look very tidy.']),
    tm('Prepárame un café en tu cocina y te cuento mi día entero, sin filtros. ☕', 'Make me a coffee in your kitchen and I’ll tell you my whole day, unfiltered. ☕',
      ['Va un café con mucho cariño.', 'One coffee with lots of love, coming up.'], ['Sin filtro, pero con filtro de café, ¿verdad?', 'Unfiltered, but with a coffee filter, right?'], ['Claro, siéntate.', 'Of course, sit down.']),
    tm('Esta cobija es suavísima. Me la quedo para toda la peli. 🎬', 'This blanket is super soft. I’m keeping it for the whole movie. 🎬',
      ['Compartimos, hay lugar para las dos.', 'We’ll share, there’s room for both of us.'], ['Guardo la mitad para mí. Soy una anfitriona justa.', 'I’m keeping half for myself. I’m a fair host.'], ['Que te la pases bien viendo la peli.', 'Enjoy the movie.']),
    tm('Tus plantas tienen más estilo que muchas personas que conozco. 🌿', 'Your plants have more style than a lot of people I know. 🌿',
      ['Qué linda, les voy a decir lo que dijiste.', 'How sweet, I’ll tell them what you said.'], ['Se visten solas, es talento.', 'They dress themselves, it’s talent.'], ['Les gusta cómo las cuido.', 'They like how I take care of them.']),
  ];
  Object.assign(PL.escritas, {
    'kasia.mudanza': { pasos: [
      paso('¿Quieres que viva contigo? Sí. Sin vueltas, sí. 💅 Me tiembla la voz otra vez y todo.', 'You want me to live with you? Yes. No beating around the bush, yes. 💅 My voice is shaking again and everything.',
        o('dulce', 'Quiero que esta sea tu casa también.', 'I want this to be your home too.', 'Ya lo es. Me siento muy afortunada.', 'It already is. I feel very lucky.'),
        o('chistosa', 'Cuidado, la voz temblorosa es adictiva. 😂', 'Careful, the shaky voice is addictive. 😂', 'No lo repitas, que tengo fama de dura.', 'Don’t repeat it, I have a tough reputation.'),
        o('tranquila', 'Respira. Estamos bien.', 'Breathe. We’re okay.', 'Gracias. Contigo respiro mejor.', 'Thank you. With you I breathe better.')),
      paso('Traigo tres maletas de ropa, mi maniquí y mis botas altas. Te advierto que ocupo medio clóset. 👗', 'I’m bringing three suitcases of clothes, my mannequin and my tall boots. Fair warning: I take half the closet. 👗',
        o('dulce', 'Todo el clóset, si lo quieres.', 'The whole closet, if you want it.', 'No exageres, la mitad me basta. Pero gracias. 💗', 'Don’t exaggerate, half is enough. But thank you. 💗'),
        o('chistosa', 'El maniquí se queda en la sala, de portero.', 'The mannequin stays in the living room, as a doorman.', 'Perfecto. Lo voy a vestir cada semana.', 'Perfect. I’ll dress it every week.'),
        o('tranquila', 'Hay espacio. Lo acomodamos juntas.', 'There’s room. We’ll arrange it together.', 'Así me gusta, con orden.', 'That’s how I like it, with order.')),
      paso('Y la primera noche, peli con cobija. Yo elijo la peli, tú el lugar en el sillón. Nuestra primera noche aquí. 🎬', 'And the first night, a movie with a blanket. I pick the movie, you pick the spot on the couch. Our first night here. 🎬',
        o('dulce', 'Me sentaré pegadita a ti.', 'I’ll sit right next to you.', 'Eso me lo guardo para siempre. 💗', 'I’m keeping that forever. 💗'),
        o('chistosa', 'Mientras no sea un maratón de moda… ya, también. 😂', 'As long as it’s not a fashion marathon… okay, that too. 😂', 'Sabía que eras de las mías.', 'I knew you were one of mine.'),
        o('tranquila', 'Suena perfecto. Hago palomitas.', 'Sounds perfect. I’ll make popcorn.', 'Me encanta. Qué buena noche va a ser.', 'I love it. What a good night this will be.')),
    ] },
  });
  /* Parte 7: su cita sorpresa (ella planeó todo). */
  PL.escritas['kasia.sorpresa'] = { pasos: [
    paso('Sorpresa. Sí, yo, la que no hace cursilerías. Planeé todo y no me arrepiento. 💅', 'Surprise. Yes, me, the one who doesn’t do cheesy stuff. I planned everything and I regret nothing. 💅',
      o('dulce', 'Me encanta tu lado cursi, Kasia.', 'I love your cheesy side, Kasia.', 'Que no se entere nadie. Pero gracias. 💗', 'Don’t tell anyone. But thank you. 💗'),
      o('chistosa', '¿Quién eres y qué hiciste con Kasia?', 'Who are you and what did you do with Kasia?', 'Aquí sigo, solo que enamorada. 😂', 'Still here, just in love. 😂'),
      o('tranquila', 'Se nota que lo pensaste mucho.', 'You can tell you thought it through.', 'Mucho. Cada detalle, como un look.', 'A lot. Every detail, like an outfit.')),
    paso('Te tejí una bufanda. Elegí el color pensando en tus ojos. Sinceramente, te queda perfecta. 🧣', 'I knitted you a scarf. I picked the color thinking of your eyes. Honestly, it suits you perfectly. 🧣',
      o('dulce', 'Me la voy a poner siempre.', 'I’m going to wear it all the time.', 'Eso quería oír. Te ves increíble. 💗', 'That’s what I wanted to hear. You look amazing. 💗'),
      o('chistosa', '¿Viene con asesoría de moda incluida?', 'Does it come with styling advice included?', 'De por vida, y aunque no la pidas. 😂', 'For life, whether you ask or not. 😂'),
      o('tranquila', 'Qué suavecita. Gracias, Kasia.', 'It’s so soft. Thank you, Kasia.', 'De nada. Me tardé, pero valió la pena.', 'You’re welcome. It took a while, but it was worth it.')),
    paso('Te lo digo directo, como siempre: estaba nerviosísima. Pero verte sonreír lo arregla todo.', 'I’ll say it straight, like always: I was super nervous. But seeing you smile fixes everything.',
      o('dulce', 'Entonces voy a sonreír todo el día.', 'Then I’ll smile all day.', 'Trato. Y yo no te quito la vista. 💗', 'Deal. And I won’t take my eyes off you. 💗'),
      o('chistosa', '¿Tú, nerviosa? Lo anoto en tu diario de moda.', 'You, nervous? I’m noting it in your fashion diary.', 'Ni se te ocurra. Bueno, anótalo. 😂', 'Don’t you dare. Okay, note it. 😂'),
      o('tranquila', 'Lo hiciste muy bien. Gracias.', 'You did really well. Thank you.', 'Contigo es fácil que todo salga bien.', 'With you it’s easy to get it right.')),
  ] };
})(typeof globalThis !== 'undefined' ? globalThis : this);
