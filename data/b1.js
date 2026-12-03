// Niveau B1 — subjonctif, futur, conditionnel, impératif ; débattre, raconter, travailler.
// Format : [espagnol, français, exemple ES, exemple FR, astuce, (sens piège pour les faux amis)]
// Conjugaison : [infinitif, français, [yo, tú, él, nosotros, vosotros, ellos], astuce] — null = personne absente.
window.DECKS = window.DECKS || {};
(() => {
const fut = st => ['é', 'ás', 'á', 'emos', 'éis', 'án'].map(e => st + e);
const cond = st => ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map(e => st + e);
window.DECKS.B1 = {
  topics: [
    {
      id: "disparadores", name: "Quand utiliser le subjonctif", icon: "🎯",
      cards: [
        ["quiero que", "je veux que", "Quiero que vengas.", "Je veux que tu viennes.", "Volonté + que → subjonctif, comme en français."],
        ["espero que", "j'espère que", "Espero que estés bien.", "J'espère que tu vas bien.", "Différence avec le français : « espérer que » prend le subjonctif en espagnol !"],
        ["ojalá", "pourvu que / j'espère que", "¡Ojalá haga sol mañana!", "Pourvu qu'il fasse beau demain !", "Toujours suivi du subjonctif. Vient de l'arabe « si Dieu le veut »."],
        ["es importante que", "il est important que", "Es importante que descanses.", "Il est important que tu te reposes.", "Jugement + que → subjonctif."],
        ["es posible que", "il est possible que", "Es posible que llueva.", "Il est possible qu'il pleuve.", ""],
        ["es necesario que", "il faut que", "Es necesario que lo sepas.", "Il faut que tu le saches.", ""],
        ["cuando", "quand (futur)", "Cuando llegues, llámame.", "Quand tu arriveras, appelle-moi.", "Piège ! Pour le futur, « cuando » + subjonctif (pas de futur comme en français)."],
        ["en cuanto", "dès que", "En cuanto lo sepa, te lo digo.", "Dès que je le saurai, je te le dirai.", "Futur → subjonctif, comme avec cuando."],
        ["hasta que", "jusqu'à ce que", "Espera hasta que vuelva.", "Attends jusqu'à ce que je revienne.", ""],
        ["para que", "pour que", "Te lo explico para que lo entiendas.", "Je te l'explique pour que tu comprennes.", "Toujours le subjonctif."],
        ["antes de que", "avant que", "Vete antes de que llueva.", "Pars avant qu'il pleuve.", "Pas de « ne » explétif comme en français."],
        ["sin que", "sans que", "Salió sin que nadie lo viera.", "Il est sorti sans que personne le voie.", ""],
        ["no creo que", "je ne crois pas que", "No creo que venga.", "Je ne crois pas qu'il vienne.", "Mais « creo que viene » (affirmatif) → indicatif !"],
        ["dudo que", "je doute que", "Dudo que sea verdad.", "Je doute que ce soit vrai.", ""],
        ["me alegro de que", "je suis content que", "Me alegro de que estés aquí.", "Je suis content que tu sois là.", "Sentiment + que → subjonctif."],
        ["es una pena que", "c'est dommage que", "Es una pena que no puedas venir.", "C'est dommage que tu ne puisses pas venir.", ""],
        ["me molesta que", "ça m'énerve que", "Me molesta que llegues tarde.", "Ça m'énerve que tu arrives en retard.", ""],
        ["te aconsejo que", "je te conseille de", "Te aconsejo que lo pruebes.", "Je te conseille de l'essayer.", "Conseil + que + subjonctif, là où le français met un infinitif."],
        ["tal vez", "peut-être", "Tal vez tenga razón.", "Il a peut-être raison.", "Subjonctif si on doute vraiment ; indicatif possible si on y croit."],
        ["aunque", "même si (hypothèse)", "Aunque llueva, iremos.", "Même s'il pleut, nous irons.", "Aunque + subjonctif = hypothèse ; + indicatif = fait réel (aunque llueve)."]
      ]
    },
    {
      id: "subjuntivo", name: "Subjonctif présent", icon: "🔁", tense: "au subjonctif présent",
      cards: [
        ["hablar", "parler", ["hable", "hables", "hable", "hablemos", "habléis", "hablen"], "On inverse la voyelle : -AR → e (hable)."],
        ["comer", "manger", ["coma", "comas", "coma", "comamos", "comáis", "coman"], "-ER / -IR → a (coma, viva)."],
        ["vivir", "vivre", ["viva", "vivas", "viva", "vivamos", "viváis", "vivan"], "Même terminaisons que comer."],
        ["ser", "être", ["sea", "seas", "sea", "seamos", "seáis", "sean"], "Irrégulier : sea."],
        ["estar", "être (état, lieu)", ["esté", "estés", "esté", "estemos", "estéis", "estén"], "Accents partout sauf nosotros."],
        ["ir", "aller", ["vaya", "vayas", "vaya", "vayamos", "vayáis", "vayan"], "Irrégulier : vaya."],
        ["tener", "avoir", ["tenga", "tengas", "tenga", "tengamos", "tengáis", "tengan"], "Astuce : on part du « yo » du présent (tengo → tenga)."],
        ["hacer", "faire", ["haga", "hagas", "haga", "hagamos", "hagáis", "hagan"], "hago → haga."],
        ["poder", "pouvoir", ["pueda", "puedas", "pueda", "podamos", "podáis", "puedan"], "o → ue sauf nosotros / vosotros."],
        ["querer", "vouloir", ["quiera", "quieras", "quiera", "queramos", "queráis", "quieran"], "e → ie sauf nosotros / vosotros."],
        ["saber", "savoir", ["sepa", "sepas", "sepa", "sepamos", "sepáis", "sepan"], "Irrégulier : sepa."],
        ["decir", "dire", ["diga", "digas", "diga", "digamos", "digáis", "digan"], "digo → diga."],
        ["venir", "venir", ["venga", "vengas", "venga", "vengamos", "vengáis", "vengan"], "vengo → venga."],
        ["salir", "sortir", ["salga", "salgas", "salga", "salgamos", "salgáis", "salgan"], "salgo → salga."],
        ["dar", "donner", ["dé", "des", "dé", "demos", "deis", "den"], "dé avec accent (pour le distinguer de « de »)."],
        ["haber", "avoir (auxiliaire)", ["haya", "hayas", "haya", "hayamos", "hayáis", "hayan"], "« Haya » sert aussi au subjonctif passé : espero que hayas dormido bien."]
      ]
    },
    {
      id: "opinar", name: "Argumenter & débattre", icon: "🗣️",
      cards: [
        ["estar a favor de", "être pour", "Estoy a favor de la idea.", "Je suis pour l'idée.", ""],
        ["estar en contra de", "être contre", "Están en contra del proyecto.", "Ils sont contre le projet.", ""],
        ["por un lado", "d'un côté", "Por un lado, es caro.", "D'un côté, c'est cher.", "La suite : por otro lado = d'un autre côté."],
        ["por otro lado", "d'un autre côté", "Por otro lado, es muy útil.", "D'un autre côté, c'est très utile.", ""],
        ["sin embargo", "cependant", "Es difícil; sin embargo, lo intentaré.", "C'est difficile ; cependant, j'essaierai.", "Rien à voir avec « sans » + « embargo »."],
        ["por lo tanto", "par conséquent", "No estudió; por lo tanto, suspendió.", "Il n'a pas étudié ; par conséquent, il a échoué.", ""],
        ["en primer lugar", "en premier lieu", "En primer lugar, quiero dar las gracias.", "En premier lieu, je veux remercier.", ""],
        ["en conclusión", "en conclusion", "En conclusión, es una buena opción.", "En conclusion, c'est une bonne option.", ""],
        ["la ventaja", "l'avantage", "La gran ventaja es el precio.", "Le grand avantage, c'est le prix.", ""],
        ["el inconveniente", "l'inconvénient", "El único inconveniente es la distancia.", "Le seul inconvénient, c'est la distance.", ""],
        ["el punto de vista", "le point de vue", "Desde mi punto de vista, tienes razón.", "De mon point de vue, tu as raison.", ""],
        ["convencer", "convaincre", "No me has convencido.", "Tu ne m'as pas convaincu.", ""],
        ["discutir", "débattre / se disputer", "Discutimos de política.", "Nous débattons de politique.", "Attention : souvent « se disputer » (discutir con alguien)."],
        ["defender", "défendre", "Defiende sus ideas.", "Il défend ses idées.", "e → ie : defiendo."],
        ["negar", "nier", "Niega todo.", "Il nie tout.", "e → ie : niego."],
        ["reconocer", "reconnaître / admettre", "Reconozco que me equivoqué.", "Je reconnais que je me suis trompé.", ""],
        ["equivocarse", "se tromper", "Te has equivocado de número.", "Tu t'es trompé de numéro.", ""],
        ["el argumento", "l'argument", "Es un argumento sólido.", "C'est un argument solide.", ""],
        ["opinar", "penser / donner son avis", "¿Tú qué opinas?", "Et toi, qu'en penses-tu ?", ""],
        ["depender de", "dépendre de", "Depende del precio.", "Ça dépend du prix.", ""]
      ]
    },
    {
      id: "medios", name: "Médias & numérique", icon: "📱",
      cards: [
        ["el periódico", "le journal", "Leo el periódico cada mañana.", "Je lis le journal chaque matin.", ""],
        ["la noticia", "la nouvelle / l'info", "¿Has oído la noticia?", "Tu as entendu la nouvelle ?", "Les infos (à la télé) = las noticias / el telediario."],
        ["la revista", "le magazine", "Una revista de moda.", "Un magazine de mode.", ""],
        ["el anuncio", "la publicité / l'annonce", "Hay demasiados anuncios.", "Il y a trop de pubs.", ""],
        ["la red social", "le réseau social", "No uso las redes sociales.", "Je n'utilise pas les réseaux sociaux.", ""],
        ["el móvil", "le portable", "Se me ha roto el móvil.", "Mon portable est cassé.", "En Amérique latine : el celular."],
        ["la pantalla", "l'écran", "La pantalla es muy grande.", "L'écran est très grand.", ""],
        ["descargar", "télécharger", "Descarga la aplicación.", "Télécharge l'application.", ""],
        ["subir", "mettre en ligne / publier", "Subió una foto a Instagram.", "Il a publié une photo sur Instagram.", "Sens numérique de « subir » (monter)."],
        ["la contraseña", "le mot de passe", "He olvidado mi contraseña.", "J'ai oublié mon mot de passe.", ""],
        ["el enlace", "le lien", "Te mando el enlace.", "Je t'envoie le lien.", ""],
        ["el archivo", "le fichier", "Adjunto el archivo.", "Je joins le fichier.", ""],
        ["guardar", "enregistrer / garder", "Guarda el documento.", "Enregistre le document.", ""],
        ["borrar", "effacer / supprimer", "He borrado el mensaje.", "J'ai supprimé le message.", ""],
        ["cargar", "charger", "Tengo que cargar el móvil.", "Je dois charger mon portable.", ""],
        ["la batería", "la batterie", "Me queda poca batería.", "Il me reste peu de batterie.", ""],
        ["conectarse", "se connecter", "No puedo conectarme a internet.", "Je ne peux pas me connecter à internet.", ""],
        ["el usuario", "l'utilisateur", "Nombre de usuario.", "Nom d'utilisateur.", ""],
        ["el telediario", "le journal télévisé", "Vemos el telediario a las nueve.", "Nous regardons le JT à neuf heures.", ""],
        ["la cadena", "la chaîne (télé)", "Cambia de cadena.", "Change de chaîne.", ""]
      ]
    },
    {
      id: "futuro", name: "Futur simple", icon: "🔁", tense: "au futur",
      cards: [
        ["hablar", "parler", fut("hablar"), "Infinitif + -é, -ás, -á, -emos, -éis, -án. Mêmes terminaisons pour tous les verbes."],
        ["comer", "manger", fut("comer"), "Comme en français, on part de l'infinitif."],
        ["vivir", "vivre", fut("vivir"), ""],
        ["tener", "avoir", fut("tendr"), "Radical irrégulier tendr- (comme « tiendr- » en français)."],
        ["hacer", "faire", fut("har"), "Radical har- : haré, harás..."],
        ["poder", "pouvoir", fut("podr"), "Radical podr-."],
        ["poner", "mettre", fut("pondr"), "Radical pondr-."],
        ["salir", "sortir", fut("saldr"), "Radical saldr-."],
        ["venir", "venir", fut("vendr"), "Radical vendr-."],
        ["decir", "dire", fut("dir"), "Radical dir- : diré, dirás..."],
        ["querer", "vouloir", fut("querr"), "Radical querr- (deux r)."],
        ["saber", "savoir", fut("sabr"), "Radical sabr-."],
        ["haber", "avoir (auxiliaire)", fut("habr"), "« Habrá » = il y aura. Futur d'hypothèse : habrá salido = il a dû sortir."]
      ]
    },
    {
      id: "sociedad", name: "Société & environnement", icon: "🌍",
      cards: [
        ["el medio ambiente", "l'environnement", "Hay que proteger el medio ambiente.", "Il faut protéger l'environnement.", ""],
        ["la contaminación", "la pollution", "La contaminación del aire.", "La pollution de l'air.", ""],
        ["reciclar", "recycler", "Reciclo el plástico.", "Je recycle le plastique.", ""],
        ["el cambio climático", "le changement climatique", "El cambio climático es un reto.", "Le changement climatique est un défi.", ""],
        ["ahorrar", "économiser", "Hay que ahorrar agua.", "Il faut économiser l'eau.", ""],
        ["desperdiciar", "gaspiller", "No desperdicies la comida.", "Ne gaspille pas la nourriture.", ""],
        ["la sequía", "la sécheresse", "La sequía afecta al campo.", "La sécheresse touche la campagne.", ""],
        ["el incendio", "l'incendie", "Un incendio forestal.", "Un incendie de forêt.", ""],
        ["sostenible", "durable", "Un turismo sostenible.", "Un tourisme durable.", ""],
        ["la sociedad", "la société", "Vivimos en una sociedad diversa.", "Nous vivons dans une société diverse.", ""],
        ["la desigualdad", "l'inégalité", "La desigualdad social.", "L'inégalité sociale.", ""],
        ["la pobreza", "la pauvreté", "Luchar contra la pobreza.", "Lutter contre la pauvreté.", ""],
        ["la vivienda", "le logement", "El precio de la vivienda.", "Le prix du logement.", ""],
        ["el impuesto", "l'impôt", "Pagamos muchos impuestos.", "Nous payons beaucoup d'impôts.", ""],
        ["el gobierno", "le gouvernement", "El gobierno ha anunciado medidas.", "Le gouvernement a annoncé des mesures.", ""],
        ["las elecciones", "les élections", "Las elecciones son en mayo.", "Les élections ont lieu en mai.", ""],
        ["votar", "voter", "Siempre voto.", "Je vote toujours.", ""],
        ["la ley", "la loi", "Es la ley.", "C'est la loi.", ""],
        ["el reto", "le défi", "Es un gran reto.", "C'est un grand défi.", ""],
        ["la huelga", "la grève", "Hay huelga de metro.", "Il y a une grève du métro.", ""],
        ["la manifestación", "la manifestation", "Una manifestación en el centro.", "Une manifestation en centre-ville.", ""]
      ]
    },
    {
      id: "condicional", name: "Conditionnel", icon: "🔁", tense: "au conditionnel",
      cards: [
        ["hablar", "parler", cond("hablar"), "Infinitif + -ía, -ías, -ía, -íamos, -íais, -ían (les terminaisons de l'imparfait en -er)."],
        ["comer", "manger", cond("comer"), "Politesse : ¿podría...? = pourriez-vous... ?"],
        ["vivir", "vivre", cond("vivir"), ""],
        ["tener", "avoir", cond("tendr"), "Même radical irrégulier qu'au futur : tendr-."],
        ["hacer", "faire", cond("har"), "Radical har- : haría."],
        ["poder", "pouvoir", cond("podr"), "« ¿Podría ayudarme? » = Pourriez-vous m'aider ?"],
        ["decir", "dire", cond("dir"), "Radical dir- : diría."],
        ["querer", "vouloir", cond("querr"), "Pour demander poliment, on préfère « quisiera » : quisiera un café."],
        ["saber", "savoir", cond("sabr"), "Radical sabr-."],
        ["venir", "venir", cond("vendr"), "Radical vendr-."],
        ["salir", "sortir", cond("saldr"), "Radical saldr-."]
      ]
    },
    {
      id: "salud", name: "Santé & bien-être", icon: "🩺",
      cards: [
        ["la enfermedad", "la maladie", "Una enfermedad grave.", "Une maladie grave.", ""],
        ["el síntoma", "le symptôme", "¿Qué síntomas tiene?", "Quels symptômes avez-vous ?", "Masculin malgré le -a."],
        ["la alergia", "l'allergie", "Tengo alergia al polen.", "Je suis allergique au pollen.", "Avoir une allergie à = tener alergia a."],
        ["el tratamiento", "le traitement", "Un tratamiento largo.", "Un long traitement.", ""],
        ["la receta", "l'ordonnance / la recette", "El médico me ha dado una receta.", "Le médecin m'a fait une ordonnance.", "Deux sens : ordonnance et recette de cuisine."],
        ["la pastilla", "le comprimé", "Toma una pastilla cada ocho horas.", "Prends un comprimé toutes les huit heures.", ""],
        ["la fiebre", "la fièvre", "Tengo fiebre.", "J'ai de la fièvre.", ""],
        ["toser", "tousser", "Toso mucho por la noche.", "Je tousse beaucoup la nuit.", ""],
        ["estornudar", "éternuer", "No paro de estornudar.", "Je n'arrête pas d'éternuer.", ""],
        ["el estrés", "le stress", "Tengo mucho estrés.", "Je suis très stressé.", ""],
        ["estar en forma", "être en forme", "Quiero estar en forma.", "Je veux être en forme.", ""],
        ["adelgazar", "maigrir", "He adelgazado tres kilos.", "J'ai perdu trois kilos.", ""],
        ["engordar", "grossir", "Engordé en vacaciones.", "J'ai grossi pendant les vacances.", ""],
        ["dejar de fumar", "arrêter de fumer", "Dejé de fumar hace un año.", "J'ai arrêté de fumer il y a un an.", "Arrêter de = dejar de + infinitif."],
        ["la urgencia", "l'urgence", "Fuimos a urgencias.", "Nous sommes allés aux urgences.", ""],
        ["la herida", "la blessure", "Una herida en la mano.", "Une blessure à la main.", ""],
        ["recuperarse", "se remettre / guérir", "Ya me he recuperado.", "Je me suis déjà remis.", ""],
        ["sano", "sain / en bonne santé", "Una vida sana.", "Une vie saine.", ""],
        ["la cita médica", "le rendez-vous médical", "Pedir cita médica.", "Prendre rendez-vous chez le médecin.", ""],
        ["el seguro", "l'assurance", "El seguro médico.", "L'assurance maladie.", "Aussi : seguro = sûr (estoy seguro)."]
      ]
    },
    {
      id: "patrones3", name: "Ponts FR → ES (niveau 3)", icon: "🌉", type: "pattern",
      cards: [
        ["f- (début de mot)", "h-", [["faire", "hacer"], ["farine", "harina"], ["faim", "hambre"], ["fer", "hierro"], ["fumée", "humo"], ["feuille", "hoja"], ["fourmi", "hormiga"], ["four", "horno"], ["fils", "hijo"]], "Le f latin est devenu h (muet) en espagnol : facere → hacer."],
        ["e / o (syllabe forte)", "ie / ue", [["terre", "tierra"], ["temps", "tiempo"], ["vent", "viento"], ["fièvre", "fiebre"], ["porte", "puerta"], ["fort", "fuerte"], ["mort", "muerte"], ["nouveau", "nuevo"], ["corps", "cuerpo"], ["feu", "fuego"]], "La même diphtongue que dans les verbes : quiero, puedo."],
        ["-gn-", "-ñ-", [["montagne", "montaña"], ["campagne", "campaña"], ["Espagne", "España"], ["Bretagne", "Bretaña"], ["araignée", "araña"], ["accompagner", "acompañar"], ["signal", "señal"]], "Même son « gn », écrit ñ."],
        ["ch (son k)", "c / qu", [["technique", "técnica"], ["chimie", "química"], ["orchestre", "orquesta"], ["architecte", "arquitecto"], ["caractère", "carácter"], ["chaos", "caos"], ["écho", "eco"], ["chœur", "coro"]], "Le « ch » grec disparaît : c devant a / o / u, qu devant e / i."],
        ["-ais / -ois", "-és", [["français", "francés"], ["anglais", "inglés"], ["portugais", "portugués"], ["japonais", "japonés"], ["irlandais", "irlandés"], ["écossais", "escocés"], ["danois", "danés"], ["hollandais", "holandés"]], "Féminin sans accent : francesa, inglesa. Pas de majuscule : un francés."],
        ["-ifier", "-ificar", [["simplifier", "simplificar"], ["vérifier", "verificar"], ["modifier", "modificar"], ["identifier", "identificar"], ["justifier", "justificar"], ["classifier", "clasificar"], ["signifier", "significar"], ["planifier", "planificar"]], "Verbes réguliers en -ar. Attention : c → qu devant e (verifiqué)."],
        ["-ude", "-ud", [["attitude", "actitud"], ["altitude", "altitud"], ["latitude", "latitud"], ["inquiétude", "inquietud"], ["gratitude", "gratitud"], ["plénitude", "plenitud"], ["amplitude", "amplitud"]], "Féminin : la actitud. Exception : la solitude = la soledad."],
        ["-eur (celui qui fait)", "-dor", [["spectateur", "espectador"], ["créateur", "creador"], ["organisateur", "organizador"], ["joueur", "jugador"], ["travailleur", "trabajador"], ["vendeur", "vendedor"], ["ordinateur", "ordenador"], ["aspirateur", "aspirador"], ["ventilateur", "ventilador"]], "Féminin : -dora (una jugadora)."]
      ]
    },
    {
      id: "relaciones", name: "Relations & vie sociale", icon: "🤝",
      cards: [
        ["llevarse bien", "bien s'entendre", "Me llevo bien con mi hermano.", "Je m'entends bien avec mon frère.", "Mal s'entendre = llevarse mal."],
        ["la pareja", "le couple / le partenaire", "Vive con su pareja.", "Il vit avec son compagnon.", "Sert pour « le couple » et pour « le / la partenaire »."],
        ["casarse", "se marier", "Se casaron en junio.", "Ils se sont mariés en juin.", "Se marier avec = casarse con."],
        ["divorciarse", "divorcer", "Se divorciaron el año pasado.", "Ils ont divorcé l'année dernière.", ""],
        ["la boda", "le mariage (fête)", "La boda fue preciosa.", "Le mariage était magnifique.", "L'institution = el matrimonio."],
        ["confiar en", "faire confiance à", "Confío en ti.", "Je te fais confiance.", "Avec EN : confiar en alguien."],
        ["la confianza", "la confiance", "Tengo confianza en mí mismo.", "J'ai confiance en moi.", ""],
        ["pelearse", "se disputer", "Se pelean por tonterías.", "Ils se disputent pour des bêtises.", ""],
        ["hacer las paces", "se réconcilier", "Al final hicieron las paces.", "Finalement, ils se sont réconciliés.", ""],
        ["echar una mano", "donner un coup de main", "¿Me echas una mano?", "Tu me donnes un coup de main ?", ""],
        ["apoyar", "soutenir", "Mis padres me apoyan.", "Mes parents me soutiennent.", ""],
        ["la amistad", "l'amitié", "Una amistad de muchos años.", "Une amitié de longue date.", ""],
        ["el desconocido", "l'inconnu", "No hables con desconocidos.", "Ne parle pas aux inconnus.", ""],
        ["quedar con", "voir / retrouver (qqn)", "He quedado con Lucía.", "J'ai rendez-vous avec Lucía.", ""],
        ["invitar", "inviter / offrir", "Te invito a un café.", "Je t'offre un café.", "« Invitar » = aussi payer pour quelqu'un."],
        ["la sorpresa", "la surprise", "¡Qué sorpresa!", "Quelle surprise !", ""],
        ["cumplir años", "avoir son anniversaire", "Mañana cumplo treinta años.", "Demain, j'aurai trente ans.", "Joyeux anniversaire = ¡feliz cumpleaños!"],
        ["el vecindario", "le voisinage", "Un vecindario tranquilo.", "Un voisinage calme.", ""],
        ["despedirse", "dire au revoir", "Se despidió de todos.", "Il a dit au revoir à tout le monde.", ""],
        ["tener en cuenta", "tenir compte de", "Ten en cuenta el tráfico.", "Tiens compte de la circulation.", ""]
      ]
    },
    {
      id: "imperativo", name: "Impératif", icon: "🔁", tense: "à l'impératif",
      persons: [null, "tú", "usted", "nosotros", "vosotros", "ustedes"],
      cards: [
        ["hablar", "parler", [null, "habla", "hable", "hablemos", "hablad", "hablen"], "tú = 3e pers. du présent (habla). usted / nosotros / ustedes = subjonctif."],
        ["comer", "manger", [null, "come", "coma", "comamos", "comed", "coman"], "vosotros : infinitif avec -d (comed)."],
        ["vivir", "vivre", [null, "vive", "viva", "vivamos", "vivid", "vivan"], ""],
        ["tener", "avoir", [null, "ten", "tenga", "tengamos", "tened", "tengan"], "Irrégulier au tú : ten."],
        ["hacer", "faire", [null, "haz", "haga", "hagamos", "haced", "hagan"], "Irrégulier au tú : haz."],
        ["poner", "mettre", [null, "pon", "ponga", "pongamos", "poned", "pongan"], "Irrégulier au tú : pon."],
        ["salir", "sortir", [null, "sal", "salga", "salgamos", "salid", "salgan"], "Irrégulier au tú : sal."],
        ["venir", "venir", [null, "ven", "venga", "vengamos", "venid", "vengan"], "Irrégulier au tú : ven. « ¡Venga! » = allez !"],
        ["decir", "dire", [null, "di", "diga", "digamos", "decid", "digan"], "Irrégulier au tú : di. Au téléphone : ¿diga? = allô ?"],
        ["ir", "aller", [null, "ve", "vaya", "vamos", "id", "vayan"], "Nosotros : « vamos » plutôt que « vayamos »."],
        ["ser", "être", [null, "sé", "sea", "seamos", "sed", "sean"], "« ¡Sé bueno! » = sois sage !"]
      ]
    },
    {
      id: "trabajo2", name: "Monde du travail", icon: "📈",
      cards: [
        ["el puesto", "le poste", "Un puesto de responsabilidad.", "Un poste à responsabilités.", ""],
        ["la oferta de trabajo", "l'offre d'emploi", "He visto una oferta de trabajo.", "J'ai vu une offre d'emploi.", ""],
        ["solicitar", "postuler / demander", "Solicité el puesto.", "J'ai postulé au poste.", ""],
        ["contratar", "embaucher", "Nos van a contratar.", "Ils vont nous embaucher.", ""],
        ["despedir", "licencier", "Lo han despedido.", "Ils l'ont licencié.", "Despedirse = dire au revoir."],
        ["el contrato", "le contrat", "Un contrato indefinido.", "Un CDI.", "CDD = contrato temporal."],
        ["las prácticas", "le stage", "Hago prácticas en una empresa.", "Je fais un stage dans une entreprise.", ""],
        ["el ascenso", "la promotion", "Me han dado un ascenso.", "On m'a donné une promotion.", ""],
        ["el cliente", "le client", "Atendemos a los clientes.", "Nous servons les clients.", ""],
        ["el proyecto", "le projet", "Un proyecto muy interesante.", "Un projet très intéressant.", ""],
        ["el plazo", "le délai", "El plazo termina el viernes.", "Le délai se termine vendredi.", ""],
        ["la jornada", "la journée de travail", "Trabajo a jornada completa.", "Je travaille à temps plein.", "Temps partiel = media jornada."],
        ["teletrabajar", "télétravailler", "Teletrabajo dos días a la semana.", "Je télétravaille deux jours par semaine.", ""],
        ["el autónomo", "le travailleur indépendant", "Soy autónomo.", "Je suis indépendant.", ""],
        ["ganarse la vida", "gagner sa vie", "Se gana la vida como fotógrafo.", "Il gagne sa vie comme photographe.", ""],
        ["la experiencia", "l'expérience", "Tengo cinco años de experiencia.", "J'ai cinq ans d'expérience.", ""],
        ["el sindicato", "le syndicat", "Se afilió a un sindicato.", "Il a adhéré à un syndicat.", ""],
        ["el ambiente", "l'ambiance", "Hay buen ambiente en la oficina.", "Il y a une bonne ambiance au bureau.", "El medio ambiente = l'environnement."],
        ["la formación", "la formation", "Un curso de formación.", "Une formation.", ""],
        ["cobrar", "toucher (un salaire) / faire payer", "Cobro a final de mes.", "Je suis payé à la fin du mois.", ""]
      ]
    },
    {
      id: "verbos_prep", name: "Verbes & prépositions", icon: "🧷",
      cards: [
        ["darse cuenta de", "se rendre compte de", "No me di cuenta de la hora.", "Je ne me suis pas rendu compte de l'heure.", ""],
        ["quejarse de", "se plaindre de", "Siempre se queja del trabajo.", "Il se plaint toujours du travail.", ""],
        ["tratar de", "essayer de", "Trato de entenderlo.", "J'essaie de le comprendre.", "Tratarse de = s'agir de."],
        ["soñar con", "rêver de", "Sueño con viajar a Perú.", "Je rêve de voyager au Pérou.", "Avec CON (pas « de ») !"],
        ["contar con", "compter sur", "Cuenta conmigo.", "Compte sur moi.", ""],
        ["fijarse en", "faire attention à / remarquer", "Fíjate en los detalles.", "Fais attention aux détails.", ""],
        ["enterarse de", "apprendre (une nouvelle)", "Me enteré de la noticia ayer.", "J'ai appris la nouvelle hier.", ""],
        ["acostumbrarse a", "s'habituer à", "Me he acostumbrado al calor.", "Je me suis habitué à la chaleur.", ""],
        ["atreverse a", "oser", "No me atrevo a decírselo.", "Je n'ose pas le lui dire.", ""],
        ["dejar de", "arrêter de", "Deja de gritar.", "Arrête de crier.", ""],
        ["volver a", "re- (refaire)", "Vuelve a llamar mañana.", "Rappelle demain.", "volver a + infinitif = refaire : volver a empezar = recommencer."],
        ["ponerse a", "se mettre à", "Se puso a llorar.", "Il s'est mis à pleurer.", ""],
        ["seguir", "continuer à (+ gérondif)", "Sigo estudiando español.", "Je continue à étudier l'espagnol.", "seguir + gérondif (pas d'infinitif)."],
        ["llevar", "faire depuis (+ durée + gérondif)", "Llevo un año viviendo aquí.", "J'habite ici depuis un an.", "Très idiomatique : llevo dos horas esperando."],
        ["conseguir", "réussir à / obtenir", "Conseguí el trabajo.", "J'ai obtenu le poste.", ""],
        ["intentar", "essayer", "Lo intentaré.", "J'essaierai.", ""],
        ["evitar", "éviter", "Evito el azúcar.", "J'évite le sucre.", ""],
        ["preocuparse por", "s'inquiéter pour", "No te preocupes por mí.", "Ne t'inquiète pas pour moi.", ""],
        ["tardar en", "mettre du temps à", "Tardo una hora en llegar.", "Je mets une heure pour arriver.", "tardar + durée + en + infinitif."],
        ["insistir en", "insister pour", "Insiste en pagar.", "Il insiste pour payer.", "Avec EN : insistir en algo."]
      ]
    },
    {
      id: "modismos", name: "Expressions idiomatiques", icon: "🎭",
      cards: [
        ["meter la pata", "faire une gaffe", "¡He metido la pata!", "J'ai fait une gaffe !", "Littéralement « mettre la patte »."],
        ["ser pan comido", "être du gâteau", "El examen fue pan comido.", "L'examen, c'était du gâteau.", "Littéralement « du pain mangé »."],
        ["costar un ojo de la cara", "coûter les yeux de la tête", "Este coche cuesta un ojo de la cara.", "Cette voiture coûte les yeux de la tête.", "Un seul œil en espagnol !"],
        ["estar en las nubes", "être dans la lune", "Siempre estás en las nubes.", "Tu es toujours dans la lune.", "Dans les nuages, pas dans la lune."],
        ["no tener pelos en la lengua", "ne pas mâcher ses mots", "Mi abuela no tiene pelos en la lengua.", "Ma grand-mère ne mâche pas ses mots.", "Littéralement « ne pas avoir de poils sur la langue »."],
        ["dar la lata", "casser les pieds", "Deja de dar la lata.", "Arrête de casser les pieds.", ""],
        ["no pegar ojo", "ne pas fermer l'œil", "No he pegado ojo en toda la noche.", "Je n'ai pas fermé l'œil de la nuit.", ""],
        ["estar como una cabra", "être complètement fou", "Tu primo está como una cabra.", "Ton cousin est complètement fou.", "Littéralement « comme une chèvre »."],
        ["ser uña y carne", "être comme les doigts de la main", "Son uña y carne.", "Ils sont inséparables.", "Littéralement « ongle et chair »."],
        ["llover a cántaros", "pleuvoir des cordes", "Está lloviendo a cántaros.", "Il pleut des cordes.", "Littéralement « à cruches »."],
        ["quedarse en blanco", "avoir un trou de mémoire", "Me quedé en blanco en el examen.", "J'ai eu un trou à l'examen.", ""],
        ["tirar la toalla", "jeter l'éponge", "No tires la toalla.", "Ne jette pas l'éponge.", "La serviette au lieu de l'éponge."],
        ["dar en el clavo", "mettre dans le mille", "Has dado en el clavo.", "Tu as mis dans le mille.", "Littéralement « frapper sur le clou »."],
        ["hacer la pelota", "lécher les bottes", "Siempre le hace la pelota al jefe.", "Il lèche toujours les bottes du patron.", ""],
        ["a la vuelta de la esquina", "tout près / imminent", "Las vacaciones están a la vuelta de la esquina.", "Les vacances arrivent à grands pas.", ""],
        ["tener mala leche", "avoir mauvais caractère", "Ese tío tiene mala leche.", "Ce type a mauvais caractère.", "Familier (Espagne)."],
        ["ponerse rojo", "rougir", "Se puso rojo como un tomate.", "Il est devenu rouge comme une tomate.", ""],
        ["estar hasta las narices", "en avoir ras le bol", "Estoy hasta las narices del ruido.", "J'en ai ras le bol du bruit.", "Littéralement « jusqu'aux narines »."]
      ]
    },
    {
      id: "falsos3", name: "Faux amis (niveau 3)", icon: "⚠️",
      cards: [
        ["la novela", "le roman", "Estoy leyendo una novela.", "Je lis un roman.", "Faux ami ! « Une nouvelle » (récit court) = un relato / un cuento.", "la nouvelle"],
        ["el regalo", "le cadeau", "Un regalo de cumpleaños.", "Un cadeau d'anniversaire.", "Faux ami ! « Un régal » = una delicia.", "le régal"],
        ["la tasa", "le taux", "La tasa de paro.", "Le taux de chômage.", "Faux ami ! « La tasse » = la taza.", "la tasse"],
        ["el despacho", "le bureau (pièce)", "El jefe está en su despacho.", "Le patron est dans son bureau.", "Faux ami ! « La dépêche » = el despacho de prensa, la noticia.", "la dépêche"],
        ["la madera", "le bois (matière)", "Una mesa de madera.", "Une table en bois.", "Faux ami ! Rien à voir avec le vin de Madère.", "le madère"],
        ["el chaval", "le gamin", "Es un chaval muy listo.", "C'est un gamin très malin.", "Faux ami ! « Le cheval » = el caballo.", "le cheval"],
        ["pretender", "chercher à / avoir l'intention de", "¿Qué pretendes hacer?", "Qu'est-ce que tu cherches à faire ?", "Faux ami ! « Prétendre » (affirmer) = afirmar.", "prétendre (affirmer)"],
        ["la ilusión", "l'enthousiasme / l'espoir", "¡Qué ilusión verte!", "Quelle joie de te voir !", "Faux ami ! Le plus souvent, c'est positif : « me hace ilusión » = ça me réjouit.", "l'illusion"],
        ["la desgracia", "le malheur", "Fue una desgracia.", "Ce fut un malheur.", "Faux ami ! « La disgrâce » = la deshonra.", "la disgrâce"],
        ["el pendiente", "la boucle d'oreille", "Lleva pendientes de plata.", "Elle porte des boucles d'oreilles en argent.", "Faux ami ! « Le pendentif » = el colgante.", "le pendentif"],
        ["el burro", "l'âne", "Un burro en el campo.", "Un âne dans le champ.", "Faux ami ! « Le beurre » = la mantequilla.", "le beurre"],
        ["la sortija", "la bague", "Una sortija de oro.", "Une bague en or.", "Faux ami ! « La sortie » = la salida.", "la sortie"],
        ["la jubilación", "la retraite", "Disfruta de su jubilación.", "Il profite de sa retraite.", "Faux ami ! « La jubilation » = el júbilo.", "la jubilation"],
        ["el retrete", "les toilettes (WC)", "¿Dónde está el retrete?", "Où sont les toilettes ?", "Faux ami ! « La retraite » = la jubilación.", "la retraite"]
      ]
    }
  ]
};
})();
