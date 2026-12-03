/* Mini-histoires : « L'aventure de Léa », une étudiante lyonnaise qui passe un an en Espagne.
   lines : [personnage, espagnol, français] — le personnage « N » est le narrateur.
   gl    : petit lexique des mots qui ne sont pas (encore) dans les cartes.
   quiz  : [question, bonne réponse, [mauvaises réponses]]. */
window.HISTORIAS = [
  /* ---------------- A1 ---------------- */
  {
    id: 'llegada', level: 'A1', icon: '✈️', title: 'Llegada a Madrid', fr: 'Arrivée à Madrid', place: 'Aéroport de Madrid-Barajas',
    cast: { L: 'Léa', T: 'Le chauffeur de taxi' },
    lines: [
      ['N', 'Léa es francesa. Hoy llega a Madrid para estudiar español.', "Léa est française. Aujourd'hui, elle arrive à Madrid pour étudier l'espagnol."],
      ['T', '¡Buenos días! ¿Adónde vamos?', 'Bonjour ! On va où ?'],
      ['L', 'Buenos días. A la calle Mayor, número diez, por favor.', "Bonjour. Rue Mayor, numéro dix, s'il vous plaît."],
      ['T', 'Muy bien. ¿Eres de aquí?', "Très bien. Tu es d'ici ?"],
      ['L', 'No, soy de Lyon. Soy estudiante.', 'Non, je suis de Lyon. Je suis étudiante.'],
      ['T', '¡Hablas muy bien español!', 'Tu parles très bien espagnol !'],
      ['L', 'Gracias, pero hablo un poco despacio.', 'Merci, mais je parle un peu lentement.'],
      ['T', 'No pasa nada. Mira, este es el centro de Madrid.', "Ce n'est pas grave. Regarde, voici le centre de Madrid."],
      ['L', '¡Qué bonito! ¿Cuánto es?', "Que c'est beau ! C'est combien ?"],
      ['T', 'Son treinta euros.', 'Ça fait trente euros.'],
      ['L', 'Aquí tiene. ¡Muchas gracias y adiós!', 'Voilà. Merci beaucoup et au revoir !']
    ],
    gl: { 'adónde': 'où (direction)', 'despacio': 'lentement', 'no pasa nada': "ce n'est pas grave", 'mira': 'regarde', 'aquí tiene': 'voilà (vouvoiement)', 'llega': 'elle arrive' },
    quiz: [
      ["D'où vient Léa ?", 'De Lyon', ['De Paris', 'De Madrid']],
      ['Pourquoi est-elle à Madrid ?', "Pour étudier l'espagnol", ['Pour travailler', 'Pour les vacances']],
      ['Combien coûte le taxi ?', '30 euros', ['13 euros', '10 euros']]
    ]
  },
  {
    id: 'piso', level: 'A1', icon: '🏠', title: 'El piso de Lucía', fr: "L'appartement de Lucía", place: 'Un appartement, calle Mayor',
    cast: { L: 'Léa', U: 'Lucía' },
    lines: [
      ['U', '¡Hola! Tú eres Léa, ¿verdad? Yo soy Lucía.', "Salut ! Tu es Léa, c'est ça ? Moi, c'est Lucía."],
      ['L', '¡Hola, Lucía! Encantada.', 'Salut Lucía ! Enchantée.'],
      ['U', 'Encantada. Pasa, pasa. Esta es la cocina y aquí está el salón.', "Enchantée. Entre, entre. Voici la cuisine, et ici c'est le salon."],
      ['L', 'El piso es muy grande. ¿Y mi habitación?', "L'appartement est très grand. Et ma chambre ?"],
      ['U', 'Tu habitación está al final del pasillo. Tiene una ventana a la calle.', 'Ta chambre est au bout du couloir. Elle a une fenêtre sur la rue.'],
      ['L', '¡Me gusta mucho! ¿Dónde está el baño?', 'Elle me plaît beaucoup ! Où est la salle de bain ?'],
      ['U', 'El baño está a la derecha. ¿Tienes hambre?', 'La salle de bain est à droite. Tu as faim ?'],
      ['L', 'Sí, un poco.', 'Oui, un peu.'],
      ['U', 'Hay pan, queso y fruta en la nevera. ¡Esta es tu casa!', 'Il y a du pain, du fromage et des fruits dans le frigo. Tu es chez toi !'],
      ['L', 'Muchas gracias, Lucía. Eres muy simpática.', 'Merci beaucoup, Lucía. Tu es très sympa.']
    ],
    gl: { 'verdad': "vrai (¿verdad? = c'est ça ?)", 'pasa': 'entre', 'pasillo': 'couloir', 'al final del': 'au bout du', 'derecha': 'droite', 'nevera': 'frigo', 'ventana': 'fenêtre' },
    quiz: [
      ['Où est la chambre de Léa ?', 'Au bout du couloir', ['À côté de la cuisine', 'À gauche du salon']],
      ["Qu'y a-t-il dans le frigo ?", 'Du pain, du fromage et des fruits', ['Du lait et des œufs', 'Rien du tout']],
      ['Comment Léa trouve-t-elle Lucía ?', 'Très sympa', ['Fatiguée', 'Pressée']]
    ]
  },
  {
    id: 'bar', level: 'A1', icon: '☕', title: 'Desayuno en el bar', fr: 'Petit-déjeuner au bar', place: 'Un bar du quartier',
    cast: { L: 'Léa', U: 'Lucía', C: 'Le serveur' },
    lines: [
      ['N', 'Es sábado por la mañana. Léa y Lucía desayunan en un bar del barrio.', 'Nous sommes samedi matin. Léa et Lucía prennent le petit-déjeuner dans un bar du quartier.'],
      ['C', '¡Buenos días, chicas! ¿Qué os pongo?', 'Bonjour les filles ! Je vous sers quoi ?'],
      ['U', 'Para mí, un café con leche y una tostada con tomate.', 'Pour moi, un café au lait et une tartine à la tomate.'],
      ['L', 'Yo quiero un zumo de naranja y un cruasán, por favor.', "Moi, je veux un jus d'orange et un croissant, s'il vous plaît."],
      ['C', '¿El zumo, natural?', 'Le jus, pressé ?'],
      ['L', 'Sí, natural.', 'Oui, pressé.'],
      ['U', 'En España desayunamos poco, pero comemos mucho a las dos o a las tres.', 'En Espagne, on prend un petit-déjeuner léger, mais on déjeune beaucoup à deux ou trois heures.'],
      ['L', '¿A las tres? ¡En Francia comemos a las doce!', 'À trois heures ? En France, on déjeune à midi !'],
      ['C', 'Aquí tenéis. ¿Algo más?', 'Voilà pour vous. Autre chose ?'],
      ['U', 'No, gracias. ¿Me cobras, por favor?', "Non merci. Je peux payer, s'il te plaît ?"],
      ['C', 'Son seis euros con cincuenta.', 'Ça fait six euros cinquante.']
    ],
    gl: { 'chicas': 'les filles', 'os pongo': 'je vous sers', 'tostada': 'tartine grillée', 'natural': 'pressé (jus)', 'aquí tenéis': 'voilà (pour vous)', 'me cobras': "tu m'encaisses (l'addition)", 'cruasán': 'croissant', 'desayunan': 'elles prennent le petit-déjeuner' },
    quiz: [
      ['Que commande Léa ?', "Un jus d'orange et un croissant", ['Un café au lait et une tartine', 'Un chocolat chaud']],
      ["À quelle heure déjeune-t-on souvent en Espagne ?", 'À 14 h ou 15 h', ['À midi', 'À 19 h']],
      ['Combien coûte le petit-déjeuner ?', '6,50 €', ['5 €', '16,50 €']]
    ]
  },
  {
    id: 'mercado', level: 'A1', icon: '🍅', title: 'En el mercado', fr: 'Au marché', place: 'Le marché du quartier',
    cast: { L: 'Léa', V: 'La vendeuse' },
    lines: [
      ['V', '¡Hola, guapa! ¿Qué quieres?', "Bonjour ma belle ! Qu'est-ce que tu veux ?"],
      ['L', 'Hola. Quiero un kilo de tomates, por favor.', "Bonjour. Je veux un kilo de tomates, s'il vous plaît."],
      ['V', '¿Algo más? Las fresas están muy buenas hoy.', "Autre chose ? Les fraises sont très bonnes aujourd'hui."],
      ['L', '¿Cuánto cuestan las fresas?', 'Combien coûtent les fraises ?'],
      ['V', 'Tres euros el kilo.', 'Trois euros le kilo.'],
      ['L', 'Vale, medio kilo de fresas. Y dos pimientos rojos.', "D'accord, un demi-kilo de fraises. Et deux poivrons rouges."],
      ['V', 'Aquí tienes. ¿Eres francesa?', 'Voilà. Tu es française ?'],
      ['L', 'Sí, ¿cómo lo sabes?', 'Oui, comment tu le sais ?'],
      ['V', 'Por tu acento. ¡Es muy bonito! Son cinco euros en total.', 'À ton accent. Il est très joli ! Ça fait cinq euros en tout.'],
      ['L', '¿Puedo pagar con tarjeta?', 'Je peux payer par carte ?'],
      ['V', 'Claro que sí.', 'Bien sûr.']
    ],
    gl: { 'guapa': 'ma belle (familier)', 'fresas': 'fraises', 'vale': "d'accord", 'medio': 'demi', 'pimientos': 'poivrons', 'cómo lo sabes': 'comment tu le sais', 'tarjeta': 'carte bancaire', 'cuestan': 'coûtent' },
    quiz: [
      ['Combien de tomates achète Léa ?', 'Un kilo', ['Un demi-kilo', 'Deux kilos']],
      ['Comment la vendeuse sait-elle que Léa est française ?', 'À son accent', ['À ses vêtements', 'Léa le lui dit']],
      ['Comment Léa paie-t-elle ?', 'Par carte', ['En espèces', 'Elle ne paie pas']]
    ]
  },
  {
    id: 'metro', level: 'A1', icon: '🚇', title: 'Perdida en el metro', fr: 'Perdue dans le métro', place: 'Station Sol',
    cast: { L: 'Léa', S: 'Un monsieur' },
    lines: [
      ['L', 'Perdone, ¿para ir al Museo del Prado?', 'Pardon, pour aller au musée du Prado ?'],
      ['S', 'Es fácil. Coge la línea uno hasta Atocha.', "C'est facile. Prends la ligne un jusqu'à Atocha."],
      ['L', '¿La línea uno es la azul?', "La ligne un, c'est la bleue ?"],
      ['S', 'Sí, la azul claro. Son cuatro paradas.', "Oui, la bleu clair. C'est à quatre arrêts."],
      ['L', '¿Y después?', 'Et après ?'],
      ['S', 'En Atocha sales y vas a pie. El museo está muy cerca, a cinco minutos.', 'À Atocha, tu sors et tu vas à pied. Le musée est tout près, à cinq minutes.'],
      ['L', '¿Está abierto hoy?', "Il est ouvert aujourd'hui ?"],
      ['S', 'Sí, y de seis a ocho de la tarde la entrada es gratis.', "Oui, et de six à huit heures du soir, l'entrée est gratuite."],
      ['L', '¡Genial! Muchas gracias.', 'Génial ! Merci beaucoup.'],
      ['S', 'De nada. ¡Disfruta del museo!', 'De rien. Profite bien du musée !']
    ],
    gl: { 'perdone': 'pardon (vouvoiement)', 'coge': 'prends', 'hasta': "jusqu'à", 'paradas': 'arrêts', 'sales': 'tu sors', 'a pie': 'à pied', 'gratis': 'gratuit', 'disfruta': 'profite', 'claro': 'clair' },
    quiz: [
      ['Quelle ligne Léa doit-elle prendre ?', 'La ligne 1', ['La ligne 4', 'La ligne 5']],
      ["Combien d'arrêts y a-t-il jusqu'à Atocha ?", 'Quatre', ['Deux', 'Cinq']],
      ["Quand l'entrée est-elle gratuite ?", 'De 18 h à 20 h', ['Le matin', 'Le dimanche midi']]
    ]
  },

  /* ---------------- A2 ---------------- */
  {
    id: 'toledo', level: 'A2', icon: '🏰', title: 'Un fin de semana en Toledo', fr: 'Un week-end à Tolède', place: 'La cuisine de l’appartement, lundi matin',
    cast: { L: 'Léa', U: 'Lucía' },
    lines: [
      ['U', '¿Qué tal el fin de semana?', "Comment s'est passé le week-end ?"],
      ['L', '¡Genial! El sábado fui a Toledo con unos compañeros de clase.', 'Génial ! Samedi, je suis allée à Tolède avec des camarades de classe.'],
      ['U', '¿Cómo fuisteis?', 'Vous y êtes allés comment ?'],
      ['L', 'En tren. Solo tardamos media hora desde Madrid.', "En train. On n'a mis qu'une demi-heure depuis Madrid."],
      ['U', '¿Y qué visitasteis?', "Et qu'est-ce que vous avez visité ?"],
      ['L', 'Vimos la catedral y paseamos por el barrio judío. Las calles son muy estrechas.', 'On a vu la cathédrale et on s’est promenés dans le quartier juif. Les rues sont très étroites.'],
      ['U', '¿Probasteis el mazapán?', 'Vous avez goûté le massepain ?'],
      ['L', 'Sí, compré una caja para mi madre, pero… ¡me comí la mitad en el tren!', "Oui, j'en ai acheté une boîte pour ma mère, mais… j'en ai mangé la moitié dans le train !"],
      ['U', '¡Ja, ja! Yo hice lo mismo la primera vez.', "Ha ha ! J'ai fait pareil la première fois."],
      ['L', 'Y tú, ¿qué hiciste?', "Et toi, qu'est-ce que tu as fait ?"],
      ['U', 'Nada especial. Me quedé en casa y vi una serie. ¡Necesitaba descansar!', "Rien de spécial. Je suis restée à la maison et j'ai regardé une série. J'avais besoin de me reposer !"]
    ],
    gl: { 'compañeros': 'camarades', 'tardamos': 'on a mis (du temps)', 'estrechas': 'étroites', 'probasteis': 'vous avez goûté', 'mazapán': 'massepain', 'la mitad': 'la moitié', 'lo mismo': 'la même chose', 'me quedé': 'je suis restée', 'judío': 'juif', 'caja': 'boîte' },
    quiz: [
      ['Comment Léa est-elle allée à Tolède ?', 'En train', ['En bus', 'En voiture']],
      ["Qu'a-t-elle acheté pour sa mère ?", 'Une boîte de massepain', ['Une épée', 'Un livre']],
      ["Qu'a fait Lucía pendant le week-end ?", 'Elle est restée à la maison', ['Elle est allée à Tolède', 'Elle a travaillé']]
    ]
  },
  {
    id: 'medico', level: 'A2', icon: '🤒', title: '¿Constipada yo?', fr: 'Moi, constipée ?', place: 'Le centre de santé',
    cast: { L: 'Léa', M: 'La médecin' },
    lines: [
      ['M', 'Buenos días. ¿Qué le pasa?', "Bonjour. Qu'est-ce qui vous arrive ?"],
      ['L', 'Buenos días. Me duele la garganta, tengo tos y estoy muy cansada.', "Bonjour. J'ai mal à la gorge, je tousse et je suis très fatiguée."],
      ['M', '¿Desde cuándo?', 'Depuis quand ?'],
      ['L', 'Desde el martes. Ayer tuve un poco de fiebre: treinta y ocho.', "Depuis mardi. Hier, j'ai eu un peu de fièvre : 38."],
      ['M', 'Vamos a ver… Abra la boca, por favor. Sí, está usted constipada.', "Voyons voir… Ouvrez la bouche, s'il vous plaît. Oui, vous êtes « constipada »."],
      ['L', '¿Constipada? ¡No, no! Voy al baño normalmente…', 'Constipée ? Non, non ! Je vais aux toilettes normalement…'],
      ['M', '¡Ja, ja! No, mujer. En España, «estar constipado» significa tener un resfriado.', "Ha ha ! Mais non. En Espagne, « estar constipado » veut dire avoir un rhume."],
      ['L', '¡Ay, qué vergüenza! Es un falso amigo.', "Oh, quelle honte ! C'est un faux ami."],
      ['M', 'No pasa nada, les pasa a todos los franceses. Beba mucha agua, descanse y tome este jarabe tres veces al día.', "Ce n'est pas grave, ça arrive à tous les Français. Buvez beaucoup d'eau, reposez-vous et prenez ce sirop trois fois par jour."],
      ['L', '¿Puedo ir a clase?', 'Je peux aller en cours ?'],
      ['M', 'Mejor quédese en casa dos días.', 'Il vaut mieux rester chez vous deux jours.']
    ],
    gl: { 'qué le pasa': "qu'est-ce qui vous arrive", 'garganta': 'gorge', 'tos': 'toux', 'constipada': '⚠️ enrhumée (faux ami !)', 'resfriado': 'rhume', 'vergüenza': 'honte', 'jarabe': 'sirop', 'quédese': 'restez', 'mujer': '(ici) allons, voyons' },
    quiz: [
      ["Qu'est-ce que Léa a ?", 'Un rhume', ['Des maux de ventre', 'Une jambe cassée']],
      ['Pourquoi Léa a-t-elle honte ?', 'Elle a mal compris « constipada »', ['Elle a oublié sa carte vitale', 'Elle est arrivée en retard']],
      ['Que doit-elle faire ?', 'Se reposer deux jours à la maison', ['Aller en cours', 'Faire du sport']]
    ]
  },
  {
    id: 'cumple', level: 'A2', icon: '🎂', title: 'El cumpleaños de Lucía', fr: "L'anniversaire de Lucía", place: 'Au téléphone',
    cast: { L: 'Léa', P: 'Pablo, le frère de Lucía' },
    lines: [
      ['N', 'Mañana es el cumpleaños de Lucía. Léa llama a Pablo, el hermano de Lucía.', "Demain, c'est l'anniversaire de Lucía. Léa appelle Pablo, le frère de Lucía."],
      ['P', '¿Sí?', 'Allô ?'],
      ['L', 'Hola, Pablo, soy Léa. ¿Te puedo hacer una pregunta? ¿Qué le gusta a Lucía?', "Salut Pablo, c'est Léa. Je peux te poser une question ? Qu'est-ce qui plaît à Lucía ?"],
      ['P', 'Uf, le gustan muchas cosas: la música, los libros, viajar…', 'Pff, elle aime plein de choses : la musique, les livres, voyager…'],
      ['L', '¿Y qué le regalo?', "Et qu'est-ce que je lui offre ?"],
      ['P', 'El año pasado le regalé un libro y no lo leyó. ¡Mejor otra cosa!', "L'année dernière, je lui ai offert un livre et elle ne l'a pas lu. Mieux vaut autre chose !"],
      ['L', '¿Y unas entradas para un concierto?', 'Et des billets pour un concert ?'],
      ['P', '¡Buena idea! Le encanta el flamenco.', 'Bonne idée ! Elle adore le flamenco.'],
      ['L', 'Perfecto. ¿Organizamos una fiesta sorpresa en el piso?', "Parfait. On organise une fête surprise à l'appart ?"],
      ['P', 'Vale. Yo traigo la tarta y tú invitas a sus amigos. Pero ¡no le digas nada!', "D'accord. J'apporte le gâteau et toi, tu invites ses amis. Mais ne lui dis rien !"],
      ['L', 'Tranquilo, no voy a decir nada.', "T'inquiète, je ne vais rien dire."]
    ],
    gl: { 'regalo': "j'offre / un cadeau", 'regalé': "j'ai offert", 'leyó': 'elle a lu', 'entradas': 'billets (spectacle)', 'le encanta': 'elle adore', 'traigo': "j'apporte", 'tarta': 'gâteau', 'no le digas': 'ne lui dis pas', 'tranquilo': "t'inquiète" },
    quiz: [
      ['Pourquoi Pablo déconseille-t-il un livre ?', "Lucía n'a pas lu le dernier", ['Elle déteste lire', 'Elle a déjà trop de livres']],
      ['Quel cadeau Léa choisit-elle ?', 'Des billets pour un concert de flamenco', ['Un livre', 'Un voyage']],
      ['Qui apporte le gâteau ?', 'Pablo', ['Léa', 'Les amis de Lucía']]
    ]
  },
  {
    id: 'trabajo', level: 'A2', icon: '💼', title: 'Buscando trabajo', fr: 'À la recherche d’un job', place: 'Un café de Malasaña',
    cast: { L: 'Léa', J: 'Le patron' },
    lines: [
      ['J', 'Así que quieres trabajar aquí los fines de semana. ¿Has trabajado alguna vez de camarera?', 'Alors tu veux travailler ici le week-end. Tu as déjà travaillé comme serveuse ?'],
      ['L', 'Sí, el verano pasado trabajé en un restaurante en Lyon durante dos meses.', "Oui, l'été dernier, j'ai travaillé dans un restaurant à Lyon pendant deux mois."],
      ['J', '¿Y por qué quieres este trabajo?', 'Et pourquoi tu veux ce travail ?'],
      ['L', 'Porque quiero practicar español y conocer gente. Además, me gusta mucho este barrio.', "Parce que je veux pratiquer l'espagnol et rencontrer des gens. En plus, j'aime beaucoup ce quartier."],
      ['J', 'Aquí hay mucho trabajo los sábados por la noche. ¿Eres puntual?', 'Ici, il y a beaucoup de travail le samedi soir. Tu es ponctuelle ?'],
      ['L', 'Sí, muy puntual. Bueno… ¡más que en Francia!', "Oui, très ponctuelle. Enfin… plus qu'en France !"],
      ['J', '¡Ja, ja! Me gusta tu sinceridad. ¿Cuándo puedes empezar?', 'Ha ha ! J’aime ta franchise. Quand peux-tu commencer ?'],
      ['L', 'Este mismo sábado, si quiere.', 'Dès ce samedi, si vous voulez.'],
      ['J', 'Perfecto. Te espero el sábado a las siete. Y tutéame, aquí todos nos tuteamos.', 'Parfait. Je t’attends samedi à sept heures. Et tutoie-moi, ici tout le monde se tutoie.'],
      ['L', '¡Vale, gracias! Hasta el sábado.', "D'accord, merci ! À samedi."]
    ],
    gl: { 'así que': 'alors', 'alguna vez': 'déjà (une fois)', 'de camarera': 'comme serveuse', 'además': 'en plus', 'conocer gente': 'rencontrer des gens', 'este mismo sábado': 'dès ce samedi', 'tutéame': 'tutoie-moi', 'sinceridad': 'franchise' },
    quiz: [
      ["Où Léa a-t-elle travaillé l'été dernier ?", 'Dans un restaurant à Lyon', ['Dans un bar à Madrid', 'Dans un hôtel']],
      ['Pourquoi veut-elle ce travail ?', "Pour pratiquer l'espagnol et rencontrer des gens", ["Seulement pour l'argent", "Parce qu'elle s'ennuie"]],
      ['Que lui demande le patron à la fin ?', 'De le tutoyer', ["D'arriver à six heures", "D'apporter un CV"]]
    ]
  },

  /* ---------------- B1 ---------------- */
  {
    id: 'sevilla', level: 'B1', icon: '🚄', title: 'Rumbo a Sevilla', fr: 'Direction Séville', place: 'Dans le train AVE',
    cast: { L: 'Léa', U: 'Lucía' },
    lines: [
      ['U', 'Cuando lleguemos a Sevilla, te voy a llevar a mi bar favorito de Triana.', 'Quand on arrivera à Séville, je vais t’emmener dans mon bar préféré de Triana.'],
      ['L', '¡Qué ganas! Espero que no haga demasiado calor.', "J'ai trop hâte ! J'espère qu'il ne fera pas trop chaud."],
      ['U', 'En abril, no. Pero en agosto Sevilla es un horno.', 'En avril, non. Mais en août, Séville est un four.'],
      ['L', '¿Qué me recomiendas que vea?', "Qu'est-ce que tu me conseilles de voir ?"],
      ['U', 'Te recomiendo que visites el Alcázar por la mañana, antes de que lleguen los turistas.', "Je te conseille de visiter l'Alcazar le matin, avant que les touristes arrivent."],
      ['L', '¿Y la Feria? He oído que es increíble.', "Et la Feria ? J'ai entendu dire que c'est incroyable."],
      ['U', 'Es increíble, pero casi todas las casetas son privadas. Necesitas que alguien te invite.', "C'est incroyable, mais presque toutes les casetas sont privées. Il faut que quelqu'un t'invite."],
      ['L', '¿Y tú conoces a alguien?', "Et toi, tu connais quelqu'un ?"],
      ['U', 'Mi tía tiene una caseta. Si te portas bien, ¡te invitará!', 'Ma tante a une caseta. Si tu es sage, elle t’invitera !'],
      ['L', 'Te prometo que me portaré bien. ¡Hasta aprenderé a bailar sevillanas!', "Je te promets que je serai sage. J'apprendrai même à danser des sevillanas !"]
    ],
    gl: { 'qué ganas': "j'ai trop hâte", 'horno': 'four', 'casetas': 'stands privés de la Feria', 'portarse bien': 'être sage', 'te portas bien': 'tu es sage', 'hasta': '(ici) même', 'sevillanas': 'danse typique de Séville', 'lleguemos': 'nous arriverons (subjonctif)' },
    quiz: [
      ["Quand Lucía conseille-t-elle de visiter l'Alcazar ?", 'Le matin, avant les touristes', ['Le soir', 'Pendant la Feria']],
      ['Pourquoi faut-il une invitation pour la Feria ?', 'Presque toutes les casetas sont privées', ["C'est très cher", 'Il faut réserver un an avant']],
      ['Qui a une caseta ?', 'La tante de Lucía', ['Le patron de Léa', 'Pablo']]
    ]
  },
  {
    id: 'casero', level: 'B1', icon: '🔧', title: 'La calefacción', fr: 'Le chauffage', place: "L'appartement, en plein hiver",
    cast: { L: 'Léa', U: 'Lucía', C: 'Don Ramón, le propriétaire' },
    lines: [
      ['N', 'Hace una semana que no funciona la calefacción y fuera hace cinco grados.', 'Ça fait une semaine que le chauffage ne marche pas, et dehors il fait cinq degrés.'],
      ['U', 'Voy a llamar al casero. Es increíble que todavía no haya venido nadie.', "Je vais appeler le propriétaire. C'est incroyable que personne ne soit encore venu."],
      ['C', '¿Diga?', 'Allô ?'],
      ['U', 'Hola, don Ramón, soy Lucía, la del tercero. Le llamo otra vez por la calefacción.', "Bonjour monsieur Ramón, c'est Lucía, du troisième. Je vous rappelle pour le chauffage."],
      ['C', 'Ya, ya… El técnico está muy ocupado esta semana.', 'Oui, oui… Le technicien est très occupé cette semaine.'],
      ['U', 'Lo entiendo, pero necesitamos que venga antes del viernes. Hace muchísimo frío.', "Je comprends, mais il faut qu'il vienne avant vendredi. Il fait extrêmement froid."],
      ['C', 'Haré lo que pueda.', 'Je ferai ce que je pourrai.'],
      ['U', 'Si no viene antes del viernes, tendremos que comprar un radiador y descontarlo del alquiler.', "S'il ne vient pas avant vendredi, nous devrons acheter un radiateur et le déduire du loyer."],
      ['C', 'Bueno, bueno, no se preocupe. Le diré que vaya mañana sin falta.', "Bon, bon, ne vous inquiétez pas. Je lui dirai d'y aller demain sans faute."],
      ['L', '¡Qué bien negocias!', 'Tu négocies drôlement bien !'],
      ['U', 'En Madrid, con los caseros, hay que tener paciencia… ¡y carácter!', 'À Madrid, avec les propriétaires, il faut de la patience… et du caractère !']
    ],
    gl: { 'casero': 'propriétaire (bailleur)', 'calefacción': 'chauffage', '¿diga?': 'allô ?', 'diga': 'allô ?', 'tercero': 'troisième étage', 'haré lo que pueda': 'je ferai ce que je pourrai', 'descontarlo': 'le déduire', 'alquiler': 'loyer', 'sin falta': 'sans faute', 'haya venido': 'soit venu (subjonctif)' },
    quiz: [
      ['Quel est le problème ?', 'Le chauffage ne marche pas', ["Il y a une fuite d'eau", 'Le loyer a augmenté']],
      ['Que propose Lucía si le technicien ne vient pas ?', 'Acheter un radiateur et le déduire du loyer', ['Déménager', 'Appeler la police']],
      ['Quand le technicien viendra-t-il ?', 'Demain', ['Vendredi', 'La semaine prochaine']]
    ]
  },
  {
    id: 'turismo', level: 'B1', icon: '🗣️', title: '¿Demasiados turistas?', fr: 'Trop de touristes ?', place: 'Une terrasse, à l’heure de l’apéro',
    cast: { L: 'Léa', U: 'Lucía', P: 'Pablo' },
    lines: [
      ['P', 'He leído que en Barcelona hay manifestaciones contra el turismo masivo.', "J'ai lu qu'à Barcelone il y a des manifestations contre le tourisme de masse."],
      ['U', 'Normal. Los alquileres han subido tanto que los vecinos no pueden vivir en su propio barrio.', 'Normal. Les loyers ont tellement augmenté que les habitants ne peuvent plus vivre dans leur propre quartier.'],
      ['L', 'Pero el turismo también da mucho trabajo, ¿no?', 'Mais le tourisme donne aussi beaucoup de travail, non ?'],
      ['P', 'Sí, eso es verdad. Sin turistas, muchos bares y hoteles cerrarían.', "Oui, c'est vrai. Sans touristes, beaucoup de bars et d'hôtels fermeraient."],
      ['U', 'No digo que el turismo sea malo. Digo que hay que controlarlo.', "Je ne dis pas que le tourisme est mauvais. Je dis qu'il faut le contrôler."],
      ['L', 'En Francia pasa lo mismo en algunas ciudades. Yo creo que habría que limitar los pisos turísticos.', "En France, c'est pareil dans certaines villes. Moi, je pense qu'il faudrait limiter les locations touristiques."],
      ['P', 'Estoy de acuerdo contigo, pero no creo que sea tan fácil.', 'Je suis d’accord avec toi, mais je ne crois pas que ce soit si facile.'],
      ['U', 'Por lo menos, que los turistas respeten a los vecinos: menos ruido por la noche, por ejemplo.', 'Au moins, que les touristes respectent les habitants : moins de bruit la nuit, par exemple.'],
      ['L', '¡Oye, que nosotros también somos turistas cuando viajamos!', 'Eh, nous aussi, on est des touristes quand on voyage !'],
      ['U', 'Ya, pero turistas educados.', 'Oui, mais des touristes bien élevés.']
    ],
    gl: { 'turismo masivo': 'tourisme de masse', 'han subido': 'ont augmenté', 'vecinos': 'habitants, voisins', 'cerrarían': 'fermeraient', 'habría que': 'il faudrait', 'pisos turísticos': 'locations touristiques', 'educados': 'polis, bien élevés', 'oye': 'eh !', 'sea': 'soit (subjonctif)' },
    quiz: [
      ['Pourquoi les habitants de Barcelone protestent-ils ?', 'Les loyers ont trop augmenté', ['Il y a trop de travaux', 'Les transports sont en grève']],
      ['Que propose Léa ?', 'Limiter les locations touristiques', ['Interdire les touristes', 'Augmenter les impôts']],
      ['Quel argument Pablo donne-t-il en faveur du tourisme ?', "Il crée beaucoup d'emplois", ['Il rend la ville plus belle', 'Il fait baisser les prix']]
    ]
  },

  /* ---------------- B2 ---------------- */
  {
    id: 'reunion', level: 'B2', icon: '💻', title: 'La reunión del lunes', fr: 'La réunion du lundi', place: 'Une start-up madrilène',
    cast: { L: 'Léa', J: 'Carmen, la directrice', D: 'Diego, développeur' },
    lines: [
      ['J', 'Bueno, empecemos. Diego, ¿cómo va el lanzamiento de la aplicación?', "Bon, commençons. Diego, où en est le lancement de l'application ?"],
      ['D', 'Vamos con retraso. Si el equipo de diseño nos hubiera enviado las pantallas a tiempo, ya habríamos terminado.', "On a du retard. Si l'équipe design nous avait envoyé les écrans à temps, on aurait déjà fini."],
      ['J', 'No se trata de buscar culpables. ¿Qué necesitáis para acabar?', "Il ne s'agit pas de chercher des coupables. De quoi avez-vous besoin pour finir ?"],
      ['D', 'Por lo menos dos semanas más, siempre que no haya más cambios.', "Au moins deux semaines de plus, à condition qu'il n'y ait plus de changements."],
      ['J', 'Léa, tú has hablado con los clientes franceses. ¿Qué opinan?', "Léa, tu as parlé avec les clients français. Qu'en pensent-ils ?"],
      ['L', 'En general, les encanta la idea, aunque les preocupa el precio. Sugieren que ofrezcamos un mes de prueba gratuito.', "En général, ils adorent l'idée, même si le prix les inquiète. Ils suggèrent qu'on offre un mois d'essai gratuit."],
      ['J', 'Me parece razonable, con tal de que no afecte a los ingresos del primer trimestre.', "Ça me paraît raisonnable, pourvu que ça n'affecte pas les recettes du premier trimestre."],
      ['D', 'Si lo hacemos, deberíamos medir cuántos usuarios se quedan después de la prueba.', "Si on le fait, on devrait mesurer combien d'utilisateurs restent après l'essai."],
      ['J', 'De acuerdo. Léa, ¿podrías preparar un informe para el lunes?', "D'accord. Léa, pourrais-tu préparer un rapport pour lundi ?"],
      ['L', 'Por supuesto. Lo tendrás el lunes a primera hora.', 'Bien sûr. Tu l’auras lundi à la première heure.']
    ],
    gl: { 'lanzamiento': 'lancement', 'con retraso': 'en retard', 'pantallas': 'écrans', 'culpables': 'coupables', 'siempre que': 'à condition que', 'les preocupa': 'ça les inquiète', 'prueba': 'essai', 'con tal de que': 'pourvu que', 'ingresos': 'recettes, revenus', 'informe': 'rapport', 'a primera hora': 'à la première heure', 'hubiera enviado': 'avait envoyé (subj. plus-que-parfait)' },
    quiz: [
      ['Pourquoi le projet est-il en retard selon Diego ?', "L'équipe design a envoyé les écrans en retard", ['Le budget a été coupé', 'Léa était malade']],
      ['Que suggèrent les clients français ?', "Un mois d'essai gratuit", ['Une version en français', 'Un prix plus élevé']],
      ['Que doit préparer Léa ?', 'Un rapport pour lundi', ['Une présentation pour demain', 'Un contrat']]
    ]
  },
  {
    id: 'plantado', level: 'B2', icon: '🌧️', title: 'Si lo hubiera sabido…', fr: "Si j'avais su…", place: "L'appartement, un dimanche pluvieux",
    cast: { L: 'Léa', U: 'Lucía' },
    lines: [
      ['U', '¿Qué te pasa? Tienes mala cara.', "Qu'est-ce qui t'arrive ? Tu fais une drôle de tête."],
      ['L', 'Ayer había quedado con Álvaro, el chico del curso de cerámica, y no fui.', "Hier, j'avais rendez-vous avec Álvaro, le garçon du cours de céramique, et je n'y suis pas allée."],
      ['U', '¿Cómo que no fuiste? ¡Si llevabas semanas hablando de él!', "Comment ça, tu n'y es pas allée ? Ça faisait des semaines que tu parlais de lui !"],
      ['L', 'Se me rompió el móvil por la mañana y tenía la dirección del restaurante apuntada en él.', "Mon portable s'est cassé le matin, et j'avais noté l'adresse du restaurant dedans."],
      ['U', '¿Y no podías avisarle de otra manera?', 'Et tu ne pouvais pas le prévenir autrement ?'],
      ['L', 'No tengo su número apuntado en ningún otro sitio. Si lo hubiera sabido, lo habría escrito en un papel.', "Je n'ai son numéro noté nulle part ailleurs. Si j'avais su, je l'aurais écrit sur un papier."],
      ['U', 'Bueno, mujer, no es el fin del mundo. El jueves tenéis clase, ¿no?', "Allez, ce n'est pas la fin du monde. Jeudi, vous avez cours, non ?"],
      ['L', 'Sí, pero pensará que lo he dejado plantado a propósito.', "Oui, mais il va penser que je lui ai posé un lapin exprès."],
      ['U', 'Pues se lo explicas tal cual. Si le gustas de verdad, lo entenderá.', "Eh bien, tu le lui expliques tel quel. Si tu lui plais vraiment, il comprendra."],
      ['L', 'Ojalá tengas razón…', 'Pourvu que tu aies raison…'],
      ['U', 'Siempre la tengo. ¡Y la próxima vez, haz una copia de seguridad!', 'Je l’ai toujours. Et la prochaine fois, fais une sauvegarde !']
    ],
    gl: { 'tienes mala cara': 'tu fais une drôle de tête', 'había quedado con': "j'avais rendez-vous avec", 'llevabas semanas': 'ça faisait des semaines que tu…', 'se me rompió': "s'est cassé (sans le vouloir)", 'apuntada': 'notée', 'avisarle': 'le prévenir', 'dejado plantado': 'posé un lapin', 'a propósito': 'exprès', 'tal cual': 'tel quel', 'copia de seguridad': 'sauvegarde' },
    quiz: [
      ["Pourquoi Léa n'est-elle pas allée au rendez-vous ?", "Son portable s'est cassé et l'adresse était dedans", ["Elle avait oublié", 'Elle était malade']],
      ['Où Léa a-t-elle rencontré Álvaro ?', 'Au cours de céramique', ['Au travail', 'Dans le métro']],
      ['Que conseille Lucía ?', "Lui expliquer tel quel jeudi", ["L'oublier", 'Lui écrire une lettre']]
    ]
  },

  /* ---------------- C1 ---------------- */
  {
    id: 'siesta', level: 'C1', icon: '📰', title: '¿Ha muerto la siesta?', fr: 'La sieste est-elle morte ?', place: 'Chronique d’un quotidien madrilène',
    cast: {},
    lines: [
      ['N', '¿Ha muerto la siesta? Durante décadas, el sueño de después de comer fue uno de los tópicos más arraigados sobre España.', "La sieste est-elle morte ? Pendant des décennies, le petit somme d'après le déjeuner a été l'un des clichés les plus ancrés sur l'Espagne."],
      ['N', 'Sin embargo, las encuestas apuntan a que apenas uno de cada cinco españoles la duerme con regularidad.', "Pourtant, les sondages indiquent qu'à peine un Espagnol sur cinq la fait régulièrement."],
      ['N', 'La jornada partida, los desplazamientos interminables y el teletrabajo han ido arrinconando una costumbre que antaño parecía intocable.', 'La journée coupée en deux, les trajets interminables et le télétravail ont peu à peu relégué une habitude qui semblait autrefois intouchable.'],
      ['N', 'Paradójicamente, cuanto menos se practica, más la reivindican los médicos.', 'Paradoxalement, moins on la pratique, plus les médecins la défendent.'],
      ['N', 'Diversos estudios sostienen que una cabezada de veinte minutos mejora la concentración y reduce el estrés, siempre y cuando no se prolongue en exceso.', 'Plusieurs études soutiennent qu’un somme de vingt minutes améliore la concentration et réduit le stress, à condition qu’il ne se prolonge pas trop.'],
      ['N', 'Algunas empresas, sobre todo tecnológicas, han llegado a habilitar salas de descanso para sus empleados.', 'Certaines entreprises, surtout dans la tech, sont allées jusqu’à aménager des salles de repos pour leurs employés.'],
      ['N', 'Quizá la siesta no haya muerto, sino que simplemente esté cambiando de forma: más breve, más discreta y, por qué no, más productiva.', "Peut-être la sieste n'est-elle pas morte : elle change simplement de forme, plus brève, plus discrète et, pourquoi pas, plus productive."]
    ],
    gl: { 'tópicos': 'clichés', 'arraigados': 'ancrés', 'encuestas': 'sondages', 'apuntan a': 'indiquent', 'apenas': 'à peine', 'jornada partida': 'journée coupée (longue pause à midi)', 'desplazamientos': 'trajets', 'arrinconando': 'reléguant', 'antaño': 'autrefois', 'reivindican': 'revendiquent, défendent', 'cabezada': 'petit somme', 'siempre y cuando': 'à condition que', 'habilitar': 'aménager' },
    quiz: [
      ["Combien d'Espagnols font régulièrement la sieste ?", 'À peine un sur cinq', ['La moitié', 'Presque tous']],
      ['Selon les études, quelle durée est idéale ?', 'Vingt minutes', ['Une heure', 'Deux heures']],
      ["Quelle est la conclusion de l'auteur ?", 'La sieste change de forme', ['La sieste a disparu', "Il faut l'interdire au travail"]]
    ]
  },
  {
    id: 'despedida', level: 'C1', icon: '👋', title: 'La despedida', fr: "L'au revoir", place: "L'appartement, la veille du départ",
    cast: { L: 'Léa', U: 'Lucía' },
    lines: [
      ['U', 'Así que ya está. Mañana a estas horas estarás en Lyon.', 'Alors ça y est. Demain à cette heure-ci, tu seras à Lyon.'],
      ['L', 'No me lo recuerdes, que se me hace un nudo en la garganta.', "Ne me le rappelle pas, j'en ai la gorge serrée."],
      ['U', '¿Te acuerdas del primer día? Llegaste en taxi con una maleta enorme y hablabas despacísimo.', 'Tu te souviens du premier jour ? Tu es arrivée en taxi avec une valise énorme et tu parlais super lentement.'],
      ['L', '¡Y luego le dije a la médica que no estaba «constipada»!', 'Et ensuite, j’ai dit à la médecin que je n’étais pas « constipada » !'],
      ['U', 'Ahora hablas como una madrileña de toda la vida. Hasta dices «vale» cada dos frases.', 'Maintenant, tu parles comme une Madrilène pure souche. Tu dis même « vale » toutes les deux phrases.'],
      ['L', 'Lo que más voy a echar de menos no es la ciudad, sino a ti.', 'Ce qui va le plus me manquer, ce n’est pas la ville, c’est toi.'],
      ['U', 'Anda, no te pongas sentimental, que me vas a hacer llorar.', 'Arrête, ne deviens pas sentimentale, tu vas me faire pleurer.'],
      ['L', 'Prométeme que vendrás a verme a Lyon.', 'Promets-moi que tu viendras me voir à Lyon.'],
      ['U', 'Te lo prometo. Pero con una condición: que me enseñes francés tan bien como yo te he enseñado español.', "Je te le promets. Mais à une condition : que tu m'apprennes le français aussi bien que je t'ai appris l'espagnol."],
      ['L', 'Trato hecho. Aunque te aviso: el francés tiene muchas más trampas.', 'Marché conclu. Mais je te préviens : le français a beaucoup plus de pièges.'],
      ['U', 'Eso ya lo veremos. ¡Hasta pronto, Léa!', 'Ça, on verra. À bientôt, Léa !']
    ],
    gl: { 'ya está': 'ça y est', 'se me hace un nudo en la garganta': "j'ai la gorge serrée", 'nudo': 'nœud', 'maleta': 'valise', 'despacísimo': 'super lentement', 'de toda la vida': 'pure souche', 'echar de menos': 'regretter, (qqch) manquer', 'anda': 'allez, arrête', 'trato hecho': 'marché conclu', 'aviso': 'je préviens', 'trampas': 'pièges' },
    quiz: [
      ['Comment Léa parlait-elle le premier jour ?', 'Très lentement', ['Très vite', 'Seulement en anglais']],
      ["Qu'est-ce qui va le plus manquer à Léa ?", 'Lucía', ['Madrid', 'La cuisine espagnole']],
      ['Quelle condition Lucía pose-t-elle ?', 'Que Léa lui apprenne le français', ["Que Léa revienne l'été", 'Que Léa lui écrive chaque jour']]
    ]
  }
];
