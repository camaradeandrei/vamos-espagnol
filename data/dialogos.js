/* Dialogues à embranchements : « Débrouille-toi en Espagne ».
   nodes : { clé: [réplique ES, traduction FR, objectif FR, options] } — sans options = fin du dialogue. On commence à « a ».
   option : [qualité, ES, FR, suite, explication, piège du diagnostic (facultatif)]
     qualité 2 = naturel · 1 = compris, mais pas naturel · 0 = malentendu.
     suite   = clé du nœud suivant, ou (qualité 0) la réaction [ES, FR] du personnage : on réessaie ensuite.
   {n} = prénom de l'utilisateur. Son genre est inconnu : pas d'adjectif accordé dans ses répliques justes. */
window.DIALOGOS = [
  /* ---------------- A1 ---------------- */
  {
    id: 'bar', level: 'A1', icon: '🍻', title: 'En el bar', fr: 'Commander au comptoir', place: 'Un bar de quartier, Madrid', who: 'El camarero',
    mission: "Commande à boire et à manger, trouve les toilettes et paie. Au comptoir, on se tutoie.",
    nodes: {
      a: ['¡Hola, buenas! ¿Qué te pongo?', "Salut ! Qu'est-ce que je te sers ?", 'Commande un demi (une petite bière pression).', [
        [2, 'Ponme una caña, por favor.', "Mets-moi un demi, s'il te plaît.", 'b', "« Ponme… » est la façon normale de commander au comptoir : ce n'est pas impoli. <i>Una caña</i> = un petit verre de bière pression."],
        [1, 'Querría una cerveza, si es posible.', 'Je voudrais une bière, si possible.', 'b', "Correct, mais très cérémonieux pour un bar. Dis plutôt <i>Ponme una caña</i> ou <i>¿Me pones una caña?</i>"],
        [0, 'Voy a prender una caña.', 'Je vais allumer une bière.', ['¿Prender? ¿Con fuego? No te entiendo…', 'Allumer ? Avec du feu ? Je ne te comprends pas…'], "<i>Prender</i> ≠ prendre ! C'est « allumer » ou « épingler ». Prendre un verre = <i>tomar</i>.", 'faux']
      ]],
      b: ['¡Marchando! ¿Y para comer? Hoy tenemos tortilla, croquetas y jamón.', "C'est parti ! Et à manger ? Aujourd'hui, on a de la tortilla, des croquettes et du jambon.", 'Choisis : une part de tortilla ou une portion de croquettes.', [
        [2, 'Un pincho de tortilla, por favor.', "Une part de tortilla, s'il te plaît.", 'c', '<i>Un pincho</i> = une petite part, souvent avec du pain.'],
        [2, 'Una ración de croquetas, por favor.', "Une portion de croquettes, s'il te plaît.", 'c2', '<i>Una ración</i> = une assiette à partager ; <i>media ración</i> = une demi-portion.'],
        [1, 'Voy a comer la tortilla.', 'Je vais manger la tortilla.', 'c', "On comprend, mais <i>la tortilla</i>, c'est la tortilla entière ! Une part = <i>un pincho de tortilla</i>."]
      ]],
      c: ['¡Buena elección! ¿Con cebolla o sin cebolla?', 'Bon choix ! Avec ou sans oignon ?', 'Réponds : avec ou sans oignon.', [
        [2, 'Con cebolla, claro.', 'Avec oignon, bien sûr.', 'd', "Tu viens de prendre parti dans le plus grand débat d'Espagne : tortilla <i>con</i> ou <i>sin cebolla</i> ?"],
        [2, 'Sin cebolla, por favor.', "Sans oignon, s'il te plaît.", 'd', "Tu viens de prendre parti dans le plus grand débat d'Espagne : tortilla <i>con</i> ou <i>sin cebolla</i> ?"],
        [0, 'Con caballo, por favor.', "Avec du cheval, s'il te plaît.", ['¿¡Con caballo!? Aquí no servimos caballo…', 'Avec du cheval !? On ne sert pas de cheval ici…'], '<i>La cebolla</i> = l\'oignon ; <i>el caballo</i> = le cheval. Pense à « ciboule » pour <i>cebolla</i>.']
      ]],
      c2: ['Perfecto. ¿De jamón o de bacalao?', 'Parfait. Au jambon ou à la morue ?', 'Choisis : au jambon ou à la morue.', [
        [2, 'De jamón, por favor.', "Au jambon, s'il te plaît.", 'd', "L'ingrédient s'annonce avec <i>de</i> : <i>croquetas de jamón, helado de chocolate</i>."],
        [2, 'Mejor de bacalao.', 'Plutôt à la morue.', 'd', "<i>Mejor…</i> = « plutôt… » : très pratique pour choisir."],
        [1, 'Al jamón, por favor.', "Au jambon, s'il te plaît.", 'd', "Calque du français « au jambon ». En espagnol : <i>de jamón</i>.", 'preps']
      ]],
      d: ['Aquí tienes. ¿Algo más?', 'Voilà. Autre chose ?', 'Demande où sont les toilettes.', [
        [2, 'Sí, perdona, ¿dónde está el baño?', 'Oui, excuse-moi, où sont les toilettes ?', 'e', 'Situer une chose précise = <i>estar</i>. On dit <i>el baño</i> ou <i>el servicio</i>, au singulier.'],
        [1, 'Sí, perdona, ¿dónde hay el baño?', 'Oui, excuse-moi, où il y a les toilettes ?', 'e', "Jamais <i>hay</i> devant <i>el / la</i> : <i>¿Dónde <b>está</b> el baño?</i>, mais <i>¿<b>Hay</b> un baño?</i>", 'hay_estar'],
        [0, 'Sí, perdona, quiero un baño.', 'Oui, excuse-moi, je veux un bain.', ['¿Un baño? ¡Aquí no tenemos bañera!', "Un bain ? On n'a pas de baignoire ici !"], "<i>Quiero un baño</i> = « je veux un bain ». Demande où il se trouve : <i>¿Dónde está el baño?</i>"]
      ]],
      e: ['Al fondo a la derecha.', 'Au fond à droite.', "Demande à payer.", [
        [2, 'Gracias. ¿Me cobras, por favor?', "Merci. Tu m'encaisses, s'il te plaît ?", 'f', "<i>¿Me cobras?</i> : la formule des habitués pour payer au comptoir."],
        [2, 'Gracias. ¿Cuánto es?', "Merci. C'est combien ?", 'f', "Simple et parfait. Autre option : <i>¿Me cobras?</i>"],
        [1, 'Gracias. ¿Puedo tener la cuenta?', "Merci. Puis-je avoir l'addition ?", 'f', "Calque de « puis-je avoir ». On dit <i>¿Me traes la cuenta?</i> ou <i>La cuenta, por favor</i>."]
      ]],
      f: ['Son cuatro con cincuenta.', 'Ça fait quatre euros cinquante.', 'Demande si tu peux payer par carte.', [
        [2, '¿Puedo pagar con tarjeta?', 'Je peux payer par carte ?', 'g', '<i>Con tarjeta</i>, mais <i>en efectivo</i> (en espèces).'],
        [1, '¿Puedo pagar en tarjeta?', 'Je peux payer en carte ?', 'g', 'La bonne préposition est <i>con</i> : <i>pagar <b>con</b> tarjeta</i>, <i>pagar <b>en</b> efectivo</i>.', 'preps'],
        [0, '¿Puedo pagar por carta?', 'Je peux payer par lettre ?', ['¿Por carta? ¿Me vas a mandar el dinero por correo?', "Par lettre ? Tu vas m'envoyer l'argent par la poste ?"], "<i>Una carta</i> = une lettre (ou le menu !). La carte bancaire = <i>la tarjeta</i>.", 'faux']
      ]],
      g: ['Claro, acerca la tarjeta. ¡Gracias, hasta luego!', 'Bien sûr, approche ta carte. Merci, au revoir !']
    },
    clave: [['¿Me pones una caña?', 'Tu me sers un demi ?'], ['Un pincho de tortilla.', 'Une part de tortilla.'], ['¿Me cobras?', "Tu m'encaisses ?"], ['¿Dónde está el baño?', 'Où sont les toilettes ?']],
    cultura: "Dans certaines villes, comme Grenade, une tapa est souvent offerte avec la boisson. Ailleurs, elle se commande et se paie."
  },
  {
    id: 'calle', level: 'A1', icon: '🗺️', title: '¿Dónde está la estación?', fr: 'Demander son chemin', place: 'Puerta del Sol, Madrid', who: 'Una señora',
    mission: "Tu cherches la gare d'Atocha. Une dame âgée te propose son aide : vouvoie-la (usted).",
    nodes: {
      a: ['Hola, ¿necesitas ayuda?', "Bonjour, tu as besoin d'aide ?", "Demande poliment où est la gare d'Atocha.", [
        [2, 'Sí, perdone. ¿Dónde está la estación de Atocha?', "Oui, excusez-moi. Où est la gare d'Atocha ?", 'b', "<i>Perdone</i> = « excusez-moi » (usted) ; <i>perdona</i> = « excuse-moi » (tú)."],
        [1, 'Sí, perdone. ¿Dónde es la estación de Atocha?', "Oui, excusez-moi. Où est la gare d'Atocha ?", 'b', "Pour situer un lieu : <i>estar</i>. <i>¿Dónde <b>está</b> la estación?</i>", 'ser_estar'],
        [0, 'Sí, perdone. ¿Dónde está la gara de Atocha?', "Oui, excusez-moi. Où est la « gara » d'Atocha ?", ['¿La gara? ¿Y eso qué es?', "La « gara » ? C'est quoi, ça ?"], "« Gare » n'a pas de cousin en espagnol : on dit <i>la estación</i>."]
      ]],
      b: ['Está un poco lejos. ¿Vas andando o en metro?', "C'est un peu loin. Tu y vas à pied ou en métro ?", 'Choisis : en métro ou à pied.', [
        [2, 'Mejor en metro.', 'Plutôt en métro.', 'c', '<i>En</i> + transport : <i>en metro, en tren, en coche</i>.'],
        [2, 'Voy andando.', "J'y vais à pied.", 'c2', "En Espagne, « à pied » se dit surtout <i>andando</i> (ou <i>a pie</i>)."],
        [1, 'Voy con el metro.', "J'y vais avec le métro.", 'c', 'On comprend, mais le transport se dit avec <i>en</i>, sans article : <i>Voy <b>en</b> metro</i>.', 'preps']
      ]],
      c: ['Entonces coge la línea 1, dirección Valdecarros. Son cuatro paradas.', 'Alors prends la ligne 1, direction Valdecarros. Il y a quatre arrêts.', "Tu n'as pas tout suivi : demande de répéter plus lentement.", [
        [2, '¿Puede repetir más despacio, por favor?', "Vous pouvez répéter plus lentement, s'il vous plaît ?", 'd', '<b>La</b> phrase à connaître par cœur. <i>Despacio</i> = lentement.'],
        [1, '¿Puede repetir más dulcemente, por favor?', "Vous pouvez répéter avec plus de douceur, s'il vous plaît ?", 'd', "« Plus doucement » au sens de « moins vite » = <i>más despacio</i>. <i>Dulcemente</i> = avec tendresse !"],
        [0, '¿Qué? No entiendo nada. Usted habla mal.', "Quoi ? Je ne comprends rien. Vous parlez mal.", ['¡Vaya! Yo solo quería ayudar…', 'Eh bien ! Je voulais seulement aider…'], "Oups, c'est blessant. Garde <i>¿Puede repetir más despacio?</i> en réserve."]
      ]],
      c2: ['Son unos veinte minutos. Sigue todo recto y, en la fuente, gira a la derecha.', "C'est à environ vingt minutes. Continue tout droit et, à la fontaine, tourne à droite.", 'Vérifie que tu as bien compris le trajet.', [
        [2, 'Todo recto y luego a la derecha, ¿no?', "Tout droit, puis à droite, c'est ça ?", 'd2', "Répéter pour vérifier : excellent réflexe. <i>¿no?</i> = « c'est ça ? »"],
        [1, 'Todo recto y luego a derecha, ¿no?', "Tout droit, puis à droite, c'est ça ?", 'd2', "Il faut l'article : <i>a <b>la</b> derecha, a <b>la</b> izquierda</i>.", 'preps'],
        [0, 'Todo recto y luego a la izquierda, ¿no?', "Tout droit, puis à gauche, c'est ça ?", ['No, no, al revés: ¡a la derecha!', "Non, non, c'est l'inverse : à droite !"], '<i>La derecha</i> = la droite ; <i>la izquierda</i> = la gauche.']
      ]],
      d: ['Claro: línea 1, cuatro paradas, y ya estás en Atocha.', "Bien sûr : ligne 1, quatre arrêts, et te voilà à Atocha.", "Demande s'il y a une pharmacie dans le coin.", [
        [2, '¿Y hay una farmacia por aquí cerca?', 'Et il y a une pharmacie près d\'ici ?', 'e', "On ne sait pas s'il y en a une → <i>hay una…</i>"],
        [2, 'Gracias. ¿Hay alguna farmacia por aquí?', 'Merci. Il y a une pharmacie par ici ?', 'e', "<i>Alguna</i> = « une, n'importe laquelle » : très naturel."],
        [1, '¿Y está una farmacia por aquí cerca?', 'Et une pharmacie est près d\'ici ?', 'e', "Avec <i>un / una</i>, c'est <i>hay</i> : <i>¿<b>Hay</b> una farmacia?</i>", 'hay_estar']
      ]],
      d2: ['Eso es. No tiene pérdida.', "C'est ça. Tu ne peux pas te tromper.", "Demande s'il y a une pharmacie dans le coin.", [
        [2, '¿Y hay una farmacia por aquí cerca?', 'Et il y a une pharmacie près d\'ici ?', 'e', "On ne sait pas s'il y en a une → <i>hay una…</i>"],
        [2, 'Gracias. ¿Hay alguna farmacia por aquí?', 'Merci. Il y a une pharmacie par ici ?', 'e', "<i>Alguna</i> = « une, n'importe laquelle » : très naturel."],
        [1, '¿Y está una farmacia por aquí cerca?', 'Et une pharmacie est près d\'ici ?', 'e', "Avec <i>un / una</i>, c'est <i>hay</i> : <i>¿<b>Hay</b> una farmacia?</i>", 'hay_estar']
      ]],
      e: ['Sí, hay una en esa esquina, al lado del banco.', 'Oui, il y en a une à ce coin, à côté de la banque.', 'Remercie-la et prends congé.', [
        [2, 'Muchas gracias. ¡Que tenga un buen día!', 'Merci beaucoup. Bonne journée !', 'f', "<i>¡Que tenga un buen día!</i> (usted) · <i>¡Que tengas un buen día!</i> (tú)."],
        [2, 'Muchas gracias, muy amable.', "Merci beaucoup, c'est très aimable.", 'f', '<i>Muy amable</i> : court, poli, parfait avec un inconnu.'],
        [1, 'Muchas gracias. ¡Buen día!', 'Merci beaucoup. Bonne journée !', 'f', "<i>¡Buen día!</i> s'entend surtout en Amérique latine. En Espagne : <i>¡Que tenga un buen día!</i> ou <i>¡Hasta luego!</i>"]
      ]],
      f: ['De nada. ¡Buen viaje!', 'De rien. Bon voyage !']
    },
    clave: [['Perdone, ¿dónde está…?', 'Excusez-moi, où est… ?'], ['¿Puede repetir más despacio?', 'Vous pouvez répéter plus lentement ?'], ['¿Hay una farmacia por aquí?', 'Il y a une pharmacie par ici ?'], ['Todo recto y a la derecha.', 'Tout droit et à droite.']],
    cultura: "En Espagne, <i>coger</i> (prendre) est un verbe de tous les jours : <i>coger el metro</i>. Dans plusieurs pays d'Amérique latine, il est vulgaire : on y dit <i>tomar</i>."
  },
  /* ---------------- A2 ---------------- */
  {
    id: 'medico', level: 'A2', icon: '🩺', title: 'En el centro de salud', fr: 'Chez le médecin', place: 'Centre de santé, Valence', who: 'La doctora',
    mission: 'Tu as mal à la gorge. Explique tes symptômes et comprends le traitement. La docteure te vouvoie.',
    nodes: {
      a: ['Buenos días, siéntese. ¿Qué le pasa?', "Bonjour, asseyez-vous. Qu'est-ce qui vous arrive ?", 'Dis que tu as mal à la gorge depuis trois jours.', [
        [2, 'Me duele la garganta desde hace tres días.', "J'ai mal à la gorge depuis trois jours.", 'b', "<i>Doler</i> marche comme <i>gustar</i> : <i>me duele la garganta, me duel<b>en</b> los pies</i>. Et « depuis + durée » = <i>desde <b>hace</b></i>."],
        [1, 'Tengo mal a la garganta desde tres días.', "J'ai mal à la gorge depuis trois jours.", 'b', "Double calque ! « Avoir mal à » = <i>me duele…</i> ; « depuis trois jours » = <i>desde <b>hace</b> tres días</i>.", 'gustar'],
        [1, 'Me duelo la garganta desde hace tres días.', "Je me fais mal la gorge depuis trois jours.", 'b', "C'est la gorge qui fait mal, pas toi : <i>me duel<b>e</b> la garganta</i>.", 'gustar']
      ]],
      b: ['¿Tiene fiebre?', 'Avez-vous de la fièvre ?', 'Dis que tu avais 38,5 hier soir.', [
        [2, 'Sí, anoche tenía treinta y ocho y medio.', "Oui, hier soir j'avais trente-huit et demi.", 'c', '<i>Anoche</i> = hier soir / la nuit dernière, en un seul mot.'],
        [1, 'Sí, anoche he tenido treinta y ocho y medio.', "Oui, hier soir j'ai eu trente-huit et demi.", 'c', "<i>Anoche, ayer</i> = période terminée → pas de <i>he tenido</i>, mais <i>tuve</i> ou <i>tenía</i>.", 'perf_indef'],
        [0, 'Sí, anoche estaba muy caliente.', "Oui, hier soir j'étais très « chaud ».", ['Eh… ¿quiere decir que tenía fiebre?', 'Euh… vous voulez dire que vous aviez de la fièvre ?'], "Attention : <i>estar caliente</i>, pour une personne, a un sens osé ! Dis <i>tener fiebre</i> (fièvre) ou <i>tener calor</i> (avoir chaud).", 'faux']
      ]],
      c: ['¿Toma algún medicamento? ¿Tiene alguna alergia?', 'Prenez-vous des médicaments ? Avez-vous une allergie ?', 'Dis que tu es allergique à la pénicilline.', [
        [2, 'Sí, tengo alergia a la penicilina.', "Oui, j'ai une allergie à la pénicilline.", 'd', "<i>Tener alergia <b>a</b></i> : simple, et pas d'accord à faire."],
        [1, 'Sí, tengo alergia de la penicilina.', "Oui, j'ai une allergie de la pénicilline.", 'd', 'La préposition est <i>a</i>, comme en français : <i>alergia <b>a</b> la penicilina</i>.', 'preps'],
        [0, 'Sí, tomo penicilina para la alergia.', "Oui, je prends de la pénicilline pour l'allergie.", ['¿Penicilina para la alergia? Eso no puede ser…', "De la pénicilline contre l'allergie ? Ce n'est pas possible…"], "Tu viens de dire le contraire, et ici c'est important ! <i>Tengo alergia <b>a</b> la penicilina</i>."]
      ]],
      d: ['Lo apunto. Abra la boca… Tiene una infección. Le voy a recetar un antibiótico sin penicilina.', "Je le note. Ouvrez la bouche… Vous avez une infection. Je vais vous prescrire un antibiotique sans pénicilline.", 'Demande combien de fois par jour il faut le prendre.', [
        [2, '¿Cuántas veces al día tengo que tomarlo?', 'Combien de fois par jour dois-je le prendre ?', 'e', "Fréquence = <i>al día, a la semana, al mes</i>."],
        [1, '¿Cuántas veces en el día tengo que tomarlo?', 'Combien de fois dans la journée dois-je le prendre ?', 'e', "On comprend, mais la fréquence se dit <i><b>al</b> día</i> : <i>tres veces al día</i>.", 'preps'],
        [0, '¿Cuánto tiempo al día tengo que tomarlo?', 'Combien de temps par jour dois-je le prendre ?', ['¿Cuánto tiempo? ¡Una pastilla se toma en un segundo!', 'Combien de temps ? Un comprimé, ça se prend en une seconde !'], '« Combien de fois » = <i>cuántas <b>veces</b></i> ; <i>cuánto tiempo</i> = combien de temps.']
      ]],
      e: ['Una pastilla cada ocho horas, durante una semana.', 'Un comprimé toutes les huit heures, pendant une semaine.', "Demande si tu peux travailler ou s'il te faut un arrêt de travail.", [
        [2, '¿Puedo ir a trabajar o necesito la baja?', "Je peux aller travailler ou j'ai besoin d'un arrêt ?", 'f', "<i>La baja</i> = l'arrêt maladie. <i>Estar de baja</i> = être en arrêt."],
        [1, '¿Puedo trabajar o necesito parar el trabajo?', 'Je peux travailler ou je dois arrêter le travail ?', 'f', "On devine, mais le mot exact est <i>la baja</i> : <i>¿Necesito la baja?</i>"],
        [0, '¿Puedo trabajar o necesito un arresto?', "Je peux travailler ou j'ai besoin d'une arrestation ?", ['¿Un arresto? ¡Yo soy médica, no policía!', 'Une arrestation ? Je suis médecin, pas policière !'], "<i>Un arresto</i> = une arrestation. L'arrêt de travail = <i>la baja</i>.", 'faux']
      ]],
      f: ['Mejor descanse dos días. Le doy la baja.', 'Reposez-vous plutôt deux jours. Je vous fais un arrêt.', 'Remercie et demande où est la pharmacie la plus proche.', [
        [2, 'Gracias, doctora. ¿Dónde está la farmacia más cercana?', 'Merci, docteure. Où est la pharmacie la plus proche ?', 'g', "Superlatif : <i>la farmacia <b>más</b> cercana</i>, sans répéter l'article."],
        [1, 'Gracias, doctora. ¿Dónde está la farmacia la más cercana?', 'Merci, docteure. Où est la pharmacie la plus proche ?', 'g', "Un seul article suffit : <i>la farmacia más cercana</i>. Pas de « la… la plus… »."],
        [1, 'Gracias, doctora. ¿Dónde es la farmacia más cercana?', 'Merci, docteure. Où est la pharmacie la plus proche ?', 'g', 'Situer un lieu = <i>estar</i> : <i>¿Dónde <b>está</b>…?</i>', 'ser_estar']
      ]],
      g: ['Justo enfrente. ¡Que se mejore!', 'Juste en face. Bon rétablissement !']
    },
    clave: [['Me duele la garganta.', "J'ai mal à la gorge."], ['Desde hace tres días.', 'Depuis trois jours.'], ['Tengo alergia a…', "J'ai une allergie à…"], ['¿Cuántas veces al día?', 'Combien de fois par jour ?'], ['Necesito la baja.', "J'ai besoin d'un arrêt de travail."]],
    cultura: "Pour une urgence, le numéro est le <b>112</b>, comme en France. Et <i>estoy constipado</i> ne parle pas du ventre : c'est « j'ai un rhume »."
  },
  {
    id: 'ropa', level: 'A2', icon: '👕', title: 'En la tienda de ropa', fr: 'Acheter un pull', place: 'Une boutique, Séville', who: 'La dependienta',
    mission: "Trouve un pull bleu à ta taille, essaie-le et assure-toi de pouvoir le rendre.",
    nodes: {
      a: ['¡Hola! ¿Te ayudo en algo?', "Salut ! Je peux t'aider ?", 'Dis que tu cherches un pull bleu.', [
        [2, 'Sí, busco un jersey azul.', 'Oui, je cherche un pull bleu.', 'b', "Un pull = <i>un jersey</i>, avec une jota au début (le « r » raclé) et un vrai « s »."],
        [1, 'Sí, busco el jersey azul.', 'Oui, je cherche le pull bleu.', 'b', "<i>El jersey</i> = un pull précis déjà évoqué. Pour « un pull » : <i><b>un</b> jersey azul</i>."],
        [0, 'Sí, busco un pull azul.', 'Oui, je cherche un « pull » bleu.', ['¿Un pull? No sé qué es…', 'Un « pull » ? Je ne sais pas ce que c\'est…'], "« Pull » n'existe pas en espagnol : <i>un jersey</i>. Un sweat = <i>una sudadera</i>."]
      ]],
      b: ['Tenemos estos. ¿Qué talla usas?', 'On a ceux-ci. Tu fais quelle taille ?', 'Dis que tu fais du M.', [
        [2, 'Uso la M.', 'Je fais du M.', 'c', 'Autre possibilité : <i>Tengo la M</i> ou simplement <i>La M</i>.'],
        [1, 'Hago una M.', 'Je fais un M.', 'c', "Calque de « je fais du M ». On dit <i>uso la M</i> ou <i>tengo la M</i>."],
        [0, 'Uso el número cuarenta.', 'Je chausse du quarante.', ['Eso es para los zapatos, ¿no? ¿Y de jersey?', "Ça, c'est pour les chaussures, non ? Et en pull ?"], '<i>El número</i> = la pointure ; <i>la talla</i> = la taille des vêtements.']
      ]],
      c: ['Aquí lo tienes. Además, está rebajado.', 'Le voilà. En plus, il est soldé.', "Demande si tu peux l'essayer.", [
        [2, '¿Me lo puedo probar?', "Je peux l'essayer ?", 'd', 'Essayer un vêtement = <i>probar<b>se</b></i> : <i>me lo pruebo, ¿me lo puedo probar?</i>'],
        [1, '¿Puedo probarlo?', 'Je peux le tester ?', 'd', "Presque ! Pour un vêtement, il faut le réfléchi : <i>¿Puedo probár<b>me</b>lo?</i> Sans lui, <i>probar</i> = goûter, tester."],
        [0, '¿Lo puedo ensayar?', 'Je peux le répéter ?', ['¿Ensayar? ¿Es para una obra de teatro?', "Répéter ? C'est pour une pièce de théâtre ?"], "<i>Ensayar</i> = répéter (un spectacle). Essayer un vêtement = <i>probarse</i>.", 'faux']
      ]],
      d: ['Claro, los probadores están al fondo… ¿Qué tal te queda?', "Bien sûr, les cabines sont au fond… Alors, il te va ?", 'Il est trop petit : demande la taille au-dessus.', [
        [2, 'Me queda pequeño. ¿Tienes una talla más?', 'Il est trop petit pour moi. Tu as une taille au-dessus ?', 'e', "<i>Me queda pequeño / grande / bien</i> : c'est ainsi qu'on parle d'un vêtement."],
        [2, 'Me queda un poco justo. ¿Lo tienes en la L?', 'Il me serre un peu. Tu l\'as en L ?', 'e', '<i>Justo</i> = serré. Très naturel !'],
        [1, 'Es pequeño para mí. ¿Tienes la talla encima?', 'Il est petit pour moi. Tu as la taille dessus ?', 'e', "On comprend, mais on dit <i>me queda pequeño</i> et <i>una talla <b>más</b></i>."]
      ]],
      e: ['Toma, la L… ¡Te queda genial!', 'Tiens, en L… Il te va super bien !', "Dis que tu le prends et demande si tu peux le rendre.", [
        [2, 'Me lo llevo. ¿Lo puedo devolver?', 'Je le prends. Je peux le rendre ?', 'f', 'Dans un magasin, « je le prends » = <i>me lo llevo</i>. Rendre = <i>devolver</i>.'],
        [1, 'Me lo llevo. ¿Lo puedo rendir?', 'Je le prends. Je peux le « rendre » ?', 'f', "<i>Rendir</i> ≠ rendre : c'est « être performant », et <i>rendirse</i> « se rendre ». Ici : <i>devolver</i>.", 'faux'],
        [0, 'Me lo tomo. ¿Lo puedo devolver?', 'Je le bois. Je peux le rendre ?', ['¿Que te lo tomas? ¡Es un jersey, no un café!', "Tu le bois ? C'est un pull, pas un café !"], '<i>Tomarse algo</i> = boire ou manger quelque chose. Pour un achat : <i>me lo <b>llevo</b></i>.']
      ]],
      f: ['Sí, tienes treinta días con el tique.', 'Oui, tu as trente jours avec le ticket.', 'Demande un sac.', [
        [2, 'Perfecto. ¿Me das una bolsa, por favor?', "Parfait. Tu me donnes un sac, s'il te plaît ?", 'g', "<i>¿Me das…?</i> : au présent, c'est poli et naturel."],
        [1, 'Perfecto. ¿Me das un saco, por favor?', "Parfait. Tu me donnes un gros sac, s'il te plaît ?", 'g', "<i>Un saco</i> = un gros sac (pommes de terre, couchage…). Pour les courses : <i>una <b>bolsa</b></i>.", 'faux'],
        [1, 'Perfecto. ¿Puedo tener una bolsa?', 'Parfait. Puis-je avoir un sac ?', 'g', 'Calque de « puis-je avoir ». Plus naturel : <i>¿Me das una bolsa?</i>']
      ]],
      g: ['Claro. Son veinticinco euros. ¡Gracias y hasta luego!', 'Bien sûr. Ça fait vingt-cinq euros. Merci et au revoir !']
    },
    clave: [['¿Me lo puedo probar?', "Je peux l'essayer ?"], ['Me queda pequeño.', 'Il est trop petit pour moi.'], ['¿Tienes una talla más?', 'Tu as une taille au-dessus ?'], ['Me lo llevo.', 'Je le prends.'], ['¿Lo puedo devolver?', 'Je peux le rendre ?']],
    cultura: "Dans beaucoup de petites boutiques, on ferme encore l'après-midi, vers 14 h, pour rouvrir vers 17 h."
  },
  {
    id: 'reserva', level: 'A2', icon: '📞', title: 'Reservar mesa', fr: 'Réserver au téléphone', place: 'Au téléphone', who: 'El restaurante',
    mission: 'Réserve une table pour quatre samedi soir. Au téléphone, pas de gestes pour t\'aider !',
    nodes: {
      a: ['Restaurante La Paloma, ¿dígame?', 'Restaurant La Paloma, allô ?', 'Dis que tu voudrais réserver une table pour samedi soir.', [
        [2, 'Hola, quería reservar una mesa para el sábado por la noche.', 'Bonjour, je voudrais réserver une table pour samedi soir.', 'b', "<i>Quería…</i> (imparfait) = le « je voudrais » le plus courant."],
        [1, 'Hola, quería reservar una mesa por el sábado a la noche.', 'Bonjour, je voudrais réserver une table pour samedi soir.', 'b', "Échéance = <i><b>para</b> el sábado</i>. Et le moment de la journée : <i><b>por</b> la noche</i>.", 'por_para'],
        [0, 'Hola, quería reservar una tabla para el sábado por la noche.', 'Bonjour, je voudrais réserver une planche pour samedi soir.', ['¿Una tabla? ¿De quesos o de jamón?', 'Une planche ? De fromages ou de jambon ?'], "<i>Una tabla</i> = une planche ! La table où l'on mange = <i>una <b>mesa</b></i>.", 'faux']
      ]],
      b: ['Muy bien. ¿Para cuántas personas y a qué hora?', 'Très bien. Pour combien de personnes et à quelle heure ?', 'Quatre personnes, à neuf heures et demie.', [
        [2, 'Para cuatro, a las nueve y media.', 'Pour quatre, à neuf heures et demie.', 'c', "L'heure prend l'article : <i>a <b>las</b> nueve y media</i>."],
        [1, 'Para cuatro, a nueve horas y media.', 'Pour quatre, à neuf heures et demie.', 'c', "On ne dit pas <i>horas</i>, et il faut l'article : <i>a <b>las</b> nueve y media</i>."],
        [0, 'Para cuatro, a las seis y media.', 'Pour quatre, à six heures et demie.', ['A esa hora la cocina está cerrada. Abrimos a las ocho y media.', 'À cette heure-là, la cuisine est fermée. On ouvre à huit heures et demie.'], "La grammaire est bonne, mais en Espagne on dîne vers 21 h – 22 h ! L'objectif était <i>las nueve y media</i>."]
      ]],
      c: ['Perfecto. ¿A nombre de quién?', 'Parfait. À quel nom ?', 'Donne ton prénom.', [
        [2, 'A nombre de {n}.', 'Au nom de {n}.', 'd', '<i><b>A</b> nombre de…</i> : sans article, contrairement au français « au nom de ».'],
        [1, 'Al nombre de {n}.', 'Au nom de {n}.', 'd', 'Pas d\'article : <i><b>a</b> nombre de {n}</i>.', 'preps'],
        [0, 'Mi hombre es {n}.', 'Mon homme est {n}.', ['¿Su hombre? Eh… me refería a la reserva.', 'Votre homme ? Euh… je parlais de la réservation.'], '<i>El <b>n</b>ombre</i> = le prénom, le nom ; <i>el <b>h</b>ombre</i> = l\'homme.']
      ]],
      d: ['Muy bien. ¿Tienen alguna alergia o intolerancia?', 'Très bien. Avez-vous des allergies ou intolérances ?', 'Dis qu\'une de tes amies est végétarienne.', [
        [2, 'No, pero una amiga es vegetariana.', 'Non, mais une amie est végétarienne.', 'e', 'Convictions, religion, régime = identité → <i>ser</i>.'],
        [1, 'No, pero una amiga está vegetariana.', 'Non, mais une amie est végétarienne.', 'e', "C'est un trait d'identité, pas un état passager : <i><b>es</b> vegetariana</i>.", 'ser_estar'],
        [0, 'No, pero una amiga es un vegetal.', 'Non, mais une amie est un légume.', ['¿Un… vegetal? ¡Pobre! ¿Quiere decir vegetariana?', 'Un… légume ? La pauvre ! Vous voulez dire végétarienne ?'], "<i>Un vegetal</i> = un végétal ! La personne est <i>vegetarian<b>a</b></i> ou <i>vegetarian<b>o</b></i>."]
      ]],
      e: ['Sin problema, tenemos varios platos. ¿Prefieren dentro o en la terraza?', 'Pas de souci, on a plusieurs plats. Vous préférez dedans ou en terrasse ?', 'Choisis : dedans ou en terrasse.', [
        [2, 'En la terraza, si puede ser.', 'En terrasse, si possible.', 'f', '<i>Si puede ser</i> = « si possible » : la petite politesse qui sonne juste.'],
        [2, 'Mejor dentro.', "Plutôt à l'intérieur.", 'f', "Bon réflexe en hiver… ou en août à Séville, pour la clim !"],
        [1, 'Al exterior, si puede ser.', "À l'extérieur, si possible.", 'f', "Trop administratif. On dit <i>fuera</i> ou <i>en la terraza</i>."]
      ]],
      f: ['Apuntado. Mesa para cuatro, el sábado a las nueve y media.', "C'est noté. Table pour quatre, samedi à neuf heures et demie.", 'Remercie et dis « à samedi ».', [
        [2, 'Muchas gracias. ¡Hasta el sábado!', 'Merci beaucoup. À samedi !', 'g', "« À + moment » pour se quitter = <i><b>hasta</b></i> : <i>hasta mañana, hasta el lunes</i>."],
        [1, 'Muchas gracias. ¡Al sábado!', 'Merci beaucoup. À samedi !', 'g', "Calque de « à samedi ». Il faut <i><b>hasta</b> el sábado</i>.", 'preps'],
        [1, 'Muchas gracias. ¡Hasta sábado!', 'Merci beaucoup. À samedi !', 'g', "Les jours prennent l'article : <i>hasta <b>el</b> sábado</i>."]
      ]],
      g: ['¡Hasta el sábado!', 'À samedi !']
    },
    clave: [['Quería reservar una mesa.', 'Je voudrais réserver une table.'], ['Para cuatro, a las nueve y media.', 'Pour quatre, à neuf heures et demie.'], ['A nombre de…', 'Au nom de…'], ['Si puede ser.', 'Si possible.'], ['¡Hasta el sábado!', 'À samedi !']],
    cultura: "On décroche avec <i>¿Dígame?</i>, <i>¿Diga?</i> ou <i>¿Sí?</i> On déjeune vers 14 h – 15 h et on dîne rarement avant 21 h."
  },
  /* ---------------- B1 ---------------- */
  {
    id: 'alquiler', level: 'B1', icon: '🔑', title: 'Visita de un piso', fr: 'Louer un appartement', place: 'Un appartement, Barcelone', who: 'Ramón, el dueño',
    mission: "Visite l'appartement, pose les bonnes questions (charges, caution) et rassure le propriétaire.",
    nodes: {
      a: ['Pasa, pasa. Este es el piso. ¿Qué te parece?', "Entre, entre. Voici l'appartement. Qu'est-ce que tu en penses ?", "Dis qu'il te plaît beaucoup et qu'il est très lumineux.", [
        [2, 'Me gusta mucho. Tiene mucha luz.', 'Il me plaît beaucoup. Il est très lumineux.', 'b', '<i>Luz</i> est un nom → <i>much<b>a</b> luz</i>.'],
        [1, 'Me gusta mucho. Tiene muy luz.', 'Il me plaît beaucoup. Il est très lumineux.', 'b', 'Devant un nom, <i>mucho/a</i> : <i>much<b>a</b> luz</i>. <i>Muy</i> va devant un adjectif : <i>muy luminoso</i>.', 'muy_mucho'],
        [1, 'Lo amo. Tiene mucha luz.', "Je l'aime (d'amour). Il est très lumineux.", 'b', "<i>Amar</i> est réservé aux grands sentiments. Pour un appartement : <i>me gusta mucho</i> ou <i>me encanta</i>.", 'gustar']
      ]],
      b: ['Son ochocientos euros al mes.', "C'est huit cents euros par mois.", 'Demande si les charges sont comprises.', [
        [2, '¿Los gastos están incluidos?', 'Les charges sont comprises ?', 'c', 'Les charges = <i>los gastos</i>. Résultat, état → <i>están incluidos</i>.'],
        [1, '¿Los gastos son incluidos?', 'Les charges sont comprises ?', 'c', "On décrit un état : <i><b>están</b> incluidos</i>.", 'ser_estar'],
        [0, '¿Las cargas están comprendidas?', 'Les fardeaux sont compris (par quelqu\'un) ?', ['¿Qué cargas? No te entiendo…', 'Quelles « cargas » ? Je ne te comprends pas…'], "<i>Cargas</i> = des poids, des fardeaux. Les charges du logement = <i>los <b>gastos</b></i>.", 'faux']
      ]],
      c: ['El agua y la comunidad, sí. La luz y el internet van aparte.', "L'eau et les charges d'immeuble, oui. L'électricité et internet sont à part.", 'Demande le montant de la caution.', [
        [2, '¿Cuánto pides de fianza?', 'Tu demandes combien de caution ?', 'd', '<i>La fianza</i> = le dépôt de garantie.'],
        [1, '¿Cuánto es la caución?', 'La caution est de combien ?', 'd', "<i>Caución</i> existe, mais dans le jargon juridique. Pour un logement : <i>la <b>fianza</b></i>."],
        [0, '¿Cuánto pides de confianza?', 'Tu demandes combien de confiance ?', ['¿De confianza? ¡Toda! Ah… ¿la fianza?', 'De confiance ? Toute ! Ah… la caution ?'], '<i>La confianza</i> = la confiance ; <i>la <b>fianza</b></i> = la caution. Les deux comptent !']
      ]],
      d: ['Un mes de fianza. ¿Cuánto tiempo te quieres quedar?', 'Un mois de caution. Tu veux rester combien de temps ?', 'Dis que tu veux rester au moins un an.', [
        [2, 'Quiero quedarme al menos un año.', 'Je veux rester au moins un an.', 'e', 'Rester = <i>quedar<b>se</b></i>.'],
        [1, 'Quiero quedar al menos un año.', 'Je veux « rester » au moins un an.', 'e', "Il manque le réfléchi : <i>quedar<b>me</b></i>. <i>Quedar</i> tout seul = se donner rendez-vous."],
        [0, 'Quiero restar al menos un año.', 'Je veux soustraire au moins un an.', ['¿Restar? ¿Como en matemáticas?', 'Soustraire ? Comme en maths ?'], '<i>Restar</i> = soustraire ! Rester = <i>quedarse</i>.', 'faux']
      ]],
      e: ['Estupendo. ¿Trabajas o estudias? Necesito alguna garantía.', "Super. Tu travailles ou tu étudies ? J'ai besoin d'une garantie.", 'Rassure-le : un CDI, ou des parents garants.', [
        [2, 'Trabajo. Tengo un contrato indefinido.', "Je travaille. J'ai un CDI.", 'f', 'Un CDI = <i>un contrato indefinido</i> ; un CDD = <i>un contrato temporal</i>.'],
        [2, 'Estudio, pero mis padres pueden avalarme.', "J'étudie, mais mes parents peuvent se porter garants.", 'f2', '<i>Avalar</i> = se porter garant ; <i>un aval</i> = une garantie.'],
        [1, 'Trabajo. Tengo un contrato a duración indeterminada.', "Je travaille. J'ai un contrat à durée indéterminée.", 'f', "Mot à mot du français. En Espagne : <i>un contrato <b>indefinido</b></i>."]
      ]],
      f: ['Perfecto. Entonces, por mí no hay problema.', "Parfait. Alors, pour moi, pas de problème.", "Dis que tu l'appelleras quand tu auras décidé.", [
        [2, 'Genial. Cuando lo decida, te llamo.', "Super. Quand j'aurai décidé, je t'appelle.", 'g', '<i>Cuando</i> + futur en français → <i>cuando</i> + <b>subjonctif</b> : <i>cuando lo decid<b>a</b></i>.'],
        [1, 'Genial. Cuando lo decidiré, te llamaré.', "Super. Quand je déciderai, je t'appellerai.", 'g', "Jamais de futur après <i>cuando</i> : <i>cuando lo <b>decida</b>, te llamaré</i>.", 'subj'],
        [0, 'Genial. Cuando lo decidí, te llamé.', "Super. Quand je l'ai décidé, je t'ai appelé.", ['¿Me llamaste? ¿Cuándo?', "Tu m'as appelé ? Quand ça ?"], "C'est du passé ! Pour l'avenir : <i>cuando lo <b>decida</b>, te <b>llamo</b></i>."]
      ]],
      f2: ['Con un aval me vale. Por mí no hay problema.', 'Une garantie, ça me va. Pour moi, pas de problème.', "Dis que tu l'appelleras quand tu auras décidé.", [
        [2, 'Genial. Cuando lo decida, te llamo.', "Super. Quand j'aurai décidé, je t'appelle.", 'g', '<i>Cuando</i> + futur en français → <i>cuando</i> + <b>subjonctif</b> : <i>cuando lo decid<b>a</b></i>.'],
        [1, 'Genial. Cuando lo decidiré, te llamaré.', "Super. Quand je déciderai, je t'appellerai.", 'g', "Jamais de futur après <i>cuando</i> : <i>cuando lo <b>decida</b>, te llamaré</i>.", 'subj'],
        [0, 'Genial. Cuando lo decidí, te llamé.', "Super. Quand je l'ai décidé, je t'ai appelé.", ['¿Me llamaste? ¿Cuándo?', "Tu m'as appelé ? Quand ça ?"], "C'est du passé ! Pour l'avenir : <i>cuando lo <b>decida</b>, te <b>llamo</b></i>."]
      ]],
      g: ['Vale, pero date prisa: hay más gente interesada.', "D'accord, mais dépêche-toi : il y a d'autres personnes intéressées."]
    },
    clave: [['¿Los gastos están incluidos?', 'Les charges sont comprises ?'], ['¿Cuánto pides de fianza?', 'Tu demandes combien de caution ?'], ['Un contrato indefinido.', 'Un CDI.'], ['Quiero quedarme un año.', 'Je veux rester un an.'], ['Cuando lo decida, te llamo.', "Quand j'aurai décidé, je t'appelle."]],
    cultura: "« La luz » sur une facture, c'est l'électricité. Et ne verse jamais d'argent avant d'avoir visité : les fausses annonces existent aussi en Espagne."
  },
  {
    id: 'entrevista', level: 'B1', icon: '💼', title: 'Entrevista de trabajo', fr: "Passer un entretien d'embauche", place: 'Une entreprise, Málaga', who: 'Elena, recursos humanos',
    mission: "Parle de ton expérience, de tes points forts et pose une question à la fin. Ici, on se tutoie vite.",
    nodes: {
      a: ['Hola, {n}, siéntate. Nos tuteamos, ¿vale? Cuéntame un poco sobre ti.', 'Bonjour {n}, assieds-toi. On se tutoie, OK ? Parle-moi un peu de toi.', 'Dis que tu travailles dans le tourisme depuis cinq ans.', [
        [2, 'Llevo cinco años trabajando en el sector del turismo.', 'Je travaille dans le tourisme depuis cinq ans.', 'b', '<i>Llevar + durée + gérondif</i> : la tournure espagnole par excellence pour « depuis ».'],
        [1, 'Trabajo en el sector del turismo desde cinco años.', 'Je travaille dans le tourisme depuis cinq ans.', 'b', "« Depuis + durée » = <i>desde <b>hace</b> cinco años</i>. Encore mieux : <i>llevo cinco años trabajando…</i>"],
        [0, 'Trabajé en el sector del turismo hace cinco años.', "J'ai travaillé dans le tourisme il y a cinq ans.", ['Ah, ¿y desde entonces no has trabajado?', "Ah, et tu n'as pas travaillé depuis ?"], "<i>Hace cinco años</i> + passé = « il y a cinq ans ». Pour « depuis » : <i>desde hace</i> ou <i>llevo…</i>"]
      ]],
      b: ['¿Y por qué quieres cambiar de trabajo?', 'Et pourquoi veux-tu changer de travail ?', "Dis que tu cherches de nouveaux défis et que tu veux continuer à apprendre.", [
        [2, 'Busco nuevos retos y quiero seguir aprendiendo.', 'Je cherche de nouveaux défis et je veux continuer à apprendre.', 'c', '« Continuer à + infinitif » = <i>seguir + <b>gérondif</b></i>.'],
        [1, 'Busco nuevos retos y quiero continuar a aprender.', 'Je cherche de nouveaux défis et je veux continuer à apprendre.', 'c', "Pas de <i>a</i> + infinitif : <i>seguir aprend<b>iendo</b></i> ou <i>continuar aprend<b>iendo</b></i>.", 'preps'],
        [0, 'Porque mi jefe es insoportable.', 'Parce que mon chef est insupportable.', ['Vaya… ¿Y qué dirás de nosotros?', 'Eh bien… Et que diras-tu de nous ?'], "Phrase parfaite, stratégie à revoir ! Reste positif : <i>busco nuevos retos</i>."]
      ]],
      c: ['Me gusta. ¿Y qué tal tu español?', "Ça me plaît. Et ton espagnol, ça donne quoi ?", 'Dis que tu te débrouilles bien et que tu progresses.', [
        [2, 'Me defiendo bien y mejoro cada día.', 'Je me débrouille bien et je progresse chaque jour.', 'd', '<i>Me defiendo</i> = « je me débrouille ». Modeste et très idiomatique.'],
        [1, 'Hablo bueno y mejoro cada día.', 'Je parle bon et je progresse chaque jour.', 'd', "Avec un verbe, il faut l'adverbe : <i>hablo <b>bien</b></i>. <i>Bueno</i> accompagne un nom."],
        [0, 'Bien, pero la gramática me deja embarazada.', 'Bien, mais la grammaire me met enceinte.', ['¿Embarazada? ¿¡La gramática!?', 'Enceinte ? La grammaire !?'], '<i>Embarazada</i> = enceinte ! « Embarrassé » = <i>me da vergüenza</i>, et « ça me pose problème » = <i>me cuesta</i>.', 'faux']
      ]],
      d: ['¡Se nota! ¿Cuál es tu punto fuerte?', 'Ça se voit ! Quel est ton point fort ?', 'Dis que tu sais travailler en équipe.', [
        [2, 'Se me da bien trabajar en equipo.', 'Je suis à l\'aise dans le travail en équipe.', 'e', '<i>Se me da bien / mal…</i> = être doué (ou pas) pour quelque chose, sans accord à faire.'],
        [2, 'Sé trabajar en equipo y organizarme.', "Je sais travailler en équipe et m'organiser.", 'e', 'Savoir-faire = <i><b>saber</b> + infinitif</i>.'],
        [1, 'Conozco trabajar en equipo.', 'Je connais travailler en équipe.', 'e', "Une compétence = <i><b>saber</b></i> : <i>sé trabajar en equipo</i>. <i>Conocer</i> s'utilise avec une personne, un lieu, une chose."]
      ]],
      e: ['Muy bien. ¿Cuándo podrías empezar?', 'Très bien. Quand pourrais-tu commencer ?', 'Dans quinze jours, à cause du préavis.', [
        [2, 'Dentro de quince días, por el preaviso.', 'Dans quinze jours, à cause du préavis.', 'f', "« Dans + délai » = <i><b>dentro de</b> quince días</i>. Cause = <i><b>por</b></i>."],
        [1, 'Dentro de quince días, para el preaviso.', 'Dans quinze jours, pour le préavis.', 'f', "Le préavis est la <b>cause</b> → <i><b>por</b> el preaviso</i>. <i>Para</i> indique le but.", 'por_para'],
        [0, 'Hace quince días, por el preaviso.', 'Il y a quinze jours, à cause du préavis.', ['¿Hace quince días? ¡Eso ya pasó!', "Il y a quinze jours ? C'est déjà passé !"], '<i>Hace</i> regarde vers le passé (« il y a »). Vers le futur : <i><b>dentro de</b> quince días</i>.']
      ]],
      f: ['Perfecto. ¿Tienes alguna pregunta?', 'Parfait. Tu as des questions ?', 'Pose une question : horaires ou télétravail.', [
        [2, 'Sí, ¿cómo es el horario?', 'Oui, quels sont les horaires ?', 'g', '<i>El horario</i>, au singulier : un emploi du temps global.'],
        [2, 'Sí, ¿se puede teletrabajar?', 'Oui, on peut télétravailler ?', 'g', '« On peut » = <i><b>se</b> puede</i>.'],
        [1, 'No, está todo claro.', 'Non, tout est clair.', 'g', "Correct, mais en entretien, une question montre ta motivation : <i>¿Cómo es el horario?</i>"]
      ]],
      g: ['Bueno, trabajamos de nueve a seis, con dos días de teletrabajo a la semana.', 'Alors, on travaille de neuf à dix-huit heures, avec deux jours de télétravail par semaine.', "Remercie et dis que tu espères qu'ils t'appelleront bientôt (elle et son équipe).", [
        [2, 'Gracias. Espero que me llaméis pronto.', "Merci. J'espère que vous m'appellerez bientôt.", 'h', "<i>Esperar que</i> + <b>subjonctif</b>. Et comme on se tutoie, « vous » = <i>vosotros</i> : <i>llam<b>éis</b></i>."],
        [1, 'Gracias. Espero que me llamaréis pronto.', "Merci. J'espère que vous m'appellerez bientôt.", 'h', "En français : futur ; en espagnol : <b>subjonctif</b> → <i>espero que me llam<b>éis</b></i>.", 'subj'],
        [1, 'Gracias. Espero que me llamen pronto.', "Merci. J'espère que vous m'appellerez bientôt.", 'h', "Le subjonctif est bon, mais <i>llamen</i> = ustedes. Vous vous tutoyez → <i>vosotros</i> : <i>llam<b>éis</b></i>.", 'vosotros']
      ]],
      h: ['Seguro que sí. Te decimos algo esta semana.', 'Certainement. On te donne une réponse cette semaine.']
    },
    clave: [['Llevo cinco años trabajando en…', 'Je travaille dans… depuis cinq ans.'], ['Busco nuevos retos.', 'Je cherche de nouveaux défis.'], ['Me defiendo bien.', 'Je me débrouille bien.'], ['Se me da bien…', "Je suis à l'aise en…"], ['Dentro de quince días.', 'Dans quinze jours.']],
    cultura: "Le tutoiement arrive très vite au travail en Espagne, même avec la hiérarchie. En cas de doute, commence par <i>usted</i> et attends qu'on te dise <i>nos tuteamos</i>."
  },
  {
    id: 'padron', level: 'B1', icon: '🏛️', title: 'Empadronarse', fr: "S'inscrire à la mairie", place: 'Mairie de Bilbao', who: 'La funcionaria',
    mission: "Fais ton « empadronamiento », la démarche n°1 de tout nouvel arrivant. On te vouvoie : fais de même.",
    nodes: {
      a: ['Buenos días. ¿Tiene cita previa?', 'Bonjour. Avez-vous un rendez-vous ?', 'Dis que tu as rendez-vous à dix heures.', [
        [2, 'Sí, tengo cita a las diez.', "Oui, j'ai rendez-vous à dix heures.", 'b', "<i>Tener cita</i> = avoir rendez-vous (médecin, administration… ou amour !)."],
        [1, 'Sí, tengo cita a diez horas.', "Oui, j'ai rendez-vous à dix heures.", 'b', "L'heure se dit avec l'article et sans <i>horas</i> : <i>a <b>las</b> diez</i>."],
        [0, 'Sí, tengo una reunión a las diez.', "Oui, j'ai une réunion à dix heures.", ['¿Una reunión? Esto es la oficina del padrón…', "Une réunion ? Ici, c'est le bureau du recensement…"], '<i>Una reunión</i> = une réunion de travail. Un rendez-vous administratif = <i>una <b>cita</b></i>.']
      ]],
      b: ['De acuerdo. ¿Qué trámite quiere hacer?', "D'accord. Quelle démarche voulez-vous faire ?", "Dis que tu viens t'inscrire sur le registre des habitants.", [
        [2, 'Vengo a empadronarme.', "Je viens m'inscrire au registre municipal.", 'c', '<i>Empadronarse</i> : le mot magique. Beaucoup d\'autres démarches en dépendent.'],
        [1, 'Quiero registrar mi dirección aquí.', 'Je veux enregistrer mon adresse ici.', 'c', "On comprend, mais tout le monde dit <i><b>empadronarme</b></i>."],
        [0, 'Vengo a apadrinarme.', 'Je viens me parrainer.', ['¿Apadrinar? ¿A quién quiere apadrinar?', 'Parrainer ? Qui voulez-vous parrainer ?'], "<i>Apadrinar</i> vient de <i>padrino</i> (parrain). Ici : <i>em<b>padron</b>arse</i>, de <i>padrón</i> (registre)."]
      ]],
      c: ['¿Me enseña el pasaporte y el contrato de alquiler?', 'Vous me montrez votre passeport et le contrat de location ?', 'Donne-les et précise que le contrat est à ton nom.', [
        [2, 'Aquí los tiene. El contrato está a mi nombre.', 'Les voici. Le contrat est à mon nom.', 'd', "<i>Aquí los tiene</i> (usted). Et <i><b>estar</b> a nombre de</i>."],
        [1, 'Aquí los tiene. El contrato es a mi nombre.', 'Les voici. Le contrat est à mon nom.', 'd', "L'expression est <i><b>estar</b> a nombre de</i> : <i>está a mi nombre</i>.", 'ser_estar'],
        [1, 'Aquí los tienes. El contrato está a mi nombre.', 'Les voici (tu). Le contrat est à mon nom.', 'd', "Elle te vouvoie : réponds avec <i>usted</i> → <i>aquí los <b>tiene</b></i>."]
      ]],
      d: ['Falta una firma en esta hoja.', 'Il manque une signature sur cette feuille.', 'Demande où tu dois signer.', [
        [2, '¿Dónde tengo que firmar?', 'Où dois-je signer ?', 'e', '<i>Firmar</i> = signer ; <i>la firma</i> = la signature.'],
        [1, '¿Dónde tengo que signar?', 'Où dois-je « signer » ?', 'e', "<i>Signar</i> existe mais n'est presque jamais utilisé. Signer = <i><b>firmar</b></i>."],
        [1, '¿Dónde debo de firmar?', 'Où dois-je probablement signer ?', 'e', "<i>Deber <b>de</b></i> exprime une supposition (<i>deben de ser las diez</i>). L'obligation : <i>debo firmar</i> ou <i>tengo que firmar</i>."]
      ]],
      e: ['Aquí abajo. Muy bien, ya está.', "Ici, en bas. Très bien, c'est fait.", 'Demande quand on te donne le certificat.', [
        [2, '¿Cuándo me dan el certificado?', 'Quand me donne-t-on le certificat ?', 'f', "« On » impersonnel = souvent la 3ᵉ personne du pluriel : <i>me <b>dan</b></i>."],
        [2, '¿Me puedo llevar el certificado hoy?', "Je peux emporter le certificat aujourd'hui ?", 'f', '<i>Llevarse</i> = emporter avec soi.'],
        [1, '¿Cuándo es que me dan el certificado?', "Quand est-ce qu'on me donne le certificat ?", 'f', "« Est-ce que » ne se traduit pas : <i>¿Cuándo me dan…?</i> L'intonation suffit."]
      ]],
      f: ['Se lo imprimo ahora mismo.', "Je vous l'imprime tout de suite.", "Demande s'il te faut autre chose pour demander le NIE.", [
        [2, 'Gracias. ¿Necesito algo más para pedir el NIE?', "Merci. J'ai besoin d'autre chose pour demander le NIE ?", 'g', 'But = <i><b>para</b></i> + infinitif. Et <i>necesitar</i> se construit sans préposition.'],
        [1, 'Gracias. ¿Necesito de algo más para pedir el NIE?', "Merci. J'ai besoin d'autre chose pour demander le NIE ?", 'g', '« Avoir besoin <b>de</b> » → <i>necesitar</i> sans <i>de</i> : <i>¿Necesito algo más?</i>', 'preps'],
        [1, 'Gracias. ¿Necesito algo más por pedir el NIE?', "Merci. J'ai besoin d'autre chose pour demander le NIE ?", 'g', "C'est un but → <i><b>para</b> pedir</i>.", 'por_para']
      ]],
      g: ['Eso es en la policía, y también con cita previa. ¡Suerte!', "Ça, c'est à la police, et aussi sur rendez-vous. Bonne chance !"]
    },
    clave: [['Tengo cita a las diez.', "J'ai rendez-vous à dix heures."], ['Vengo a empadronarme.', "Je viens m'inscrire au registre municipal."], ['Aquí lo tiene.', 'Le voici. (usted)'], ['¿Dónde tengo que firmar?', 'Où dois-je signer ?'], ['¿Necesito algo más?', "J'ai besoin d'autre chose ?"]],
    cultura: "Le <b>NIE</b> est le numéro d'identité des étrangers : on te le demandera pour travailler, ouvrir un compte ou signer un contrat. Les pièces exigées varient selon la ville : vérifie avant d'y aller."
  },
  /* ---------------- B2 ---------------- */
  {
    id: 'maleta', level: 'B2', icon: '🧳', title: 'Mi maleta no ha llegado', fr: 'Réclamer un bagage perdu', place: 'Aéroport de Palma', who: 'El empleado',
    mission: "Ta valise n'est pas arrivée. Fais une réclamation : ferme, mais poli. On se vouvoie.",
    nodes: {
      a: ['Buenas tardes, ¿en qué puedo ayudarle?', 'Bonjour, que puis-je faire pour vous ?', "Dis que ta valise n'est pas arrivée et que tu veux faire une réclamation.", [
        [2, 'Mi maleta no ha llegado. Quería poner una reclamación.', "Ma valise n'est pas arrivée. Je voudrais faire une réclamation.", 'b', "Passé composé = toujours <i>haber</i>. Et on dit <i><b>poner</b> una reclamación</i>."],
        [1, 'Mi maleta no es llegada. Quería poner una reclamación.', "Ma valise n'est pas arrivée. Je voudrais faire une réclamation.", 'b', "Jamais <i>ser</i> pour former le passé composé : <i>no <b>ha</b> llegad<b>o</b></i>, participe invariable."],
        [0, 'Mi maleta no ha llegado. Quería hacer una declamación.', "Ma valise n'est pas arrivée. Je voudrais faire une déclamation.", ['¿Una declamación? ¿Me va a recitar un poema?', 'Une déclamation ? Vous allez me réciter un poème ?'], 'Une réclamation = <i>una <b>recla</b>mación</i>, avec le verbe <i>poner</i>.']
      ]],
      b: ['Lo siento mucho. ¿Cómo es la maleta?', 'Je suis désolé. Comment est la valise ?', 'Décris-la : taille moyenne, noire, avec un ruban rouge.', [
        [2, 'Es mediana, negra, y lleva una cinta roja en el asa.', 'Elle est moyenne, noire, avec un ruban rouge sur la poignée.', 'c', '<i>Llevar</i> pour décrire ce qu\'un objet ou une personne « porte ».'],
        [1, 'Está mediana, negra, y lleva una cinta roja en el asa.', 'Elle est moyenne, noire, avec un ruban rouge sur la poignée.', 'c', "Description, caractéristique → <i><b>es</b> negra</i>. <i>Está negra</i> = elle est toute sale !", 'ser_estar'],
        [1, 'Es de talla media, negra, y lleva una cinta roja.', 'Elle est de taille moyenne, noire, avec un ruban rouge.', 'c', "<i>Talla</i> = la taille des vêtements. Pour un objet : <i>de <b>tamaño</b> mediano</i>."]
      ]],
      c: ['Entiendo. Normalmente aparecen en cuarenta y ocho horas.', 'Je comprends. En général, on les retrouve sous quarante-huit heures.', "Insiste poliment : tes médicaments sont dedans, c'est urgent.", [
        [2, 'Es que mis medicamentos están dentro. La necesito cuanto antes.', "C'est que mes médicaments sont dedans. J'en ai besoin au plus vite.", 'd', '<i>Es que…</i> introduit une justification en douceur. <i>Cuanto antes</i> = le plus tôt possible.'],
        [1, 'Es que mis medicamentos son dentro. La necesito cuanto antes.', "C'est que mes médicaments sont dedans. J'en ai besoin au plus vite.", 'd', 'Localisation → <i><b>están</b> dentro</i>.', 'ser_estar'],
        [0, '¡Es una vergüenza! ¡Quiero hablar con su jefe!', "C'est une honte ! Je veux parler à votre chef !", ['Entiendo su enfado, pero así no puedo ayudarle.', 'Je comprends votre colère, mais comme ça je ne peux pas vous aider.'], "Espagnol impeccable, mais tu perds ton allié ! Explique plutôt l'urgence : <i>Es que… La necesito cuanto antes</i>."]
      ]],
      d: ['Comprendo. Lo marco como urgente.', 'Je comprends. Je le note comme urgent.', "Demande : si tu achetais des vêtements, te rembourseraient-ils ?", [
        [2, 'Y si comprara ropa, ¿me la reembolsarían?', 'Et si j\'achetais des vêtements, me les rembourseriez-vous ?', 'e', 'Hypothèse : <i>si</i> + <b>subjonctif imparfait</b> + conditionnel.'],
        [2, 'Si tengo que comprar ropa, ¿me la reembolsan?', 'Si je dois acheter des vêtements, vous me les remboursez ?', 'e', 'Au présent, tout simplement : plus direct et parfaitement correct.'],
        [1, 'Y si compraba ropa, ¿me la reembolsarían?', 'Et si j\'achetais des vêtements, me les rembourseriez-vous ?', 'e', "« Si j'achetais » n'est pas un imparfait en espagnol : <i>si compr<b>ara</b></i>.", 'subj']
      ]],
      e: ['Sí, dentro de un límite. Guarde los tiques y firme aquí el parte.', 'Oui, dans une certaine limite. Gardez les tickets et signez ici la déclaration.', 'Demande une copie et le numéro de référence.', [
        [2, '¿Me da una copia y el número de referencia?', 'Vous me donnez une copie et le numéro de référence ?', 'f', 'Toujours repartir avec une trace écrite !'],
        [2, '¿Podría darme una copia y el número de seguimiento?', 'Pourriez-vous me donner une copie et le numéro de suivi ?', 'f', '<i>¿Podría…?</i> : un cran plus formel. <i>Seguimiento</i> = suivi.'],
        [0, '¿Me dona una copia y el número de referencia?', "Vous me faites don d'une copie et du numéro de référence ?", ['¿Donar? Bueno… se la doy, no se la dono.', 'Faire don ? Enfin… je vous la donne, je ne vous en fais pas don.'], '<i>Donar</i> = faire un don (sang, argent). Donner = <i><b>dar</b></i>.', 'faux']
      ]],
      f: ['Aquí tiene. Le llamaremos en cuanto aparezca.', "Voici. Nous vous appellerons dès qu'elle sera retrouvée.", "Dis que tu seras à l'hôtel jusqu'à vendredi.", [
        [2, 'Gracias. Estaré en el hotel hasta el viernes.', "Merci. Je serai à l'hôtel jusqu'à vendredi.", 'g', 'Localisation, même au futur → <i><b>estaré</b></i>. Tu as remarqué <i>en cuanto aparezca</i> ? Subjonctif, comme après <i>cuando</i>.'],
        [1, 'Gracias. Seré en el hotel hasta el viernes.', "Merci. Je serai à l'hôtel jusqu'à vendredi.", 'g', '« Je serai » + lieu = <i><b>estaré</b> en el hotel</i>.', 'ser_estar'],
        [1, 'Gracias. Estaré al hotel hasta el viernes.', "Merci. Je serai à l'hôtel jusqu'à vendredi.", 'g', "Sans mouvement, « à » = <i><b>en</b></i> : <i>en el hotel</i>. <i>Al</i> suit un verbe de mouvement.", 'preps']
      ]],
      g: ['Perfecto. Disculpe las molestias.', 'Parfait. Veuillez nous excuser pour le désagrément.']
    },
    clave: [['Quería poner una reclamación.', 'Je voudrais faire une réclamation.'], ['La necesito cuanto antes.', "J'en ai besoin au plus vite."], ['Si comprara ropa…', "Si j'achetais des vêtements…"], ['¿Me da una copia?', 'Vous me donnez une copie ?'], ['En cuanto aparezca.', "Dès qu'elle réapparaîtra."]],
    cultura: "Commerces, hôtels et restaurants tiennent des <i>hojas de reclamaciones</i>, des formulaires officiels de plainte. Les demander calmement suffit souvent à débloquer la situation."
  },
  {
    id: 'vecino', level: 'B2', icon: '🎶', title: 'El vecino de arriba', fr: 'Régler un conflit de voisinage', place: 'Palier du cinquième, minuit moins vingt', who: 'Sergio, el vecino',
    mission: "La musique t'empêche de dormir. Obtiens le silence… sans te fâcher avec ton voisin.",
    nodes: {
      a: ['¿Sí? ¿Quién es?', 'Oui ? Qui est-ce ?', "Présente-toi : tu habites juste en dessous.", [
        [2, 'Hola, soy {n}, vivo justo debajo.', "Salut, c'est {n}, j'habite juste en dessous.", 'b', '« C\'est {n} » à la porte ou au téléphone = <i><b>soy</b> {n}</i>.'],
        [1, 'Hola, es {n}, vivo justo debajo.', "Salut, c'est {n}, j'habite juste en dessous.", 'b', "Calque de « c'est… ». Pour s'annoncer : <i><b>soy</b> {n}</i>."],
        [1, 'Hola, soy {n}, habito justo debajo.', "Salut, c'est {n}, je demeure juste en dessous.", 'b', "<i>Habitar</i> est littéraire ou administratif. Dans la vraie vie : <i><b>vivo</b> debajo</i>."]
      ]],
      b: ['Ah, hola. ¿Pasa algo?', "Ah, salut. Il y a un problème ?", 'Explique, avec tact, que la musique est trop forte.', [
        [2, 'Perdona que te moleste, es que la música se oye muchísimo.', "Excuse-moi de te déranger, c'est qu'on entend énormément la musique.", 'c', '<i>Perdona que</i> + <b>subjonctif</b> (<i>moleste</i>), puis <i>es que…</i> : le combo diplomatique parfait.'],
        [1, 'Perdona de molestarte, es que la música se oye muchísimo.', "Excuse-moi de te déranger, c'est qu'on entend énormément la musique.", 'c', "« Excuse-moi <b>de</b> » ne se calque pas : <i>perdona <b>que te moleste</b></i> ou <i>perdona <b>por</b> molestarte</i>.", 'preps'],
        [0, 'Tu música es horrible. Apágala ya.', 'Ta musique est horrible. Éteins-la tout de suite.', ['Oye, ¡un poco de educación!', 'Hé, un peu de politesse !'], "Grammaire parfaite, diplomatie zéro. Commence par <i>Perdona que te moleste…</i>"]
      ]],
      c: ['Uf, lo siento, no sabía que se oía tanto. Es el cumpleaños de mi hermana.', "Oh, désolé, je ne savais pas qu'on entendait autant. C'est l'anniversaire de ma sœur.", 'Montre ta compréhension et demande de baisser à partir de minuit.', [
        [2, 'Lo entiendo. ¿Te importaría bajarla a partir de las doce?', 'Je comprends. Ça te dérangerait de la baisser à partir de minuit ?', 'd', '<i>¿Te importaría + infinitif?</i> = « ça te dérangerait de… ? » Imparable.'],
        [1, 'Lo entiendo. Te pido de bajarla a partir de las doce.', 'Je comprends. Je te demande de la baisser à partir de minuit.', 'd', "« Demander de faire » = <i>pedir <b>que</b></i> + subjonctif : <i>te pido que la baj<b>es</b></i>.", 'subj'],
        [1, 'Lo entiendo. ¿Puedes descenderla a partir de las doce?', 'Je comprends. Tu peux la descendre à partir de minuit ?', 'd', 'Baisser le son = <i><b>bajar</b> la música</i> ; le monter = <i>subir</i>.']
      ]],
      d: ['Claro que sí. ¿Y entre semana también te molesta?', 'Bien sûr. Et en semaine, ça te gêne aussi ?', 'Rassure-le, ou dis franchement que la télé s\'entend parfois.', [
        [2, 'No, si solo es hoy, no pasa nada.', "Non, si c'est seulement aujourd'hui, ce n'est pas grave.", 'e', '<i>No pasa nada</i> = « ce n\'est pas grave », à utiliser sans modération.'],
        [2, 'La verdad es que a veces se oye la tele.', "À vrai dire, on entend parfois la télé.", 'e2', '<i>La verdad es que…</i> = « à vrai dire » : pour être franc sans agresser.'],
        [1, 'No, si solo es hoy, no es grave.', "Non, si c'est seulement aujourd'hui, ce n'est pas grave.", 'e', "<i>Grave</i> se garde pour un accident ou une maladie. Ici : <i><b>no pasa nada</b></i>."]
      ]],
      e: ['¡Qué alivio! ¿Te tomas algo con nosotros?', "Quel soulagement ! Tu prends un verre avec nous ?", 'Accepte un verre rapide, ou décline : tu te lèves tôt.', [
        [2, 'Te lo agradezco, pero mañana madrugo. ¡Otro día!', "C'est gentil, mais demain je me lève tôt. Une autre fois !", 'f', '<i>Madrugar</i> = se lever tôt, en un seul verbe !'],
        [2, 'Venga, una y me voy.', "Allez, un verre et j'y vais.", 'f2', "<i>Venga</i> = « allez, d'accord ». Et personne ne croit jamais à <i>una y me voy</i>…"],
        [1, 'Gracias, pero mañana me levanto a buena hora.', 'Merci, mais demain je me lève à une bonne heure.', 'f', "« De bonne heure » = <i>temprano</i> : <i>me levanto <b>temprano</b></i> ou <i>madrugo</i>."]
      ]],
      e2: ['Vaya, no me había dado cuenta. La pondré más baja. ¿Te tomas algo con nosotros?', "Mince, je ne m'en étais pas rendu compte. Je la mettrai moins fort. Tu prends un verre avec nous ?", 'Accepte un verre rapide, ou décline : tu te lèves tôt.', [
        [2, 'Te lo agradezco, pero mañana madrugo. ¡Otro día!', "C'est gentil, mais demain je me lève tôt. Une autre fois !", 'f', '<i>Madrugar</i> = se lever tôt, en un seul verbe !'],
        [2, 'Venga, una y me voy.', "Allez, un verre et j'y vais.", 'f2', "<i>Venga</i> = « allez, d'accord ». Et personne ne croit jamais à <i>una y me voy</i>…"],
        [1, 'Gracias, pero mañana me levanto a buena hora.', 'Merci, mais demain je me lève à une bonne heure.', 'f', "« De bonne heure » = <i>temprano</i> : <i>me levanto <b>temprano</b></i> ou <i>madrugo</i>."]
      ]],
      f: ['Hecho. Te debo una. ¡Buenas noches!', "Ça marche. Je te revaudrai ça. Bonne nuit !"],
      f2: ['¡Así me gusta! Pasa, que te presento a mi hermana.', "Voilà qui me plaît ! Entre, que je te présente ma sœur."]
    },
    clave: [['Perdona que te moleste…', 'Excuse-moi de te déranger…'], ['¿Te importaría bajar la música?', 'Ça te dérangerait de baisser la musique ?'], ['No pasa nada.', "Ce n'est pas grave."], ['La verdad es que…', 'À vrai dire…'], ['Mañana madrugo.', 'Demain, je me lève tôt.']],
    cultura: "<i>Es que…</i> est le lubrifiant social de l'Espagne : il annonce une explication et adoucit presque n'importe quelle demande ou refus."
  },
  /* ---------------- C1 ---------------- */
  {
    id: 'suegros', level: 'C1', icon: '🍲', title: 'Comida con los suegros', fr: 'Déjeuner chez la belle-famille', place: 'Chez Carmen, Salamanque', who: 'Carmen, tu suegra',
    mission: "Premier déjeuner du dimanche avec ta belle-mère. L'enjeu : les sous-entendus, l'humour et l'art de refuser.",
    nodes: {
      a: ['¡Por fin te conocemos! Anda, siéntate, que estás en tu casa.', "Enfin on fait ta connaissance ! Allez, assieds-toi, fais comme chez toi.", 'Remercie-la et dis que tu as apporté un petit quelque chose.', [
        [2, 'Muchas gracias. He traído un detallito.', "Merci beaucoup. J'ai apporté un petit quelque chose.", 'b', '<i>Un detalle, un detallito</i> = une petite attention. Vers le lieu où l\'on est : <i>traer</i>.'],
        [1, 'Muchas gracias. He llevado un detallito.', "Merci beaucoup. J'ai emporté un petit quelque chose.", 'b', "Tu es déjà sur place : <i><b>traer</b></i> (vers ici). <i>Llevar</i> = porter ailleurs."],
        [0, 'Muchas gracias. He traído un detallito, no ha sido caro.', "Merci beaucoup. J'ai apporté un petit quelque chose, ça n'a pas coûté cher.", ['Ah… bueno, no hacía falta.', "Ah… eh bien, il ne fallait pas."], 'Ne parle pas du prix : <i>un detallito</i> dit déjà toute la modestie nécessaire.']
      ]],
      b: ['¡No tenías por qué! … ¿Te pongo más cocido? Has comido como un pajarito.', "Il ne fallait pas ! … Je te ressers du cocido ? Tu as mangé comme un moineau.", 'Refuse une deuxième assiette sans la vexer.', [
        [2, 'Estaba buenísimo, pero no puedo más, de verdad.', "C'était délicieux, mais je n'en peux plus, vraiment.", 'c', "Compliment + <i>no puedo más</i> + <i>de verdad</i> : le refus en trois temps. Attends-toi quand même à ce qu'elle insiste !"],
        [1, 'Era buenísimo, pero no puedo más, de verdad.', "C'était délicieux, mais je n'en peux plus, vraiment.", 'c', 'Le goût du plat que tu viens de manger → <i><b>estaba</b> buenísimo</i>.', 'ser_estar'],
        [0, 'No, gracias, no me ha gustado mucho.', "Non merci, je n'ai pas beaucoup aimé.", ['Ah… vaya. Pues es la receta de mi madre.', "Ah… bon. C'est pourtant la recette de ma mère."], "Aïe. On complimente d'abord, on refuse ensuite : <i>Estaba buenísimo, pero no puedo más</i>."]
      ]],
      c: ['Bueno, bueno, no insisto. ¿Y no echas de menos Francia?', "Bon, bon, je n'insiste pas. Et la France ne te manque pas ?", 'Le pain te manque un peu, mais tu te sens bien ici.', [
        [2, 'El pan, un poco, pero aquí me siento como en casa.', 'Le pain, un peu, mais ici je me sens comme chez moi.', 'd', "<i>Echar de menos <b>algo</b></i> : c'est <b>moi</b> qui regrette → <i>echo de menos el pan</i>. L'inverse du français !"],
        [1, 'El pan me falta un poco, pero aquí me siento como en casa.', 'Le pain me manque un peu, mais ici je me sens comme chez moi.', 'd', "<i>Me falta pan</i> = « je n'ai pas assez de pain ». Le manque affectif : <i><b>echo de menos</b> el pan</i>."],
        [0, 'Sí, el pan de aquí no vale nada, la verdad.', 'Si, le pain d\'ici ne vaut rien, à vrai dire.', ['¿Ah, sí? Pues lo ha hecho mi cuñado…', "Ah oui ? C'est mon beau-frère qui l'a fait…"], 'Critiquer la table, c\'est risqué ! Nuance : <i>El pan, <b>un poco</b>, pero…</i>']
      ]],
      d: ['Mi marido dice que los franceses sois un poco secos.', 'Mon mari dit que vous, les Français, vous êtes un peu froids.', 'Réponds avec humour, sans valider le cliché.', [
        [2, '¡Será que no conoce a los del sur!', "C'est sans doute qu'il ne connaît pas ceux du Sud !", 'e', "<i>Será que…</i> : futur de supposition, parfait pour l'ironie légère. Et le <i><b>a</b></i> devant les personnes !"],
        [1, 'No creo que los franceses son secos.', 'Je ne crois pas que les Français soient froids.', 'e', '<i>No creo que</i> + <b>subjonctif</b> : <i>que <b>sean</b> secos</i>. Et un peu d\'humour aiderait…', 'subj'],
        [0, 'Eso es un cliché estúpido.', "C'est un cliché stupide.", ['Uy… que era una broma.', "Oh là… c'était une blague."], "La <i>broma</i> est une marque d'affection. On la renvoie : <i>¡Será que no conoce a los del sur!</i>"]
      ]],
      e: ['¡Ja, ja! Me caes muy bien. Si hubieras venido antes, te habríamos llevado al pueblo.', "Ha ha ! Je t'aime bien. Si tu étais venu(e) plus tôt, on t'aurait emmené(e) au village.", "Dis que tu aurais adoré, et propose une prochaine fois.", [
        [2, 'Me habría encantado. ¡Lo dejamos para la próxima!', "J'aurais adoré. On remet ça à la prochaine fois !", 'f', '<i>Me habría encantado</i> (ou <i>me hubiera encantado</i>) : pas d\'accord, contrairement à « ravi(e) ».'],
        [2, 'Ojalá hubiera venido antes. ¿Vamos en primavera?', 'Si seulement j\'étais venu(e) plus tôt. On y va au printemps ?', 'f', '<i>Ojalá</i> + plus-que-parfait du subjonctif = un regret.'],
        [1, 'Si había sabido, habría venido antes. ¡La próxima vez!', "Si j'avais su, je serais venu(e) plus tôt. La prochaine fois !", 'f', "« Si j'avais su » = <i>si lo <b>hubiera</b> sabido</i>. Jamais <i>si había</i> pour un irréel.", 'subj']
      ]],
      f: ['¡Trato hecho! ¿Ya te vas? ¡Si es prontísimo!', "Marché conclu ! Tu pars déjà ? Mais il est super tôt !", 'Prends congé chaleureusement : tu te lèves tôt demain.', [
        [2, 'Me quedaría más rato, pero mañana madrugo. ¡Gracias por todo!', 'Je resterais bien, mais demain je me lève tôt. Merci pour tout !', 'g', '<i>Me quedaría…, pero…</i> : le regret poli. <i>Un rato</i> = un moment.'],
        [1, 'Debo partir, mañana madrugo. ¡Gracias por todo!', 'Je dois partir, demain je me lève tôt. Merci pour tout !', 'g', "<i>Partir</i> sonne comme dans un roman. À l'oral : <i>me <b>tengo que ir</b></i>."],
        [0, 'Sí, es tarde. Adiós.', 'Oui, il est tard. Au revoir.', ['¿Ya está? ¿Así, sin más?', "C'est tout ? Comme ça ?"], "Trop sec ! Partir en Espagne prend vingt minutes : regrets, remerciements, encore cinq minutes sur le palier…"]
      ]],
      g: ['Ven cuando quieras. ¡Y llévate un táper de cocido!', 'Viens quand tu veux. Et emporte une boîte de cocido !']
    },
    clave: [['He traído un detallito.', "J'ai apporté un petit quelque chose."], ['Estaba buenísimo, pero no puedo más.', "C'était délicieux, mais je n'en peux plus."], ['Echo de menos el pan.', 'Le pain me manque.'], ['Me caes muy bien.', "Je t'aime bien."], ['Me habría encantado.', "J'aurais adoré."]],
    cultura: "Après le repas vient la <i>sobremesa</i> : on reste à table à discuter, parfois des heures. Se lever aussitôt le café bu peut paraître froid."
  },
  {
    id: 'aumento', level: 'C1', icon: '📈', title: 'Negociar un aumento', fr: 'Négocier une augmentation', place: 'Le bureau de Nuria', who: 'Nuria, tu jefa',
    mission: "Obtiens une augmentation avec des arguments et du tact. Vous vous tutoyez.",
    nodes: {
      a: ['Dime, ¿de qué querías hablar?', 'Dis-moi, de quoi voulais-tu parler ?', 'Aborde le sujet de ton salaire avec tact.', [
        [2, 'Quería comentarte un tema delicado: mi sueldo.', 'Je voulais te parler d\'un sujet délicat : mon salaire.', 'b', '<i>Comentar</i> = parler de, évoquer. <i>El sueldo</i> est plus courant que <i>el salario</i>.'],
        [1, 'Quería discutir contigo de mi sueldo.', 'Je voulais me disputer avec toi au sujet de mon salaire.', 'b', "<i>Discutir</i>, c'est souvent <b>se disputer</b> ! Préfère <i>hablar de</i> ou <i>comentar</i>.", 'faux'],
        [0, 'Quiero más dinero.', "Je veux plus d'argent.", ['Vaya, sin rodeos… ¿Y por qué debería dártelo?', "Eh bien, sans détour… Et pourquoi devrais-je t'en donner ?"], 'Trop brutal pour ouvrir. Annonce le thème : <i>Quería comentarte un tema delicado…</i>']
      ]],
      b: ['Te escucho. ¿En qué te basas?', "Je t'écoute. Sur quoi t'appuies-tu ?", "Tu fais le travail de deux personnes depuis un an.", [
        [2, 'Llevo un año haciendo el trabajo de dos personas.', 'Je fais le travail de deux personnes depuis un an.', 'c', '<i>Llevar + durée + gérondif</i> : l\'arme absolue pour « depuis ».'],
        [2, 'Desde hace un año, hago el trabajo de dos personas.', 'Depuis un an, je fais le travail de deux personnes.', 'c', 'Correct aussi : <i>desde <b>hace</b></i> + durée.'],
        [1, 'Después de un año, hago el trabajo de dos personas.', "Au bout d'un an, je fais le travail de deux personnes.", 'c', "<i>Después de</i> = <b>après</b> ! « Depuis un an » = <i><b>desde hace</b> un año</i>.", 'faux']
      ]],
      c: ['Es verdad. Lo que pasa es que este año el presupuesto está muy ajustado.', "C'est vrai. Le problème, c'est que cette année le budget est très serré.", "Dis que tu en as conscience, mais que les résultats parlent d'eux-mêmes.", [
        [2, 'Soy consciente, pero los resultados hablan por sí solos.', "J'en ai conscience, mais les résultats parlent d'eux-mêmes.", 'd', '<i><b>Ser</b> consciente (de algo)</i> = avoir conscience.'],
        [1, 'Estoy consciente, pero los resultados hablan por sí solos.', "Je n'ai pas perdu connaissance, mais les résultats parlent d'eux-mêmes.", 'd', "<i><b>Estar</b> consciente</i> = ne pas être évanoui ! Avoir conscience = <i><b>ser</b> consciente</i>.", 'ser_estar'],
        [0, 'Ese no es mi problema.', "Ce n'est pas mon problème.", ['Hombre, un poco de todos sí que es…', "Enfin, c'est quand même un peu l'affaire de tous…"], 'Tu fermes la porte. Reconnais la contrainte, puis relance : <i>Soy consciente, <b>pero</b>…</i>']
      ]],
      d: ['Eso no te lo discuto. ¿En qué cifra habías pensado?', "Ça, je ne le conteste pas. Tu avais pensé à quel chiffre ?", 'Propose environ 10 % de plus.', [
        [2, 'En torno a un diez por ciento más.', 'Environ dix pour cent de plus.', 'e', 'Les pourcentages prennent un article : <i><b>un</b> diez por ciento</i>.'],
        [1, 'En torno a diez por ciento más.', 'Environ dix pour cent de plus.', 'e', "Il manque l'article : <i><b>un</b> diez por ciento</i> (ou <i><b>el</b> diez por ciento de…</i>)."],
        [0, 'Lo que a ti te parezca bien.', 'Ce qui te semble bien, à toi.', ['No, no: mójate y dime una cifra.', 'Non, non : mouille-toi et donne-moi un chiffre.'], "Le subjonctif est parfait, mais tu perds la main. <i>Mojarse</i> = se mouiller, prendre position !"]
      ]],
      e: ['Un diez es mucho. ¿Y si te ofrezco un cinco ahora y lo revisamos en junio?', "Dix, c'est beaucoup. Et si je te proposais cinq maintenant et qu'on revoie ça en juin ?", "Accepte à condition que ce soit écrit, ou contre-propose 7 %.", [
        [2, 'De acuerdo, siempre que quede por escrito.', "D'accord, du moment que c'est écrit.", 'f', '<i>Siempre que</i> + <b>subjonctif</b> = « à condition que ».'],
        [2, '¿Y si lo dejamos en un siete?', 'Et si on disait sept ?', 'e2', '<i>Dejarlo en…</i> = « couper la poire à… ». Belle contre-offre !'],
        [1, 'De acuerdo, siempre que queda por escrito.', "D'accord, chaque fois que c'est écrit.", 'f', "Avec l'indicatif, <i>siempre que</i> = « chaque fois que ». La condition exige le subjonctif : <i>qued<b>e</b></i>.", 'subj']
      ]],
      e2: ['Un siete… Vale, pero me tienes que cerrar el proyecto de Bilbao.', "Sept… D'accord, mais tu dois me boucler le projet de Bilbao.", 'Conclus et demande une confirmation par e-mail.', [
        [2, 'Trato hecho. ¿Me lo confirmas por correo?', 'Marché conclu. Tu me le confirmes par e-mail ?', 'f', '<i>Trato hecho</i> = marché conclu. <i>El correo</i> = l\'e-mail.'],
        [1, 'Es de acuerdo. ¿Me lo confirmas por correo?', "C'est d'accord. Tu me le confirmes par e-mail ?", 'f', "« C'est d'accord » = <i><b>de acuerdo</b></i> tout court, ou <i><b>estoy</b> de acuerdo</i>. Jamais <i>es de acuerdo</i>.", 'ser_estar'],
        [0, 'Trato hecho. ¿Me lo confirmas por la posta?', 'Marché conclu. Tu me le confirmes par la « posta » ?', ['¿Por la posta? ¿Con una paloma mensajera?', 'Par la « posta » ? Avec un pigeon voyageur ?'], '« Par la poste » = <i>por correo postal</i> ; un e-mail = <i>un correo</i>.']
      ]],
      f: ['Por supuesto. Te mando un correo hoy mismo.', "Bien sûr. Je t'envoie un e-mail aujourd'hui même.", 'Remercie-la sincèrement.', [
        [2, 'Te lo agradezco, de verdad.', "Je t'en remercie, vraiment.", 'g', '<i>Agradecer algo <b>a</b> alguien</i> : <i>te <b>lo</b> agradezco</i>.'],
        [2, 'Gracias por tu tiempo y por escucharme.', "Merci pour ton temps et pour ton écoute.", 'g', 'Remercier = toujours <i>gracias <b>por</b></i>.'],
        [1, 'Te agradezco para tu tiempo.', "Je te remercie pour ton temps.", 'g', "<i>Agradecer</i> est direct : <i>te agradezco tu tiempo</i>. Et avec <i>gracias</i>, c'est <i><b>por</b></i>.", 'por_para']
      ]],
      g: ['Nada, te lo has ganado.', "De rien, tu l'as bien mérité."]
    },
    clave: [['Quería comentarte un tema.', "Je voulais te parler d'un sujet."], ['Llevo un año haciendo…', 'Je fais… depuis un an.'], ['Soy consciente, pero…', "J'en ai conscience, mais…"], ['Siempre que quede por escrito.', "Du moment que c'est écrit."], ['Trato hecho.', 'Marché conclu.']],
    cultura: "Le salaire espagnol est souvent versé en 14 fois (<i>catorce pagas</i>), avec une paie supplémentaire en été et à Noël. Compare toujours en <i>bruto anual</i> (brut annuel)."
  }
];
