// Niveau C1 — registres (soutenu / familier), variantes d'Amérique latine, collocations, périphrases,
// vocabulaire abstrait, idiomes et proverbes.
// Format : [espagnol, français, exemple ES, exemple FR, astuce, (sens piège pour les faux amis)]
window.DECKS = window.DECKS || {};
(() => {
const aux = forms => p => forms.map(h => h + ' ' + p);
const futPerf = aux(['habré', 'habrás', 'habrá', 'habremos', 'habréis', 'habrán']);
const subjPas = aux(['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan']);
window.DECKS.C1 = {
  topics: [
    {
      id: "formal", name: "Registre soutenu", icon: "🎩",
      cards: [
        ["asimismo", "de même / également", "Asimismo, se aprobó el presupuesto.", "De même, le budget a été approuvé.", "Registre écrit, très fréquent dans la presse."],
        ["cabe destacar que", "il convient de souligner que", "Cabe destacar que es la primera vez.", "Il convient de souligner que c'est la première fois.", ""],
        ["en lo que respecta a", "en ce qui concerne", "En lo que respecta a los plazos, no hay cambios.", "En ce qui concerne les délais, rien ne change.", ""],
        ["con el fin de", "afin de", "Se reunieron con el fin de llegar a un acuerdo.", "Ils se sont réunis afin de parvenir à un accord.", ""],
        ["en aras de", "dans l'intérêt de / au nom de", "En aras de la transparencia, publicamos los datos.", "Dans un souci de transparence, nous publions les données.", "Très soutenu."],
        ["no cabe duda de que", "il ne fait aucun doute que", "No cabe duda de que es el mejor.", "Il ne fait aucun doute que c'est le meilleur.", ""],
        ["por ende", "par conséquent", "Es más caro y, por ende, menos accesible.", "C'est plus cher et, par conséquent, moins accessible.", "Littéraire."],
        ["si bien", "bien que", "Si bien es cierto, no es toda la verdad.", "Bien que ce soit vrai, ce n'est pas toute la vérité.", "Suivi de l'indicatif, contrairement au français."],
        ["en virtud de", "en vertu de", "En virtud de la ley vigente.", "En vertu de la loi en vigueur.", ""],
        ["de cara a", "en vue de", "De cara al verano, contrataremos más personal.", "En vue de l'été, nous embaucherons plus de personnel.", ""],
        ["conviene", "il convient de", "Conviene reservar con antelación.", "Il convient de réserver à l'avance.", ""],
        ["cabe señalar", "il faut signaler", "Cabe señalar que los datos son provisionales.", "Il faut signaler que les données sont provisoires.", ""],
        ["a la postre", "en fin de compte", "A la postre, fue la decisión correcta.", "En fin de compte, ce fut la bonne décision.", "Littéraire."],
        ["huelga decir que", "inutile de dire que", "Huelga decir que estás invitado.", "Inutile de dire que tu es invité.", "Du verbe holgar (être superflu)."],
        ["en suma", "en somme", "En suma, un año excelente.", "En somme, une excellente année.", ""],
        ["sobremanera", "au plus haut point", "Me preocupa sobremanera.", "Cela m'inquiète au plus haut point.", "Littéraire."],
        ["con respecto a", "à propos de / concernant", "Con respecto a su solicitud, le informamos de que ha sido aceptada.", "Concernant votre demande, nous vous informons qu'elle a été acceptée.", ""],
        ["le saluda atentamente", "veuillez agréer mes salutations distinguées", "Sin otro particular, le saluda atentamente.", "Je vous prie d'agréer mes salutations distinguées.", "Formule de fin de lettre formelle. Plus simple : « Un cordial saludo »."]
      ]
    },
    {
      id: "coloquial", name: "Espagnol familier (Espagne)", icon: "😎",
      cards: [
        ["guay", "cool / génial", "¡Qué guay!", "Trop cool !", "Familier (Espagne)."],
        ["mola", "c'est trop bien", "Esta canción mola mucho.", "Cette chanson est trop bien.", "Du verbe molar, construit comme gustar : me mola."],
        ["tío", "mec", "¿Qué pasa, tío?", "Quoi de neuf, mec ?", "Sens premier : l'oncle. Au féminin : tía = meuf."],
        ["currar", "bosser", "Mañana curro.", "Demain, je bosse.", "Le boulot = el curro."],
        ["flipar", "halluciner / adorer", "¡Flipé con el concierto!", "J'ai halluciné au concert !", ""],
        ["la pasta", "le fric", "Cuesta una pasta.", "Ça coûte une fortune.", "Aussi : les pâtes."],
        ["pillar", "choper / piger", "¿Lo pillas?", "Tu piges ?", "Aussi : pillar un resfriado = choper un rhume."],
        ["ligar", "draguer", "Intentó ligar con ella.", "Il a essayé de la draguer.", ""],
        ["cutre", "minable / miteux", "Un bar muy cutre.", "Un bar très miteux.", ""],
        ["chulo", "chouette / frimeur", "¡Qué camiseta más chula!", "Trop beau ce t-shirt !", "Selon le contexte : chouette… ou crâneur."],
        ["el finde", "le week-end", "¿Qué haces este finde?", "Tu fais quoi ce week-end ?", ""],
        ["majo", "sympa / gentil", "Tu hermana es muy maja.", "Ta sœur est très sympa.", ""],
        ["un montón", "un tas / plein", "Tengo un montón de trabajo.", "J'ai un tas de travail.", ""],
        ["la peña", "la bande / les gens", "Vino toda la peña.", "Toute la bande est venue.", ""],
        ["liarla", "faire une bêtise", "¡La has liado!", "Tu as fait une belle bêtise !", ""],
        ["ni de coña", "même pas en rêve", "—¿Vienes? —¡Ni de coña!", "— Tu viens ? — Même pas en rêve !", "Très familier : à éviter dans un contexte formel."],
        ["estar mosqueado", "être vexé / en vouloir", "Está mosqueado conmigo.", "Il m'en veut.", ""],
        ["dar corte", "gêner / intimider", "Me da corte hablar en público.", "Ça me gêne de parler en public.", ""]
      ]
    },
    {
      id: "fut_perf", name: "Futur antérieur", icon: "🔁", tense: "au futur antérieur",
      cards: [
        ["hablar", "parler", futPerf("hablado"), "habré + participe : habré hablado = j'aurai parlé."],
        ["terminar", "finir", futPerf("terminado"), "Para el lunes, habré terminado = d'ici lundi, j'aurai fini."],
        ["hacer", "faire", futPerf("hecho"), "Participe irrégulier : hecho."],
        ["decir", "dire", futPerf("dicho"), "Participe irrégulier : dicho."],
        ["ver", "voir", futPerf("visto"), "Participe irrégulier : visto."],
        ["salir", "sortir", futPerf("salido"), "Supposition sur le passé : habrá salido = il a dû sortir."],
        ["volver", "revenir", futPerf("vuelto"), "Participe irrégulier : vuelto."],
        ["poner", "mettre", futPerf("puesto"), "Participe irrégulier : puesto."]
      ]
    },
    {
      id: "america", name: "Espagnol d'Amérique latine", icon: "🌎",
      cards: [
        ["el celular", "le portable", "Te llamo al celular.", "Je t'appelle sur ton portable.", "Amérique latine. En Espagne : el móvil."],
        ["la computadora", "l'ordinateur", "Mi computadora es lenta.", "Mon ordinateur est lent.", "Amérique latine. En Espagne : el ordenador."],
        ["el carro", "la voiture", "Estacioné el carro.", "J'ai garé la voiture.", "Mexique, Colombie, Caraïbes. En Espagne : el coche."],
        ["manejar", "conduire", "No sé manejar.", "Je ne sais pas conduire.", "Amérique latine. En Espagne : conducir."],
        ["la plata", "l'argent (monnaie)", "No tengo plata.", "Je n'ai pas d'argent.", "Amérique latine. En Espagne : el dinero."],
        ["ahorita", "tout de suite / dans un moment", "Ahorita vengo.", "J'arrive dans un instant.", "Mexique : peut vouloir dire « maintenant »… ou « plus tard » !"],
        ["chévere", "super / génial", "¡Qué chévere!", "Super !", "Caraïbes, Colombie, Venezuela. En Espagne : guay."],
        ["platicar", "bavarder", "Platicamos un rato.", "Nous avons bavardé un moment.", "Mexique. En Espagne : charlar."],
        ["el departamento", "l'appartement", "Vivo en un departamento chico.", "J'habite dans un petit appartement.", "Amérique latine. En Espagne : el piso."],
        ["la cuadra", "le pâté de maisons", "Está a dos cuadras.", "C'est à deux rues d'ici.", "Amérique latine. En Espagne : la manzana."],
        ["el boleto", "le billet / le ticket", "Compré el boleto de avión.", "J'ai acheté le billet d'avion.", "Amérique latine. En Espagne : el billete."],
        ["lindo", "joli / mignon", "¡Qué lindo!", "Comme c'est mignon !", "Très courant en Amérique latine. En Espagne : bonito, mono."],
        ["el jugo", "le jus", "Un jugo de naranja.", "Un jus d'orange.", "Amérique latine. En Espagne : el zumo."],
        ["la papa", "la pomme de terre", "Papas fritas.", "Des frites.", "Amérique latine et Canaries. En Espagne : la patata."],
        ["el durazno", "la pêche", "Un jugo de durazno.", "Un jus de pêche.", "Amérique latine. En Espagne : el melocotón."],
        ["la frutilla", "la fraise", "Torta de frutilla.", "Gâteau aux fraises.", "Argentine, Chili, Uruguay. Ailleurs : la fresa."],
        ["vos", "tu (voseo)", "¿Vos sabés dónde queda?", "Tu sais où c'est ?", "Argentine, Uruguay, Amérique centrale. Le verbe change : vos sabés, vos tenés."],
        ["che", "eh / dis donc", "Che, ¿venís?", "Eh, tu viens ?", "Argentine, Uruguay."],
        ["¿mande?", "pardon ? / comment ?", "¿Mande? No le escuché.", "Pardon ? Je ne vous ai pas entendu.", "Mexique (poli)."],
        ["la guagua", "le bus", "Cojo la guagua.", "Je prends le bus.", "Canaries et Caraïbes. Attention : au Chili, « guagua » = le bébé !"]
      ]
    },
    {
      id: "colocaciones", name: "Collocations", icon: "🧲",
      cards: [
        ["llevar a cabo", "mener à bien / réaliser", "Llevaron a cabo el proyecto.", "Ils ont mené le projet à bien.", ""],
        ["tomar una decisión", "prendre une décision", "Hay que tomar una decisión.", "Il faut prendre une décision.", ""],
        ["sacar una conclusión", "tirer une conclusion", "¿Qué conclusión sacas?", "Quelle conclusion en tires-tu ?", "Sacar, pas « tirar »."],
        ["poner en marcha", "lancer / mettre en route", "Pusieron en marcha un plan.", "Ils ont lancé un plan.", ""],
        ["dar a conocer", "faire connaître / annoncer", "Dieron a conocer los resultados.", "Ils ont annoncé les résultats.", ""],
        ["poner de manifiesto", "mettre en évidence", "El estudio pone de manifiesto el problema.", "L'étude met en évidence le problème.", ""],
        ["hacer hincapié en", "insister sur", "Hizo hincapié en la seguridad.", "Il a insisté sur la sécurité.", ""],
        ["tener lugar", "avoir lieu", "La reunión tendrá lugar el lunes.", "La réunion aura lieu lundi.", ""],
        ["dar lugar a", "donner lieu à", "Esto dio lugar a una polémica.", "Cela a donné lieu à une polémique.", ""],
        ["poner en duda", "mettre en doute", "Nadie lo pone en duda.", "Personne ne le met en doute.", ""],
        ["sacar provecho de", "tirer profit de", "Saca provecho de la situación.", "Il tire profit de la situation.", ""],
        ["correr un riesgo", "courir un risque", "No quiero correr ese riesgo.", "Je ne veux pas courir ce risque.", ""],
        ["prestar atención", "prêter attention", "Presta atención a los detalles.", "Prête attention aux détails.", ""],
        ["echar un vistazo", "jeter un coup d'œil", "¿Puedes echar un vistazo?", "Tu peux jeter un coup d'œil ?", ""],
        ["darse prisa", "se dépêcher", "¡Date prisa!", "Dépêche-toi !", ""],
        ["hacer frente a", "faire face à", "Hay que hacer frente a la crisis.", "Il faut faire face à la crise.", ""],
        ["poner fin a", "mettre fin à", "Pusieron fin a la huelga.", "Ils ont mis fin à la grève.", ""],
        ["sacar adelante", "faire vivre / mener à bien", "Sacó adelante a su familia.", "Il a fait vivre sa famille.", ""],
        ["salir adelante", "s'en sortir", "Saldremos adelante.", "Nous nous en sortirons.", ""],
        ["dar con", "trouver (enfin)", "Por fin di con la solución.", "J'ai enfin trouvé la solution.", ""]
      ]
    },
    {
      id: "perifrasis", name: "Périphrases verbales", icon: "⚙️",
      cards: [
        ["estar a punto de", "être sur le point de", "Estoy a punto de salir.", "Je suis sur le point de sortir.", ""],
        ["ir mejorando", "s'améliorer peu à peu", "La situación va mejorando.", "La situation s'améliore peu à peu.", "ir + gérondif = progression lente."],
        ["andar buscando", "chercher un peu partout", "Ando buscando piso.", "Je suis à la recherche d'un appartement.", "andar + gérondif = activité prolongée, un peu désordonnée."],
        ["llevar sin", "ne pas avoir… depuis", "Llevo tres días sin dormir.", "Ça fait trois jours que je ne dors pas.", "llevar + durée + sin + infinitif."],
        ["acabar", "finir par (+ gérondif)", "Acabó aceptando.", "Il a fini par accepter.", "acabar + gérondif = finir par."],
        ["venir a costar", "coûter environ", "Viene a costar cien euros.", "Ça coûte environ cent euros.", "venir a + infinitif = approximation."],
        ["deber de", "devoir (probabilité)", "Debe de tener unos cuarenta años.", "Il doit avoir dans les quarante ans.", "deber DE = supposition ; deber (sans de) = obligation."],
        ["tener hecho", "avoir déjà fait (résultat)", "Tengo hechos los deberes.", "J'ai déjà fait mes devoirs.", "tener + participe accordé : tengo escritas tres páginas."],
        ["dejar dicho", "laisser un message", "Dejó dicho que volvería.", "Il a fait dire qu'il reviendrait.", ""],
        ["quedar en", "convenir de", "Quedamos en vernos el lunes.", "Nous avons convenu de nous voir lundi.", ""],
        ["estar por", "être tenté de", "Estoy por irme.", "J'ai bien envie de partir.", "Aussi : queda mucho por hacer = il reste beaucoup à faire."],
        ["haber de", "devoir (soutenu)", "Has de saber la verdad.", "Tu dois savoir la vérité.", "Registre soutenu."],
        ["terminar de", "finir de / arriver tout à fait à", "No termino de entenderlo.", "Je n'arrive pas tout à fait à le comprendre.", "« No terminar de » = ne pas arriver tout à fait à."],
        ["llegar a", "aller jusqu'à", "Llegó a insultarme.", "Il est allé jusqu'à m'insulter.", ""],
        ["empezar por", "commencer par", "Empecemos por el principio.", "Commençons par le début.", ""],
        ["dar por", "se mettre en tête de", "Le ha dado por correr maratones.", "Il s'est mis en tête de courir des marathons.", "« Le ha dado por » = il lui a pris l'envie de."]
      ]
    },
    {
      id: "subj_pas", name: "Subjonctif passé", icon: "🔁", tense: "au subjonctif passé",
      cards: [
        ["hablar", "parler", subjPas("hablado"), "haya + participe : espero que hayas hablado con él."],
        ["llegar", "arriver", subjPas("llegado"), "Ojalá haya llegado bien = pourvu qu'il soit bien arrivé."],
        ["hacer", "faire", subjPas("hecho"), "Participe irrégulier : hecho."],
        ["decir", "dire", subjPas("dicho"), "Participe irrégulier : dicho."],
        ["ver", "voir", subjPas("visto"), "No creo que lo haya visto = je ne crois pas qu'il l'ait vu."],
        ["ir", "aller", subjPas("ido"), "Toujours haber : que haya ido = qu'il soit allé."],
        ["terminar", "finir", subjPas("terminado"), "Cuando hayas terminado, avísame = quand tu auras fini, préviens-moi."],
        ["escribir", "écrire", subjPas("escrito"), "Participe irrégulier : escrito."]
      ]
    },
    {
      id: "abstracto", name: "Vocabulaire abstrait", icon: "🧠",
      cards: [
        ["el planteamiento", "l'approche / la façon de poser le problème", "Un planteamiento original.", "Une approche originale.", ""],
        ["el matiz", "la nuance", "Hay un matiz importante.", "Il y a une nuance importante.", "Pluriel : los matices."],
        ["la premisa", "la prémisse", "Partimos de una premisa falsa.", "Nous partons d'une prémisse fausse.", ""],
        ["el sesgo", "le biais", "Un sesgo de confirmación.", "Un biais de confirmation.", ""],
        ["la paradoja", "le paradoxe", "Es una paradoja.", "C'est un paradoxe.", "Féminin en espagnol !"],
        ["el enfoque", "l'approche / l'angle", "Un enfoque distinto.", "Une approche différente.", ""],
        ["la pauta", "la ligne directrice", "Seguir unas pautas.", "Suivre des lignes directrices.", ""],
        ["la índole", "la nature / l'ordre", "Problemas de índole personal.", "Des problèmes d'ordre personnel.", ""],
        ["el ámbito", "le domaine / le cadre", "En el ámbito laboral.", "Dans le cadre professionnel.", ""],
        ["el auge", "l'essor", "El auge del turismo.", "L'essor du tourisme.", ""],
        ["el declive", "le déclin", "Una industria en declive.", "Une industrie en déclin.", ""],
        ["la vertiente", "l'aspect / le versant", "La vertiente económica del problema.", "L'aspect économique du problème.", ""],
        ["el entorno", "l'environnement / l'entourage", "Un entorno favorable.", "Un environnement favorable.", ""],
        ["la brecha", "le fossé / la brèche", "La brecha digital.", "La fracture numérique.", ""],
        ["el atisbo", "la lueur / l'indice", "Un atisbo de esperanza.", "Une lueur d'espoir.", ""],
        ["el vínculo", "le lien", "Un vínculo muy fuerte.", "Un lien très fort.", ""],
        ["el trasfondo", "l'arrière-plan", "El trasfondo político del conflicto.", "L'arrière-plan politique du conflit.", ""],
        ["la coyuntura", "la conjoncture", "La coyuntura económica.", "La conjoncture économique.", ""],
        ["el umbral", "le seuil", "El umbral de pobreza.", "Le seuil de pauvreté.", ""],
        ["la secuela", "la séquelle / la suite", "Las secuelas de la guerra.", "Les séquelles de la guerre.", "Aussi : la suite (d'un film)."]
      ]
    },
    {
      id: "patrones5", name: "Ponts FR → ES (niveau 5)", icon: "🌉", type: "pattern",
      cards: [
        ["dé- / dés-", "des-", [["désordre", "desorden"], ["désagréable", "desagradable"], ["désobéir", "desobedecer"], ["découvrir", "descubrir"], ["déplacer", "desplazar"], ["décharger", "descargar"], ["démonter", "desmontar"], ["désespéré", "desesperado"]], "Le préfixe espagnol garde toujours son s : des-."],
        ["-ment (nom)", "-miento", [["mouvement", "movimiento"], ["sentiment", "sentimiento"], ["comportement", "comportamiento"], ["traitement", "tratamiento"], ["raisonnement", "razonamiento"], ["établissement", "establecimiento"], ["fonctionnement", "funcionamiento"], ["équipement", "equipamiento"]], "Toujours masculin. L'adverbe, lui, reste en -mente."],
        ["un coup de…", "-azo", [["un coup de porte", "un portazo"], ["un coup de poing", "un puñetazo"], ["un coup de tête", "un cabezazo"], ["un coup de coude", "un codazo"], ["un coup de frein", "un frenazo"], ["un coup de klaxon", "un bocinazo"], ["un coup de foudre", "un flechazo"], ["un coup de téléphone", "un telefonazo"]], "Masculin. « Flechazo » = coup de flèche (de Cupidon) !"],
        ["petit (affectif)", "-ito / -ita", [["une petite maison", "una casita"], ["un petit chien", "un perrito"], ["un tout petit peu", "un poquito"], ["tout près", "cerquita"], ["un petit moment", "un ratito"], ["une petite fille", "una niñita"], ["tout doucement", "despacito"], ["mamie", "abuelita"]], "Le diminutif exprime surtout la tendresse. En Amérique latine, il est partout."]
      ]
    },
    {
      id: "cultos", name: "Verbes du registre soutenu", icon: "✒️",
      cards: [
        ["abarcar", "englober / couvrir", "El estudio abarca diez años.", "L'étude couvre dix ans.", ""],
        ["conllevar", "impliquer / entraîner", "El cambio conlleva riesgos.", "Le changement implique des risques.", ""],
        ["plantear", "poser (une question, un problème)", "Esto plantea un problema.", "Cela pose un problème.", ""],
        ["suponer", "supposer / représenter", "Supone un gran esfuerzo.", "Cela représente un gros effort.", ""],
        ["desempeñar", "exercer / jouer (un rôle)", "Desempeña un papel clave.", "Il joue un rôle clé.", ""],
        ["fomentar", "encourager / favoriser", "Hay que fomentar la lectura.", "Il faut encourager la lecture.", ""],
        ["otorgar", "accorder / décerner", "Le otorgaron el premio.", "On lui a décerné le prix.", ""],
        ["acarrear", "entraîner (des conséquences)", "Puede acarrear problemas.", "Cela peut entraîner des problèmes.", ""],
        ["vislumbrar", "entrevoir", "Se vislumbra una solución.", "On entrevoit une solution.", ""],
        ["menoscabar", "porter atteinte à", "Menoscaba su credibilidad.", "Cela porte atteinte à sa crédibilité.", ""],
        ["propiciar", "favoriser / provoquer", "El clima propicia el turismo.", "Le climat favorise le tourisme.", ""],
        ["recabar", "recueillir", "Hay que recabar información.", "Il faut recueillir des informations.", ""],
        ["subyacer", "sous-tendre", "El problema que subyace es otro.", "Le problème sous-jacent est autre.", ""],
        ["matizar", "nuancer", "Me gustaría matizar lo que he dicho.", "J'aimerais nuancer ce que j'ai dit.", ""],
        ["sopesar", "peser (le pour et le contre)", "Hay que sopesar las opciones.", "Il faut peser les options.", ""],
        ["eludir", "éluder / esquiver", "Eludió la pregunta.", "Il a éludé la question.", ""],
        ["desencadenar", "déclencher", "Desencadenó una crisis.", "Cela a déclenché une crise.", ""],
        ["afianzar", "consolider", "Quieren afianzar su posición.", "Ils veulent consolider leur position.", ""],
        ["paliar", "atténuer / pallier", "Medidas para paliar la crisis.", "Des mesures pour atténuer la crise.", "En français, « pallier » se construit sans « à »."],
        ["agilizar", "accélérer / simplifier", "Hay que agilizar los trámites.", "Il faut accélérer les démarches.", ""]
      ]
    },
    {
      id: "modismos3", name: "Expressions idiomatiques (niveau 3)", icon: "🐂",
      cards: [
        ["tomar el pelo", "faire marcher / se moquer de", "¿Me estás tomando el pelo?", "Tu te moques de moi ?", "Littéralement « prendre les cheveux »."],
        ["ponerse las pilas", "se bouger / s'y mettre", "Ponte las pilas, que el examen es mañana.", "Bouge-toi, l'examen est demain.", "Littéralement « mettre ses piles »."],
        ["ir al grano", "aller droit au but", "Vamos al grano.", "Allons droit au but.", ""],
        ["tirar la casa por la ventana", "faire les choses en grand", "Para la boda tiraron la casa por la ventana.", "Pour le mariage, ils ont fait les choses en grand.", "Littéralement « jeter la maison par la fenêtre »."],
        ["ponerse las botas", "se régaler / s'en mettre plein la panse", "Nos pusimos las botas.", "On s'est régalés.", ""],
        ["quedarse de piedra", "rester pétrifié", "Me quedé de piedra.", "Je suis resté sans voix.", ""],
        ["ser harina de otro costal", "être une autre paire de manches", "Eso es harina de otro costal.", "Ça, c'est une autre paire de manches.", "Littéralement « farine d'un autre sac »."],
        ["dar gato por liebre", "rouler quelqu'un", "Te han dado gato por liebre.", "On t'a roulé.", "Littéralement « donner du chat pour du lièvre »."],
        ["no tener ni pies ni cabeza", "n'avoir ni queue ni tête", "Esto no tiene ni pies ni cabeza.", "Ça n'a ni queue ni tête.", ""],
        ["llover sobre mojado", "un malheur n'arrive jamais seul", "Esto es llover sobre mojado.", "Un malheur n'arrive jamais seul.", "Littéralement « pleuvoir sur le mouillé »."],
        ["ir viento en popa", "marcher du tonnerre", "El negocio va viento en popa.", "Les affaires marchent du tonnerre.", "Littéralement « vent en poupe »."],
        ["salirse con la suya", "arriver à ses fins", "Siempre se sale con la suya.", "Il arrive toujours à ses fins.", ""],
        ["cortar el bacalao", "faire la loi", "Aquí quien corta el bacalao es ella.", "Ici, c'est elle qui fait la loi.", "Littéralement « couper la morue »."],
        ["ser del año de la pera", "dater de Mathusalem", "Ese ordenador es del año de la pera.", "Cet ordinateur date de Mathusalem.", ""],
        ["estar al pie del cañón", "être sur la brèche", "Sigue al pie del cañón a los ochenta años.", "À quatre-vingts ans, il est toujours sur la brèche.", ""],
        ["hacerse el sueco", "faire la sourde oreille", "No te hagas el sueco.", "Ne fais pas semblant de ne pas comprendre.", "Littéralement « faire le Suédois »."],
        ["coger el toro por los cuernos", "prendre le taureau par les cornes", "Hay que coger el toro por los cuernos.", "Il faut prendre le taureau par les cornes.", "Pareil qu'en français !"],
        ["pagar el pato", "payer les pots cassés", "Siempre pago yo el pato.", "C'est toujours moi qui paie les pots cassés.", "Littéralement « payer le canard »."],
        ["no hay tu tía", "rien à faire", "Lo he intentado, pero no hay tu tía.", "J'ai essayé, mais rien à faire.", ""],
        ["darle vueltas a algo", "ressasser quelque chose", "Deja de darle vueltas.", "Arrête de ressasser.", ""]
      ]
    },
    {
      id: "falsos5", name: "Faux amis (niveau 5)", icon: "⚠️",
      cards: [
        ["la morosidad", "les impayés", "La morosidad bancaria ha subido.", "Les impayés bancaires ont augmenté.", "Faux ami ! « La morosité » = el pesimismo, el desánimo.", "la morosité"],
        ["el talante", "le tempérament / l'état d'esprit", "Tiene un talante dialogante.", "Il a un tempérament ouvert au dialogue.", "Faux ami ! « Le talent » = el talento.", "le talent"],
        ["el balance", "le bilan", "El balance del año es positivo.", "Le bilan de l'année est positif.", "Faux ami ! « La balance » = la balanza, la báscula.", "la balance"],
        ["la labor", "le travail / la tâche", "Una labor admirable.", "Un travail admirable.", "Faux ami ! « Le labour » = la labranza.", "le labour"],
        ["la paga", "la paie / l'argent de poche", "La paga extra de diciembre.", "La prime de décembre.", "Faux ami ! « La page » = la página.", "la page"],
        ["el pez", "le poisson (vivant)", "Un pez de colores.", "Un poisson rouge.", "Faux ami ! « La paix » = la paz.", "la paix"],
        ["la nata", "la crème", "Fresas con nata.", "Des fraises à la crème.", "Faux ami ! « La natte » = la trenza.", "la natte"],
        ["el sable", "le sabre", "Un sable antiguo.", "Un sabre ancien.", "Faux ami ! « Le sable » = la arena.", "le sable"],
        ["atestar", "remplir à craquer", "El metro estaba atestado.", "Le métro était bondé.", "Faux ami ! « Attester » = atestiguar, certificar.", "attester"],
        ["el marco", "le cadre", "Un marco de madera.", "Un cadre en bois.", "Faux ami ! « Le marc (de café) » = los posos.", "le marc"]
      ]
    },
    {
      id: "refranes", name: "Proverbes", icon: "📜",
      cards: [
        ["más vale pájaro en mano que ciento volando", "un tiens vaut mieux que deux tu l'auras", "Acepta la oferta: más vale pájaro en mano que ciento volando.", "Accepte l'offre : un tiens vaut mieux que deux tu l'auras.", ""],
        ["a caballo regalado no le mires el diente", "à cheval donné, on ne regarde pas la bride", "Es un regalo: a caballo regalado no le mires el diente.", "C'est un cadeau : à cheval donné, on ne regarde pas la bride.", "Les dents en espagnol, la bride en français."],
        ["en boca cerrada no entran moscas", "le silence est d'or", "Mejor no digas nada: en boca cerrada no entran moscas.", "Mieux vaut ne rien dire : le silence est d'or.", "Littéralement « dans une bouche fermée, les mouches n'entrent pas »."],
        ["quien mucho abarca poco aprieta", "qui trop embrasse mal étreint", "No hagas tantas cosas: quien mucho abarca poco aprieta.", "Ne fais pas tant de choses : qui trop embrasse mal étreint.", "Presque mot pour mot !"],
        ["dime con quién andas y te diré quién eres", "dis-moi qui tu fréquentes, je te dirai qui tu es", "Ya sabes: dime con quién andas y te diré quién eres.", "Tu sais : dis-moi qui tu fréquentes, je te dirai qui tu es.", ""],
        ["al que madruga, Dios le ayuda", "l'avenir appartient à ceux qui se lèvent tôt", "Me levanto a las seis: al que madruga, Dios le ayuda.", "Je me lève à six heures : l'avenir appartient à ceux qui se lèvent tôt.", ""],
        ["no por mucho madrugar amanece más temprano", "rien ne sert de courir", "Tranquilo: no por mucho madrugar amanece más temprano.", "Du calme : rien ne sert de courir.", "La réponse ironique au proverbe précédent."],
        ["ojos que no ven, corazón que no siente", "ce qu'on ne sait pas ne fait pas de mal", "Mejor no se lo digas: ojos que no ven, corazón que no siente.", "Mieux vaut ne pas le lui dire : ce qu'on ne sait pas ne fait pas de mal.", ""],
        ["camarón que se duerme se lo lleva la corriente", "qui dort ne prend pas de poissons", "Espabila: camarón que se duerme se lo lleva la corriente.", "Réveille-toi : qui dort ne prend pas de poissons.", "Surtout en Amérique latine."],
        ["del dicho al hecho hay mucho trecho", "il y a loin de la coupe aux lèvres", "Lo prometió, pero del dicho al hecho hay mucho trecho.", "Il l'a promis, mais il y a loin de la coupe aux lèvres.", ""],
        ["cría cuervos y te sacarán los ojos", "on est souvent trahi par ceux qu'on a aidés", "Lo ayudó y ahora lo traiciona: cría cuervos y te sacarán los ojos.", "Il l'a aidé et maintenant il le trahit : nourris des corbeaux, ils te crèveront les yeux.", ""],
        ["a mal tiempo, buena cara", "faire contre mauvaise fortune bon cœur", "Llueve, pero a mal tiempo, buena cara.", "Il pleut, mais faisons contre mauvaise fortune bon cœur.", ""]
      ]
    }
  ]
};
})();
