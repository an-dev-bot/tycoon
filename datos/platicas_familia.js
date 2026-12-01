/* Las pláticas de mamá y de Ilona (su mentora). Mamá: cariñosa y un poco preocupona. Ilona: mayor, elegante,
   tranquila; da consejos. Todo tierno y amable; ninguna respuesta está mal. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const o = (tono, es, en, res, ren, broma) => ({ tono, es, en, responde: t(res, ren), ...(broma ? { broma } : {}) });
  const paso = (es, en, ...opciones) => ({ dice: t(es, en), opciones });
  // un tema: lo que dice ella y las tres respuestas (dulce, chistosa, tranquila)
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });

  Object.assign(PL.bromas, {
    sopa: t('la sopa de mamá que se volvió puré', 'mom’s soup that turned into mush'),
    sombrero: t('el sombrero de Ilona que se llevó el viento', 'Ilona’s hat that the wind carried away'),
  });

  // cómo saluda cada una en persona
  pz.saludoDe = {
    mama: [t('¡Mi niña! Ven, dame un abrazo. 🤍', 'My sweet girl! Come here, give me a hug. 🤍'), t('¡Qué bonita te ves! ¿Ya comiste?', 'You look so pretty! Have you eaten yet?'),
      t('Ay, hija, qué gusto verte.', 'Oh, sweetheart, it’s so good to see you.'), t('¡Ahí está mi persona favorita! 💐', 'There’s my favorite person! 💐')],
    mentora: [t('Qué gusto verte. Siéntate conmigo.', 'How lovely to see you. Sit with me.'), t('Llegas justo a tiempo, querida.', 'Right on time, dear.'),
      t('Te ves tranquila hoy. Me alegra.', 'You look calm today. I’m glad.'), t('Buenas, querida. ¿Cómo va todo?', 'Hello, dear. How is everything going?')],
  };

  // mamá escribe seguido (en las mañanas)
  pz.mamaEscribe = [
    t('Buenos días, hija. ¿Dormiste bien? 🤍', 'Good morning, sweetheart. Did you sleep well? 🤍'),
    t('Hice pan de plátano y me acordé de ti. 🍌', 'I baked banana bread and thought of you. 🍌'),
    t('¿Ya desayunaste? Nada de café solo, ¿eh? 😌', 'Have you had breakfast? Not just coffee, okay? 😌'),
    t('Vi un vestido en una vitrina que tenía tu nombre. 💐', 'I saw a dress in a shop window that had your name on it. 💐'),
    t('Hoy hace fresco, lleva un suéter. 🧣', 'It’s chilly today, take a sweater. 🧣'),
    t('Te mando un abrazo grande, grandote. 🤗', 'Sending you a big, big hug. 🤗'),
    t('Encontré fotos tuyas de chiquita. ¡Qué cachetes! 📷', 'I found photos of you as a little girl. Those cheeks! 📷'),
    t('Mis plantas ya florearon. Te guardo una ramita. 🌿', 'My plants are blooming. I’m saving you a little sprig. 🌿'),
    t('No te desveles mucho, mi amor. 🌙', 'Don’t stay up too late, my love. 🌙'),
    t('Estoy orgullosa de ti. Nada más quería decírtelo. 🤍', 'I’m proud of you. I just wanted to say it. 🤍'),
  ];

  // los temas de cada una, por lugar (mamá sale con ella; Ilona platica por teléfono)
  pz.temaDe = {
    mama: {
      cafe: [
        tm('¿Pedimos algo para compartir? Ese pastel de zanahoria se ve rico.', 'Shall we get something to share? That carrot cake looks good.', ['Sí, el que tú quieras, mamá.', 'Yes, whichever one you want, Mom.'], ['Uno para cada una, no compartimos postre.', 'One each, we don’t share dessert.'], ['Me encanta, con un té.', 'I’d love that, with a tea.']),
        tm('Aquí venía con tu abuela cuando era joven, ¿sabías?', 'I used to come here with your grandma when I was young, did you know?', ['Qué bonito, ahora venimos nosotras.', 'That’s so sweet, now it’s us.'], ['¿Y ya existía el café en ese entonces? 😂', 'Did coffee even exist back then? 😂'], ['Cuéntame cómo era.', 'Tell me what it was like.']),
        tm('¿Estás comiendo bien? Te veo flaquita.', 'Are you eating well? You look a little thin.', ['Sí, mamá, te lo prometo. 🤍', 'Yes, Mom, I promise. 🤍'], ['Como más que tú, no te preocupes. 😂', 'I eat more than you, don’t worry. 😂'], ['Estoy bien, de veras.', 'I’m fine, really.']),
        tm('Este lugar es muy tú: bonito y tranquilo.', 'This place is so you: pretty and calm.', ['Por eso te traje, mamá.', 'That’s why I brought you, Mom.'], ['Bonito y tranquilo… como mis mañanas, jamás. 😂', 'Pretty and calm… like my mornings, never. 😂'], ['Es mi rincón favorito.', 'It’s my favorite spot.']),
      ],
      parque: [
        tm('Mira esos patos. Cuando eras chiquita les hablabas.', 'Look at those ducks. When you were little you used to talk to them.', ['Todavía les hablo, mamá. 🦆', 'I still talk to them, Mom. 🦆'], ['Y me contestaban, que conste.', 'And they answered, for the record.'], ['Qué bonito que te acuerdes.', 'It’s sweet that you remember.']),
        tm('Caminar contigo me pone de buen humor.', 'Walking with you puts me in a good mood.', ['A mí también, mamá. 🤍', 'Me too, Mom. 🤍'], ['Es que soy muy buena compañía. 😎', 'That’s because I’m great company. 😎'], ['Vamos más seguido.', 'Let’s do it more often.']),
        tm('¿Te acuerdas de tu bici con canastita?', 'Remember your bike with the little basket?', ['¡La amaba! Era rosa.', 'I loved it! It was pink.'], ['Y de cuántas veces me caí de ella. 😂', 'And how many times I fell off it. 😂'], ['Sí, la guardaba como tesoro.', 'Yes, I treasured it.']),
        tm('Esas flores de ahí son como las que tenía en mi balcón.', 'Those flowers over there are like the ones I had on my balcony.', ['Te regalo unas iguales. 💐', 'I’ll get you some just like them. 💐'], ['Las tuyas eran más bonitas, obvio.', 'Yours were prettier, obviously.'], ['Huelen a primavera.', 'They smell like spring.']),
      ],
      probador: [
        tm('Este color te queda hermoso, hija.', 'This color looks lovely on you, sweetheart.', ['¿De verdad? Gracias, mamá. 🤍', 'Really? Thanks, Mom. 🤍'], ['Lo dices porque eres mi mamá. 😂', 'You only say that because you’re my mom. 😂'], ['A mí también me gusta.', 'I like it too.']),
        tm('¿Y si te pruebas algo más formal? Para una ocasión especial.', 'What if you try something more formal? For a special occasion.', ['¡Sí! Ayúdame a escoger.', 'Yes! Help me pick.'], ['¿Qué ocasión? ¿Mi boda imaginaria? 😂', 'What occasion? My imaginary wedding? 😂'], ['Buena idea, a ver qué hay.', 'Good idea, let’s see what’s here.']),
        tm('Cuando tenía tu edad me vestía igualito.', 'When I was your age I dressed exactly like this.', ['Entonces tenías muy buen gusto.', 'Then you had great taste.'], ['¿Con hombreras? 😂', 'With shoulder pads? 😂'], ['Me encantaría ver fotos.', 'I’d love to see photos.']),
        tm('Pruébate este suéter. Está suavecito.', 'Try this sweater on. It’s so soft.', ['Mmm, se siente como un abrazo.', 'Mmm, it feels like a hug.'], ['Me voy a quedar a vivir adentro.', 'I’m going to live in it.'], ['Sí, está calientito.', 'Yes, it’s nice and warm.']),
      ],
      salon: [
        tm('Hace años que no me arreglo las uñas. ¡Qué consentida!', 'I haven’t had my nails done in years. What a treat!', ['Te lo mereces, mamá. 💅', 'You deserve it, Mom. 💅'], ['Hoy somos señoras de revista.', 'Today we’re magazine ladies.'], ['Disfrútalo, sin prisa.', 'Enjoy it, no rush.']),
        tm('¿Qué color me pongo? Tú escoge.', 'What color should I pick? You choose.', ['Un rosita suave, como tú.', 'A soft pink, like you.'], ['¡Rojo intenso! Atrévete.', 'Bold red! Go for it.'], ['Un nude elegante.', 'An elegant nude.']),
        tm('Me gusta este lugar. Huele a flores.', 'I like this place. It smells like flowers.', ['Por eso vengo tanto.', 'That’s why I come so often.'], ['A flores y a acetona. 😂', 'Like flowers and nail polish remover. 😂'], ['Es muy relajante.', 'It’s very relaxing.']),
        tm('Tu abuela decía que las manos cuentan historias.', 'Your grandma used to say hands tell stories.', ['Las tuyas cuentan puras cosas bonitas.', 'Yours only tell lovely ones.'], ['Las mías cuentan que como galletas. 😂', 'Mine say I eat cookies. 😂'], ['Qué bonita frase.', 'What a beautiful saying.']),
      ],
      casa: [
        tm('Tu casa está muy linda. ¿Tú pusiste esas cortinas?', 'Your place looks so nice. Did you put up those curtains?', ['Sí, ¿te gustan? 🤍', 'Yes, do you like them? 🤍'], ['Me tomó tres intentos. 😂', 'It took me three tries. 😂'], ['Sí, poco a poco la arreglo.', 'Yes, I’m fixing it up little by little.']),
        tm('Te traje sopa. Para que no comas puras galletas.', 'I brought you soup. So you don’t eat only cookies.', ['Eres la mejor, mamá. 🍲', 'You’re the best, Mom. 🍲'], ['Las galletas también son comida. 😂', 'Cookies are food too. 😂'], ['Gracias, huele riquísimo.', 'Thank you, it smells delicious.']),
        tm('¿Duermes bien aquí? Se ve muy acogedor.', 'Do you sleep well here? It looks so cozy.', ['Sí, como bebé. 🌙', 'Yes, like a baby. 🌙'], ['Demasiado bien, no me quiero levantar.', 'Too well, I never want to get up.'], ['Sí, es muy tranquilo.', 'Yes, it’s very quiet.']),
        tm('Me encanta verte tan independiente, hija.', 'I love seeing you so independent, sweetheart.', ['Todo lo aprendí de ti. 🤍', 'I learned it all from you. 🤍'], ['Independiente pero sin saber planchar. 😂', 'Independent but can’t iron. 😂'], ['Gracias, mamá. Me siento bien.', 'Thanks, Mom. I feel good.']),
      ],
      telefono: [
        tm('¿Cómo estás, mi amor? Te escucho contenta.', 'How are you, my love? You sound happy.', ['Lo estoy, mamá. ¿Y tú?', 'I am, Mom. And you?'], ['Contenta y con hambre. 😂', 'Happy and hungry. 😂'], ['Sí, todo va bien.', 'Yes, everything’s going well.']),
        tm('Hoy hice tu receta favorita. Te guardé un poquito.', 'I made your favorite recipe today. I saved you some.', ['¡Ay, gracias! Paso por ella. 🤍', 'Aww, thank you! I’ll come get it. 🤍'], ['¿Un poquito? Quiero la olla entera. 😂', 'Some? I want the whole pot. 😂'], ['Qué rico, gracias.', 'Yum, thank you.']),
        tm('¿Ya te pusiste chamarra? Dicen que va a llover.', 'Did you put a jacket on? They say it’s going to rain.', ['Sí, mamá, ya me la puse.', 'Yes, Mom, I already did.'], ['Llevo tres, por si acaso. 😂', 'I’m wearing three, just in case. 😂'], ['Gracias por avisarme.', 'Thanks for letting me know.']),
        tm('Tu tía preguntó por ti. Le dije que estás hecha una estrella.', 'Your aunt asked about you. I told her you’re a star.', ['Aww, mándale un abrazo. 💗', 'Aww, send her a hug. 💗'], ['Una estrella con pijama. 😂', 'A star in pajamas. 😂'], ['Salúdala de mi parte.', 'Say hi for me.']),
        tm('¿Qué hiciste hoy? Cuéntame todo.', 'What did you do today? Tell me everything.', ['Te extrañé en todo. 🤍', 'I missed you through all of it. 🤍'], ['Nada interesante, pero con mucho estilo.', 'Nothing interesting, but with lots of style.'], ['Un día tranquilo y bonito.', 'A calm, nice day.']),
      ],
    },
    mentora: {
      telefono: [
        tm('Un consejo de hoy: las cosas bonitas toman tiempo. No te apures.', 'Today’s advice: beautiful things take time. Don’t rush.', ['Gracias, lo necesitaba. 🤍', 'Thank you, I needed that. 🤍'], ['¿Y si me apuro un poquito nada más?', 'What if I rush just a tiny bit?'], ['Lo voy a recordar.', 'I’ll remember that.']),
        tm('Cuéntame, ¿qué te hizo sonreír esta semana?', 'Tell me, what made you smile this week?', ['Mis amigas, siempre.', 'My friends, always.'], ['Un pato muy simpático en el parque.', 'A very charming duck in the park.'], ['Una tarde tranquila en casa.', 'A quiet afternoon at home.']),
        tm('Recuerda que descansar también es avanzar.', 'Remember that resting is also moving forward.', ['Qué bonito lo dices.', 'You say it so beautifully.'], ['Entonces hoy avancé muchísimo. 😂', 'Then today I made huge progress. 😂'], ['Tienes razón, lo olvido.', 'You’re right, I forget that.']),
        tm('Cuando dudes, ponte lo que te haga sentir tú.', 'When in doubt, wear what makes you feel like yourself.', ['Me encanta ese consejo.', 'I love that advice.'], ['¿Aunque sea pijama? 😂', 'Even if it’s pajamas? 😂'], ['Lo voy a intentar.', 'I’ll try that.']),
        tm('Una casa bonita no es perfecta: es la que te abraza al llegar.', 'A lovely home isn’t perfect: it’s the one that hugs you when you arrive.', ['La mía ya me abraza. 🤍', 'Mine already hugs me. 🤍'], ['La mía me abraza y me pide que limpie.', 'Mine hugs me and asks me to clean.'], ['Qué bonita forma de verlo.', 'What a lovely way to see it.']),
        tm('Las amigas que te hacen reír valen oro. Cuídalas.', 'Friends who make you laugh are treasures. Take care of them.', ['Las cuido mucho, te lo prometo.', 'I take great care of them, I promise.'], ['Y ellas me cuidan de mis ideas raras.', 'And they protect me from my weird ideas.'], ['Lo sé. Tengo mucha suerte.', 'I know. I’m very lucky.']),
        tm('Hoy escribe tres cosas por las que das gracias.', 'Today, write down three things you’re grateful for.', ['Tú estás en la lista. 🤍', 'You’re on the list. 🤍'], ['Café, café y… café.', 'Coffee, coffee and… coffee.'], ['Lo haré antes de dormir.', 'I’ll do it before I sleep.']),
      ],
    },
  };

  Object.assign(PL.escritas, {
    'mama.nivel3': { pasos: [
      paso('Hija, ¿sabes qué? Cada vez que platico contigo siento que somos amigas, además de mamá e hija.', 'Sweetheart, you know what? Every time we talk I feel like we’re friends, not just mom and daughter.',
        o('dulce', 'Eres mi mejor amiga, mamá. 🤍', 'You’re my best friend, Mom. 🤍', 'Ay, me vas a hacer llorar. 🥹', 'Oh, you’re going to make me cry. 🥹'),
        o('chistosa', 'Una amiga que me manda suéter cuando llueve. 😂', 'A friend who sends me a sweater when it rains. 😂', '¡Pues alguien tiene que hacerlo! 😂', 'Well, somebody has to! 😂', 'sopa'),
        o('tranquila', 'Yo también lo siento. Me gusta mucho.', 'I feel it too. I really like it.', 'Me alegra tanto, hija.', 'I’m so glad, sweetheart.')),
      paso('Cuando te fuiste a vivir sola me dio miedo. Ahora veo lo bien que estás.', 'When you moved out on your own I was scared. Now I see how well you’re doing.',
        o('dulce', 'Es porque me enseñaste a cuidarme.', 'It’s because you taught me to take care of myself.', 'Y tú aprendiste mejor que nadie. 🤍', 'And you learned better than anyone. 🤍'),
        o('chistosa', 'Bueno, todavía quemo el arroz.', 'Well, I still burn the rice.', 'Lo del arroz no vale. 😂', 'Rice doesn’t count. 😂'),
        o('tranquila', 'Fue un cambio grande, pero me hace feliz.', 'It was a big change, but it makes me happy.', 'Se te nota en la cara.', 'It shows on your face.')),
      paso('Prométeme que me sigues contando todo, ¿sí?', 'Promise you’ll keep telling me everything, okay?',
        o('dulce', 'Te lo prometo, mamá. 💗', 'I promise, Mom. 💗', 'Te quiero muchísimo, mi niña.', 'I love you so much, my girl.'),
        o('chistosa', 'Todo, todo. Hasta lo de los patos.', 'Everything. Even the duck stuff.', 'Sobre todo lo de los patos. 😂', 'Especially the duck stuff. 😂'),
        o('tranquila', 'Claro que sí. Siempre.', 'Of course. Always.', 'Así me gusta. 🤍', 'That’s what I like to hear. 🤍')),
    ] },
    'mentora.nivel3': { pasos: [
      paso('Querida, cuando empezaste estabas llena de dudas. Mírate ahora.', 'Dear, when you started you were full of doubts. Look at you now.',
        o('dulce', 'Tú me ayudaste muchísimo, Ilona.', 'You helped me so much, Ilona.', 'Yo solo prendí la luz. Tú caminaste. 🤍', 'I only turned on the light. You did the walking. 🤍'),
        o('chistosa', 'Sigo llena de dudas, pero mejor vestida.', 'I’m still full of doubts, just better dressed.', 'Ese es el secreto de todas. 😌', 'That’s everyone’s secret. 😌'),
        o('tranquila', 'Me siento más segura, es cierto.', 'I do feel more confident, it’s true.', 'Se nota en cómo hablas.', 'It shows in how you speak.')),
      paso('Te voy a contar algo: a tu edad, una amiga me cambió la vida con un consejo.', 'Let me tell you something: at your age, a friend changed my life with one piece of advice.',
        o('dulce', '¿Cuál? Quiero saberlo.', 'What was it? I want to know.', '«Sé amable contigo como lo eres con los demás.»', '“Be as kind to yourself as you are to others.”'),
        o('chistosa', '¿Era sobre sombreros? 😂', 'Was it about hats? 😂', 'Casi. Nunca uses sombrero cuando hay viento. 😂', 'Almost. Never wear a hat when it’s windy. 😂', 'sombrero'),
        o('tranquila', 'Cuéntame, por favor.', 'Tell me, please.', 'Que la calma también es una forma de valentía.', 'That calm is also a kind of courage.')),
      paso('Ahora tú eres esa amiga para otras. Me da mucho orgullo.', 'Now you’re that friend for others. I’m very proud.',
        o('dulce', 'Gracias por creer en mí. 🤍', 'Thank you for believing in me. 🤍', 'Siempre, querida.', 'Always, dear.'),
        o('chistosa', 'Voy a mandar a hacer una placa.', 'I’m going to have a plaque made.', 'Que sea elegante, por favor. 😌', 'Make it elegant, please. 😌'),
        o('tranquila', 'Voy a seguir aprendiendo.', 'I’ll keep learning.', 'Esa es la mejor respuesta.', 'That’s the best answer.')),
    ] },
  });

  /* ---------- la visita de mamá ---------- */
  pz.mamaVisita = [
    t('Hija, hoy paso a verte en la tarde. Llevo algo rico. 🍰', 'Sweetheart, I’ll stop by this afternoon. I’m bringing something yummy. 🍰'),
    t('¿Estás en casa hoy? Paso a darte un abrazo y a tomar un té. 🫖', 'Are you home today? I’ll drop by for a hug and a cup of tea. 🫖'),
    t('Hice galletas de más. Hoy te las llevo, ¿sí? 🍪', 'I made too many cookies. I’ll bring you some today, okay? 🍪'),
    t('Hoy voy por tu rumbo. Paso a verte un ratito. 🤍', 'I’ll be near your place today. I’ll stop by for a little while. 🤍'),
  ];
  Object.assign(PL.escritas, {
    'mama.visita': { pasos: [
      paso('¡Qué bonita está tu casa! Traje pastelito de limón, tu favorito.', 'Your place looks so lovely! I brought lemon cake, your favorite.',
        o('dulce', '¡Mamá! Eres un amor. 🤍', 'Mom! You’re a sweetheart. 🤍', 'Para mi niña, lo que sea.', 'Anything for my girl.'),
        o('chistosa', 'Con razón olía a limón desde la puerta. 😂', 'No wonder it smelled like lemon from the door. 😂', '¡Tienes nariz de sabueso! 😂', 'You have a bloodhound’s nose! 😂'),
        o('tranquila', 'Gracias, mamá. Siéntate, pongo el agua.', 'Thanks, Mom. Sit down, I’ll put the kettle on.', 'Qué rico, así platicamos con calma.', 'Lovely, that way we can talk calmly.')),
      paso('¿Y cómo vas? ¿Estás contenta?', 'So how are you doing? Are you happy?',
        o('dulce', 'Muy contenta. Y más ahora que viniste.', 'Very happy. Even more now that you’re here.', 'Ay, me derrito. 🥹', 'Oh, I’m melting. 🥹'),
        o('chistosa', 'Contenta y con pastel. ¿Qué más pido?', 'Happy and with cake. What more could I want?', 'Una mamá que venga más seguido. 😌', 'A mom who visits more often. 😌'),
        o('tranquila', 'Sí. Poco a poco todo se acomoda.', 'Yes. Little by little everything falls into place.', 'Así es la vida, hija. Lo estás haciendo muy bien.', 'That’s life, sweetheart. You’re doing very well.')),
      paso('Ya me voy, pero me llevo una sonrisa. Cuídate mucho, ¿sí?', 'I’m heading out, but I’m taking a smile with me. Take good care of yourself, okay?',
        o('dulce', 'Gracias por venir, mamá. Te quiero. 💗', 'Thanks for coming, Mom. I love you. 💗', 'Y yo a ti, muchísimo.', 'And I love you, so much.'),
        o('chistosa', 'Deja el pastel, eso sí. 😂', 'Leave the cake, though. 😂', '¡Ya sabía! Es todo tuyo. 😂', 'I knew it! It’s all yours. 😂'),
        o('tranquila', 'Avísame cuando llegues.', 'Text me when you get home.', 'Ahora la mamá eres tú. 🤍', 'Now you’re the mom. 🤍')),
    ] },
  });

  /* ---------- los eventos de Ilona ---------- */
  pz.ilonaEvento = {
    salon: [t('Querida, hoy hay noche de belleza en el {lugar}. Te espero antes de las 8. ✨', 'Dear, there’s a beauty night at the {lugar} today. I’ll wait for you before 8. ✨'),
      t('Reservé un rincón para las dos en el {lugar}. Mascarillas y té. Hasta las 8. 🌸', 'I saved a corner for the two of us at the {lugar}. Face masks and tea. Until 8. 🌸')],
    cafe: [t('Hoy hay lectura de poesía en el {lugar}. Ven antes de las 8, te guardo lugar. 📖', 'There’s a poetry reading at the {lugar} today. Come before 8, I’ll save you a seat. 📖'),
      t('Una amiga lee sus poemas hoy en el {lugar}. ¿Me acompañas? Antes de las 8. ☕', 'A friend is reading her poems at the {lugar} today. Will you join me? Before 8. ☕')],
    probador: [t('Hoy hay un desfile chiquito en el {lugar}. Ven antes de las 8, va a estar hermoso. 👗', 'There’s a mini fashion show at the {lugar} today. Come before 8, it’ll be lovely. 👗'),
      t('Unas diseñadoras jóvenes enseñan su ropa hoy en el {lugar}. Te espero antes de las 8. ✨', 'Some young designers are showing their clothes at the {lugar} today. I’ll wait for you before 8. ✨')],
    parque: [t('Hoy hay concierto al aire libre en el {lugar}. Lleva suéter. Antes de las 8. 🎻', 'There’s an open-air concert in the {lugar} today. Bring a sweater. Before 8. 🎻'),
      t('Un cuarteto de cuerdas toca hoy en el {lugar}. ¿Vienes? Te espero antes de las 8. 🎶', 'A string quartet is playing in the {lugar} today. Are you coming? I’ll wait for you before 8. 🎶')],
  };
  Object.assign(PL.escritas, {
    'mentora.evento.salon': { pasos: [
      paso('Bienvenida a la noche de belleza. Hoy no se trata de cambiar, sino de consentirse.', 'Welcome to beauty night. Tonight isn’t about changing, it’s about pampering yourself.',
        o('dulce', 'Me encanta esa idea, Ilona. 🤍', 'I love that idea, Ilona. 🤍', 'Sabía que te iba a gustar.', 'I knew you’d like it.'),
        o('chistosa', 'Vine por las mascarillas, me quedo por ti. 😂', 'I came for the face masks, I’m staying for you. 😂', 'Qué halagadora eres. 😌', 'You’re such a flatterer. 😌'),
        o('tranquila', 'Justo lo que necesitaba hoy.', 'Exactly what I needed today.', 'Entonces llegaste al lugar correcto.', 'Then you came to the right place.')),
      paso('Mi secreto: una crema rica y diez minutos sin teléfono.', 'My secret: a nice cream and ten minutes without your phone.',
        o('dulce', 'Lo voy a hacer todas las noches.', 'I’ll do it every night.', 'Tu piel y tu corazón te lo van a agradecer.', 'Your skin and your heart will thank you.'),
        o('chistosa', '¿Diez minutos sin teléfono? Eso es muy difícil. 😂', 'Ten minutes without my phone? That’s so hard. 😂', 'Empieza con cinco. 😌', 'Start with five. 😌'),
        o('tranquila', 'Suena muy sencillo y muy bonito.', 'It sounds so simple and so lovely.', 'Lo sencillo casi siempre es lo mejor.', 'Simple is almost always best.')),
      paso('Gracias por venir, querida. Me gusta compartir esto contigo.', 'Thank you for coming, dear. I love sharing this with you.',
        o('dulce', 'Gracias a ti por invitarme. 💗', 'Thank you for inviting me. 💗', 'Habrá más noches así.', 'There will be more nights like this.'),
        o('chistosa', 'La próxima traigo pepinos para los ojos.', 'Next time I’ll bring cucumbers for our eyes.', 'Trato hecho. 😂', 'Deal. 😂'),
        o('tranquila', 'Fue una noche muy tranquila.', 'It was a very peaceful night.', 'Así deberían ser todas.', 'All nights should be like this.')),
    ] },
    'mentora.evento.cafe': { pasos: [
      paso('Siéntate aquí, ya va a empezar. La poesía se escucha mejor con chocolate caliente.', 'Sit here, it’s about to start. Poetry sounds better with hot chocolate.',
        o('dulce', 'Qué lugar tan bonito escogiste. 🤍', 'What a lovely spot you chose. 🤍', 'Para ti, el mejor.', 'For you, the best.'),
        o('chistosa', '¿Y si me piden que lea algo? 😂', 'What if they ask me to read something? 😂', 'Les lees tu lista del súper con mucho sentimiento. 😌', 'You read them your grocery list with lots of feeling. 😌'),
        o('tranquila', 'Nunca había venido a una lectura.', 'I’d never been to a reading.', 'Las primeras veces son las más bonitas.', 'First times are the loveliest.')),
      paso('Ese poema de la luna… ¿qué te hizo sentir?', 'That poem about the moon… how did it make you feel?',
        o('dulce', 'Me dieron ganas de abrazar a alguien.', 'It made me want to hug someone.', 'Esa es la mejor señal.', 'That’s the best sign.'),
        o('chistosa', 'Ganas de ver la luna con unas galletas.', 'Like watching the moon with some cookies.', 'También es poesía, a su manera. 😂', 'That’s poetry too, in its own way. 😂'),
        o('tranquila', 'Calma. Como cuando llueve despacito.', 'Calm. Like when it rains softly.', 'Qué bonita forma de decirlo.', 'What a beautiful way to put it.')),
      paso('Deberías escribir, ¿sabes? Tienes una forma especial de mirar las cosas.', 'You should write, you know? You have a special way of seeing things.',
        o('dulce', '¿De verdad lo crees? Gracias.', 'You really think so? Thank you.', 'Lo creo de verdad.', 'I truly do.'),
        o('chistosa', 'Mi primer libro: «Patos que conocí». 😂', 'My first book: “Ducks I Have Known.” 😂', 'Yo lo leería. 😂', 'I would read it. 😂'),
        o('tranquila', 'Tal vez empiece con mi diario.', 'Maybe I’ll start with my journal.', 'Es el mejor lugar para empezar.', 'It’s the best place to start.')),
    ] },
    'mentora.evento.probador': { pasos: [
      paso('Mira, ya salen. Estas chicas cosieron todo a mano.', 'Look, here they come. These girls sewed everything by hand.',
        o('dulce', '¡Qué talento! Todo es hermoso. 🤍', 'Such talent! It’s all so lovely. 🤍', 'Igual que tú cuando te arreglas.', 'Just like you when you dress up.'),
        o('chistosa', 'Yo apenas sé pegar un botón. 😂', 'I can barely sew on a button. 😂', 'Por algo se empieza. 😌', 'Everyone starts somewhere. 😌'),
        o('tranquila', 'Se nota el cariño en cada pieza.', 'You can see the love in every piece.', 'Eso es lo que hace bonita la ropa.', 'That’s what makes clothes beautiful.')),
      paso('¿Cuál te pondrías tú?', 'Which one would you wear?',
        o('dulce', 'El vestido rosa con flores.', 'The pink dress with flowers.', 'Te veo con él, ya lo imagino.', 'I can picture you in it already.'),
        o('chistosa', 'Todos. Al mismo tiempo.', 'All of them. At the same time.', 'Eso sí sería un desfile. 😂', 'Now that would be a show. 😂'),
        o('tranquila', 'El abrigo largo. Es elegante y sencillo.', 'The long coat. It’s elegant and simple.', 'Tienes muy buen ojo.', 'You have a very good eye.')),
      paso('La moda que más me gusta es la que te hace sentir tú misma.', 'The fashion I like best is the kind that makes you feel like yourself.',
        o('dulce', 'Lo voy a recordar siempre.', 'I’ll always remember that.', 'Me alegra, querida.', 'I’m glad, dear.'),
        o('chistosa', '¿Aunque sea pijama de ositos?', 'Even if it’s teddy bear pajamas?', 'Sobre todo si es pijama de ositos. 😌', 'Especially if it’s teddy bear pajamas. 😌'),
        o('tranquila', 'Tienes razón. Gracias por traerme.', 'You’re right. Thanks for bringing me.', 'Gracias a ti por venir.', 'Thank you for coming.')),
    ] },
    'mentora.evento.parque': { pasos: [
      paso('Escucha… empezaron con un vals. Siéntate, el pasto está tibio.', 'Listen… they started with a waltz. Sit down, the grass is warm.',
        o('dulce', 'Qué bonito suena con los árboles. 🤍', 'It sounds so lovely with the trees. 🤍', 'La música al aire libre respira mejor.', 'Music breathes better outdoors.'),
        o('chistosa', 'Mientras el viento no se lleve tu sombrero. 😂', 'As long as the wind doesn’t take your hat. 😂', 'Esta vez lo traigo bien sujeto. 😌', 'This time I’m holding on to it. 😌', 'sombrero'),
        o('tranquila', 'Me gusta escuchar sin hablar.', 'I like listening without talking.', 'A mí también. Es un regalo.', 'Me too. It’s a gift.')),
      paso('Cuando era joven venía a estos conciertos con mis amigas. Nada ha cambiado.', 'When I was young I used to come to these concerts with my friends. Nothing has changed.',
        o('dulce', 'Ahora vienes conmigo.', 'Now you come with me.', 'Y es igual de bonito.', 'And it’s just as lovely.'),
        o('chistosa', '¿Y bailaban en el pasto?', 'And did you dance on the grass?', 'Todas las veces. 😂', 'Every single time. 😂'),
        o('tranquila', 'Qué bonito que se repitan las cosas buenas.', 'How lovely that good things come around again.', 'Eso es lo que hace bonita la vida.', 'That’s what makes life beautiful.')),
      paso('Gracias por la tarde, querida. Ve a casa con calma.', 'Thank you for the afternoon, dear. Head home calmly.',
        o('dulce', 'Gracias a ti, Ilona. Fue mágico. 💗', 'Thank you, Ilona. It was magical. 💗', 'Tú lo hiciste mágico.', 'You made it magical.'),
        o('chistosa', 'Voy a ir tarareando todo el camino.', 'I’ll hum the whole way home.', 'Que te escuchen los patos. 😂', 'Let the ducks hear you. 😂'),
        o('tranquila', 'Me llevo la música conmigo.', 'I’m taking the music with me.', 'Ese es el mejor recuerdo.', 'That’s the best memory.')),
    ] },
  });
  /* ---------- cumpleaños ---------- */
  pz.cumpleGrupo = [
    t('¡Chicas! Hoy cumple {nombre} 🎂 ¿Quién la invita a un pastel?', 'Girls! It’s {nombre}’s birthday today 🎂 Who’s taking her out for cake?'),
    t('¡Feliz cumpleaños, {nombre}! 🎉 Hoy se festeja, ¿eh?', 'Happy birthday, {nombre}! 🎉 We’re celebrating today, okay?'),
    t('Recordatorio importantísimo: hoy es el cumple de {nombre} 🎈', 'Super important reminder: today is {nombre}’s birthday 🎈'),
  ];
  pz.cumpleAviso = [
    t('Hoy cumple {nombre} 🎂', 'Today is {nombre}’s birthday 🎂'),
    t('¡Es el cumpleaños de {nombre}! 🎈', 'It’s {nombre}’s birthday! 🎈'),
  ];
  // felicitaciones para ella, en su cumpleaños
  pz.felicita = {
    dulce: [t('¡Feliz cumpleaños! 💗 Que hoy te llenen de abrazos.', 'Happy birthday! 💗 May you get showered with hugs today.'), t('¡Feliz cumple a la persona más linda! 🎂💗', 'Happy birthday to the sweetest person! 🎂💗')],
    chistosa: [t('¡FELIZ CUMPLEAÑOS! 🎉 Un año más y cada vez más fabulosa.', 'HAPPY BIRTHDAY! 🎉 One more year and more fabulous than ever.'), t('¡Feliz cumple! Hoy se vale comer pastel en el desayuno. 🎂😂', 'Happy birthday! Today cake for breakfast is allowed. 🎂😂')],
    tranquila: [t('Feliz cumpleaños. Que sea un año bonito y tranquilo. 🌿', 'Happy birthday. May it be a lovely, peaceful year. 🌿'), t('Feliz cumple. Me alegra mucho conocerte. 🌿', 'Happy birthday. I’m so glad I know you. 🌿')],
    mama: [t('¡Feliz cumpleaños, mi niña! Todavía me acuerdo del día que llegaste. Te quiero muchísimo. 🤍🎂', 'Happy birthday, my sweet girl! I still remember the day you arrived. I love you so much. 🤍🎂')],
    mentora: [t('Feliz cumpleaños, querida. Que este año te traiga calma, alegría y muchas cosas bonitas. ✨', 'Happy birthday, dear. May this year bring you calm, joy and many lovely things. ✨')],
    novia: [t('¡Feliz cumpleaños, mi persona favorita! 💗 Hoy todo es para ti.', 'Happy birthday, my favorite person! 💗 Today is all about you.'), t('¡Feliz cumple! 🎂 Gracias por existir y por hacerme tan feliz. 💗', 'Happy birthday! 🎂 Thank you for being you and for making me so happy. 💗')],
  };
  // las gracias por el look que ella le regaló en su cumpleaños
  pz.graciasRegalo = {
    dulce: [t('¡Me encantó mi regalo! 💗 Lo voy a usar todos estos días.', 'I loved my present! 💗 I’m going to wear it all week.')],
    chistosa: [t('¡Ese look es de revista! Ya me tomé veinte fotos. 😂', 'That outfit is magazine-worthy! I’ve already taken twenty photos. 😂')],
    tranquila: [t('Gracias por el look. Me sentí muy yo. 🌿', 'Thank you for the outfit. I felt so much like myself. 🌿')],
    mama: [t('¡Hija, qué bonito regalo! Ya me lo puse para ir con tu tía. 🤍', 'Sweetheart, what a lovely present! I already wore it to see your aunt. 🤍')],
  };

  const cumple = (a, b, c) => ({ pasos: [a, b, c] });
  Object.assign(PL.escritas, {
    'amelie.cumple': cumple(
      paso('¡Un pastel con velitas! 🥹 No me lo esperaba. ¿Me cantas?', 'A cake with candles! 🥹 I didn’t expect it. Will you sing to me?',
        o('dulce', '¡Claro! Feliz cumpleaños, Amélie… 🎶', 'Of course! Happy birthday, Amélie… 🎶', '¡Ay, me vas a hacer llorar! 💗', 'Oh, you’re going to make me cry! 💗'),
        o('chistosa', 'Canto horrible, pero con mucho amor. 🎶', 'I sing terribly, but with lots of love. 🎶', '¡Es la canción más bonita del mundo! 😂💗', 'It’s the most beautiful song in the world! 😂💗'),
        o('tranquila', 'Primero pide un deseo.', 'Make a wish first.', 'Ya lo pedí… y tiene que ver contigo. 💗', 'I already did… and it has to do with you. 💗')),
      paso('Este año quiero más tardes así, de café y flores.', 'This year I want more afternoons like this, with coffee and flowers.',
        o('dulce', 'Todas las que quieras. 🌸', 'As many as you want. 🌸', '¡Trato hecho! 💗', 'Deal! 💗'),
        o('chistosa', 'Y menos pasteles que se caen.', 'And fewer cakes falling on the floor.', '¡Ese pastel fue una tragedia! 😂', 'That cake was a tragedy! 😂'),
        o('tranquila', 'Suena a un año hermoso.', 'That sounds like a lovely year.', 'Contigo, seguro sí.', 'With you, it will be.')),
      paso('Gracias por acordarte. Eres la mejor amiga. 💗', 'Thanks for remembering. You’re the best friend. 💗',
        o('dulce', 'Te quiero mucho, Amélie.', 'I love you lots, Amélie.', '¡Y yo a ti, muchísimo! 💗', 'And I love you so much! 💗'),
        o('chistosa', 'Lo sé. 😎', 'I know. 😎', '¡Jaja! Y muy humilde también. 😂', 'Haha! And so humble too. 😂'),
        o('tranquila', 'Feliz cumpleaños, de corazón.', 'Happy birthday, from the heart.', 'Este es mi cumple favorito. 🌸', 'This is my favorite birthday. 🌸'))),
    'giulia.cumple': cumple(
      paso('¿Un pastel? ¿PARA MÍ? Esto es lo más dramático y bonito del año. 😭🎂', 'A cake? FOR ME? This is the most dramatic and lovely thing all year. 😭🎂',
        o('dulce', 'Para ti, por ser tú. 💗', 'For you, for being you. 💗', '¡No me hagas llorar en público! 😭', 'Don’t make me cry in public! 😭'),
        o('chistosa', 'Tranquila, la actriz eres tú. 😂', 'Relax, you’re the actress here. 😂', '¡Y me merezco un premio por esta escena! 😂', 'And I deserve an award for this scene! 😂'),
        o('tranquila', 'Sopla las velas, anda.', 'Blow out the candles, go on.', '¡Fuuuu! Deseo pedido. 🎉', 'Whoosh! Wish made. 🎉')),
      paso('Este año voy a hacer TODO: viajar, bailar, aprender a cocinar…', 'This year I’m going to do EVERYTHING: travel, dance, learn to cook…',
        o('dulce', 'Y yo voy a estar contigo en todo.', 'And I’ll be with you for all of it.', '¡Eres la mejor! 💗', 'You’re the best! 💗'),
        o('chistosa', '¿Cocinar? Mejor empecemos por bailar.', 'Cook? Let’s start with dancing.', '¡Sabia decisión! 😂', 'Wise choice! 😂'),
        o('tranquila', 'Paso a pasito, Giulia.', 'One little step at a time, Giulia.', 'Bueno… paso a pasito y con estilo. 😎', 'Okay… one step at a time, with style. 😎')),
      paso('Oficialmente, este es mi cumpleaños número uno de todos los tiempos.', 'Officially, this is my number one birthday of all time.',
        o('dulce', 'Te lo mereces. Feliz cumple. 💗', 'You deserve it. Happy birthday. 💗', '¡Te adoro! 💗', 'I adore you! 💗'),
        o('chistosa', 'Lo dices todos los años. 😂', 'You say that every year. 😂', '¡Y todos los años es verdad! 😂', 'And it’s true every year! 😂'),
        o('tranquila', 'Me alegra que lo pasemos juntas.', 'I’m glad we’re spending it together.', 'A mí más. 🎉', 'Me even more. 🎉'))),
    'freja.cumple': cumple(
      paso('Oh… un pastel. Gracias. No suelo festejar, pero esto me gusta.', 'Oh… a cake. Thank you. I don’t usually celebrate, but I like this.',
        o('dulce', 'Te mereces que te festejen. 💗', 'You deserve to be celebrated. 💗', 'Eres muy dulce conmigo. 🌿', 'You’re so sweet to me. 🌿'),
        o('chistosa', 'Te canto bajito para no asustar a nadie.', 'I’ll sing quietly so I don’t scare anyone.', 'Jaja. Bajito está perfecto.', 'Haha. Quietly is perfect.'),
        o('tranquila', 'Algo sencillo, como te gusta.', 'Something simple, the way you like it.', 'Me conoces bien. 🌿', 'You know me well. 🌿')),
      paso('Pedí un deseo: seguir pintando y tener amigas como tú.', 'I made a wish: to keep painting and to have friends like you.',
        o('dulce', 'Esa segunda parte ya la tienes.', 'You already have that second part.', 'Lo sé. Qué suerte. 🌿', 'I know. How lucky. 🌿'),
        o('chistosa', '¿Me vas a pintar con pastel en la cara? 😂', 'Will you paint me with cake on my face? 😂', 'Sería mi mejor obra. 😄', 'It would be my best work. 😄'),
        o('tranquila', 'Es un deseo muy bonito.', 'That’s a lovely wish.', 'Como este momento.', 'Like this moment.')),
      paso('Gracias por hacer de hoy un día tranquilo y bonito.', 'Thank you for making today calm and lovely.',
        o('dulce', 'Feliz cumpleaños, Freja. 💗', 'Happy birthday, Freja. 💗', 'Gracias. De verdad. 🌿', 'Thank you. Truly. 🌿'),
        o('chistosa', 'Y con pastel, que es lo importante.', 'And with cake, which is what matters.', 'Sí, el pastel ayudó. 😄', 'Yes, the cake helped. 😄'),
        o('tranquila', 'Que tengas un año en calma.', 'May you have a peaceful year.', 'Y tú también. 🌿', 'You too. 🌿'))),
    'kasia.cumple': cumple(
      paso('¿Pastel? Okay, me ganaste. Esto está muy bien hecho. 🎂', 'Cake? Okay, you got me. This is very well done. 🎂',
        o('dulce', 'Todo para mi fashionista favorita. 💗', 'Anything for my favorite fashionista. 💗', 'Ay, ya. Me derretiste. 💗', 'Oh, stop. You melted me. 💗'),
        o('chistosa', 'Y combina con tu look, obvio.', 'And it matches your outfit, obviously.', 'Obvio. Si no, no me lo como. 😂', 'Obviously. Otherwise I wouldn’t eat it. 😂'),
        o('tranquila', 'Feliz cumpleaños, Kasia.', 'Happy birthday, Kasia.', 'Gracias. En serio, gracias.', 'Thanks. Seriously, thank you.')),
      paso('Te digo la verdad: me encanta que te acuerdes de estas cosas.', 'I’ll be honest: I love that you remember these things.',
        o('dulce', 'Siempre me voy a acordar.', 'I’ll always remember.', 'Más te vale. 😌💗', 'You’d better. 😌💗'),
        o('chistosa', 'Lo anoté en mi agenda con letras doradas.', 'I wrote it in my planner in gold letters.', 'Así me gusta. 😂', 'That’s what I like. 😂'),
        o('tranquila', 'Eres importante para mí.', 'You’re important to me.', 'Tú también para mí.', 'You are to me too.')),
      paso('Este año tú y yo vamos a tener los mejores looks de la ciudad.', 'This year you and I will have the best outfits in town.',
        o('dulce', '¡Juntas siempre! 💗', 'Always together! 💗', '¡Siempre! 💗', 'Always! 💗'),
        o('chistosa', 'La ciudad no está lista.', 'The city isn’t ready.', 'Nunca lo está. 😎', 'It never is. 😎'),
        o('tranquila', 'Contigo de asesora, seguro.', 'With you as my stylist, for sure.', 'Hecho. 😌', 'Done. 😌'))),
    'liesel.cumple': cumple(
      paso('¿Un pastel para mí? Yo siempre regalo flores… y hoy me regalan a mí. 🥹🌷', 'A cake for me? I’m always the one giving flowers… and today someone’s giving to me. 🥹🌷',
        o('dulce', 'Te toca recibir un poquito. 💗', 'It’s your turn to receive a little. 💗', 'Me encanta este turno. 💗', 'I love this turn. 💗'),
        o('chistosa', 'Y no tiene espinas, te lo prometo.', 'And it has no thorns, I promise.', '¡Jaja! Mejor que una rosa. 🌹', 'Haha! Better than a rose. 🌹'),
        o('tranquila', 'Pide un deseo, Liesel.', 'Make a wish, Liesel.', 'Ya lo pedí. Tiene pétalos. 🌷', 'I did. It has petals. 🌷')),
      paso('Este año quiero un jardín pequeñito, con girasoles.', 'This year I want a tiny garden, with sunflowers.',
        o('dulce', 'Te ayudo a plantarlos.', 'I’ll help you plant them.', '¿De verdad? Qué ilusión. 🌻', 'Really? I’m so excited. 🌻'),
        o('chistosa', 'Girasoles que sí quepan por la puerta. 😂', 'Sunflowers that actually fit through the door. 😂', '¡Prometo medirlos antes! 😂', 'I promise to measure them first! 😂'),
        o('tranquila', 'Suena a un año muy bonito.', 'That sounds like a lovely year.', 'Con días como hoy, seguro.', 'With days like today, for sure.')),
      paso('Gracias por hacerme sentir tan especial. 🌷', 'Thank you for making me feel so special. 🌷',
        o('dulce', 'Es que lo eres. Feliz cumple. 💗', 'Because you are. Happy birthday. 💗', '💗', '💗'),
        o('chistosa', 'Mañana regresas a regalar flores, ¿eh?', 'Tomorrow you go back to giving flowers, okay?', '¡Mañana te traigo un ramo! 😂🌷', 'Tomorrow I’m bringing you a bouquet! 😂🌷'),
        o('tranquila', 'Que florezca todo este año.', 'May everything bloom this year.', 'Qué bonito deseo. 🌷', 'What a lovely wish. 🌷'))),
    'saskia.cumple': cumple(
      paso('¡Un pastel! Espera, espera, primero la foto. 📸🎂', 'A cake! Wait, wait, photo first. 📸🎂',
        o('dulce', 'Sal tú también, cumpleañera. 💗', 'You get in the photo too, birthday girl. 💗', '¡Juntas! 📸💗', 'Together! 📸💗'),
        o('chistosa', 'Antes de que se derritan las velas. 😂', 'Before the candles melt. 😂', '¡Rápido, rápido! 😂', 'Quick, quick! 😂'),
        o('tranquila', 'Ahora sí, pide un deseo.', 'Okay, now make a wish.', 'Ya lo pedí… es un viaje. ✈️', 'Done… it’s a trip. ✈️')),
      paso('Este año quiero conocer un lugar nuevo cada mes.', 'This year I want to visit a new place every month.',
        o('dulce', 'Y mandarme fotos de todos.', 'And send me photos of all of them.', '¡Mejor ven conmigo! 💗', 'Better yet, come with me! 💗'),
        o('chistosa', 'Empieza por la panadería nueva.', 'Start with the new bakery.', '¡Aventura nivel experto! 😂', 'Expert-level adventure! 😂'),
        o('tranquila', 'Suena a un año lleno de historias.', 'That sounds like a year full of stories.', 'Y tú vas a estar en muchas. 📸', 'And you’ll be in lots of them. 📸')),
      paso('Gracias por esto. Lo voy a guardar en mi álbum favorito.', 'Thanks for this. I’m saving it in my favorite album.',
        o('dulce', 'Feliz cumple, Saskia. 💗', 'Happy birthday, Saskia. 💗', '¡Gracias! 💗', 'Thank you! 💗'),
        o('chistosa', 'Con la foto donde salgo con los ojos cerrados. 😂', 'With the photo where my eyes are closed. 😂', '¡Esa es la mejor! 😂', 'That’s the best one! 😂'),
        o('tranquila', 'Que tengas un año de aventuras.', 'May you have a year of adventures.', 'Contigo, seguro. 📸', 'With you, for sure. 📸'))),
    'alina.cumple': cumple(
      paso('Un pastel… y velitas. Qué detalle tan bonito.', 'A cake… with candles. What a lovely gesture.',
        o('dulce', 'Te mereces todos los detalles. 💗', 'You deserve every little gesture. 💗', 'Me haces sonrojar. 🎹', 'You’re making me blush. 🎹'),
        o('chistosa', 'Lo escogí porque es elegante, como tú.', 'I picked it because it’s elegant, like you.', 'Jaja. Es un pastel con estilo. 😌', 'Haha. It’s a stylish cake. 😌'),
        o('tranquila', 'Feliz cumpleaños, Alina.', 'Happy birthday, Alina.', 'Gracias. De verdad.', 'Thank you. Truly.')),
      paso('Esta mañana toqué una pieza nueva en el piano. Era alegre, como hoy.', 'This morning I played a new piece on the piano. It was cheerful, like today.',
        o('dulce', 'Me encantaría escucharla.', 'I’d love to hear it.', 'La próxima vez la toco para ti. 🎹', 'Next time I’ll play it for you. 🎹'),
        o('chistosa', '¿Se llama «Pastel en re mayor»?', 'Is it called “Cake in D major”?', 'Ahora sí. 😄', 'It is now. 😄'),
        o('tranquila', 'Qué bonita forma de empezar el día.', 'What a lovely way to start the day.', 'Y qué bonita forma de terminarlo.', 'And what a lovely way to end it.')),
      paso('Gracias por notar los detalles. Yo también los noto en ti.', 'Thank you for noticing the little things. I notice them in you too.',
        o('dulce', 'Eso me hace muy feliz. 💗', 'That makes me so happy. 💗', 'A mí también. 🎹', 'Me too. 🎹'),
        o('chistosa', '¿Cómo que se me cayó el pastel en el zapato?', 'Like the cake I dropped on my shoe?', 'Ese detalle también. 😄', 'That detail too. 😄'),
        o('tranquila', 'Feliz año nuevo para ti.', 'Happy new year to you.', 'Para las dos. 🎹', 'For both of us. 🎹'))),
    'mama.cumple': cumple(
      paso('¡Hija! ¿Un pastel para mí? Ay, ya me hiciste llorar. 🥹', 'Sweetheart! A cake for me? Oh, you’ve made me cry. 🥹',
        o('dulce', 'Feliz cumpleaños, mamá. Te quiero. 💗', 'Happy birthday, Mom. I love you. 💗', 'Y yo a ti, mi niña, con todo el corazón.', 'And I love you, my girl, with all my heart.'),
        o('chistosa', 'No llores, que se apagan las velas. 😂', 'Don’t cry, you’ll put out the candles. 😂', '¡Jaja! Ya, ya, ya soplo. 😂', 'Haha! Okay, okay, I’ll blow. 😂'),
        o('tranquila', 'Pide un deseo, mamá.', 'Make a wish, Mom.', 'Ya lo tengo: que seas muy feliz.', 'I already have it: that you’re very happy.')),
      paso('¿Sabes cuál es mi mejor regalo? Verte así de bien.', 'You know what my best present is? Seeing you doing so well.',
        o('dulce', 'Todo te lo debo a ti.', 'I owe it all to you.', 'Lo hiciste tú solita. 🤍', 'You did it all by yourself. 🤍'),
        o('chistosa', '¿Mejor que el pastel?', 'Better than the cake?', 'Bueno… casi. 😂', 'Well… almost. 😂', 'sopa'),
        o('tranquila', 'Me alegra que estés orgullosa.', 'I’m glad you’re proud.', 'Muchísimo, hija.', 'So very much, sweetheart.')),
      paso('Gracias por este día tan bonito. Lo voy a recordar siempre.', 'Thank you for such a lovely day. I’ll always remember it.',
        o('dulce', 'Y yo. Feliz cumple, mamá. 🤍', 'Me too. Happy birthday, Mom. 🤍', '🤍', '🤍'),
        o('chistosa', 'El próximo año, pastel de tres pisos.', 'Next year, a three-tier cake.', '¡Te tomo la palabra! 😂', 'I’m holding you to it! 😂'),
        o('tranquila', 'Que tengas un año muy tranquilo.', 'May you have a very peaceful year.', 'Contigo cerca, seguro.', 'With you close by, for sure.'))),
    'mentora.cumple': cumple(
      paso('Querida, te acordaste de mi cumpleaños. Qué detalle.', 'Dear, you remembered my birthday. How thoughtful.',
        o('dulce', '¡Feliz cumpleaños, Ilona! 💗', 'Happy birthday, Ilona! 💗', 'Gracias, querida. Me alegraste el día.', 'Thank you, dear. You made my day.'),
        o('chistosa', 'Lo tenía anotado con letra elegante.', 'I had it written down in elegant handwriting.', 'Como debe ser. 😌', 'As it should be. 😌'),
        o('tranquila', 'Que tengas un día muy bonito.', 'I hope you have a lovely day.', 'Ya lo está siendo.', 'It already is.')),
      paso('A mi edad, los cumpleaños se disfrutan despacio, con té y buena compañía.', 'At my age, birthdays are savored slowly, with tea and good company.',
        o('dulce', 'Me encantaría acompañarte en uno.', 'I’d love to share one with you.', 'Lo haremos, te lo prometo.', 'We will, I promise.'),
        o('chistosa', '¿Y con sombrero bien sujeto?', 'And with a hat held on tight?', 'Siempre, desde aquel día. 😂', 'Always, ever since that day. 😂'),
        o('tranquila', 'Suena perfecto.', 'That sounds perfect.', 'Lo es.', 'It is.')),
      paso('Gracias por llamarme. Tu voz es un buen regalo.', 'Thank you for calling. Your voice is a lovely present.',
        o('dulce', 'Gracias por todo lo que me enseñas. 🤍', 'Thank you for everything you teach me. 🤍', 'Aprendo de ti también, querida.', 'I learn from you too, dear.'),
        o('chistosa', 'Te canto la canción completa otro día. 😂', 'I’ll sing you the whole song another day. 😂', 'Lo esperaré con gusto. 😌', 'I’ll look forward to it. 😌'),
        o('tranquila', 'Feliz cumpleaños, de corazón.', 'Happy birthday, from the heart.', 'Gracias. ✨', 'Thank you. ✨'))),
    'fiesta': cumple(
      paso('¡SORPRESA! 🎉 ¡Feliz cumpleaños! Te estábamos esperando con pastel.', 'SURPRISE! 🎉 Happy birthday! We were waiting for you with cake.',
        o('dulce', '¡No puede ser! Las quiero muchísimo. 💗', 'No way! I love you all so much. 💗', '¡Y nosotras a ti! 💗', 'And we love you! 💗'),
        o('chistosa', '¿Todo esto para mí? ¿Segura que no se equivocaron? 😂', 'All this for me? Sure you’ve got the right person? 😂', '¡Segurísimas! 😂', 'Absolutely sure! 😂'),
        o('tranquila', 'No me lo esperaba. Gracias.', 'I didn’t see this coming. Thank you.', 'Esa era la idea. 🎂', 'That was the plan. 🎂')),
      paso('¡Pide un deseo antes de soplar!', 'Make a wish before you blow!',
        o('dulce', 'Ya lo tengo: más días así, con ustedes.', 'Got it: more days like this, with all of you.', '¡Concedido! 💗', 'Granted! 💗'),
        o('chistosa', 'Deseo… ¡otro pastel! 😂', 'I wish for… another cake! 😂', '¡Ese deseo sí se cumple! 😂', 'That wish we can grant! 😂'),
        o('tranquila', 'Es secreto, para que se cumpla.', 'It’s a secret, so it comes true.', 'Bien pensado. 🌿', 'Smart thinking. 🌿')),
      paso('Gracias por ser como eres. ¡Por muchos años más juntas!', 'Thank you for being who you are. Here’s to many more years together!',
        o('dulce', 'Este es el mejor cumpleaños de mi vida. 💗', 'This is the best birthday of my life. 💗', '¡Y apenas empieza! 🎉', 'And it’s only just beginning! 🎉'),
        o('chistosa', 'Ahora sí, ¿quién parte el pastel?', 'Okay, now who’s cutting the cake?', '¡Tú, cumpleañera! 😂', 'You, birthday girl! 😂'),
        o('tranquila', 'Gracias por estar aquí.', 'Thank you for being here.', 'Siempre. 🎂', 'Always. 🎂'))),
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
