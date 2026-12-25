// Le quiz : des questions qu'on peut résoudre en réfléchissant, sans connaître chaque ancêtre par cœur.
// Tous les faits viennent des fiches et des histoires du site. Les grands événements servent seulement de repères.
import { calme, melanger, unDe, confettis } from "./interactif.js";

const LONGUEUR = 8;

// [affirmation, vrai?, explication, personne]
const VRAI_FAUX = [
  ["Un homme accusé de sorcellerie a déjà demandé la main d'une fille Quessy.", true, "En 1684, à Beaubassin, Jean Campagna veut épouser la fille de Roger. La mère refuse, et des vaches tombent malades.", "roger"],
  ["Marc-Antoine et Céline Dion ont un ancêtre en commun.", true, "C'est Jean Guyon, un maître maçon. Une partie de ses descendants ont changé leur nom en Dion.", "n3544"],
  ["Marc-Antoine et la chanteuse Madonna ont un ancêtre en commun.", true, "C'est Julien Fortin. La mère de Madonna s'appelait Madonna Fortin.", "n644"],
  ["En quittant l'Irlande, les Quessy sont venus tout droit à Shawinigan.", false, "Ils ont d'abord vécu en Acadie, puis à Batiscan et à Saint-Narcisse.", "roger"],
  ["Walter, le père de 19 enfants de Saint-Narcisse, est né dans ce village.", false, "Il est né à Waterbury, au Connecticut, où ses parents étaient probablement partis travailler.", "walter"],
  ["Un ancêtre de la famille est né en plein océan, sur un navire.", true, "Jean-Baptiste Trottier est né en 1646 à bord du Cardinal, pendant la traversée.", "n36109"],
  ["Les plaines d'Abraham, à Québec, porteraient le prénom d'un ancêtre de Marc-Antoine.", true, "Abraham Martin y avait reçu des terres en 1635 et en 1645.", "n4290"],
  ["Roger, le premier Quessy, a été déporté d'Acadie en 1755.", false, "Il est né vers 1648 : il aurait eu plus de 100 ans! Ce sont ses descendants qui ont vécu cette époque.", "roger"],
  ["Aux États-Unis, le nom Quessy est parfois devenu Casey.", true, "Au Connecticut, Georges Quessy est devenu George Casey.", "georgesquessy"],
  ["Marc-Antoine a reçu le chromosome Y de Roger Quessy.", false, "Ce chromosome passe seulement de père en fils. Or, Marc-Antoine est un Quessy par sa mère.", "roger"],
  ["Deux frères Jean ont épousé deux sœurs Pilote.", true, "Achille a marié Pamela, et son frère Joseph a marié Alma.", "achillej"],
  ["Nos ancêtres savaient tous lire et écrire.", false, "Pierre Tremblay et Ozanne Achon, par exemple, ont signé leur contrat de mariage d'une simple marque.", "n1214"],
];

// [question, bonne réponse, mauvaises réponses, indice, explication, personne]
const DEVINETTES = [
  ["Pourquoi n'existe-t-il aucune photo de Roger, né vers 1648?", "La photo n'était pas inventée", ["Il refusait d'être pris en photo", "Elles ont brûlé dans une église", "Il était toujours en voyage"], "Pensez à l'époque où il vivait.", "Les premières photos datent des années 1800, bien après la mort de Roger.", "roger"],
  ["Pourquoi les Quessy ont-ils quitté l'Acadie?", "La déportation des Acadiens", ["La Première Guerre mondiale", "La construction du chemin de fer", "La ruée vers l'or"], "C'était au milieu des années 1700.", "À partir de 1755, les Britanniques chassent les Acadiens. Joseph Quessy s'établit ensuite à Batiscan.", "josephq"],
  ["Vers 1896, les parents de Walter vivent à Waterbury, au Connecticut. Pourquoi, probablement?", "Pour travailler", ["Pour fuir la déportation", "Pour devenir seigneurs", "Pour la traite des fourrures"], "Waterbury était une ville de manufactures.", "Bien des Canadiens français partaient alors aux États-Unis, où les salaires étaient meilleurs.", "walter"],
  ["Kessy, Caissie, Quessy, Casey : pourquoi autant de façons d'écrire le nom?", "On l'écrivait au son", ["Ce sont quatre familles ennemies", "Chaque enfant choisissait son nom", "Le roi l'obligeait"], "Dites les quatre noms à voix haute.", "Les curés et les greffiers écrivaient ce qu'ils entendaient.", "roger"],
  ["Vers 1730, Jean-Baptiste Bertrand est « voyageur ». Quel est son travail?", "Transporter des fourrures en canot", ["Vendre des billets de train", "Guider des touristes", "Livrer le courrier en avion"], "Il partait jusqu'au lac Supérieur, bien avant les routes.", "Il a fait six voyages dans les Pays d'en haut, vers le lac Supérieur et Michilimackinac.", "jbbertrand"],
  ["Hélène Desportes est sage-femme. Que fait-elle?", "Elle aide les femmes à accoucher", ["Elle enseigne aux enfants", "Elle dirige un couvent", "Elle juge les disputes"], "Son métier commence souvent la nuit, et finit par des pleurs de joie.", "Elle aurait appris le métier de sa tante, Marguerite Langlois.", "n5008"],
  ["Isaïe Beaumier est timonier. Où travaille-t-il?", "À la barre d'un bateau", ["Dans une mine", "Dans une boulangerie", "Au sommet d'un clocher"], "Il lui faut de bons yeux et un bon sens de l'orientation.", "Il tenait la barre du vapeur Montréal. Il est mort dans l'incendie du navire, en 1857.", "isaie"],
  ["Noël Morin est charron. Que fabrique-t-il?", "Des roues et des charrettes", ["Du charbon", "Du fromage", "Des chandelles"], "Sans lui, les récoltes restent au champ.", "Le charron était indispensable dans un pays où tout se transportait par cheval ou par bœuf.", "n5007"],
  ["Benoit, l'aîné de Walter et d'Annette, est né en 1917. Le 19e enfant est né vers la fin de 1939. Combien d'années les séparent?", "22 ans", ["8 ans", "14 ans", "35 ans"], "Un petit calcul : 1939 moins 1917.", "Quand Benoit se marie, à la fin de 1940, le bébé de la famille a environ un an.", "benoit"],
  ["Dans « Gédéon Quessy dit Leblond », que veut dire « dit »?", "C'est un surnom", ["Il parlait beaucoup", "Il était avocat", "C'est le nom de sa mère"], "On l'appelait peut-être ainsi dans le village.", "Beaucoup de familles avaient un « nom dit ». Toute une branche de Quessy a porté le nom Leblond.", "gedeon"],
];

// [consigne, étapes du début à la fin, explication, personne]
const ORDRES = [
  ["Du plus ancien au plus récent", ["Roger se marie à Port-Royal", "Les Acadiens sont déportés", "Walter naît au Connecticut", "Robert et Nicole se marient"], "C'était en 1668, 1755, 1896 et 1965.", "roger"],
  ["Suivez le voyage des Quessy, du premier endroit au dernier", ["L'Irlande", "L'Acadie", "Batiscan", "Shawinigan-Sud"], "Il a fallu environ trois siècles pour faire tout ce chemin.", "josephq"],
  ["Du plus ancien au plus jeune", ["Roger, l'Irlandais", "Joseph, né en Acadie", "Walter, père de 19 enfants", "Nathalie, mère de Marc-Antoine"], "Il y a onze générations entre Roger et Nathalie.", "walter"],
  ["Comment voyageait-on? Du plus ancien au plus récent", ["À la voile depuis La Rochelle", "En canot d'écorce, pour les fourrures", "Sur un bateau à vapeur", "En auto, sur l'autoroute 40"], "Pierre Tremblay traverse en 1647, Jean-Baptiste Bertrand part en canot en 1726 et Isaïe Beaumier travaille sur un vapeur en 1857.", "n1214"],
  ["Du plus vieux au plus jeune", ["L'arrière-grand-père Benoit", "Le grand-père Robert", "La mère, Nathalie", "Marc-Antoine"], "Voilà quatre générations de suite.", "benoit"],
];

// [question, bonne image, autres images, indice, explication, personne]
const REGARDS = [
  ["Vers 1896, les parents de Walter vivent dans une ville de manufactures. Quelle image?", "manufacture", ["narcisse", "kinsale", "portroyal"], "Cherchez un bâtiment de brique, avec beaucoup de fenêtres.", "walter"],
  ["À quoi ressemblait Port-Royal, en Acadie, dans les années 1600?", "portroyal", ["shawinigan", "manufacture", "centrale"], "Il n'y avait ni photos ni usines à cette époque.", "roger"],
  ["En 1726, Jean-Baptiste Bertrand part pour le lac Supérieur. Comment?", "canot", ["draveurs", "coudres", "shawinigan"], "Le bateau est fait d'écorce.", "jbbertrand"],
  ["En 1647, Pierre Tremblay quitte la France. De quel port?", "rochelle", ["coudres", "batiscan", "tantramar"], "Le port est très animé, et deux tours le gardent.", "n1214"],
  ["Comment les Acadiens empêchaient-ils la mer d'inonder leurs champs?", "aboiteau", ["briqueterie", "belgo", "stmaurice"], "Il faut une sorte de mur, fait de terre et de bois.", "jean2"],
  ["Laquelle de ces images montre le pays où Roger est né?", "kinsale", ["cap", "chutes", "ecole"], "C'est une île, au bord de l'Atlantique.", "roger"],
  ["À Shawinigan, on fabriquait du papier avec le bois des forêts. Où?", "belgo", ["verneuil", "genevieve", "habitant"], "C'est une très grosse usine, au bord de l'eau.", "benoit"],
  ["En 1897, on construit à Saint-Narcisse de quoi éclairer les rues de Trois-Rivières. Quelle image?", "centrale", ["mortagne", "habitant", "aboiteau"], "L'électricité vient de la force de la rivière.", "annette"],
];

// [question, réponse, minimum, maximum, écarts pour 3, 2 et 1 points, indice, explication, personne, unité]
const NOMBRES = [
  ["Combien d'enfants Walter Quessy et Annette St-Arnaud ont-ils eus?", 19, 1, 25, [1, 3, 6], "Presque un par année, pendant plus de vingt ans.", "Dix-neuf enfants, de Benoit en 1917 à Julien, vers la fin de 1939.", "walter", "enfants"],
  ["Combien de générations faut-il remonter, de Marc-Antoine à Roger?", 12, 1, 25, [1, 2, 4], "Comptez environ quatre générations par siècle.", "Douze générations les séparent, sur environ 350 ans.", "roger", "générations"],
  ["En quelle année Roger se marie-t-il à Port-Royal?", 1668, 1600, 1800, [10, 25, 50], "Il est né vers 1648. Quel âge a-t-on quand on se marie?", "C'était en 1668, avec Marie-Françoise Poirier. Il avait environ 20 ans.", "roger", ""],
  ["En 1671, Roger commence à peine. Combien a-t-il de vaches?", 3, 0, 40, [1, 3, 7], "Il part de presque rien.", "Il en a 3. Vingt-deux ans plus tard, il en a 26.", "roger", "vaches"],
  ["Marie Guyon a eu douze enfants. Combien de petits-enfants?", 87, 10, 150, [7, 18, 35], "Si chaque enfant en a eu sept ou huit...", "Quatre-vingt-sept petits-enfants! Voilà pourquoi tant de Québécois sont cousins.", "n3956", "petits-enfants"],
  ["En quelle année Robert Quessy et Nicole Jean se sont-ils mariés?", 1965, 1920, 2000, [3, 8, 15], "Ce sont les grands-parents de Marc-Antoine, qui est né en 1997.", "C'était en 1965, à Shawinigan-Sud.", "robert", ""],
];

// [personne, ce qui la décrit, trois indices, du plus difficile au plus facile]
const PERSONNAGES = [
  ["roger", "L'Irlandais d'Acadie", ["J'ai commencé avec trois vaches.", "Un homme accusé de sorcellerie voulait marier ma fille.", "Je viens d'une île verte, de l'autre côté de l'Atlantique."]],
  ["walter", "Le cultivateur aux 19 enfants", ["J'ai vécu les deux guerres mondiales.", "Je suis né au Connecticut.", "À table, chez nous, il fallait beaucoup de chaises."]],
  ["n5008", "La sage-femme de Québec", ["J'ai été emmenée à Londres, avec Champlain.", "Ma fille Marie est la première religieuse née ici.", "J'aidais les bébés à venir au monde."]],
  ["n4290", "L'homme des plaines, à Québec", ["On m'appelait l'Écossais, et personne ne sait pourquoi.", "J'ai reçu des terres à Québec en 1635.", "Une grande bataille a eu lieu là où mon prénom est resté."]],
  ["latour", "Le gouverneur de l'Acadie", ["Je suis arrivé en Amérique à 17 ans.", "J'ai épousé la veuve de mon pire ennemi.", "Louis XIII m'a mis à la tête d'une colonie."]],
  ["jbbertrand", "Le voyageur en canot", ["Je ne m'engageais pas toujours sous le même nom.", "J'ai vu le lac Supérieur en 1726.", "Je pagayais pour la traite des fourrures."]],
  ["isaie", "Le timonier du vapeur", ["Je suis mort jeune, en 1857.", "Un incendie a fait 253 victimes ce jour-là.", "Je tenais la barre du navire."]],
  ["n3544", "Le maître maçon", ["Au mariage de mon fils, on a joué du violon.", "Céline Dion descend de moi.", "Je bâtissais des murs, pierre par pierre."]],
  ["georgeayotte", "Le maire de Lowell", ["Mon père avait quitté Saint-Narcisse.", "Ma ville, au Massachusetts, vivait du textile.", "On a voté pour moi."]],
  ["n1537", "Le tailleur", ["On m'appelait « Petit-Claude ».", "À près de 60 ans, j'ai recommencé sur une nouvelle terre.", "Sans moi, pas de manteau ni de culotte."]],
  ["n8152", "Le chirurgien d'Acadie", ["Je faisais du commerce avec Boston.", "J'ai fondé le village qui deviendra Beaubassin.", "Quand on se blessait, on venait me voir."]],
  ["n7778", "Le meunier de Port-Royal", ["Je rêvais d'une seigneurie.", "À 67 ans, je suis parti fonder un village avec quatre de mes fils.", "Avec moi, le blé devient farine."]],
];

// [ce qu'on sait, personne, lien, explication]
const PARENTES = [
  ["Nathalie est la mère de Marc-Antoine. Steve est le frère de Nathalie.", "stevequessy", "Oncle", "Le frère de la mère est un oncle."],
  ["Nathalie est la mère de Marc-Antoine. Robert Quessy est le père de Nathalie.", "robert", "Grand-père", "Le père de la mère est un grand-père."],
  ["Robert Quessy est le grand-père de Marc-Antoine. Benoit est le père de Robert.", "benoit", "Arrière-grand-père", "Le père d'un grand-père est un arrière-grand-père."],
  ["Robert Quessy est le grand-père de Marc-Antoine. Lorraine est la sœur de Robert.", "lorrainequessy", "Grand-tante", "La sœur d'un grand-parent est une grand-tante."],
  ["Robert Lamothe est le père de Marc-Antoine. Rita est la sœur de Robert.", "ritalamothe", "Tante", "La sœur du père est une tante."],
  ["Nicole est la grand-mère de Marc-Antoine. Marcel est le frère de Nicole.", "marceljean", "Grand-oncle", "Le frère d'un grand-parent est un grand-oncle."],
  ["Nicole est la grand-mère de Marc-Antoine. Jeanne d'Arc est la mère de Nicole.", "jeannedarc", "Arrière-grand-mère", "La mère d'une grand-mère est une arrière-grand-mère."],
];
const LIENS = { h: ["Oncle", "Grand-père", "Arrière-grand-père", "Grand-oncle", "Cousin"], f: ["Tante", "Grand-mère", "Arrière-grand-mère", "Grand-tante", "Cousine"] };

const EVENEMENTS = [
  [1608, "La fondation de Québec"], [1642, "La fondation de Montréal"], [1663, "L'arrivée des premières Filles du roi"], [1755, "La déportation des Acadiens"], [1759, "La bataille des plaines d'Abraham"],
  [1837, "La rébellion des Patriotes"], [1867, "La Confédération canadienne"], [1912, "Le naufrage du Titanic"], [1918, "La fin de la Première Guerre mondiale"], [1945, "La fin de la Deuxième Guerre mondiale"],
  [1952, "Les débuts de la télévision au Québec"], [1967, "L'Expo 67, à Montréal"], [1969, "Les premiers pas sur la Lune"],
];

// Chaque paquet se vide avant de recommencer : on ne revoit pas une question tant qu'il en reste d'autres.
const paquets = {};
const piger = (cle, liste) => { if (!paquets[cle]?.length) paquets[cle] = melanger(liste); return paquets[cle].pop(); };
let partie = null;

export function quiz(o) {
  const { P, ANECDOTES, connus, esc } = o;
  // Les personnes assez connues pour en parler, avec des dates sûres
  const datees = [...new Set(ANECDOTES.map((a) => a[0]))].filter((id) => connus.includes(id) && !P[id].cert && !P[id].ya && P[id].y?.[0] && P[id].y[1] && P[id].y[1] - P[id].y[0] >= 35 && !/vers|probabl/.test(`${P[id].b || ""}${P[id].d || ""}`));
  const vie = (id) => `de ${P[id].y[0]} à ${P[id].y[1]}`;
  const choix = (q, bon, autres) => ({ sorte: "choix", ...q, choix: melanger([bon, ...autres]), bon });

  const EPREUVES = {
    vrai() { const [t, v, mot, suite] = piger("vrai", VRAI_FAUX); return { sorte: "choix", vrai: true, genre: "Vrai ou faux?", titre: t, choix: ["Vrai", "Faux"], bon: v ? "Vrai" : "Faux", mot, suite }; },
    devinette() { const [titre, bon, autres, indice, mot, suite] = piger("devinette", DEVINETTES); return choix({ genre: "Réfléchissez bien", titre, indice, mot, suite }, bon, autres); },
    ordre() { const [titre, etapes, mot, suite] = piger("ordre", ORDRES); return { sorte: "ordre", genre: "Remettez dans l'ordre", titre, etapes, choix: melanger(etapes), mis: [], mot, suite }; },
    regard() { const [titre, bon, autres, indice, suite] = piger("regard", REGARDS); return { ...choix({ genre: "Ouvrez l'œil", titre, indice, suite }, bon, autres), images: true, mot: o.image(bon).legende }; },
    nombre() { const [titre, bon, min, max, ecarts, indice, mot, suite, unite] = piger("nombre", NOMBRES); return { sorte: "nombre", genre: "À vue de nez", titre, bon, min, max, ecarts, indice, mot, suite, unite, valeur: Math.round((min + max) / 2) }; },
    suis() {
      const p = piger("suis", PERSONNAGES), autres = melanger(PERSONNAGES.filter((x) => x !== p)).slice(0, 3);
      return { ...choix({ genre: "Qui suis-je?", titre: "", indices: p[2], suite: p[0], mot: "" }, p[0], autres.map((x) => x[0])), dit: (id) => o.nomCourt(id), sous: (id) => PERSONNAGES.find((x) => x[0] === id)[1] };
    },
    parente() { const [titre, id, bon, mot] = piger("parente", PARENTES), l = LIENS[LIENS.h.includes(bon) ? "h" : "f"]; return choix({ genre: "Démêlez la famille", titre, question: `${o.nomCourt(id).split(" Quessy")[0]} est donc, pour Marc-Antoine...`, indice: "Faites un petit dessin avec le doigt : montez d'une case pour chaque parent.", mot, suite: id }, bon, melanger(l.filter((x) => x !== bon)).slice(0, 3)); },
    // Quel grand événement cette personne a-t-elle pu connaître?
    epoque() {
      for (;;) {
        const id = unDe(datees), [n, m] = P[id].y;
        const bons = EVENEMENTS.filter(([a]) => a >= n + 8 && a <= m - 2), autres = EVENEMENTS.filter(([a]) => a < n - 5 || a > m + 5);
        if (!bons.length || autres.length < 3) continue;
        const bon = unDe(bons), l = melanger(autres).slice(0, 3);
        return choix({ genre: "Voyage dans le temps", titre: `${o.nomCourt(id)} a vécu ${vie(id)}. Quel événement est arrivé de son vivant?`, indice: `C'est arrivé quand ${o.genre(id, "elle", "il", "cette personne")} avait ${bon[0] - n} ans.`, mot: [bon, ...l].sort((a, b) => a[0] - b[0]).map(([a, t]) => `${t} : ${a}`).join(". ") + ".", suite: id }, bon[1], l.map((x) => x[1]));
      }
    },
    // Trois personnes ont vécu en même temps, la quatrième non : les dates suffisent pour trouver.
    intrus() {
      for (;;) {
        const l = melanger(datees), trio = [l[0]];
        for (const id of l) if (trio.length < 3 && !trio.includes(id) && [...trio, id].every((x) => [...trio, id].every((y) => P[x].y[0] + 15 < P[y].y[1])) && trio.every((x) => o.nomCourt(x) !== o.nomCourt(id))) trio.push(id);
        const debut = Math.min(...trio.map((x) => P[x].y[0])), fin = Math.max(...trio.map((x) => P[x].y[1]));
        const bon = l.find((x) => P[x].y[1] < debut - 5 || P[x].y[0] > fin + 5);
        if (trio.length < 3 || !bon) continue;
        const avant = P[bon].y[1] < debut;
        return { ...choix({ genre: "Trouvez l'intrus", titre: "Trois de ces personnes ont vécu en même temps. Qui n'a jamais pu les rencontrer?", indice: avant ? "Cherchez une personne morte trop tôt." : "Cherchez une personne née trop tard.", mot: `${o.nomCourt(bon)} ${avant ? `est ${o.genre(bon, "morte", "mort", "mort")} en ${P[bon].y[1]}, avant la naissance des trois autres` : `est ${o.genre(bon, "née", "né", "né")} en ${P[bon].y[0]}, après la mort des trois autres`}.`, suite: bon }, bon, trio), dit: (id) => o.nomCourt(id), sous: (id) => `${P[id].y[0]} – ${P[id].y[1]}` };
      }
    },
  };

  function nouvelle(joueurs) {
    // Une épreuve de chaque sorte, sauf une tirée au sort, pour que ça change à chaque question.
    const sortes = melanger(Object.keys(EPREUVES)).slice(0, LONGUEUR);
    partie = { questions: sortes.map((s) => EPREUVES[s]()), n: 0, points: Array(joueurs).fill(0), perdus: 0, essais: [], fini: false, gagne: 0, montres: 1 };
  }
  const tour = () => partie.n % partie.points.length;
  const possible = () => Math.max(0, 3 - partie.perdus);
  const etoiles = (n) => `<span class="etoiles" aria-label="${n} sur 3">${"★".repeat(n)}<i>${"★".repeat(3 - n)}</i></span>`;

  function accueil() {
    let record = 0;
    try { record = +localStorage.getItem("record-quiz-2") || 0; } catch { /* stockage refusé */ }
    const i = o.image("habitant");
    o.main.innerHTML = `<section class="quiz depart"><img class="photo" src="${esc(i.src)}" alt=""><h1>Le quiz de la famille</h1>
      <p>Pas besoin de tout savoir : les indices, les dates et un peu de logique suffisent.</p>
      <button class="gros" data-jouer="1">Jouer seul</button><button class="gros second" data-jouer="2">Jouer à deux, chacun son tour</button>
      ${record ? `<p class="pale">Votre record : ${record} sur ${LONGUEUR * 3}</p>` : ""}</section>`;
  }

  function dessiner() {
    if (!partie) return accueil();
    const { questions, n, points, fini, essais } = partie;
    if (n >= questions.length) return bilan();
    const q = questions[n], deux = points.length > 1;
    const bouton = (c, i) => {
      const etat = q.sorte === "ordre" ? (q.mis.includes(c) ? "bon" : "") : fini && c === q.bon ? "bon" : essais.includes(c) ? "mauvais" : fini ? "eteint" : "";
      const bloque = fini || essais.includes(c) || (q.sorte === "ordre" && q.mis.includes(c));
      const im = q.images && o.image(c);
      return `<button data-choix="${i}" class="${etat}" ${bloque ? "disabled" : ""}>${im ? `<img src="${esc(im.src)}" alt="${esc(im.alt)}">` : `${q.sorte === "ordre" ? `<em>${q.mis.includes(c) ? q.mis.indexOf(c) + 1 : ""}</em>` : ""}<span>${esc(q.dit ? q.dit(c) : c)}${q.sous ? `<small>${esc(q.sous(c))}</small>` : ""}</span>`}</button>`;
    };
    const indices = q.indices ? q.indices.slice(0, fini ? 3 : partie.montres).map((t) => `<p class="indice bulle">${esc(t)}</p>`).join("") : partie.montres > 1 && !fini ? `<p class="indice">${esc(q.indice)}</p>` : "";
    const reste = !fini && !q.vrai && possible() > 1 && (q.indices ? partie.montres < 3 : q.indice && partie.montres < 2);
    const corps = q.sorte === "nombre"
      ? `<div class="curseur"><output>${q.valeur} ${esc(q.unite)}</output><input type="range" min="${q.min}" max="${q.max}" value="${q.valeur}" aria-label="Votre réponse" ${fini ? "disabled" : ""}><div class="bornes"><span>${q.min}</span><span>${q.max}</span></div>${fini ? "" : `<button class="gros" data-valider>C'est ma réponse</button>`}</div>`
      : `<div class="choix ${q.images ? "images" : q.vrai ? "paire" : ""}">${q.choix.map(bouton).join("")}</div>`;
    const mots = [["Oups!", "Pas cette fois!"], ["Vous y êtes!", "Trouvé!"], ["Bien joué!", "Bien vu!"], ["Bravo!", "Du premier coup!", "Exact!"]];
    o.main.innerHTML = `<section class="quiz"><h1 class="cache">Le quiz de la famille</h1>
      <div class="avancement"><span>Question ${n + 1} de ${LONGUEUR}</span>${deux ? `<span class="joueurs">${points.map((p, i) => `<b class="${i === tour() ? "actif" : ""}">Joueur ${i + 1} : ${p}</b>`).join("")}</span>` : `<span>${points[0]} ${points[0] > 1 ? "points" : "point"}</span>`}</div>
      <div class="barre"><i style="width:${((n + (fini ? 1 : 0)) / LONGUEUR) * 100}%"></i></div>
      <p class="genre">${esc(q.genre)}</p>${q.titre ? `<h2>${esc(q.titre)}</h2>` : ""}${q.question ? `<p class="question">${esc(q.question)}</p>` : ""}
      ${q.sorte === "ordre" && !fini ? `<p class="pale">Touchez les cases une par une, dans l'ordre.</p>` : ""}
      ${indices}${corps}
      ${reste ? `<button class="aide-quiz" data-indice>${q.indices ? "Un autre indice" : "Un indice"} (1 point de moins)</button>` : ""}
      <div aria-live="polite">${fini ? `<div class="verdict">${etoiles(partie.gagne)}<b>${unDe(mots[partie.gagne])}</b>${q.sorte === "nombre" || (!partie.gagne && q.sorte === "choix" && !q.images) ? `<p><strong>Réponse : ${esc(q.sorte === "nombre" ? `${q.bon} ${q.unite}`.trim() : q.dit ? q.dit(q.bon) : q.bon)}</strong></p>` : ""}${q.mot ? `<p>${esc(q.mot)}</p>` : ""}${q.suite ? `<a class="de" href="#p-${q.suite}">${o.medaillon(q.suite)}<span><b>${esc(o.nomCourt(q.suite))}</b>${esc(o.parente(q.suite))}</span></a>` : ""}<button class="gros" data-suivante>${n + 1 < LONGUEUR ? "Question suivante" : "Voir le résultat"}</button></div>` : partie.perdus && essais.length ? `<p class="relance">Pas tout à fait. Essayez encore!</p>` : ""}</div></section>`;
    if (fini) o.main.querySelector(".verdict").scrollIntoView({ block: "nearest", behavior: calme() ? "instant" : "smooth" });
  }
  function terminer(gagne) {
    partie.fini = true; partie.gagne = gagne; partie.points[tour()] += gagne;
    dessiner();
    if (gagne === 3) confettis();
  }
  function repondre(c) {
    const q = partie.questions[partie.n];
    if (q.sorte === "ordre") {
      if (c !== q.etapes[q.mis.length]) {
        partie.perdus++;
        if (possible() === 0) { q.mis = q.etapes.slice(); return terminer(0); }
        dessiner();
        return o.main.querySelector(`[data-choix="${q.choix.indexOf(c)}"]`).classList.add("rate");
      }
      q.mis.push(c);
      return q.mis.length === q.etapes.length ? terminer(possible()) : dessiner();
    }
    if (c === q.bon) return terminer(q.vrai ? 3 : possible());
    partie.essais.push(c); partie.perdus++;
    // Au « vrai ou faux », il ne reste qu'une réponse : pas de deuxième essai.
    if (q.vrai || possible() === 0) return terminer(0);
    dessiner();
  }
  function bilan() {
    const p = partie.points, total = LONGUEUR * 3;
    let texte, titre;
    if (p.length > 1) {
      titre = p[0] === p[1] ? "Égalité!" : `Joueur ${p[0] > p[1] ? 1 : 2} gagne!`;
      texte = `Joueur 1 : ${p[0]} ${p[0] > 1 ? "points" : "point"}. Joueur 2 : ${p[1]} ${p[1] > 1 ? "points" : "point"}.`;
    } else {
      titre = `${p[0]} sur ${total}`;
      texte = p[0] >= total - 3 ? "Incroyable! Vous pourriez raconter l'histoire de la famille." : p[0] >= total * 0.6 ? "Beau flair! Vous savez faire parler les dates." : "Bon début! Chaque partie apporte de nouvelles questions.";
      try { const r = Math.max(+localStorage.getItem("record-quiz-2") || 0, p[0]); localStorage.setItem("record-quiz-2", r); texte += ` Votre record : ${r}.`; } catch { /* stockage refusé */ }
    }
    o.main.innerHTML = `<section class="quiz bilan"><h1>${titre}</h1><p>${texte}</p><button class="gros" data-jouer="${p.length}">Rejouer</button><button class="gros second" data-jouer="${p.length > 1 ? 1 : 2}">${p.length > 1 ? "Jouer seul" : "Jouer à deux"}</button><a class="bouton" href="#histoires">Lire des histoires</a></section>`;
    if (p.length > 1 || p[0] >= total * 0.6) confettis();
    partie = null;
  }
  o.main.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.jouer) { nouvelle(+d.jouer); dessiner(); scrollTo(0, 0); }
    else if (d.choix !== undefined) repondre(partie.questions[partie.n].choix[d.choix]);
    else if ("indice" in d) { partie.montres++; partie.perdus++; dessiner(); }
    else if ("valider" in d) {
      const q = partie.questions[partie.n], ecart = Math.abs(q.valeur - q.bon), rang = q.ecarts.findIndex((x) => ecart <= x);
      terminer(rang < 0 ? 0 : Math.max(0, Math.min(3 - rang, 3 - partie.perdus)));
    }
    else if ("suivante" in d) { Object.assign(partie, { n: partie.n + 1, perdus: 0, essais: [], fini: false, gagne: 0, montres: 1 }); dessiner(); scrollTo(0, 0); }
  };
  o.main.oninput = (e) => {
    const q = partie?.questions[partie.n];
    if (q?.sorte !== "nombre" || e.target.type !== "range") return;
    q.valeur = +e.target.value;
    o.main.querySelector(".curseur output").textContent = `${q.valeur} ${q.unite}`;
  };
  dessiner();
  return () => { o.main.onclick = o.main.oninput = null; };
}
