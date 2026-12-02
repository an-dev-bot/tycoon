/* Pláticas de la florería: temas de siempre, los de cada una, el plan del grupo y lo que acaban de hacer ahí. */
(function (root) {
  'use strict';
  const BB = root.BB, PL = BB.PLATICAS, pz = PL.piezas;
  const t = (es, en) => ({ es, en });
  const tm = (es, en, d, c, q) => ({ dice: t(es, en), op: { dulce: t(d[0], d[1]), chistosa: t(c[0], c[1]), tranquila: t(q[0], q[1]) } });
  pz.tema = pz.tema || {};
  pz.temaDe = pz.temaDe || {};

  // temas de siempre en la florería: lo que dice ella y una respuesta de cada tono
  pz.tema.floreria = [
    tm('Huele a rosas y a tierra mojada. 🌹 Me quiero quedar aquí todo el día.', 'It smells like roses and damp soil. 🌹 I want to stay here all day.',
      ['Entonces nos quedamos juntas.', 'Then we’ll stay together.'], ['Yo me escondo entre los girasoles.', 'I’ll hide among the sunflowers.'], ['Es el olor más fresco del mundo.', 'It’s the freshest smell in the world.']),
    tm('¿Cuál es tu flor favorita? Yo no puedo escoger solo una. 🌷', 'What’s your favorite flower? I can’t pick just one. 🌷',
      ['Hoy, la que tú escojas.', 'Today, whichever one you pick.'], ['El girasol, porque siempre anda de buenas.', 'Sunflowers, they’re always in a good mood.'], ['Los tulipanes. Son tan sencillos y bonitos.', 'Tulips. They’re so simple and pretty.']),
    tm('Mira esos girasoles: todos voltean hacia la ventana. 🌻', 'Look at those sunflowers: they’re all turned toward the window. 🌻',
      ['Igual que yo cuando entras tú.', 'Just like me when you walk in.'], ['Están chismeando con el sol.', 'They’re gossiping with the sun.'], ['Buscan la luz. Me gusta eso.', 'They’re looking for the light. I like that.']),
    tm('La florista me dejó escoger un listón para el papel. ¿Rosa o lila? 🎀', 'The florist let me choose a ribbon for the wrapping paper. Pink or lilac? 🎀',
      ['Rosa, como tus mejillas ahorita.', 'Pink, like your cheeks right now.'], ['Los dos. Moño doble, más elegante.', 'Both. Double bow, extra fancy.'], ['Lila. Combina con la lavanda.', 'Lilac. It goes with the lavender.']),
    tm('Las plantas colgantes parecen cortinas verdes. 🌿', 'The hanging plants look like green curtains. 🌿',
      ['Y tú te asomas entre ellas como en un cuento.', 'And you peek through them like in a fairy tale.'], ['Cuidado, una casi me despeina.', 'Careful, one almost messed up my hair.'], ['Le dan mucha paz al lugar.', 'They make the place so peaceful.']),
    tm('¿Me ayudas a regar? La regadera pesa más de lo que parece. 💧', 'Help me water? The watering can is heavier than it looks. 💧',
      ['Claro, la cargamos entre las dos.', 'Of course, we’ll carry it together.'], ['Riego yo, pero si me mojo los pies es culpa tuya.', 'I’ll water, but if I get my feet wet it’s your fault.'], ['Despacito, para no ahogar las flores.', 'Gently, so we don’t drown the flowers.']),
    tm('Las margaritas me recuerdan cuando jugaba a «me quiere, no me quiere». 🌼', 'Daisies remind me of playing “loves me, loves me not.” 🌼',
      ['Seguro siempre salía «te quiere».', 'I bet it always came out “loves me.”'], ['Yo hacía trampa y contaba los pétalos antes.', 'I used to cheat and count the petals first.'], ['Qué recuerdo tan bonito.', 'What a lovely memory.']),
    tm('Un manojo de lavanda en la mano y ya me siento tranquila. 💜', 'A bunch of lavender in my hand and I already feel calm. 💜',
      ['Contigo me pasa lo mismo.', 'Being with you does the same for me.'], ['Me voy a meter lavanda en todos los bolsillos.', 'I’m stuffing lavender in all my pockets.'], ['Huele a descanso. Respira hondo.', 'It smells like rest. Take a deep breath.']),
  ];

  // los temas de cada una en la florería (las respuestas son tuyas)
  for (const [id, l] of Object.entries({
    amelie: [
      tm('¡Hay rosas rosaditas! 🌸 Creo que estoy en el cielo.', 'There are pale pink roses! 🌸 I think I’m in heaven.',
        ['Y tú eres la flor más bonita de aquí.', 'And you’re the prettiest flower in here.'], ['Cuidado, no te vayas a mudar a la cubeta.', 'Careful, don’t move into the bucket.'], ['Son del tono más suave. Te quedan.', 'They’re the softest shade. They suit you.']),
      tm('Hice un ramito chiquito con tres margaritas. Es para ti. 🌼', 'I made a tiny bouquet with three daisies. It’s for you. 🌼',
        ['Lo voy a poner junto a mi ventana.', 'I’ll put it by my window.'], ['Tres margaritas: una para ti, una para mí y una de repuesto.', 'Three daisies: one for you, one for me and a spare.'], ['Gracias. Qué detalle tan lindo.', 'Thank you. What a lovely gesture.']),
      tm('¿Me ayudas a escoger un listón? Quiero el más rosa de todos. 🎀', 'Help me pick a ribbon? I want the pinkest one of all. 🎀',
        ['Este, que combina con tu sonrisa.', 'This one, it matches your smile.'], ['Ese es tan rosa que brilla en la oscuridad.', 'That one’s so pink it glows in the dark.'], ['El rosa pálido se ve muy delicado.', 'The pale pink looks so delicate.']),
      tm('Si fuera flor, creo que sería un tulipán. ¿Y tú?', 'If I were a flower, I think I’d be a tulip. What about you?',
        ['Yo sería la que crece junto a ti.', 'I’d be the one growing next to you.'], ['Yo, un girasol despeinado.', 'A messy-haired sunflower.'], ['Una margarita, sencilla y alegre.', 'A daisy, simple and cheerful.']),
    ],
    giulia: [
      tm('Chisme floral: los girasoles le dan la espalda a las rosas. ¡Drama en la florería! 🌻', 'Flower gossip: the sunflowers are turning their backs on the roses. Drama at the flower shop! 🌻',
        ['Tú con tus chismes me alegras el día.', 'Your gossip makes my day.'], ['Seguro las rosas dijeron algo espinoso.', 'The roses must have said something thorny.'], ['Solo buscan el sol, pobrecitas.', 'They’re just looking for the sun, poor things.']),
      tm('Le voy a llevar una amiga a Doña Rosa. Creo que se siente sola en mi ventana. 🌱', 'I’m bringing Lady Rose a friend. I think she’s lonely on my windowsill. 🌱',
        ['Qué tierna eres con tus plantas.', 'You’re so sweet with your plants.'], ['Que sea una planta con buena plática.', 'Make sure it’s a plant with good conversation.'], ['Una lavanda, para que huela rico.', 'A lavender, so it smells nice.']),
      tm('Mi horóscopo dijo «hoy recibirás flores». Solo digo. 🔮', 'My horoscope said “today you’ll receive flowers.” Just saying. 🔮',
        ['Entonces toma, este tulipán es tuyo.', 'Then here, this tulip is yours.'], ['Las estrellas ya están mandando indirectas.', 'The stars are dropping hints now.'], ['Pues acertó. Escoge la que quieras.', 'Well, it was right. Pick any one you like.']),
      tm('Plan: oler cada flor de la tienda y calificarlas del uno al diez. ¿Te apuntas?', 'Plan: smell every flower in the shop and rate them one to ten. You in?',
        ['Claro. Tú siempre tienes los mejores planes.', 'Of course. You always have the best plans.'], ['Las rosas ya se sacaron diez, son las consentidas.', 'The roses already got a ten, they’re the favorites.'], ['Vamos, pero despacito, para disfrutarlas.', 'Let’s, but slowly, to enjoy them.']),
    ],
    freja: [
      tm('Estoy dibujando un tulipán. Los pétalos tienen una curva muy difícil.', 'I’m drawing a tulip. The petals have such a tricky curve.',
        ['Te está quedando hermoso.', 'It’s turning out lovely.'], ['Dibújalo cerrado, es más fácil. 😂', 'Draw it closed, it’s easier. 😂'], ['Tómate tu tiempo, el tulipán no se mueve.', 'Take your time, the tulip isn’t going anywhere.']),
      tm('Las plantas colgantes se mueven despacito con el aire. Es como verlas respirar.', 'The hanging plants sway slowly in the air. It’s like watching them breathe.',
        ['Contigo todo se ve más poético.', 'With you, everything looks more poetic.'], ['Respiran mejor que yo en clase de yoga.', 'They breathe better than I do in yoga class.'], ['Sí, es muy tranquilo mirarlas.', 'Yes, it’s so calming to watch them.']),
      tm('La luz que pasa por los pétalos de rosa se vuelve rosita. ✨', 'The light coming through the rose petals turns pink. ✨',
        ['¿Me la pintas? La guardaría siempre.', 'Will you paint it for me? I’d keep it forever.'], ['Ahora tengo filtro rosa natural.', 'Now I’ve got a natural pink filter.'], ['No lo había notado. Qué bonito.', 'I hadn’t noticed. How lovely.']),
      tm('Me gusta el silencio de aquí. Solo se oye el agua de la regadera.', 'I like the quiet here. All you hear is the watering can.',
        ['Estar contigo en silencio es de lo más bonito.', 'Being quiet with you is the loveliest thing.'], ['Shhh… las flores están tomando agua.', 'Shhh… the flowers are having a drink.'], ['Sí. Solo escuchar y estar.', 'Yes. Just listening and being here.']),
    ],
    kasia: [
      tm('Esos tulipanes morados con papel crema. Combinación perfecta, sin discusión. 🧐', 'Those purple tulips with cream paper. Perfect combo, no debate. 🧐',
        ['Tú tienes el mejor ojo para los colores.', 'You have the best eye for color.'], ['Que los pongan en portada de revista.', 'Put them on a magazine cover.'], ['Sí, se ve muy elegante.', 'Yes, it looks so elegant.']),
      tm('Sinceramente: un girasol en el ojal es el accesorio más subestimado.', 'Honestly: a sunflower in your buttonhole is the most underrated accessory.',
        ['A ti te quedaría hermoso.', 'It would look beautiful on you.'], ['Un girasol entero ya no es accesorio, es acompañante.', 'A whole sunflower isn’t an accessory, it’s a plus-one.'], ['Con una margarita también queda lindo.', 'A daisy looks cute too.']),
      tm('Me manché la manga con polen de girasol. No estaba en mi plan de vestuario.', 'I got sunflower pollen on my sleeve. That wasn’t in my outfit plan.',
        ['Ven, te ayudo. Igual te ves guapísima.', 'Come here, I’ll help. You still look gorgeous.'], ['Dilo con seguridad: es un detalle de temporada.', 'Say it with confidence: it’s a seasonal detail.'], ['Con un pañuelito se quita fácil.', 'It comes right off with a tissue.']),
      tm('Te escogí una rosa blanca. Va con todo lo que te pones, ya lo revisé.', 'I picked you a white rose. It goes with everything you wear, I checked.',
        ['Gracias. Me la pongo hoy mismo.', 'Thank you. I’m wearing it today.'], ['Entonces ya eres mi estilista oficial.', 'So you’re my official stylist now.'], ['Qué detalle tan elegante. Gracias.', 'What an elegant gesture. Thanks.']),
    ],
    liesel: [
      tm('Aquí atan los ramos con rafia, como yo en mi florería. Me siento en casa. 🌿', 'They tie bouquets with raffia here, just like at my shop. I feel at home. 🌿',
        ['Tú haces que cualquier lugar se sienta así.', 'You make any place feel like that.'], ['Cuidado, te van a poner un delantal.', 'Careful, they’ll hand you an apron.'], ['Se nota que te encanta este mundo.', 'You can tell you love this world.']),
      tm('¿Sabías que los tulipanes siguen creciendo en el florero? Les encanta estirarse. 🌷', 'Did you know tulips keep growing in the vase? They love to stretch. 🌷',
        ['Me encanta todo lo que sabes de flores.', 'I love everything you know about flowers.'], ['Como yo en las mañanas.', 'Like me in the mornings.'], ['No lo sabía. Qué bonito.', 'I didn’t know that. How lovely.']),
      tm('La florista me dejó regar las plantas colgantes. Hablé con todas, obvio. 🌱', 'The florist let me water the hanging plants. I talked to all of them, obviously. 🌱',
        ['Seguro te escucharon con cariño.', 'I’m sure they listened with love.'], ['¿Y alguna te contestó?', 'And did any of them answer?'], ['Les hace bien. Se ven felices.', 'It does them good. They look happy.']),
      tm('Mi abuela decía que la lavanda guarda los buenos recuerdos. 💜', 'My grandma used to say lavender keeps good memories safe. 💜',
        ['Entonces hoy guardamos este, juntas.', 'Then let’s keep this one, together.'], ['Entonces necesito un ramo enorme.', 'Then I need a huge bunch.'], ['Tu abuela era muy sabia.', 'Your grandma was very wise.']),
    ],
    saskia: [
      tm('Foto rápida: tú entre los girasoles. ¡No te muevas! 📸', 'Quick photo: you among the sunflowers. Don’t move! 📸',
        ['Solo si sales tú también.', 'Only if you’re in it too.'], ['Estoy posando como girasol. ¿Se nota?', 'I’m posing like a sunflower. Can you tell?'], ['Con esta luz va a quedar hermosa.', 'With this light it’ll come out lovely.']),
      tm('Aposté conmigo misma a que olía todas las flores sin estornudar. Voy perdiendo. 🤧', 'I bet myself I could smell every flower without sneezing. I’m losing. 🤧',
        ['Hasta tus estornudos son tiernos.', 'Even your sneezes are cute.'], ['Fue la lavanda, hace trampa.', 'It was the lavender, she cheats.'], ['Toma, aquí tengo un pañuelito.', 'Here, I have a tissue.']),
      tm('Llegué tempranito para ver cuando bajan las flores del camión. ¡Valió la pena! 🌅', 'I came super early to watch the flowers come off the truck. Worth it! 🌅',
        ['La próxima vez me avisas y te acompaño.', 'Next time tell me and I’ll come with you.'], ['Yo llegué a la hora civilizada: la de las flores ya acomodadas.', 'I came at the civilized hour: flowers already arranged.'], ['Debió oler increíble a esa hora.', 'It must have smelled amazing at that hour.']),
      tm('¡Mira! Una abejita se metió y anda visitando las margaritas. 🐝', 'Look! A little bee came in and she’s visiting the daisies. 🐝',
        ['Tiene buen gusto, como tú.', 'She has good taste, like you.'], ['Seguro vino por su ramo.', 'She’s probably here for her bouquet.'], ['Qué ternura. Déjala trabajar tranquila.', 'So cute. Let her work in peace.']),
    ],
    alina: [
      tm('Escucha: el papel de envolver cruje como una partitura nueva.', 'Listen: the wrapping paper crinkles like a new music sheet.',
        ['Contigo hasta el papel suena bonito.', 'With you, even paper sounds lovely.'], ['¿Y el listón sería el violín?', 'And the ribbon would be the violin?'], ['Sí, lo escucho. Es muy suave.', 'Yes, I hear it. It’s so soft.']),
      tm('Este ramo tiene ritmo: alto, bajo, alto. Como un compás.', 'This bouquet has rhythm: tall, short, tall. Like a bar of music.',
        ['Tú lo ves todo con mucho cuidado.', 'You see everything with such care.'], ['El girasol es el solista, claramente.', 'The sunflower is the soloist, clearly.'], ['Tiene sentido. Se ve muy armonioso.', 'Makes sense. It looks so harmonious.']),
      tm('Antes de cada concierto me gusta tener una rosa junto al piano.', 'Before every recital I like to have a rose by the piano.',
        ['La próxima te la llevo yo.', 'Next time I’ll bring it to you.'], ['¿Y la rosa también se pone nerviosa?', 'And does the rose get nervous too?'], ['Qué bonita costumbre.', 'What a lovely habit.']),
      tm('La lavanda me ordena los pensamientos, como una escala bien tocada. 💜', 'Lavender puts my thoughts in order, like a well-played scale. 💜',
        ['Y a mí me tranquiliza estar contigo.', 'And being with you calms me.'], ['A mí me da antojo de galletas de lavanda.', 'It just makes me crave lavender cookies.'], ['Huele a calma. Respira despacito.', 'It smells like calm. Breathe slowly.']),
    ],
    mama: [
      tm('¿Te acuerdas de las margaritas que me traías del jardín cuando eras chiquita, hija?', 'Do you remember the daisies you used to bring me from the garden when you were little, sweetheart?',
        ['Y tú siempre las ponías en un vasito. 🤍', 'And you always put them in a little glass. 🤍'], ['Creo que algunas eran del jardín de la vecina. 😂', 'I think some were from the neighbor’s garden. 😂'], ['Claro que me acuerdo, mamá.', 'Of course I remember, Mom.']),
      tm('Llévate una planta para tu casa, hija. Te hace compañía y te limpia el aire.', 'Take a plant home, sweetheart. It keeps you company and cleans the air.',
        ['Gracias, mamá. Me la llevo y pienso en ti.', 'Thanks, Mom. I’ll take it and think of you.'], ['¿Y si se me olvida regarla? 😂', 'And if I forget to water it? 😂'], ['Sí, una colgante para la ventana.', 'Yes, a hanging one for the window.']),
      tm('Las rosas se cortan en diagonal, hija. Así toman más agua. Me lo enseñó tu abuela.', 'You cut roses on a slant, sweetheart. That way they drink more water. Your grandma taught me.',
        ['Y ahora tú me lo enseñas a mí. 🤍', 'And now you’re teaching me. 🤍'], ['Yo las cortaba como fuera y luego les pedía perdón.', 'I used to cut them any old way and then say sorry.'], ['Lo voy a recordar, mamá.', 'I’ll remember that, Mom.']),
      tm('Hija, cuando veo girasoles me acuerdo de tu sonrisa de niña.', 'Sweetheart, when I see sunflowers I remember your smile as a little girl.',
        ['Ay, mamá. Tú eres mi girasol. 🤍', 'Oh, Mom. You’re my sunflower. 🤍'], ['¿La de los dientes chuecos? 😂', 'The one with the crooked teeth? 😂'], ['Qué bonito lo que dices.', 'What a lovely thing to say.']),
    ],
    mentora: [
      tm('Las flores no se apuran para abrir, querida. Y aun así llegan a tiempo.', 'Flowers don’t rush to bloom, dear. And still, they’re always on time.',
        ['Gracias, lo voy a guardar conmigo. 🤍', 'Thank you, I’ll keep that with me. 🤍'], ['Entonces yo soy un capullo muy paciente.', 'Then I’m a very patient bud.'], ['Tiene mucho sentido.', 'That makes a lot of sense.']),
      tm('Un ramo sencillo, bien elegido, dice más que uno enorme.', 'A simple, well-chosen bouquet says more than a huge one.',
        ['Como tus consejos: cortitos y siempre a tiempo.', 'Like your advice: short and always right on time.'], ['Yo tiendo a decir demasiado con girasoles.', 'I tend to say way too much with sunflowers.'], ['Me gusta esa idea. Menos es más.', 'I like that idea. Less is more.']),
      tm('Me gusta venir cuando la florista apenas abre. Todo está recién regado.', 'I like coming just as the florist opens. Everything is freshly watered.',
        ['Me encantaría acompañarte alguna mañana.', 'I’d love to come with you some morning.'], ['Yo a esa hora sigo siendo una semillita dormida.', 'At that hour I’m still a sleepy little seed.'], ['Debe sentirse muy fresco.', 'It must feel so fresh.']),
      tm('Regala flores sin motivo, querida. Son las que más se recuerdan.', 'Give flowers for no reason, dear. Those are the ones people remember most.',
        ['Entonces esta es para ti, sin motivo. 🤍', 'Then this one’s for you, for no reason. 🤍'], ['Ya tengo excusa para regalar flores diario.', 'Now I have an excuse to give flowers every day.'], ['Qué bonita forma de verlo.', 'What a lovely way to see it.']),
    ],
  })) (pz.temaDe[id] = pz.temaDe[id] || {}).floreria = l;

  // chat de grupo: invitación a la florería (vive en PL.piezas.grupo.plan)
  if (pz.grupo && pz.grupo.plan) {
    pz.grupo.plan.floreria = [
      t('¿Vamos hoy a la florería? Llegaron tulipanes nuevos. 🌷', 'Flower shop today? New tulips just came in. 🌷'),
      t('¡Plan! Hoy hacemos coronas de flores en la florería, ¿quién viene? 🌼', 'Plan! Flower crowns at the flower shop today, who’s in? 🌼'),
    ];
  }

  // pláticas sobre lo que acaban de hacer en la florería (se suman a las que ya hay)
  pz.temaAct = pz.temaAct || {};
  Object.assign(pz.temaAct, {
    armarRamo: [
      tm('¡Qué bonito te quedó el ramo! Pusiste los tulipanes justo en medio. 💐', 'Your bouquet came out so pretty! You put the tulips right in the middle. 💐',
        ['Lo armé pensando en ti.', 'I made it thinking of you.'], ['Los tulipanes pidieron el lugar de honor.', 'The tulips demanded the place of honor.'], ['Gracias. Me gustó hacerlo con calma.', 'Thanks. I liked taking my time with it.']),
      tm('Te vi pelear con el listón del ramo. Al final el moño quedó perfecto. 🎀', 'I saw you wrestling with the bouquet ribbon. The bow came out perfect in the end. 🎀',
        ['Porque tú me echabas porras.', 'Because you were cheering me on.'], ['El listón y yo ya hicimos las paces.', 'The ribbon and I have made peace.'], ['Sí, a la tercera quedó.', 'Yes, third time was the charm.']),
      tm('Me encantó verte armar el ramo, flor por flor, con tanto cuidado.', 'I loved watching you put the bouquet together, flower by flower, so carefully.',
        ['Contigo al lado, todo me queda más bonito.', 'With you next to me, everything comes out prettier.'], ['Fue arte. Bueno, casi arte.', 'It was art. Well, almost art.'], ['Sí, me relajó mucho.', 'Yes, it was very relaxing.']),
    ],
    coronaFlores: [
      tm('¡Tu corona de flores te queda hermosa! Pareces hada del bosque. 🌼', 'Your flower crown looks beautiful on you! You look like a forest fairy. 🌼',
        ['Si tú lo dices, me la dejo todo el día.', 'If you say so, I’m wearing it all day.'], ['Ahora exijo que me digan «Su Majestad Margarita».', 'Now I demand to be called “Her Majesty Daisy.”'], ['Gracias. Las margaritas se acomodaron solitas.', 'Thanks. The daisies just fell into place.']),
      tm('Tu corona se te resbalaba hacia un ojo y tú, muy digna. 😂', 'Your crown kept sliding over one eye and you stayed so dignified. 😂',
        ['Valió la pena con tal de oírte reír.', 'Worth it to hear you laugh.'], ['Era estilo pirata floral. Muy moderno.', 'It was floral pirate style. Very modern.'], ['Ya la ajusté. Ahora sí se queda.', 'I fixed it. Now it stays put.']),
      tm('¿Me enseñas a tejer los tallos como tú? Tu corona quedó perfecta.', 'Will you teach me to weave the stems like you did? Your crown came out perfect.',
        ['Claro. Y luego te hago una a ti.', 'Of course. And then I’ll make one for you.'], ['Te enseño, pero el secreto es no rendirse en la quinta margarita.', 'I’ll teach you, but the secret is not giving up at daisy number five.'], ['Sí, vamos tallo por tallo.', 'Yes, let’s go stem by stem.']),
    ],
    olerFlores: [
      tm('Te quedaste con los ojos cerrados oliendo las rosas. Te veías tan tranquila. 🌹', 'You stood there with your eyes closed smelling the roses. You looked so peaceful. 🌹',
        ['Es que contigo al lado me siento así.', 'That’s how I feel with you next to me.'], ['Casi me quedo dormida de pie, como caballo.', 'I almost fell asleep standing up, like a horse.'], ['Huelen tan suave que el mundo se calla.', 'They smell so soft the world goes quiet.']),
      tm('Oliste la lavanda tan de cerca que te quedó una florecita en la nariz. 💜', 'You smelled the lavender so closely you got a little blossom on your nose. 💜',
        ['La dejo ahí si te hace sonreír.', 'I’ll leave it there if it makes you smile.'], ['Es mi nuevo accesorio. Muy exclusivo.', 'It’s my new accessory. Very exclusive.'], ['Ups. Valió la pena, olía riquísimo.', 'Oops. Worth it, it smelled lovely.']),
      tm('¿Cuál flor te gustó más cuando te paraste a olerlas? Yo voto por la lavanda.', 'Which flower did you like best when you stopped to smell them? I vote lavender.',
        ['La que tú me acercaste. Esa fue mi favorita.', 'The one you held up for me. That was my favorite.'], ['Los girasoles. Huelen a verano y a siesta.', 'The sunflowers. They smell like summer and naps.'], ['Las rosas. Su olor es muy suave.', 'The roses. Their scent is so gentle.']),
    ],
    ramosJuntas: [
      tm('Me encantó el ramo que me hiciste. Y a ti, ¿te gustó el mío? 💐', 'I love the bouquet you made me. And did you like mine? 💐',
        ['Es el más bonito que me han dado.', 'It’s the prettiest one anyone’s ever given me.'], ['Lo voy a cuidar más que a mis plantas. Lo cual no es mucho.', 'I’ll take better care of it than my plants. Which isn’t saying much.'], ['Me encantó. Se nota que lo hiciste con calma.', 'I love it. You can tell you took your time.']),
      tm('¡Las dos escogimos girasoles para el ramo de la otra! Pensamos igual. 🌻', 'We both picked sunflowers for each other’s bouquet! We think alike. 🌻',
        ['Es que nos conocemos muy bien.', 'That’s because we know each other so well.'], ['La florista se va a quedar sin girasoles.', 'The florist is going to run out of sunflowers.'], ['Se ven muy alegres juntos.', 'They look so cheerful together.']),
      tm('Me gustó armar un ramo pensando en ti. Escogí cada flor por algo.', 'I loved making a bouquet thinking of you. I picked each flower for a reason.',
        ['Yo también. La rosa es por lo dulce que eres.', 'Me too. The rose is for how sweet you are.'], ['El mío tiene una margarita chueca, como yo.', 'Mine has a crooked daisy, just like me.'], ['Qué bonito. Lo pongo en agua en cuanto llegue.', 'How lovely. I’ll put it in water as soon as I get home.']),
    ],
    coronasJuntas: [
      tm('¡Ahora tenemos coronas de flores iguales! Somos las reinas del lugar. 👑', 'Now we have matching flower crowns! We’re the queens of the place. 👑',
        ['Contigo, ser reina es más divertido.', 'Being queen is more fun with you.'], ['Primera orden real: más lavanda para todas.', 'First royal decree: more lavender for everyone.'], ['Se ven muy bonitas juntas.', 'They look so pretty together.']),
      tm('Me pusiste tu corona y yo te puse la mía. Fue como una ceremonia. 🌼', 'You put your crown on me and I put mine on you. It felt like a ceremony. 🌼',
        ['Una ceremonia muy nuestra. La más bonita.', 'A ceremony all our own. The loveliest kind.'], ['Solo faltaron trompetas. Y una alfombra roja.', 'All that was missing was trumpets. And a red carpet.'], ['Sí, fue un momento muy tierno.', 'Yes, it was such a sweet moment.']),
      tm('Perdón, a tu corona le puse demasiados girasoles. Parece un sol. 🌻', 'Sorry, I put too many sunflowers on your crown. It looks like a sun. 🌻',
        ['Así me siento contigo: brillante.', 'That’s how I feel with you: glowing.'], ['Ahora todos me van a seguir como girasoles.', 'Now everyone will follow me around like sunflowers.'], ['Me encanta así. Es muy alegre.', 'I love it like this. It’s so cheerful.']),
    ],

    // ── florería, citas con tu novia ──
    ramoNovia: [
      tm('¿Escogiste este ramo para mí? Amor, me lo voy a quedar para siempre. 💐', 'You picked this bouquet for me? Love, I’m keeping it forever. 💐',
        ['Cada flor la escogí pensando en ti.', 'I picked every flower thinking of you.'], ['Lo secamos y lo enmarcamos, así sí dura para siempre.', 'We’ll dry it and frame it, so it really lasts forever.'], ['Me alegra que te guste, amor.', 'I’m so glad you like it, love.']),
      tm('Me puse roja cuando me diste el ramo frente a la florista. 😳💗', 'I turned red when you gave me the bouquet in front of the florist. 😳💗',
        ['Te ves todavía más bonita así.', 'You look even prettier like that.'], ['La florista también se sonrojó, lo vi.', 'The florist blushed too, I saw it.'], ['Me encantó dártelo. Toma mi mano.', 'I loved giving it to you. Take my hand.']),
      tm('Con mi ramo en una mano y tu mano en la otra. No necesito nada más. 🌷', 'My bouquet in one hand and your hand in the other. I need nothing else. 🌷',
        ['Yo tampoco. Contigo lo tengo todo.', 'Me neither. With you I have everything.'], ['Cuidado, que el ramo está celoso de mi mano.', 'Careful, the bouquet is jealous of my hand.'], ['Caminemos así, despacito, de regreso.', 'Let’s walk back like this, nice and slow.']),
    ],
    florPelo: [
      tm('Me pusiste una margarita detrás de la oreja. Ya no me la quito nunca. 🌼', 'You tucked a daisy behind my ear. I’m never taking it out. 🌼',
        ['Te queda hermosa. Igual que tú.', 'It looks beautiful on you. Just like you.'], ['Mañana te pongo un girasol completo.', 'Tomorrow I’ll tuck in a whole sunflower.'], ['Se ve muy dulce en tu pelo.', 'It looks so sweet in your hair.']),
      tm('Cuando me acomodaste la flor en el pelo, se me aceleró el corazón. 💗', 'When you tucked the flower in my hair, my heart skipped. 💗',
        ['El mío también, amor.', 'Mine did too, love.'], ['Fue la lavanda, es muy intensa.', 'It was the lavender, she’s very intense.'], ['Fue un momento muy bonito.', 'It was such a lovely moment.']),
      tm('¿Cómo me veo con la rosita en el pelo? Dime la verdad.', 'How do I look with the little rose in my hair? Tell me the truth.',
        ['La verdad: eres lo más bonito de la florería.', 'The truth: you’re the prettiest thing in the flower shop.'], ['La verdad: la rosa está presumiendo que está contigo.', 'The truth: the rose is showing off that it’s with you.'], ['Te ves hermosa, amor.', 'You look beautiful, love.']),
    ],
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
