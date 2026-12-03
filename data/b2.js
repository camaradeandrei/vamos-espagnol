// Niveau B2 — hypothèses, subjonctif imparfait, temps composés, nuances et registre soutenu.
// Format : [espagnol, français, exemple ES, exemple FR, astuce, (sens piège pour les faux amis)]
// Conjugaison : [infinitif, français, [yo, tú, él, nosotros, vosotros, ellos], astuce]
window.DECKS = window.DECKS || {};
(() => {
const ACC = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú' };
const accentLast = s => s.replace(/[aeiou](?=[^aeiou]*$)/, v => ACC[v]);
// Subjonctif imparfait (forme en -ra) : radical de la 3e pers. du pluriel de l'indefinido (hablaron → habla-).
const impSubj = st => [st + 'ra', st + 'ras', st + 'ra', accentLast(st) + 'ramos', st + 'rais', st + 'ran'];
const aux = forms => p => forms.map(h => h + ' ' + p);
const plusc = aux(['había', 'habías', 'había', 'habíamos', 'habíais', 'habían']);
const condC = aux(['habría', 'habrías', 'habría', 'habríamos', 'habríais', 'habrían']);
const pluscS = aux(['hubiera', 'hubieras', 'hubiera', 'hubiéramos', 'hubierais', 'hubieran']);
window.DECKS.B2 = {
  topics: [
    {
      id: "hipotesis", name: "Hypothèses & concessions", icon: "🤔",
      cards: [
        ["si tuviera", "si j'avais", "Si tuviera tiempo, viajaría más.", "Si j'avais le temps, je voyagerais plus.", "Si + subjonctif imparfait → conditionnel. Là où le français met l'imparfait de l'indicatif !"],
        ["si hubiera sabido", "si j'avais su", "Si hubiera sabido, no habría venido.", "Si j'avais su, je ne serais pas venu.", "Si + plus-que-parfait du subjonctif → conditionnel passé."],
        ["como si", "comme si", "Habla como si fuera el jefe.", "Il parle comme s'il était le chef.", "Toujours suivi du subjonctif imparfait."],
        ["a pesar de que", "bien que / malgré le fait que", "A pesar de que llovía, salimos.", "Même s'il pleuvait, nous sommes sortis.", "Indicatif pour un fait réel, subjonctif pour une hypothèse."],
        ["por mucho que", "avoir beau", "Por mucho que insistas, no iré.", "Tu as beau insister, je n'irai pas.", "Suivi du subjonctif."],
        ["siempre que", "à condition que / chaque fois que", "Te lo dejo siempre que me lo devuelvas.", "Je te le prête à condition que tu me le rendes.", "+ subjonctif = condition ; + indicatif = chaque fois que."],
        ["a no ser que", "à moins que", "Iremos, a no ser que llueva.", "Nous irons, à moins qu'il pleuve.", "Toujours le subjonctif."],
        ["con tal de que", "pourvu que / du moment que", "Haré lo que sea con tal de que estés bien.", "Je ferai n'importe quoi pourvu que tu ailles bien.", ""],
        ["en caso de que", "au cas où", "En caso de que no llegue, empezad sin mí.", "Au cas où je n'arriverais pas, commencez sans moi.", "Subjonctif en espagnol, conditionnel en français."],
        ["ojalá hubiera", "si seulement j'avais", "Ojalá hubiera estudiado más.", "Si seulement j'avais étudié davantage.", "Regret sur le passé."],
        ["ojalá pudiera", "si seulement je pouvais", "Ojalá pudiera ayudarte.", "Si seulement je pouvais t'aider.", "Souhait peu probable : ojalá + subjonctif imparfait."],
        ["de haberlo sabido", "si je l'avais su", "De haberlo sabido, te habría avisado.", "Si je l'avais su, je t'aurais prévenu.", "Tournure élégante : de + infinitif passé = si + plus-que-parfait."],
        ["ni siquiera", "même pas", "Ni siquiera me saludó.", "Il ne m'a même pas dit bonjour.", ""],
        ["incluso", "même", "Incluso los niños lo entienden.", "Même les enfants le comprennent.", ""],
        ["apenas", "à peine", "Apenas lo conozco.", "Je le connais à peine.", ""],
        ["por más que", "avoir beau (variante)", "Por más que lo intento, no me sale.", "J'ai beau essayer, je n'y arrive pas.", "Synonyme de por mucho que."],
        ["salvo que", "sauf si", "Lo haré, salvo que me lo prohíbas.", "Je le ferai, sauf si tu me l'interdis.", ""],
        ["mientras", "tant que (+ subjonctif)", "Mientras vivas aquí, respetarás las normas.", "Tant que tu vivras ici, tu respecteras les règles.", "mientras + subjonctif = tant que ; + indicatif = pendant que."],
        ["quisiera", "je voudrais (poli)", "Quisiera hablar con el director.", "Je voudrais parler au directeur.", "Forme de politesse très courante (subjonctif imparfait)."],
        ["aun así", "quand même / malgré tout", "Es caro; aun así, lo compraré.", "C'est cher ; je l'achèterai quand même.", ""]
      ]
    },
    {
      id: "imp_subj", name: "Subjonctif imparfait", icon: "🔁", tense: "au subjonctif imparfait",
      cards: [
        ["hablar", "parler", impSubj("habla"), "Astuce : 3e pers. du pluriel de l'indefinido (hablaron) – ron + ra. La forme en -se (hablase) existe aussi."],
        ["comer", "manger", impSubj("comie"), "comieron → comiera."],
        ["vivir", "vivre", impSubj("vivie"), "vivieron → viviera."],
        ["ser / ir", "être / aller", impSubj("fue"), "fueron → fuera. Mêmes formes pour ser et ir, comme à l'indefinido."],
        ["estar", "être (état, lieu)", impSubj("estuvie"), "estuvieron → estuviera."],
        ["tener", "avoir", impSubj("tuvie"), "tuvieron → tuviera."],
        ["hacer", "faire", impSubj("hicie"), "hicieron → hiciera."],
        ["poder", "pouvoir", impSubj("pudie"), "pudieron → pudiera. « ¿Pudiera...? » est très poli."],
        ["decir", "dire", impSubj("dije"), "dijeron → dijera (sans i)."],
        ["venir", "venir", impSubj("vinie"), "vinieron → viniera."],
        ["querer", "vouloir", impSubj("quisie"), "quisieron → quisiera = je voudrais (politesse)."],
        ["saber", "savoir", impSubj("supie"), "supieron → supiera."],
        ["poner", "mettre", impSubj("pusie"), "pusieron → pusiera."],
        ["dar", "donner", impSubj("die"), "dieron → diera."],
        ["haber", "avoir (auxiliaire)", impSubj("hubie"), "hubieron → hubiera. Sert à former le plus-que-parfait du subjonctif."]
      ]
    },
    {
      id: "conectores2", name: "Connecteurs avancés", icon: "🔗",
      cards: [
        ["no obstante", "néanmoins", "Es tarde; no obstante, seguiremos.", "Il est tard ; néanmoins, nous continuerons.", "Registre soutenu."],
        ["es más", "qui plus est", "No me gusta; es más, lo odio.", "Je n'aime pas ça ; qui plus est, je le déteste.", ""],
        ["de hecho", "en fait / d'ailleurs", "De hecho, ya lo sabía.", "En fait, je le savais déjà.", ""],
        ["en realidad", "en réalité", "En realidad, no es tan difícil.", "En réalité, ce n'est pas si difficile.", ""],
        ["dado que", "étant donné que", "Dado que no hay tiempo, lo dejamos.", "Étant donné qu'il n'y a pas le temps, on laisse tomber.", ""],
        ["puesto que", "puisque", "Puesto que insistes, iré.", "Puisque tu insistes, j'irai.", ""],
        ["ya que", "puisque / vu que", "Ya que estás aquí, ayúdame.", "Puisque tu es là, aide-moi.", ""],
        ["por consiguiente", "par conséquent", "No hubo acuerdo; por consiguiente, se canceló.", "Il n'y a pas eu d'accord ; par conséquent, ça a été annulé.", ""],
        ["a raíz de", "à la suite de", "A raíz de la crisis, cerraron.", "À la suite de la crise, ils ont fermé.", ""],
        ["en cuanto a", "quant à", "En cuanto al precio, es razonable.", "Quant au prix, il est raisonnable.", "À ne pas confondre avec « en cuanto » (dès que)."],
        ["respecto a", "en ce qui concerne", "Respecto a tu pregunta, no lo sé.", "En ce qui concerne ta question, je ne sais pas.", ""],
        ["a fin de que", "afin que", "Lo repito a fin de que quede claro.", "Je le répète afin que ce soit clair.", "+ subjonctif."],
        ["así pues", "ainsi donc", "Así pues, empecemos.", "Ainsi donc, commençons.", ""],
        ["en definitiva", "en définitive / bref", "En definitiva, fue un éxito.", "En définitive, ce fut un succès.", ""],
        ["al fin y al cabo", "après tout", "Al fin y al cabo, es tu decisión.", "Après tout, c'est ta décision.", ""],
        ["a medida que", "au fur et à mesure que", "A medida que pasa el tiempo, mejora.", "Au fur et à mesure que le temps passe, ça s'améliore.", ""],
        ["mientras que", "alors que (opposition)", "Él trabaja, mientras que ella estudia.", "Lui travaille, alors qu'elle étudie.", ""],
        ["de modo que", "de sorte que / donc", "Llegué tarde, de modo que no lo vi.", "Je suis arrivé tard, donc je ne l'ai pas vu.", "+ subjonctif pour un but : de modo que lo entiendas."],
        ["sino", "mais (au contraire)", "No es rojo, sino naranja.", "Ce n'est pas rouge, mais orange.", "Après une négation : no... sino. Ne pas confondre avec pero."],
        ["en vez de", "au lieu de", "En vez de quejarte, haz algo.", "Au lieu de te plaindre, fais quelque chose.", ""]
      ]
    },
    {
      id: "economia", name: "Économie & finances", icon: "💶",
      cards: [
        ["la economía", "l'économie", "La economía crece.", "L'économie croît.", ""],
        ["la crisis", "la crise", "Una crisis económica.", "Une crise économique.", "Invariable : las crisis."],
        ["el presupuesto", "le budget / le devis", "No tenemos presupuesto.", "Nous n'avons pas de budget.", "Aussi « le devis » : pedir un presupuesto."],
        ["la deuda", "la dette", "Tiene muchas deudas.", "Il a beaucoup de dettes.", ""],
        ["el préstamo", "le prêt", "Pedí un préstamo al banco.", "J'ai demandé un prêt à la banque.", ""],
        ["la hipoteca", "le crédit immobilier", "Pagamos la hipoteca cada mes.", "Nous remboursons notre crédit immobilier chaque mois.", "Bien plus courant que « hypothèque » en français."],
        ["el ahorro", "l'épargne / les économies", "Tengo algunos ahorros.", "J'ai quelques économies.", ""],
        ["invertir", "investir", "Invirtió en bolsa.", "Il a investi en bourse.", "e → ie : invierto."],
        ["la inversión", "l'investissement", "Una buena inversión.", "Un bon investissement.", "Selon le contexte, aussi « l'inversion »."],
        ["el beneficio", "le bénéfice", "Los beneficios han subido.", "Les bénéfices ont augmenté.", ""],
        ["la pérdida", "la perte", "Una pérdida de tiempo.", "Une perte de temps.", ""],
        ["la factura", "la facture", "La factura de la luz.", "La facture d'électricité.", ""],
        ["el recibo", "le reçu / la quittance", "Guarde el recibo.", "Gardez le reçu.", ""],
        ["la cuenta corriente", "le compte courant", "Abrir una cuenta corriente.", "Ouvrir un compte courant.", ""],
        ["la transferencia", "le virement", "Hago una transferencia.", "Je fais un virement.", ""],
        ["la inflación", "l'inflation", "La inflación sube.", "L'inflation augmente.", ""],
        ["el mercado", "le marché", "El mercado laboral.", "Le marché du travail.", ""],
        ["la competencia", "la concurrence / la compétence", "Hay mucha competencia.", "Il y a beaucoup de concurrence.", "Deux sens : concurrence et compétence."],
        ["el consumidor", "le consommateur", "Los derechos del consumidor.", "Les droits du consommateur.", ""],
        ["la bolsa", "la bourse / le sac", "La bolsa ha caído.", "La bourse a chuté.", "Aussi « le sac » : una bolsa de plástico."]
      ]
    },
    {
      id: "pluscuam", name: "Plus-que-parfait", icon: "🔁", tense: "au plus-que-parfait",
      cards: [
        ["hablar", "parler", plusc("hablado"), "haber à l'imparfait + participe : había hablado = j'avais parlé."],
        ["comer", "manger", plusc("comido"), "Action antérieure à une autre action passée."],
        ["ir", "aller", plusc("ido"), "Toujours haber : había ido = j'étais allé."],
        ["hacer", "faire", plusc("hecho"), "Participe irrégulier : hecho."],
        ["decir", "dire", plusc("dicho"), "Participe irrégulier : dicho."],
        ["ver", "voir", plusc("visto"), "Participe irrégulier : visto."],
        ["poner", "mettre", plusc("puesto"), "Participe irrégulier : puesto."],
        ["volver", "revenir", plusc("vuelto"), "Participe irrégulier : vuelto."]
      ]
    },
    {
      id: "politica", name: "Politique & justice", icon: "⚖️",
      cards: [
        ["el ciudadano", "le citoyen", "Los ciudadanos votan.", "Les citoyens votent.", ""],
        ["el derecho", "le droit", "Estudia Derecho.", "Il étudie le droit.", "À ne pas confondre avec a la derecha (à droite)."],
        ["los derechos humanos", "les droits de l'homme", "Defender los derechos humanos.", "Défendre les droits de l'homme.", ""],
        ["el juicio", "le procès / le jugement", "El juicio empieza mañana.", "Le procès commence demain.", ""],
        ["el juez", "le juge", "El juez dictó sentencia.", "Le juge a rendu son verdict.", "Féminin : la jueza."],
        ["el abogado", "l'avocat", "Necesito un abogado.", "J'ai besoin d'un avocat.", "L'avocat (fruit) = el aguacate !"],
        ["el delito", "le délit / l'infraction", "Cometer un delito.", "Commettre un délit.", ""],
        ["la cárcel", "la prison", "Fue a la cárcel.", "Il est allé en prison.", ""],
        ["denunciar", "porter plainte / dénoncer", "Denuncié el robo.", "J'ai porté plainte pour le vol.", ""],
        ["el robo", "le vol", "Un robo en el metro.", "Un vol dans le métro.", ""],
        ["la prueba", "la preuve / l'épreuve", "No hay pruebas.", "Il n'y a pas de preuves.", ""],
        ["culpable", "coupable", "Es culpable.", "Il est coupable.", ""],
        ["inocente", "innocent", "Se declaró inocente.", "Il s'est déclaré innocent.", ""],
        ["el partido", "le parti / le match", "Un partido político.", "Un parti politique.", "Aussi « le match » : un partido de fútbol."],
        ["el diputado", "le député", "Los diputados votan la ley.", "Les députés votent la loi.", ""],
        ["el ministro", "le ministre", "La ministra de Sanidad.", "La ministre de la Santé.", ""],
        ["el alcalde", "le maire", "El alcalde de Madrid.", "Le maire de Madrid.", ""],
        ["la corrupción", "la corruption", "Un caso de corrupción.", "Une affaire de corruption.", ""],
        ["la campaña electoral", "la campagne électorale", "Empieza la campaña electoral.", "La campagne électorale commence.", ""],
        ["la medida", "la mesure", "El gobierno toma medidas.", "Le gouvernement prend des mesures.", ""]
      ]
    },
    {
      id: "ciencia", name: "Sciences & technologies", icon: "🔬",
      cards: [
        ["la investigación", "la recherche / l'enquête", "La investigación científica.", "La recherche scientifique.", "Aussi « l'enquête » (policière)."],
        ["el investigador", "le chercheur", "Es investigadora en biología.", "Elle est chercheuse en biologie.", ""],
        ["el descubrimiento", "la découverte", "Un descubrimiento importante.", "Une découverte importante.", ""],
        ["el hallazgo", "la trouvaille", "Un hallazgo arqueológico.", "Une découverte archéologique.", ""],
        ["el avance", "l'avancée / le progrès", "Un gran avance médico.", "Une grande avancée médicale.", ""],
        ["la inteligencia artificial", "l'intelligence artificielle", "La inteligencia artificial cambia el trabajo.", "L'intelligence artificielle change le travail.", ""],
        ["el dato", "la donnée", "Los datos personales.", "Les données personnelles.", "Masculin : el dato."],
        ["la base de datos", "la base de données", "Una base de datos enorme.", "Une énorme base de données.", ""],
        ["el desarrollo", "le développement", "El desarrollo sostenible.", "Le développement durable.", ""],
        ["la herramienta", "l'outil", "Una herramienta útil.", "Un outil utile.", ""],
        ["el dispositivo", "l'appareil", "Un dispositivo móvil.", "Un appareil mobile.", ""],
        ["la amenaza", "la menace", "Una amenaza para la salud.", "Une menace pour la santé.", ""],
        ["el experimento", "l'expérience (scientifique)", "Hicimos un experimento.", "Nous avons fait une expérience.", "L'expérience vécue = la experiencia."],
        ["la hipótesis", "l'hypothèse", "Confirmar una hipótesis.", "Confirmer une hypothèse.", ""],
        ["demostrar", "démontrer / prouver", "Lo demostró con datos.", "Il l'a prouvé avec des données.", "o → ue : demuestro."],
        ["el laboratorio", "le laboratoire", "Trabaja en un laboratorio.", "Il travaille dans un laboratoire.", ""],
        ["el ingeniero", "l'ingénieur", "Mi hermana es ingeniera.", "Ma sœur est ingénieure.", ""],
        ["el lanzamiento", "le lancement", "El lanzamiento del cohete.", "Le lancement de la fusée.", ""],
        ["la red", "le réseau / le filet", "La red eléctrica.", "Le réseau électrique.", ""],
        ["actualizar", "mettre à jour", "Actualiza la aplicación.", "Mets l'application à jour.", ""]
      ]
    },
    {
      id: "cond_comp", name: "Conditionnel passé", icon: "🔁", tense: "au conditionnel passé",
      cards: [
        ["hablar", "parler", condC("hablado"), "habría + participe : habría hablado = j'aurais parlé."],
        ["venir", "venir", condC("venido"), "Toujours haber : habría venido = je serais venu."],
        ["hacer", "faire", condC("hecho"), "Participe irrégulier : hecho."],
        ["decir", "dire", condC("dicho"), "Participe irrégulier : dicho."],
        ["ver", "voir", condC("visto"), "Participe irrégulier : visto."],
        ["poder", "pouvoir", condC("podido"), "« Habría podido » = j'aurais pu."],
        ["escribir", "écrire", condC("escrito"), "Participe irrégulier : escrito."],
        ["romper", "casser", condC("roto"), "Participe irrégulier : roto."]
      ]
    },
    {
      id: "cultura", name: "Culture & arts", icon: "🎨",
      cards: [
        ["la obra", "l'œuvre / la pièce", "Una obra de teatro.", "Une pièce de théâtre.", "Aussi : les travaux (obras en la calle)."],
        ["el estreno", "la première / la sortie (film)", "El estreno es el viernes.", "La sortie est vendredi.", ""],
        ["la exposición", "l'exposition", "Una exposición de Picasso.", "Une exposition Picasso.", ""],
        ["el escenario", "la scène", "Salió al escenario.", "Il est entré en scène.", "Faux ami partiel : « le scénario » = el guion."],
        ["el guion", "le scénario", "Escribe guiones de cine.", "Il écrit des scénarios de films.", ""],
        ["el director", "le réalisateur / le directeur", "Un director de cine español.", "Un réalisateur espagnol.", ""],
        ["el reparto", "la distribution (acteurs)", "Un reparto excelente.", "Une distribution excellente.", "Aussi : la livraison (reparto a domicilio)."],
        ["la crítica", "la critique", "La crítica la adora.", "Les critiques l'adorent.", ""],
        ["la taquilla", "le guichet / le box-office", "Un éxito de taquilla.", "Un succès au box-office.", ""],
        ["la escultura", "la sculpture", "Una escultura de bronce.", "Une sculpture en bronze.", ""],
        ["el lienzo", "la toile (de peintre)", "Pinta sobre lienzo.", "Il peint sur toile.", ""],
        ["la banda sonora", "la bande originale", "La banda sonora es preciosa.", "La bande originale est magnifique.", ""],
        ["la trama", "l'intrigue", "Una trama complicada.", "Une intrigue compliquée.", ""],
        ["el personaje", "le personnage", "El personaje principal.", "Le personnage principal.", ""],
        ["el desenlace", "le dénouement", "Un desenlace inesperado.", "Un dénouement inattendu.", ""],
        ["el ensayo", "l'essai / la répétition", "Un ensayo sobre la libertad.", "Un essai sur la liberté.", "Aussi « la répétition » (théâtre, musique)."],
        ["la poesía", "la poésie", "Me gusta la poesía de Lorca.", "J'aime la poésie de Lorca.", ""],
        ["el cuento", "le conte", "Un cuento para niños.", "Un conte pour enfants.", ""],
        ["la entrada", "le billet (spectacle)", "Compré dos entradas.", "J'ai acheté deux billets.", "Aussi : l'entrée."],
        ["el aplauso", "l'applaudissement", "Un gran aplauso.", "De grands applaudissements.", ""]
      ]
    },
    {
      id: "patrones4", name: "Ponts FR → ES (niveau 4)", icon: "🌉", type: "pattern",
      cards: [
        ["pl- / cl- / fl-", "ll-", [["plein", "lleno"], ["pleurer", "llorar"], ["pluie", "lluvia"], ["clé", "llave"], ["flamme", "llama"], ["plaie", "llaga"]], "Pas systématique : plan, clase, flor gardent leur forme."],
        ["-it / -ait", "-cho / -che", [["nuit", "noche"], ["lait", "leche"], ["huit", "ocho"], ["fait", "hecho"], ["droit", "derecho"], ["toit", "techo"], ["étroit", "estrecho"]], "Le groupe latin -ct- (noctem, lactem) a donné « ch » en espagnol et « it » en français."],
        ["-ssion / -sion", "-sión", [["passion", "pasión"], ["mission", "misión"], ["décision", "decisión"], ["télévision", "televisión"], ["profession", "profesión"], ["expression", "expresión"], ["impression", "impresión"], ["discussion", "discusión"]], "Un seul s et un accent : la pasión."],
        ["-eil / -ille / -ail", "-ejo / -ija / -ajo", [["oreille", "oreja"], ["abeille", "abeja"], ["conseil", "consejo"], ["travail", "trabajo"], ["œil", "ojo"], ["feuille", "hoja"], ["fille", "hija"], ["ail", "ajo"], ["paille", "paja"]], "Le son « ille » latin est devenu la jota en espagnol."],
        ["-ologue", "-ólogo", [["psychologue", "psicólogo"], ["sociologue", "sociólogo"], ["archéologue", "arqueólogo"], ["cardiologue", "cardiólogo"], ["astrologue", "astrólogo"], ["géologue", "geólogo"]], "Féminin : -óloga (la psicóloga). Et -logie → -logía."],
        ["-ble", "-ble", [["possible", "posible"], ["agréable", "agradable"], ["responsable", "responsable"], ["terrible", "terrible"], ["flexible", "flexible"], ["probable", "probable"], ["visible", "visible"], ["sensible", "sensible"]], "Presque identique ! Attention aux doubles consonnes (possible → posible) et au t → d (agréable → agradable)."]
      ]
    },
    {
      id: "matices", name: "Nuances de caractère", icon: "🎭",
      cards: [
        ["agobiado", "débordé / oppressé", "Estoy agobiado de trabajo.", "Je suis débordé de travail.", ""],
        ["harto", "excédé (en avoir marre)", "Estoy harto de esperar.", "J'en ai marre d'attendre.", "estar harto de = en avoir marre de."],
        ["decepcionado", "déçu", "Estoy decepcionado contigo.", "Je suis déçu par toi.", ""],
        ["angustiado", "angoissé", "Estaba angustiado.", "J'étais angoissé.", ""],
        ["avergonzado", "embarrassé / honteux", "Me siento avergonzado.", "Je me sens gêné.", "C'est ÇA « embarrassé » — pas embarazada !"],
        ["entusiasmado", "enthousiaste", "Está entusiasmado con el viaje.", "Il est enthousiaste à l'idée du voyage.", ""],
        ["desanimado", "découragé", "No te desanimes.", "Ne te décourage pas.", ""],
        ["conmovido", "ému", "Estoy muy conmovido.", "Je suis très ému.", ""],
        ["indignado", "indigné", "La gente está indignada.", "Les gens sont indignés.", ""],
        ["terco", "têtu", "Eres muy terco.", "Tu es très têtu.", ""],
        ["ingenuo", "naïf", "No seas ingenuo.", "Ne sois pas naïf.", ""],
        ["astuto", "rusé / malin", "Un zorro astuto.", "Un renard rusé.", ""],
        ["sensato", "sensé / raisonnable", "Una decisión sensata.", "Une décision sensée.", ""],
        ["maleducado", "mal élevé / impoli", "Es un maleducado.", "C'est un malpoli.", ""],
        ["cotilla", "commère / curieux", "Mi vecina es muy cotilla.", "Ma voisine est très commère.", "Très espagnol. Le verbe : cotillear."],
        ["despistado", "distrait / tête en l'air", "Soy muy despistado.", "Je suis très tête en l'air.", ""],
        ["presumido", "prétentieux / coquet", "Es un poco presumido.", "Il est un peu prétentieux.", ""],
        ["quisquilloso", "pointilleux / susceptible", "No seas tan quisquilloso.", "Ne sois pas si pointilleux.", ""],
        ["egoísta", "égoïste", "Una actitud egoísta.", "Une attitude égoïste.", "Même forme au masculin et au féminin."],
        ["la envidia", "l'envie / la jalousie", "Me da envidia.", "Ça me rend jaloux.", "« Avoir envie de » = tener ganas de."]
      ]
    },
    {
      id: "plusc_subj", name: "Plus-que-parfait du subjonctif", icon: "🔁", tense: "au plus-que-parfait du subjonctif",
      cards: [
        ["hablar", "parler", pluscS("hablado"), "hubiera + participe. Sert après « si » : si hubiera hablado = si j'avais parlé."],
        ["saber", "savoir", pluscS("sabido"), "Si lo hubiera sabido... = si je l'avais su..."],
        ["ir", "aller", pluscS("ido"), "Toujours haber : si hubiera ido = si j'étais allé."],
        ["hacer", "faire", pluscS("hecho"), "Participe irrégulier : hecho."],
        ["decir", "dire", pluscS("dicho"), "Participe irrégulier : dicho."],
        ["ver", "voir", pluscS("visto"), "Participe irrégulier : visto."],
        ["estar", "être (état, lieu)", pluscS("estado"), "Si hubieras estado aquí... = si tu avais été là..."],
        ["tener", "avoir", pluscS("tenido"), "Ojalá hubiera tenido más tiempo = si seulement j'avais eu plus de temps."]
      ]
    },
    {
      id: "cambio", name: "Devenir & verbes nuancés", icon: "🦋",
      cards: [
        ["ponerse", "devenir (changement passager)", "Se puso nervioso.", "Il est devenu nerveux.", "ponerse + adjectif : humeur, couleur, état passager."],
        ["volverse", "devenir (changement profond)", "Se ha vuelto muy egoísta.", "Il est devenu très égoïste.", "Changement de caractère, souvent négatif : volverse loco."],
        ["hacerse", "devenir (par l'effort)", "Se hizo médico.", "Il est devenu médecin.", "Changement voulu : hacerse rico, hacerse famoso."],
        ["quedarse", "devenir (résultat)", "Se quedó sorprendido.", "Il est resté surpris.", "Résultat d'un événement : quedarse sordo, quedarse sin trabajo."],
        ["convertirse en", "se transformer en", "Se convirtió en una estrella.", "Il est devenu une star.", "Suivi d'un nom."],
        ["llegar a ser", "finir par devenir", "Llegó a ser presidente.", "Il a fini par devenir président.", "Après un long chemin."],
        ["echarse a", "se mettre à (soudain)", "Se echó a reír.", "Il a éclaté de rire.", ""],
        ["romper a llorar", "fondre en larmes", "Rompió a llorar.", "Elle a fondu en larmes.", ""],
        ["darse por vencido", "s'avouer vaincu", "No me doy por vencido.", "Je ne m'avoue pas vaincu.", ""],
        ["hacer caso", "écouter (un conseil) / obéir", "No me hace caso.", "Il ne m'écoute pas.", "hacer caso a alguien."],
        ["hacer falta", "falloir / manquer", "Hace falta paciencia.", "Il faut de la patience.", "« Me hace falta » = j'ai besoin."],
        ["caer bien", "plaire (une personne)", "Tu amigo me cae muy bien.", "Ton ami me plaît beaucoup.", "Pour les personnes. « Me cae mal » = je ne l'aime pas trop."],
        ["sentar bien", "faire du bien / aller bien", "El café me sienta mal.", "Le café ne me réussit pas.", "Aussi pour les vêtements : te sienta bien."],
        ["tener que ver con", "avoir à voir avec", "No tiene nada que ver.", "Ça n'a rien à voir.", ""],
        ["quedarse con", "garder", "Quédate con el cambio.", "Garde la monnaie.", ""],
        ["dar por sentado", "tenir pour acquis", "Lo di por sentado.", "Je l'ai tenu pour acquis.", ""],
        ["llevarse", "emporter / recevoir", "Me llevé una sorpresa.", "J'ai eu une surprise.", ""],
        ["arrepentirse de", "regretter", "Me arrepiento de lo que dije.", "Je regrette ce que j'ai dit.", "e → ie : me arrepiento."]
      ]
    },
    {
      id: "trabajo3", name: "Vie professionnelle", icon: "🏢",
      cards: [
        ["la plantilla", "le personnel / l'effectif", "La empresa tiene una plantilla de cincuenta personas.", "L'entreprise a un effectif de cinquante personnes.", "Aussi : le modèle (template) et la semelle."],
        ["el rendimiento", "le rendement / la performance", "Ha mejorado su rendimiento.", "Il a amélioré ses performances.", ""],
        ["negociar", "négocier", "Negociamos el precio.", "Nous négocions le prix.", ""],
        ["el acuerdo", "l'accord", "Llegamos a un acuerdo.", "Nous sommes parvenus à un accord.", ""],
        ["el informe", "le rapport", "Tengo que entregar el informe.", "Je dois rendre le rapport.", ""],
        ["el objetivo", "l'objectif", "Hemos cumplido los objetivos.", "Nous avons atteint les objectifs.", ""],
        ["la estrategia", "la stratégie", "Una nueva estrategia.", "Une nouvelle stratégie.", ""],
        ["el liderazgo", "le leadership", "Tiene dotes de liderazgo.", "Il a des qualités de leader.", ""],
        ["delegar", "déléguer", "Hay que saber delegar.", "Il faut savoir déléguer.", ""],
        ["gestionar", "gérer", "Gestiona un equipo de diez personas.", "Il gère une équipe de dix personnes.", ""],
        ["la gestión", "la gestion", "La gestión del tiempo.", "La gestion du temps.", ""],
        ["el trámite", "la démarche (administrative)", "Un trámite largo.", "Une démarche longue.", ""],
        ["el papeleo", "la paperasse", "Odio el papeleo.", "Je déteste la paperasse.", ""],
        ["el encargado", "le responsable", "Hable con el encargado.", "Parlez au responsable.", ""],
        ["el emprendedor", "l'entrepreneur", "Es una emprendedora.", "C'est une entrepreneuse.", ""],
        ["la empresa emergente", "la start-up", "Trabaja en una empresa emergente.", "Il travaille dans une start-up.", "On entend aussi « startup »."],
        ["cumplir", "respecter / accomplir", "Hay que cumplir el plazo.", "Il faut respecter le délai.", "Aussi : cumplir años = avoir son anniversaire."],
        ["la propuesta", "la proposition", "Una propuesta interesante.", "Une proposition intéressante.", ""],
        ["asumir", "assumer / prendre en charge", "Asumo la responsabilidad.", "J'assume la responsabilité.", ""],
        ["la sede", "le siège (social)", "La sede está en Barcelona.", "Le siège est à Barcelone.", ""]
      ]
    },
    {
      id: "falsos4", name: "Faux amis (niveau 4)", icon: "⚠️",
      cards: [
        ["eventual", "temporaire", "Un trabajo eventual.", "Un travail temporaire.", "Faux ami ! « Éventuel » = posible.", "éventuel"],
        ["el compromiso", "l'engagement / les fiançailles", "Tengo un compromiso.", "J'ai un engagement.", "Faux ami ! « Un compromis » = una solución intermedia.", "le compromis"],
        ["constar", "figurer / être consigné", "Su nombre no consta en la lista.", "Son nom ne figure pas sur la liste.", "Faux ami ! « Constater » = comprobar.", "constater"],
        ["el oficio", "le métier", "Aprender un oficio.", "Apprendre un métier.", "Faux ami ! Le bureau = la oficina.", "l'office"],
        ["entretenerse", "s'occuper / s'attarder", "Me entretuve leyendo.", "Je me suis occupé en lisant.", "Faux ami ! « S'entretenir » = conversar.", "s'entretenir"],
        ["fracasar", "échouer", "El proyecto fracasó.", "Le projet a échoué.", "Faux ami ! « Fracasser » = romper, destrozar.", "fracasser"],
        ["mudarse", "déménager", "Nos mudamos a Valencia.", "Nous déménageons à Valence.", "Faux ami ! Rien à voir avec « muer ».", "muer"],
        ["el disgusto", "la contrariété / le chagrin", "Se llevó un disgusto.", "Il a eu un gros chagrin.", "Faux ami ! « Le dégoût » = el asco.", "le dégoût"],
        ["el estanco", "le bureau de tabac", "Compro sellos en el estanco.", "J'achète des timbres au bureau de tabac.", "Faux ami ! « L'étang » = el estanque.", "l'étang"],
        ["el trapo", "le chiffon", "Pasa un trapo por la mesa.", "Passe un coup de chiffon sur la table.", "Faux ami ! « Le drapeau » = la bandera.", "le drapeau"],
        ["la rúbrica", "le paraphe", "Firma y rúbrica.", "Signature et paraphe.", "Faux ami ! « La rubrique » = la sección.", "la rubrique"],
        ["el tópico", "le cliché / le lieu commun", "Es un tópico decir eso.", "C'est un cliché de dire ça.", "Faux ami ! Rien à voir avec « topique » (médicament).", "le topique"],
        ["el bombón", "le chocolat (bouchée)", "Una caja de bombones.", "Une boîte de chocolats.", "Faux ami ! « Un bonbon » = un caramelo.", "le bonbon"]
      ]
    },
    {
      id: "modismos2", name: "Expressions idiomatiques (niveau 2)", icon: "🗯️",
      cards: [
        ["estar hecho polvo", "être épuisé / anéanti", "Después del viaje, estoy hecho polvo.", "Après le voyage, je suis crevé.", "Littéralement « réduit en poussière »."],
        ["a regañadientes", "à contrecœur", "Aceptó a regañadientes.", "Il a accepté à contrecœur.", ""],
        ["no dar pie con bola", "accumuler les erreurs", "Hoy no doy pie con bola.", "Aujourd'hui, j'enchaîne les erreurs.", ""],
        ["la gota que colma el vaso", "la goutte d'eau qui fait déborder le vase", "Eso fue la gota que colmó el vaso.", "Ça a été la goutte d'eau qui fait déborder le vase.", "Presque pareil qu'en français !"],
        ["buscarle tres pies al gato", "chercher la petite bête", "No le busques tres pies al gato.", "Ne cherche pas la petite bête.", "Littéralement « chercher trois pattes au chat »."],
        ["no hay mal que por bien no venga", "à quelque chose malheur est bon", "Perdí el tren, pero no hay mal que por bien no venga.", "J'ai raté le train, mais à quelque chose malheur est bon.", ""],
        ["más vale tarde que nunca", "mieux vaut tard que jamais", "¡Por fin! Más vale tarde que nunca.", "Enfin ! Mieux vaut tard que jamais.", ""],
        ["en un abrir y cerrar de ojos", "en un clin d'œil", "Lo hizo en un abrir y cerrar de ojos.", "Il l'a fait en un clin d'œil.", ""],
        ["hablar por los codos", "être bavard comme une pie", "Mi tía habla por los codos.", "Ma tante est une vraie pipelette.", "Littéralement « parler par les coudes »."],
        ["estar entre la espada y la pared", "être pris entre deux feux", "Estoy entre la espada y la pared.", "Je suis coincé.", "Littéralement « entre l'épée et le mur »."],
        ["poner verde a alguien", "dire du mal de quelqu'un", "Lo pusieron verde.", "Ils l'ont descendu en flèche.", ""],
        ["ir de mal en peor", "aller de mal en pis", "La situación va de mal en peor.", "La situation va de mal en pis.", ""],
        ["tener la sartén por el mango", "tenir les rênes", "Ella tiene la sartén por el mango.", "C'est elle qui tient les rênes.", "Littéralement « tenir la poêle par le manche »."],
        ["echar leña al fuego", "jeter de l'huile sur le feu", "No eches leña al fuego.", "Ne jette pas de l'huile sur le feu.", "Du bois (leña) au lieu de l'huile."],
        ["ser un cero a la izquierda", "ne compter pour rien", "En la empresa, soy un cero a la izquierda.", "Dans l'entreprise, je ne compte pour rien.", "Littéralement « un zéro à gauche »."],
        ["dormirse en los laureles", "se reposer sur ses lauriers", "No te duermas en los laureles.", "Ne te repose pas sur tes lauriers.", ""],
        ["llevarse un chasco", "tomber de haut", "Me llevé un chasco.", "J'ai été bien déçu.", ""],
        ["hacer novillos", "sécher les cours", "Hicimos novillos.", "Nous avons séché les cours.", "En Espagne. Aussi : hacer pellas."],
        ["a duras penas", "à grand-peine", "Aprobó a duras penas.", "Il a réussi de justesse.", ""],
        ["pasarse de la raya", "dépasser les bornes", "Te has pasado de la raya.", "Tu as dépassé les bornes.", ""]
      ]
    }
  ]
};
})();
