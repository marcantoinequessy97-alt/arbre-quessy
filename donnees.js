// Données de l'arbre. Une fiche par personne :
//   n nom · c famille (couleur) · y [naissance, décès] · b naissance · m mariage · d décès · j métier
//   par [père, mère] · t étiquettes · f anecdotes · s sources · cert "probable" ou "hypothese" (lien avec l'enfant)
const NO = "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?genealogie=";
const GN = "https://en.geneanet.org/fonds/individus/?go=1&nom=";
const no = (q) => [["Nos Origines", NO + q]];
const gn = (q) => [["Geneanet", GN + q]];
const NARCISSE = "&place__0__=St-Narcisse&size=50";
const SHAWINIGAN = "&place__0__=Shawinigan-Sud&size=50";

export const RACINE = "marc";
export const DEPART = "marc";

export const FAMILLES = {
  q: ["Quessy", "#2563c9"],
  s: ["St-Arnaud", "#b8410c"],
  a: ["Adam", "#0f766e"],
  j: ["Jean", "#92600a"],
  b: ["Beaumier", "#7440d6"],
  p: ["Pilotte", "#b8185a"],
  l: ["Lamothe", "#3f7d20"],
};

export const P = {
  marc: { c: "q", n: "Marc-Antoine Quessy", b: "1er avril 1997", par: ["robertl", "nathalie"], t: ["13e génération"], f: [
    "La 13e génération des Quessy en Amérique, depuis Roger, marié en Acadie en 1668.",
    "Le nom Quessy lui vient de sa mère, Nathalie. Son père est Robert Lamothe."] },
  nathalie: { c: "q", n: "Nathalie Quessy", par: ["robert", "nicole"], t: ["12e génération"], f: [
    "C'est elle qui a passé le nom Quessy à Marc-Antoine, au bout d'une lignée qui commence en Acadie en 1668.",
    "Elle est la petite-fille de Benoit et Catherine, et l'arrière-petite-fille de Walter, le patriarche aux 19 enfants de Saint-Narcisse."] },

  // --- Côté paternel. Seuls Robert et les défunts paraissent, au choix de la famille.
  robertl: { c: "l", n: "Robert Lamothe", par: ["yvan", "desneiges"], f: [
    "Père de Marc-Antoine. Il est un des enfants d'Yvan Lamothe et de Desneiges Martin.",
    "Son lien avec ses parents vient de l'avis de décès de son frère Gilles et du témoignage de Marc-Antoine. Aucun acte n'a encore été consulté.",
    "Le nom s'écrit Lamothe dans l'avis de décès. On trouve aussi Lamotte."] },
  yvan: { c: "l", n: "Yvan Lamothe", d: "avant juin 2023", f: [
    "Avec Desneiges Martin, il a eu au moins deux fils : Robert et Gilles.",
    "Gilles Lamothe (1953-2023) demeurait à Shawinigan. Il est mort le 18 juin 2023, à 70 ans.",
    "Source : avis de décès de Gilles Lamothe, Coopérative funéraire de la Mauricie, 2023. Il nomme Yvan parmi les défunts.",
    "Ses dates et ses parents restent à trouver. L'acte de mariage serait la meilleure piste."] },
  desneiges: { c: "l", n: "Desneiges Martin", d: "avant juin 2023", f: [
    "Elle est nommée « Desneiges Martin Lamothe » dans l'avis de décès de son fils Gilles, en 2023, parmi les défunts.",
    "Source : avis de décès de Gilles Lamothe, Coopérative funéraire de la Mauricie, 2023.",
    "Ses dates et ses parents restent à trouver."] },

  // --- Grands-parents
  robert: { c: "q", n: "Robert Quessy", par: ["benoit", "catherine"], m: "1965, Shawinigan-Sud", t: ["Un de 8 enfants", "Marié en 1965"], f: [
    "Il a grandi dans une maison pleine : il est un des huit enfants de Benoit et Catherine, avec Lorraine, André, Gilles, Claude, Pierre, Réjean et Huguette.",
    "Il épouse Nicole Jean en 1965 à Shawinigan-Sud, en pleine Révolution tranquille.",
    "Sa sœur Lorraine, dans son avis de décès en 2023, le nomme « Robert (Nicole Jean) » : c'est ce petit détail qui a permis de rattacher la famille à toute la lignée."],
    s: [["Avis de décès de Lorraine Quessy", "https://necrologie.cn2i.ca/lorraine-quessy/avis-de-deces/le-nouvelliste/100021514"]] },
  nicole: { c: "j", n: "Nicole Jean", par: ["fernand", "jeannedarc"], m: "1965, Shawinigan-Sud", t: ["Mariée en 1965", "2 frères"], f: [
    "Née Jean, elle a pris le nom Quessy en épousant Robert en 1965, à Shawinigan-Sud.",
    "Ses parents, Fernand Jean et Jeanne d'Arc Beaumier, se sont mariés en 1940 à Shawinigan-Sud.",
    "Elle a deux frères, Denis et Robert Jean. Petit clin d'œil : son frère et son mari portent le même prénom, Robert."],
    s: [["Index Mes Aïeux", "https://www.mesaieux.com/genealogie/nicole_jean"]] },

  // --- Arrière-grands-parents
  benoit: { c: "q", n: "Benoit Quessy", y: [1917, 1993], par: ["walter", "annette"], b: "15 mai 1917, Saint-Narcisse", m: "31 décembre 1940, Saint-Narcisse", d: "6 octobre 1993, Shawinigan-Sud", j: "Journalier", t: ["L'aîné de 19"], f: [
    "C'est l'aîné de Walter et Annette : il naît dix mois après leur mariage, le premier d'une famille qui finira par compter 19 enfants.",
    "Il se marie le 31 décembre 1940, la veille du jour de l'An, en pleine Deuxième Guerre mondiale.",
    "Il porte probablement le prénom de son oncle Benoit St-Arnaud, le frère de sa mère.",
    "Catherine et lui sont nés à Saint-Narcisse et sont partis la même année, en 1993, à un peu plus de trois mois d'écart."],
    s: no("Quessy_Benoit&pid=1141959") },
  catherine: { c: "a", n: "Catherine Adam", y: [1919, 1993], par: ["alfred", "alice"], b: "8 avril 1919, Saint-Narcisse", m: "31 décembre 1940, Saint-Narcisse", d: "26 juin 1993, Shawinigan-Sud", j: "Institutrice", t: ["8 enfants"], f: [
    "Elle était maîtresse d'école, probablement dans une petite école de rang, à une époque où les institutrices devaient souvent quitter l'enseignement en se mariant.",
    "Elle a élevé huit enfants, dont Robert.",
    "Elle est décédée en juin 1993, et Benoit l'a suivie en octobre de la même année."],
    s: no("Adam_Catherine&pid=1141960") },
  fernand: { c: "j", n: "Fernand Jean", par: ["achillej", "pamela"], b: "probablement 1922, Shawinigan", m: "1940, Shawinigan-Sud", t: ["Marié en 1940"], f: [
    "Il épouse Jeanne d'Arc Beaumier en 1940 à Shawinigan-Sud, la même année que Benoit Quessy et Catherine Adam se mariaient à Saint-Narcisse. Vingt-cinq ans plus tard, leurs enfants Nicole et Robert s'épousaient à leur tour.",
    "Ses parents sont Achille Jean et Pamela Pilotte, mariés en 1907 à Saint-Hilarion, dans Charlevoix. Il a deux sœurs, Gabrielle et Laurette, et un frère, Maurice.",
    "Avec Jeanne d'Arc, il a eu au moins trois enfants : Nicole, Denis et Robert. Un Armand-Robert Jean est baptisé à Shawinigan-Sud en 1946 et un Denis Jean en 1949, mais rien ne confirme que ce sont eux.",
    "Un Jean-Marie-Fernand Jean est baptisé à Shawinigan en 1922. C'est probablement lui, mais ce n'est pas confirmé.",
    "Un Fernand Jean se remarie avec Florence Montpetit à Shawinigan-Sud en 1968, un an après le décès d'une Jeanne d'Arc Beaumier. Ça concorde, mais il faudrait l'acte pour en être certain."],
    s: [["Index Mes Aïeux", "https://www.mesaieux.com/genealogie/fernand_jean"]] },
  jeannedarc: { c: "b", n: "Jeanne d'Arc Beaumier", par: ["tancrede", "almadrolet"], b: "probablement 1921, Shawinigan-Sud", m: "1940, Shawinigan-Sud", d: "probablement 1967, Shawinigan-Sud", t: ["Mariée en 1940"], f: [
    "Son prénom, très populaire chez les filles nées autour de 1920, rend hommage à Jeanne d'Arc, canonisée en 1920.",
    "Une « Alma-Jeanne-d'Arc » Beaumier est baptisée à Shawinigan-Sud en 1921, et une Jeanne d'Arc Beaumier y est inhumée en 1967. C'est probablement elle : elle aurait vu sa fille Nicole se marier en 1965, deux ans avant son décès.",
    "Les Beaumier sont nombreux en Mauricie, surtout à Bécancour, au Cap-de-la-Madeleine et à Shawinigan."],
    s: [["Index Mes Aïeux", "https://www.mesaieux.com/genealogie/jeanne-d-arc_beaumier"]] },

  // --- Arrière-arrière-grands-parents
  walter: { c: "q", n: "Walter Quessy", y: [1896, 1957], par: ["po", "ev"], b: "4 février 1896, Waterbury, Connecticut", m: "4 juillet 1916, Saint-Narcisse", d: "25 avril 1957, Saint-Narcisse", j: "Cultivateur", t: ["Né aux États-Unis", "19 enfants"], f: [
    "Il est né aux États-Unis! Ses parents étaient probablement partis travailler dans les manufactures de Waterbury, la capitale du laiton, comme des milliers de familles de la Mauricie à l'époque. Ils sont revenus à Saint-Narcisse peu après.",
    "Son prénom anglais, Walter, est un souvenir de cette vie américaine.",
    "Il perd sa mère, Eugénie-Virginie Bergeron, à seulement trois ans. Son père, Pierre-Onésime, se remarie deux fois.",
    "Avec Annette, il a eu 19 enfants. Son fils Julien, mort en 2022, était le 19e.",
    "Il est la 9e génération des Quessy en Amérique. En 1996, pour le centenaire de sa naissance, la famille lui a consacré un livre."],
    s: [...no("Quessy_Walter&pid=1137831"), ["Avis de décès de Julien Quessy", "https://www.domainefuneraire.com/avis-de-deces/M-Julien-QUESSY-329924"], ["Livre de famille (1996)", "https://www.familysearch.org/library/books/records/item/428610-walter-quessy-9ieme-generation-des-quessy-d-amerique-ses-ancetres-ses-descendents-tes-1896-1996-a-l-occasion-du-centenaire-de-la-naissance-de-walter"]] },
  annette: { c: "s", n: "Annette St-Arnaud", y: [1897, 1960], par: ["ferdinand", "amanda"], b: "24 janvier 1897, Saint-Narcisse", m: "4 juillet 1916, Saint-Narcisse", d: "14 décembre 1960, Cap-de-la-Madeleine", t: ["Mariée à 19 ans", "2 filles religieuses"], f: [
    "Elle se marie à 19 ans et met au monde 19 enfants sur une vingtaine d'années. Certains, comme le petit Lucien-Ferdinand en 1918, n'ont vécu que quelques jours.",
    "Deux de ses filles, Aurore et Irène, sont devenues religieuses chez les Dominicaines de la Trinité.",
    "Son père Ferdinand était défricheur : il a ouvert des terres à la hache à Saint-Narcisse. Il avait 15 ans de plus que sa mère, Amanda Bonenfant, qu'il a épousée en secondes noces en 1895."],
    s: [...no("St-Arnaud_Annette&pid=1137832"), ["Avis de décès d'Éva Quessy", "https://www.domainefuneraire.com/avis-de-deces/Mme-%C3%89va-QUESSY-289863"]] },
  alfred: { c: "a", n: "Alfred Adam", y: [1892, 1974], par: ["josephadam", "veillette"], b: "9 mars 1892, Saint-Narcisse", m: "9 juin 1918, Saint-Narcisse", d: "6 août 1974, Saint-Narcisse", t: ["Dit Freddy"], f: [
    "Tout le monde l'appelait Freddy.",
    "Il épouse Alice Ayotte en juin 1918, quelques mois avant la fin de la Première Guerre mondiale. Catherine naît dix mois plus tard, en avril 1919 : l'aînée d'une famille de dix enfants.",
    "Il passe toute sa vie à Saint-Narcisse, où il meurt à 82 ans.",
    "Les dates viennent d'arbres familiaux en ligne (Geneanet) qui concordent avec la fiche de Catherine dans Nos Origines."],
    s: [...gn("ADAM&prenom=Alfred" + NARCISSE), ["Nos Origines (fiche de Catherine)", NO + "Adam_Catherine&pid=1141960"]] },
  alice: { c: "a", n: "Alice Ayotte", y: [1896, 1965], par: ["josephayotte", "annafrigon"], b: "21 septembre 1896, Saint-Narcisse (un autre arbre dit 1887)", m: "9 juin 1918, Saint-Narcisse", d: "22 avril 1965, Saint-Narcisse", t: ["10 enfants"], f: [
    "Confirmé : le « Ayorre » de l'index était bien une erreur pour Ayotte. Les arbres en ligne donnent le même mariage avec Alfred « Freddy » Adam en 1918.",
    "Elle a eu dix enfants, dont Catherine, l'aînée.",
    "Drôle d'histoire de famille : deux de ses sœurs, Annette puis Delvina, ont épousé un même Ernest Adam. Après la mort d'Annette en 1924, Ernest s'est remarié avec sa sœur en 1927. Ernest était probablement un parent d'Alfred.",
    "Ses parents : Joseph Ayotte et Anna Frigon, selon un arbre en ligne."],
    s: [...gn("AYOTTE" + NARCISSE), ["Nos Origines (fiche de Catherine)", NO + "Adam_Catherine&pid=1141960"]] },
  achillej: { c: "j", n: "Achille Jean", y: [1886, 1960], par: ["ernest", "mvperron"], b: "6 juin 1886, Les Éboulements", m: "1er octobre 1907, Saint-Hilarion", d: "28 mai 1960, Shawinigan-Sud", t: ["Venu de Charlevoix", "3 mariages"], f: [
    "Veuf de Pamela en 1946, il se remarie avec Césarie Godbout en 1947, puis avec Fabiola Proteau en 1952.",
    "Il se marie en 1907 à Saint-Hilarion, dans les montagnes de Charlevoix, à plus de 250 km de Shawinigan.",
    "Comme bien des familles de Charlevoix à l'époque, il est probablement descendu vers Shawinigan, alors en plein boom avec ses barrages et ses usines, pour y trouver du travail.",
    "Avec Pamela, il a eu au moins quatre enfants : Fernand, Maurice, Gabrielle et Laurette.",
    "Il est inhumé à Shawinigan-Sud en 1960, assez longtemps pour connaître sa petite-fille Nicole."],
    s: [["Index Mes Aïeux", "https://www.mesaieux.com/genealogie/achille_jean"], ["Avis de décès de Gabrielle Jean", "https://www.cooperativefunerairemauricie.com/avis-de-deces/defunt/gabrielle-jean/1678"]] },
  pamela: { c: "p", n: "Pamela Pilotte", y: [1887, 1946], par: ["louispilote", "monique"], b: "16 décembre 1887, Saint-Hilarion", m: "1er octobre 1907, Saint-Hilarion", d: "11 novembre 1946, Almaville (Shawinigan-Sud)", t: ["Charlevoisienne"], f: [
    "Elle se marie à 19 ans, et Achille en a 21.",
    "Son nom s'écrit aussi Pilote, la forme qu'on trouve dans l'acte de mariage de 1907.",
    "Elle a quitté Charlevoix avec Achille pour s'installer en Mauricie, où ses enfants ont grandi.",
    "Sa fille Gabrielle a vécu jusqu'à 90 ans et ses funérailles ont eu lieu en 2015 à l'église Sainte-Jeanne-d'Arc de Shawinigan-Sud."],
    s: [["Avis de décès de Gabrielle Jean", "https://www.cooperativefunerairemauricie.com/avis-de-deces/defunt/gabrielle-jean/1678"]] },
  tancrede: { c: "b", cert: "hypothese", n: "Tancrède Beaumier", y: [1894, 1983], par: ["henri", "azilda"], b: "2 avril 1894, Notre-Dame-du-Mont-Carmel", m: "2 mai 1916, Shawinigan-Sud", d: "26 octobre 1983, Shawinigan-Sud", j: "Cultivateur", t: ["9 enfants"], f: [
    "Pourquoi lui? Jeanne d'Arc a été baptisée « Alma-Jeanne-d'Arc » à Shawinigan-Sud en 1921. Or Tancrède avait épousé Marie-Alma Drolet en 1916 et ils ont eu neuf enfants à Shawinigan-Sud, dont Léontine en 1918 et Germain en 1923. Le prénom Alma, comme celui de la mère, et les dates concordent.",
    "C'est une hypothèse solide, mais pas une preuve : il faudrait le baptême de 1921 ou le mariage de 1940 pour le confirmer.",
    "Il a vécu jusqu'à 89 ans."],
    s: gn("BEAUMIER&prenom=Tancrede&size=50") },
  almadrolet: { c: "b", cert: "hypothese", n: "Marie-Alma Drolet", y: [1892, 1964], par: ["arthurd", "mbedard"], b: "14 septembre 1892, Notre-Dame-du-Mont-Carmel", m: "2 mai 1916, Shawinigan-Sud", d: "25 avril 1964, Trois-Rivières", f: [
    "Son prénom, Alma, se retrouve dans celui de sa fille probable : Alma-Jeanne-d'Arc.",
    "Les Drolet et les Beaumier se sont souvent mariés entre eux à Shawinigan-Sud : sa belle-sœur Élia Beaumier a épousé un Lucien Drolet en 1923."],
    s: gn("BEAUMIER" + SHAWINIGAN) },

  // --- Cinquième génération avant Marc-Antoine
  po: { c: "q", n: "Pierre-Onésime Quessy", y: [1870, 1939], par: ["gedeon", "mathilde"], b: "29 avril 1870, Saint-Narcisse", m: "20 juin 1893, Saint-Narcisse", d: "5 août 1939, Saint-Narcisse", j: "Cultivateur", t: ["3 mariages"], f: [
    "Il s'est marié trois fois : avec Eugénie-Virginie Bergeron en 1893, avec Éléonore Cossette en 1901, puis avec Anna Cilse en 1907.",
    "Vers 1896, il est aux États-Unis, à Waterbury au Connecticut, puisque c'est là que naît son fils Walter. Il revient ensuite cultiver la terre à Saint-Narcisse.",
    "Son père, Gédéon Quessy dit Leblond, explique pourquoi on voit parfois le nom « Quessy-Leblond » dans les registres de la famille."],
    s: no("Quessy_Pierre-Onesime&pid=1142348") },
  ev: { c: "q", n: "Eugénie-Virginie Bergeron", y: [1875, 1899], par: ["jbergeron", "mdessureault"], b: "7 octobre 1875, Saint-Narcisse", m: "20 juin 1893, Saint-Narcisse", d: "1er juillet 1899, Saint-Narcisse", t: ["Partie à 23 ans"], f: [
    "Elle se marie à 17 ans et meurt à seulement 23 ans, en laissant le petit Walter, qui a alors trois ans.",
    "Ses parents sont Joseph Bergeron et Marie Dessureault, deux vieilles familles de la région de Batiscan."],
    s: no("Bergeron_Eugenie-Virginie&pid=1142349") },
  ferdinand: { c: "s", n: "Ferdinand St-Arnaud", y: [1855, 1935], par: ["jbsa", "emassicotte"], b: "8 avril 1855, Sainte-Geneviève-de-Batiscan", m: "1er juillet 1895, Saint-Narcisse", d: "18 décembre 1935, Saint-Narcisse", j: "Défricheur et cultivateur", t: ["2 mariages"], f: [
    "Défricheur : il a littéralement ouvert sa terre à la hache, dans les forêts autour de Saint-Narcisse.",
    "Veuf de Marie-Arline Massicotte, il se remarie à 40 ans avec Amanda Bonenfant, qui en a 25. Ils ont neuf enfants, dont Annette.",
    "Ses parents sont Jean-Baptiste St-Arnaud et Émilie Massicotte."],
    s: no("St-Arnaud_Ferdinand&pid=1134977") },
  amanda: { c: "s", n: "Amanda Bonenfant", y: [1870, 1927], par: ["adrien", "prudence"], b: "28 mai 1870, Saint-Narcisse", m: "1er juillet 1895, Saint-Narcisse", d: "22 octobre 1927, Saint-Narcisse", t: ["9 enfants"], f: [
    "Elle épouse un veuf de quinze ans son aîné, le jour même de la fête du Dominion, le 1er juillet 1895.",
    "Elle a donné à Annette un frère nommé Benoit, qui a probablement inspiré le prénom de son petit-fils Benoit Quessy.",
    "Ses parents sont probablement Adrien Bonenfant et Prudence Cossette."],
    s: no("Bonenfant_Amanda&pid=1134976") },
  josephadam: { c: "a", cert: "probable", n: "Joseph Adam", y: [1851, 1919], par: ["josephadam2", "mrousseau"], b: "14 septembre 1851, Sainte-Geneviève-de-Batiscan", m: "4 novembre 1879, Saint-Narcisse", d: "2 décembre 1919, Saint-Narcisse", f: [
    "Selon les arbres en ligne, il épouse Caroline Veillette à Saint-Narcisse en 1879.",
    "Il meurt en décembre 1919, quelques mois après la naissance de sa petite-fille Catherine."],
    s: gn("ADAM&prenom=Joseph" + NARCISSE) },
  veillette: { c: "a", cert: "probable", n: "Caroline Veillette", y: [1852, 1920], b: "22 août 1852, Saint-Stanislas", m: "4 novembre 1879, Saint-Narcisse", d: "27 mars 1920, Saint-Narcisse", f: [
    "Ses dates viennent d'un seul arbre en ligne. Son père y est Pierre-Adrien Veillette (1814-1900).",
    "Encore des Veillette! La famille revient aussi chez les Bonenfant et les St-Arnaud : tout le monde est un peu cousin à Batiscan."],
    s: gn("ADAM&prenom=Joseph" + NARCISSE) },
  josephayotte: { c: "a", cert: "probable", n: "Joseph Ayotte", y: [1849, 1927], par: ["ptayotte", "hstarnaud"], m: "8 février 1876, Saint-Prosper", f: [
    "Père d'au moins trois filles mariées à des Adam : Alice, Annette et Delvina.",
    "Les Ayotte de Saint-Narcisse descendent probablement des mêmes Ayotte de Batiscan qu'on retrouve dans la lignée St-Arnaud."],
    s: gn("AYOTTE" + NARCISSE) },
  annafrigon: { c: "a", cert: "probable", n: "Anna Frigon", y: [1855, 1920], par: ["fxfrigon", "mgagnon"], b: "26 février 1855, Saint-Prosper", m: "8 février 1876, Saint-Prosper", d: "8 mai 1920, Saint-Narcisse", f: [
    "Selon un arbre en ligne, elle est la mère d'Alice, d'Annette et de Delvina Ayotte."],
    s: gn("AYOTTE" + NARCISSE) },
  ernest: { c: "j", n: "Ernest Jean", y: [1863, 1955], par: ["boniface", "erochefort"], b: "16 octobre 1863, Les Éboulements", m: "21 janvier 1884, Les Éboulements", d: "14 janvier 1955, Shawinigan", t: ["10 enfants"], f: [
    "Il se marie à 20 ans avec Marie-Virginie Perron, qui en a 27 : sept ans de plus que lui, ce qui était rare à l'époque.",
    "Ils ont eu dix enfants, dont Luce et Clovis, nés le même jour en 1895 : probablement des jumeaux.",
    "Toute la famille finit par quitter Charlevoix pour Shawinigan, où Ernest meurt à 91 ans."],
    s: no("Jean_Ernest&pid=876239") },
  mvperron: { c: "j", n: "Marie-Virginie Perron", y: [1856, 1938], par: ["casimir", "claveau"], b: "1er août 1856, Les Éboulements", m: "21 janvier 1884, Les Éboulements", d: "5 mars 1938, Shawinigan", f: [
    "Née aux Éboulements, face au fleuve et à l'Isle-aux-Coudres, elle finit ses jours à Shawinigan.",
    "Ses parents sont probablement Casimir Perron et Prudentienne Claveau."],
    s: no("Jean_Ernest&pid=876239") },
  louispilote: { c: "p", n: "Louis Pilote", y: [1856, 1936], par: ["barnabe2", "phebee"], b: "9 février 1856, Sainte-Agnès", m: "16 septembre 1879, Saint-Hilarion", d: "13 juin 1936, Saint-Hilarion", t: ["Saint-Hilarion"], f: [
    "Nos Origines compte parmi ses enfants « Pomela », née le 16 décembre 1887 et mariée à Achille Jean.",
    "Il vivait à Saint-Hilarion, un village agricole perché dans l'arrière-pays de Charlevoix."],
    s: no("Pilote_Pomela&pid=2161789") },
  monique: { c: "p", n: "Monique Coulombe", b: "10 septembre 1857, Les Éboulements", m: "16 septembre 1879, Saint-Hilarion", par: ["norbert", "lbouchard"], f: [
    "Nos Origines compte Pamela (« Pomela ») parmi ses enfants."],
    s: no("Coulombe_Monique&pid=975410") },
  henri: { c: "b", n: "Henri Beaumier", y: [1856, 1929], par: ["isaie", "sloranger"], b: "7 novembre 1856, Cap-de-la-Madeleine", m: "26 juin 1883, Notre-Dame-du-Mont-Carmel", d: "3 octobre 1929, Notre-Dame-du-Mont-Carmel", f: [
    "Appelé aussi François-Xavier Henri Beaumier. Plusieurs de ses enfants se marient à Shawinigan-Sud entre 1916 et 1923."],
    s: gn("BEAUMIER" + SHAWINIGAN) },
  azilda: { c: "b", n: "Azilda Lambert", y: [1862, 1952], par: ["honore", "svezina"], b: "8 juin 1862, Notre-Dame-du-Mont-Carmel", m: "26 juin 1883, Notre-Dame-du-Mont-Carmel", d: "12 juin 1952", f: [
    "Son prénom varie selon les arbres : Azilda, Exilda ou Marie-Florentine."],
    s: gn("BEAUMIER" + SHAWINIGAN) },

  // --- Lignée Quessy
  gedeon: { c: "q", n: "Gédéon Quessy dit Leblond", y: [1840, 1901], par: ["lubin", "victoire"], b: "16 octobre 1840, Sainte-Geneviève-de-Batiscan", m: "21 septembre 1863, Saint-Narcisse", d: "24 janvier 1901, Saint-Narcisse", t: ["Dit Leblond"], f: [
    "C'est lui qui porte le surnom « dit Leblond », qu'on retrouve encore chez Walter, inscrit « Quessy-Leblond » dans certains registres.",
    "Il épouse Mathilde Trépanier, de huit ans son aînée, née à Saint-Stanislas en 1832.",
    "Il fait partie des familles qui ont quitté les vieilles terres de Batiscan pour s'établir à Saint-Narcisse."],
    s: no("Quessy_Gedeon&pid=1142710") },
  mathilde: { c: "q", n: "Mathilde Trépanier", y: [1832, 1910], b: "21 mai 1832, Saint-Stanislas", m: "21 septembre 1863, Saint-Narcisse", d: "29 novembre 1910, Saint-Narcisse", f: [
    "Probablement fille de Casimir Trépanier et de Marguerite Arsenault, un nom acadien."],
    s: no("Quessy_Gedeon&pid=1142710") },
  lubin: { c: "q", n: "Lubin Quessy", y: [1806, 1883], par: ["joachim", "therese"], b: "13 mars 1806, Sainte-Geneviève-de-Batiscan", m: "7 janvier 1840, Batiscan", d: "11 octobre 1883, Saint-Narcisse", f: [
    "Les registres l'appellent aussi Sabin.",
    "Il se marie à 33 ans avec Victoire Marchildon, qui en a 24. Elle vivra jusqu'à 90 ans, en 1906."],
    s: no("Quessy_Lubin&pid=678216") },
  victoire: { c: "q", n: "Victoire Marchildon", y: [1815, 1906], m: "7 janvier 1840, Batiscan", f: [
    "Elle a vécu presque 91 ans, de 1815 à 1906 : elle a connu le Bas-Canada, la Confédération et le début du 20e siècle."],
    s: no("Quessy_Lubin&pid=678216") },
  joachim: { c: "q", n: "Joachim Quessy", y: [1770, 1844], par: ["josephq", "theotiste"], b: "29 novembre 1770, Batiscan", m: "25 novembre 1793, Batiscan", d: "22 décembre 1844, Sainte-Geneviève-de-Batiscan", f: [
    "Premier de la lignée à naître au Québec, quinze ans après la déportation des Acadiens.",
    "Il épouse Thérèse Godin, fille de Félix Godin et de Marie-Rose Roy."],
    s: no("Quessy_Joachim&pid=676382") },
  therese: { c: "q", n: "Thérèse Godin", y: [1775, 1859], m: "25 novembre 1793, Batiscan", f: [
    "Probablement fille de Félix Godin et de Marie-Rose Roy, une autre famille d'origine acadienne."],
    s: no("Quessy_Joachim&pid=676382") },
  josephq: { c: "q", n: "Joseph Quessy", y: [1737, 1822], par: ["jean3", "mbourgeois"], b: "1737, Beaubassin (Acadie)", m: "24 novembre 1766, Champlain", d: "19 janvier 1822, Batiscan", t: ["Né en Acadie"], f: [
    "Né en Acadie, il a environ 18 ans lors du Grand Dérangement de 1755.",
    "Réfugié au Québec, il épouse à Champlain Théotiste Bourg, elle aussi acadienne.",
    "Son frère Jean dit Bisin s'installe à Québec ; Joseph, lui, fait souche à Batiscan."],
    s: no("Quessy_Joseph&pid=883313") },
  theotiste: { c: "q", n: "Théotiste Bourg", y: [1746, 1835], b: "vers 1746, Acadie", m: "24 novembre 1766, Champlain", d: "20 janvier 1835, Sainte-Geneviève-de-Batiscan", t: ["Née en Acadie"], f: [
    "Acadienne, fille probable de Joseph Bourg et de Madeleine Blanchard. Elle a environ 9 ans lors de la déportation.",
    "Elle meurt à 89 ans, le lendemain de l'anniversaire de décès de son mari."],
    s: no("Quessy_Joseph&pid=883313") },
  jean3: { c: "q", n: "Jean Quessy (Caissie)", y: [1703, 1789], par: ["jean2", "abourgeois"], b: "vers 1703, Acadie", m: "4 octobre 1728, Port-Royal", d: "1er juillet 1789, Batiscan", t: ["Déporté d'Acadie"], f: [
    "Né en Acadie vers 1703, la déportation le chasse avec sa famille et il finit ses jours à Batiscan à 86 ans.",
    "Il épouse Marguerite Bourgeois en 1728, puis en secondes noces Marie-Anne Richard à Beaubassin en 1748."],
    s: no("Caissie_Jean&pid=87549") },
  jean2: { c: "q", n: "Jean Quessy (Caissie)", y: [1676, 1748], ya: "avant ", par: ["roger", "mfpoirier"], b: "1676", m: "1695, Port-Royal", d: "avant 1748", j: "Charpentier et menuisier", f: [
    "Charpentier et menuisier à Port-Royal, en Acadie.",
    "Fils de l'Irlandais Roger. Il meurt avant 1748."],
    s: no("Caissie_Jean&pid=87544") },
  roger: { c: "q", n: "Roger Quessy (Kessy)", b: "vers 1648, Irlande", m: "1668, Port-Royal", t: ["Irlandais", "Le fondateur"], f: [
    "Le premier Quessy en Amérique. En 1685, il est inscrit comme « Roger Kessy, de nationalité irlandaise ».",
    "Il arrive probablement en Acadie par la Nouvelle-Angleterre, pendant l'occupation anglaise de 1654 à 1670.",
    "Il épouse Marie-Françoise Poirier à Port-Royal en 1668, puis s'établit à Beaubassin."],
    s: no("Cassie_Roger&pid=18609") },
  jbergeron: { c: "q", n: "Joseph Bergeron", y: [1832, 1905], par: ["thomasb", "mlacroix"], b: "23 août 1832, Batiscan", m: "1868, Sainte-Geneviève-de-Batiscan", d: "26 juillet 1905", f: ["Veuf de Rose-de-Lima Rouillard, il épouse Marie Dessureault en 1868. Les arbres en ligne hésitent entre janvier et juillet."], s: no("Bergeron_Eugenie-Virginie&pid=1142349") },
  mdessureault: { c: "q", n: "Marie Dessureault", y: [1830, 1918], b: "26 mai 1830, Sainte-Anne-de-la-Pérade", m: "1868, Sainte-Geneviève-de-Batiscan", d: "23 avril 1918, Saint-Narcisse", f: ["Veuve de Joseph Massicotte, elle a 45 ans à la naissance d'Eugénie-Virginie. Ses parents seraient Laurent Dessureault et Marguerite Tousignant-Lapointe.", "Les Dessureault sont une vieille famille de Saint-Stanislas et de Saint-Narcisse."], s: no("Bergeron_Eugenie-Virginie&pid=1142349") },

  // --- Lignée Bertrand dit St-Arnaud
  jbsa: { c: "s", n: "Jean-Baptiste Bertrand dit St-Arnaud", y: [1815, 1897], par: ["josbertrand", "mgermain"], b: "8 septembre 1815, Sainte-Geneviève-de-Batiscan", m: "28 septembre 1841, Sainte-Geneviève-de-Batiscan", d: "16 juillet 1897, Sainte-Geneviève-de-Batiscan", j: "Cultivateur", t: ["Jumeau"], f: [
    "Il est baptisé avec sa sœur Euphrosine, née le même jour : des jumeaux.",
    "Son vrai nom de famille est Bertrand ; « St-Arnaud » est un surnom qui a fini par remplacer le nom d'origine.",
    "Sa femme, Émilie Massicotte, est morte exactement quatre ans après lui, jour pour jour, le 16 juillet 1901."],
    s: no("St-Arnaud_Jean-Baptiste&pid=1135642") },
  emassicotte: { c: "s", n: "Émilie Massicotte", y: [1814, 1901], m: "28 septembre 1841, Sainte-Geneviève-de-Batiscan", d: "16 juillet 1901", f: [
    "Fille d'Alexis Massicotte et de Marie-Joseph Dolbec, de Sainte-Geneviève-de-Batiscan."],
    s: no("St-Arnaud_Jean-Baptiste&pid=1135642") },
  josbertrand: { c: "s", n: "Joseph Bertrand dit St-Arnaud", y: [1777, 1840], par: ["ljbertrand", "mayotte"], m: "13 février 1804, Batiscan", d: "20 septembre 1840, Sainte-Geneviève-de-Batiscan", f: [
    "Veuf de Marguerite Veillette, il se remarie en 1804 avec Marguerite Germain.",
    "Certains de ses enfants sont inscrits Bertrand, d'autres St-Arnaud : on voit le surnom devenir un nom de famille en direct."],
    s: no("Bertrand_Joseph&pid=710416") },
  ljbertrand: { c: "s", n: "Louis-Joseph Bertrand", y: [1744, 1811], par: ["jbbertrand", "mjbronsard"], b: "10 octobre 1744, Sainte-Geneviève-de-Batiscan", m: "14 février 1773, Sainte-Geneviève-de-Batiscan", d: "20 août 1811", f: [
    "Il épouse Marie Ayotte. Tiens, des Ayotte! Peut-être un lien lointain avec Alice Ayotte, l'arrière-grand-mère de Nathalie."],
    s: no("Bertrand_Louis-Joseph&pid=560599") },
  jbbertrand: { c: "s", n: "Jean-Baptiste Bertrand", y: [1705, 1768], par: ["pjbertrand", "gbaribeau"], b: "16 mai 1705, Batiscan", m: "8 novembre 1734, Batiscan", d: "25 mai 1768, Batiscan", f: [
    "Il épouse Marie-Josèphe Bronsard, de deux ans son aînée."],
    s: no("Bertrand_Jean-Baptiste&pid=919157") },
  pjbertrand: { c: "s", n: "Paul-Jean Bertrand", y: [1661, 1739], b: "27 novembre 1661, Verneuil-sur-Avre (Normandie, France)", m: "3 juin 1697, Batiscan", d: "27 juillet 1739, Batiscan", t: ["Venu de Normandie"], f: [
    "L'ancêtre venu de France : il est né à Verneuil-sur-Avre, en Normandie.",
    "Il épouse à 35 ans Gabrielle Baribeau, veuve de Guillaume Belec, née à Charlesbourg."],
    s: no("Bertrand_Paul-Jean&pid=126607") },

  // --- Lignée Bonenfant
  adrien: { c: "s", cert: "probable", n: "Adrien Bonenfant", y: [1844, 1910], par: ["jbbon", "mperigny"], b: "29 février 1844, Saint-Stanislas", m: "6 juillet 1869, Saint-Narcisse", d: "26 novembre 1910, Saint-Narcisse", t: ["Né un 29 février"], f: [
    "Né un 29 février : il n'a eu de vrai anniversaire qu'une année sur quatre!",
    "Il épouse Prudence Cossette, de trois ans son aînée."],
    s: no("Bonenfant_Adrien&pid=981382") },
  prudence: { c: "s", cert: "probable", n: "Prudence Cossette", y: [1841, 1924], m: "6 juillet 1869, Saint-Narcisse", f: [
    "Fille de François Cossette et de Marguerite Rivard. Elle meurt à 82 ans à Saint-Narcisse."],
    s: no("Bonenfant_Adrien&pid=981382") },
  jbbon: { c: "s", n: "Jean-Baptiste Bonenfant", y: [1811, 1865], par: ["alexisb", "cveillette"], b: "21 avril 1811, Sainte-Geneviève-de-Batiscan", m: "15 mai 1843, Sainte-Geneviève-de-Batiscan", d: "20 décembre 1865, Saint-Narcisse", f: [
    "Veuf de Marie-Louise Rousseau, il se remarie avec Mathilde Périgny.",
    "Après sa mort, Mathilde se remarie à son tour avec Joseph Dessureau, en 1877."],
    s: no("Bonenfant_Jean-Baptiste&pid=981384") },
  alexisb: { c: "s", n: "Alexis Bonenfant", y: [1768, 1850], par: ["ajbon", "jcossette"], m: "19 janvier 1795, Sainte-Geneviève-de-Batiscan", d: "27 novembre 1850, Saint-Stanislas", f: [
    "Il épouse Catherine Veillette, probablement fille d'une Catherine Ayotte. Les Ayotte reviennent souvent dans cet arbre!",
    "Trois de ses enfants sont morts en bas âge, chose courante à l'époque."],
    s: no("Bonenfant_Alexis&pid=555057") },
  ajbon: { c: "s", n: "Alexis-Jacques Bonenfant", y: [1734, 1805], par: ["andreb", "lrichard"], b: "10 novembre 1734, Deschambault", m: "12 septembre 1756, Sainte-Geneviève-de-Batiscan", d: "17 septembre 1805, Sainte-Geneviève-de-Batiscan", f: [
    "Il se marie en 1756, en pleine guerre de Sept Ans, trois ans avant la bataille des plaines d'Abraham."],
    s: no("Bonenfant_Alexis-Jacques&pid=413417") },
  andreb: { c: "s", n: "André Bonenfant", y: [1707, 1755], m: "4 février 1732, Neuville", d: "26 avril 1755, Batiscan", t: ["Origine Vendée"], f: [
    "Fils de René Bonenfant et de Marie Bonin, mariés à Fontenay-le-Comte, en Vendée (France).",
    "Il épouse Louise Richard à Neuville en 1732."],
    s: no("Bonenfant_Andre&pid=413423") },

  // --- Lignée Jean
  boniface: { c: "j", n: "Boniface Jean", y: [1811, 1895], par: ["francoisj", "jgirard"], b: "22 novembre 1811, La Malbaie", m: "26 avril 1842, Les Éboulements", d: "21 octobre 1895, Les Éboulements", j: "Cultivateur", f: [
    "Cultivateur aux Éboulements, sur les hauteurs qui dominent le fleuve.",
    "Ses parents, François Jean et Juste Girard, se sont mariés aux Éboulements en 1809."],
    s: no("Jean_Boniface&pid=891723") },
  erochefort: { c: "j", n: "Émilie Rochefort", y: [1819, 1909], b: "8 novembre 1819, Les Éboulements", m: "26 avril 1842, Les Éboulements", d: "5 avril 1909, Les Éboulements", f: [
    "Fille d'Augustin Rochefort et de Modeste Tremblay.",
    "Elle a vécu presque 90 ans."],
    s: no("Rochefort_Emilie&pid=891724") },

  // --- Lignée Perron dit Suire
  casimir: { c: "j", cert: "probable", n: "Casimir Perron", y: [1831, 1909], par: ["achillep", "cbouchard"], b: "29 janvier 1831, Les Éboulements", m: "7 juillet 1850, Les Éboulements", d: "15 août 1909, Woonsocket (Rhode Island)", t: ["Mort aux États-Unis"], f: [
    "Comme Walter Quessy de l'autre côté de l'arbre, il a vécu l'aventure américaine : il meurt à Woonsocket, au Rhode Island, une ville de manufactures de textile remplie de Canadiens français.",
    "Veuf de Prudentienne Claveau en 1877, il se remarie à Saint-Hilarion avec Marie Bouchard. Il a eu au moins dix enfants."],
    s: no("Perron_Casimir&pid=763912") },
  claveau: { c: "j", cert: "probable", n: "Prudentienne Claveau", y: [1832, 1877], m: "7 juillet 1850, Les Éboulements", f: ["Elle meurt à 45 ans, en 1877."], s: no("Claveau_Prudentienne&pid=764127") },
  achillep: { c: "j", n: "Achille Perron", y: [1801, 1853], par: ["etiennep", "hpilote"], b: "16 mai 1801, Les Éboulements", m: "17 octobre 1826, Les Éboulements", d: "13 mai 1853, Les Éboulements", f: [
    "Il épouse Charlotte Bouchard, une veuve de quinze ans son aînée!",
    "Le prénom Achille revient trois générations plus tard avec Achille Jean, son arrière-petit-fils."],
    s: no("Perron_Achille&pid=763915") },
  etiennep: { c: "j", n: "Étienne Perron", y: [1775, 1840], par: ["jbperron", "mjbouchard"], b: "20 avril 1775, Les Éboulements", m: "2 novembre 1796, Les Éboulements", d: "24 mai 1840, Les Éboulements", f: [
    "Il épouse Hélène Pilote. Les Perron et les Pilote se marient entre eux bien avant Achille et Pamela!"],
    s: no("Perron_Etienne&pid=362934") },
  jbperron: { c: "j", n: "Jean-Baptiste Perron", y: [1737, 1825], par: ["pierrep", "fbouchard"], b: "26 janvier 1737, Baie-Saint-Paul", m: "1er mai 1759, Isle-aux-Coudres", d: "13 mars 1825, Les Éboulements", f: [
    "Il se marie à l'Isle-aux-Coudres en mai 1759, quelques semaines avant l'arrivée de la flotte britannique qui allait assiéger Québec.",
    "Il vit jusqu'à 88 ans."],
    s: no("Perron_Jean-Baptiste&pid=68619") },
  pierrep: { c: "j", n: "Pierre Perron", y: [1706, 1780], par: ["antoinep", "mjtremblay"], b: "9 août 1706, L'Ange-Gardien", m: "10 janvier 1729, Baie-Saint-Paul", d: "12 novembre 1780, Baie-Saint-Paul", t: ["Orphelin à 4 ans"], f: [
    "Orphelin à quatre ans : ses deux parents meurent à un mois d'intervalle en 1711.",
    "Il part de la Côte-de-Beaupré pour s'établir à Baie-Saint-Paul, dans Charlevoix."],
    s: no("Perron_Pierre&pid=25540") },
  antoinep: { c: "j", n: "Antoine Perron dit Suire", y: [1664, 1711], par: ["danielp", "lgargottin"], b: "29 novembre 1664, L'Ange-Gardien", m: "15 janvier 1691, L'Ange-Gardien", d: "26 mai 1711, Québec", f: [
    "Il épouse Marie-Jeanne Tremblay, fille de Pierre Tremblay, l'ancêtre de tous les Tremblay d'Amérique!"],
    s: no("Perron_Antoine&pid=4833") },
  danielp: { c: "j", n: "François-Daniel Perron dit Suire", y: [1638, 1678], b: "25 novembre 1638, La Rochelle (France)", m: "26 février 1664, Château-Richer", d: "22 février 1678, L'Ange-Gardien", t: ["Venu de La Rochelle", "Protestant converti"], f: [
    "Né à La Rochelle et baptisé au temple calviniste : il était protestant.",
    "Il arrive en Nouvelle-France en 1662 et abjure le calvinisme à Québec en 1663.",
    "Il épouse Louise Gargottin, une Fille du Roi."],
    s: no("Perron_Francois-Daniel&pid=4823") },

  // --- Lignée Pilote
  barnabe2: { c: "p", n: "Barnabé Pilote (fils)", y: [1831, 1907], par: ["barnabe1", "mtremblay"], b: "30 novembre 1831, La Malbaie (secteur Saint-Irénée)", m: "6 septembre 1852, Sainte-Agnès", d: "26 septembre 1907, Saint-Hilarion", f: [
    "Sa mère, Marie Tremblay, est morte le jour même de sa naissance.",
    "Il épouse Phébée Lavoie à 20 ans et finit ses jours à Saint-Hilarion."],
    s: no("Pilote_Barnabe&pid=959322") },
  phebee: { c: "p", n: "Phébée Lavoie", b: "vers 1832", m: "6 septembre 1852, Sainte-Agnès", f: ["Probablement fille de Grégoire Lavoie et de Soulanges Harvey."], s: no("Pilote_Barnabe&pid=959322") },
  barnabe1: { c: "p", n: "Barnabé Pilote (père)", y: [1802, 1867], par: ["fbpilote", "jtremblay"], b: "11 juin 1802, Les Éboulements", m: "15 août 1826, Les Éboulements", d: "24 janvier 1867, Saint-Irénée", f: [
    "Veuf en 1831, il se remarie avec Gertrude Tremblay en 1833."],
    s: no("Pilote_Barnabe&pid=539644") },
  fbpilote: { c: "p", n: "François-Bernard Pilote", y: [1750, 1826], par: ["charlesp", "utremblay"], b: "19 mai 1750, Les Éboulements", m: "26 novembre 1787, Les Éboulements", d: "20 avril 1826, Les Éboulements", f: [
    "Sa femme, Julie Tremblay, meurt moins d'un mois avant lui, en mars 1826."],
    s: no("Pilote_Francois-Bernard&pid=362804") },
  charlesp: { c: "p", n: "Charles Pilote", par: ["jeanp", "mfgaudry"], b: "4 juillet 1703, Saint-Nicolas (Lévis)", m: "22 octobre 1730, Québec", f: [
    "Il épouse Ursule Tremblay de Baie-Saint-Paul et s'installe dans Charlevoix, où la famille restera près de deux siècles."],
    s: no("Pilote_Charles&pid=32274") },
  jeanp: { c: "p", n: "Jean Pilote", y: [1657, 1738], par: ["leonardp", "dgauthier"], b: "16 septembre 1657, La Rochelle (France)", m: "27 juin 1678, Québec", d: "15 mai 1738, Québec", f: [
    "Né à La Rochelle, il traverse probablement l'océan enfant avec ses parents."],
    s: no("Pilote_Jean&pid=32489") },
  leonardp: { c: "p", n: "Léonard Pilote", y: [1619, 1665], t: ["Le pionnier"], f: [
    "L'ancêtre des Pilote d'Amérique, venu de France, probablement de La Rochelle, avec sa femme Denise Gauthier.",
    "Il meurt en 1665 ; Denise lui survit trente ans."],
    s: no("Pilote_Jean&pid=32489") },
  norbert: { c: "p", n: "Norbert Coulombe", y: [1821, 1891], par: ["jcoulombe", "modesteb"], b: "4 mai 1821", m: "11 février 1850, Les Éboulements", d: "2 novembre 1891, Saint-Hilarion", f: ["Il a eu au moins dix enfants avec Louise Bouchard, dont Monique et l'abbé Joseph-Onias."], s: no("Coulombe_Norbert&pid=441531") },
  lbouchard: { c: "p", n: "Louise Bouchard", y: [1832, 1903], b: "8 avril 1832, Les Éboulements", m: "11 février 1850, Les Éboulements", d: "1er février 1903, Saint-Hilarion", f: ["Elle se marie à 17 ans. Ses parents sont Joseph Bouchard et Claire Gagnon."], s: no("Coulombe_Norbert&pid=441531") },
};

// Mères nommées dans la fiche de leur mari, sans fiche à elles dans les sources consultées.
// Le lien est déduit : l'enfant naît pendant ce mariage.
for (const [id, n, mari, extra] of [
  ["mfpoirier", "Marie-Françoise Poirier", "roger", "Au recensement de 1671, à Port-Royal, elle a 22 ans et une petite Marie de 2 ans."],
  ["abourgeois", "Anne Bourgeois", "jean2"],
  ["mbourgeois", "Marguerite Bourgeois", "jean3"],
  ["mgermain", "Marguerite Germain", "josbertrand"],
  ["mayotte", "Marie Ayotte", "ljbertrand"],
  ["mjbronsard", "Marie-Josèphe Bronsard", "jbbertrand"],
  ["gbaribeau", "Gabrielle Baribeau", "pjbertrand", "Née à Charlesbourg, elle était veuve de Guillaume Belec."],
  ["mperigny", "Mathilde Périgny", "jbbon", "Veuve en 1865, elle se remarie avec Joseph Dessureau en 1877."],
  ["cveillette", "Catherine Veillette", "alexisb", "Probablement fille d'une Catherine Ayotte."],
  ["lrichard", "Louise Richard", "andreb"],
  ["cbouchard", "Charlotte Bouchard", "achillep", "Elle était veuve et avait quinze ans de plus que lui."],
  ["hpilote", "Hélène Pilote", "etiennep"],
  ["mjtremblay", "Marie-Jeanne Tremblay", "antoinep", "Fille de Pierre Tremblay, l'ancêtre des Tremblay d'Amérique. Elle meurt en 1711, à un mois d'intervalle de son mari."],
  ["lgargottin", "Louise Gargottin", "danielp", "Une Fille du Roi."],
  ["mtremblay", "Marie Tremblay", "barnabe1", "Elle meurt le 30 novembre 1831, le jour même de la naissance de son fils Barnabé."],
  ["jtremblay", "Julie Tremblay", "fbpilote", "Elle meurt en mars 1826, moins d'un mois avant son mari."],
  ["utremblay", "Ursule Tremblay", "charlesp", "Elle venait de Baie-Saint-Paul."],
  ["dgauthier", "Denise Gauthier", "leonardp", "Elle survit trente ans à son mari, mort en 1665."],
]) {
  const h = P[mari];
  P[id] = { c: h.c, n, m: h.m, s: h.s, deduit: true, f: [
    ...(extra ? [extra] : []),
    `Son nom vient de la fiche de son mari, ${h.n}. Ses propres dates restent à trouver.`] };
}

// Mères absentes de Nos Origines, trouvées dans d'autres arbres en ligne.
const GP = "https://greenerpasture.com/Ancestors/Details/";
Object.assign(P, {
  fbouchard: { c: "j", n: "Félicité Bouchard", m: P.pierrep.m, d: "16 décembre 1757, Baie-Saint-Paul", s: [["Greener Pasture (fiche de Pierre Perron)", GP + "15069"]], f: ["Avec Pierre Perron, elle a eu au moins huit enfants entre 1729 et 1748."] },
  mjbouchard: { c: "j", n: "Marie-Josephe Bouchard", m: P.jbperron.m, s: [["Greener Pasture (fiche d'Hélène Pilote)", GP + "249291"]], f: ["Son nom vient de la fiche de sa belle-fille, Hélène Pilote. Ses propres dates restent à trouver."] },
  jcossette: { c: "s", n: "Josephte Cossette", m: P.ajbon.m, s: [["Greener Pasture (fiche d'André Bonenfant)", GP + "72591"]], f: ["Son nom vient de la fiche de son beau-père, André Bonenfant. Ses propres dates restent à trouver."] },
  mfgaudry: { c: "p", n: "Marie-Françoise Gaudry", m: P.jeanp.m, s: [["McCurdy Family Lineage (fiche de Jean Pilote)", "https://mccurdyfamilylineage.com/ancestry/p11286.htm"]], f: ["Avec Jean Pilote, elle a eu au moins quatorze enfants, dont plusieurs sont morts jeunes."] },
});
Object.assign(P.hpilote, { y: [1780, 1850], b: "7 juillet 1780, Les Éboulements", d: "10 février 1850, Les Éboulements",
  s: [...P.hpilote.s, ["Greener Pasture", GP + "249291"]], f: ["Fille de Jean-François Pilote et de Marie-Philotée Tremblay."] });

// Générations ajoutées du côté de Nathalie. Les liens tirés seulement d'arbres Geneanet sont marqués probables.
Object.assign(P, {
  francoisj: { c: "j", n: "François Jean", y: [1771, 1831], par: ["fxjean", "abelanger"], b: "7 juillet 1771, Saint-Jean-Port-Joli", m: "25 mai 1809, Les Éboulements", d: "19 février 1831, La Malbaie", f: ["Il quitte la Côte-du-Sud pour Charlevoix, de l'autre côté du fleuve."], s: no("Jean_Francois&pid=296494") },
  jgirard: { c: "j", n: "Juste Girard", y: [1782, 1850], b: "17 avril 1782, Les Éboulements", m: "25 mai 1809, Les Éboulements", d: "décembre 1850, Les Éboulements", f: ["Fille d'Augustin Girard et de Geneviève Guay."], s: no("Jean_Francois&pid=296494") },
  fxjean: { c: "j", n: "François-Xavier Jean", y: [1744, 1799], par: ["pierrej2", "mmignier"], b: "vers 1744", m: "2 octobre 1770, L'Islet", d: "23 octobre 1799, Cap-Saint-Ignace", s: no("Jean_Francois-Xavier&pid=611719") },
  abelanger: { c: "j", n: "Angélique-Marguerite Bélanger", y: [1748, 1816], b: "25 mars 1748, L'Islet", m: "2 octobre 1770, L'Islet", d: "13 mars 1816, Les Éboulements", f: ["Veuve, elle se remarie en 1803 avec Jean-Baptiste-Benjamin Dupont."], s: no("Jean_Francois-Xavier&pid=611719") },
  pierrej2: { c: "j", n: "Pierre Jean", y: [1715, 1788], par: ["pierrej1", "mprinseau"], b: "octobre 1715, L'Islet", m: "6 février 1742, La Pocatière", d: "22 janvier 1788, Saint-Jean-Port-Joli", s: no("Jean_Pierre&pid=980814") },
  mmignier: { c: "j", n: "Marie-Josephte Mignier", y: [1722, 1786], b: "1er octobre 1722, La Pocatière", m: "6 février 1742, La Pocatière", d: "9 mars 1786, Saint-Jean-Port-Joli", s: no("Jean_Pierre&pid=980814") },
  pierrej1: { c: "j", n: "Pierre Jean", par: ["pierrej0", "ffavreau"], b: "11 mars 1676, Charlesbourg", m: "1er juin 1700, Québec", f: ["La fiche de sa famille compte treize enfants."], s: no("Jean_Pierre&pid=980819") },
  mprinseau: { c: "j", n: "Marie-Madeleine Prinseau", b: "16 janvier 1680, Neuville", m: "1er juin 1700, Québec", f: ["Fille de Louis Prinseau et de Marie-Reine Charpentier."], s: no("Jean_Pierre&pid=980819") },
  pierrej0: { c: "j", n: "Pierre Jean", b: "1645", f: ["Le plus ancien Jean trouvé pour l'instant."], s: no("Jean_Pierre&pid=980819") },
  ffavreau: { c: "j", n: "Françoise Favreau", y: [1642, 1723], s: no("Jean_Pierre&pid=980819") },
  jcoulombe: { c: "p", n: "Jean Coulombe", y: [1786, 1849], s: no("Coulombe_Norbert&pid=441531") },
  modesteb: { c: "p", n: "Modeste Bouchard", y: [1797, 1872], f: ["Ses parents, François-Bernard Bouchard et Félicité Tremblay, sont aussi ceux de Charlotte Bouchard, l'épouse d'Achille Perron. Les deux branches se rejoignent ici."], s: no("Coulombe_Norbert&pid=441531") },
  isaie: { c: "b", n: "Isaïe Beaumier", y: [1826, 1857], par: ["fbeaumier", "mgendron"], b: "11 janvier 1826, Cap-de-la-Madeleine", m: "6 février 1855, Cap-de-la-Madeleine", d: "26 juin 1857, sur le fleuve Saint-Laurent", j: "Timonier", s: no("Beaumier_Isaie&pid=1669619") },
  sloranger: { c: "b", n: "Sarah Loranger", y: [1835, 1913], b: "6 novembre 1835, Cap-de-la-Madeleine", m: "6 février 1855, Cap-de-la-Madeleine", d: "13 avril 1913, Notre-Dame-du-Mont-Carmel", f: ["Fille de François Loranger et de Marie-Alzire Jourdain. Veuve à 21 ans, elle se remarie en 1860 avec Cléophas Ricard."], s: no("Beaumier_Isaie&pid=1669619") },
  fbeaumier: { c: "b", n: "François Massé dit Beaumier", y: [1782, 1857], par: ["jmasse2", "jcrevier"], b: "vers 1782", m: "28 septembre 1824, Batiscan", d: "2 septembre 1857, Cap-de-la-Madeleine", j: "Cultivateur", f: ["Il meurt deux mois après son fils Isaïe."], s: no("Beaumier_Francois&pid=908597") },
  mgendron: { c: "b", n: "Marie-Anne Gendron", y: [1793, 1865], b: "6 avril 1793, Champlain", m: "28 septembre 1824, Batiscan", d: "21 mars 1865, Cap-de-la-Madeleine", s: no("Beaumier_Francois&pid=908597") },
  jmasse2: { c: "b", n: "Jacques Massé", y: [1731, 1811], par: ["jbmasse", "gleblanc"], s: no("Beaumier_Francois&pid=908597") },
  jcrevier: { c: "b", n: "Josephte Crevier", y: [1749, 1835], s: no("Beaumier_Francois&pid=908597") },
  jbmasse: { c: "b", n: "Jean-Baptiste Massé", y: [1687, 1754], par: ["jmasse1", "mcguillet"], b: "9 août 1687", d: "17 avril 1754", s: no("Masse_Jacques&pid=21794") },
  gleblanc: { c: "b", n: "Geneviève Leblanc", b: "1694", s: no("Masse_Jacques&pid=21794") },
  jmasse1: { c: "b", n: "Jacques Massé", y: [1641, 1687], b: "vers 1641, Cholet (France)", m: "18 novembre 1669", d: "22 novembre 1687, Cap-de-la-Madeleine", f: ["L'ancêtre venu de France. La famille prend plus tard le nom de Beaumier."], s: no("Masse_Jacques&pid=21794") },
  mcguillet: { c: "b", n: "Marie-Catherine Guillet", b: "8 février 1656, Québec", m: "18 novembre 1669", f: ["Fille de Pierre-Simon Guillet et de Jeanne St-Père. Veuve, elle se remarie en 1691 avec Sébastien Provencher."], s: no("Masse_Jacques&pid=21794") },
  honore: { c: "b", n: "Honoré Lambert", y: [1835, 1909], b: "2 août 1835, Sainte-Croix", m: "24 janvier 1859, Saint-Maurice", d: "7 août 1909, Notre-Dame-du-Mont-Carmel", f: ["Fils de Louis Lambert et de Domithilde Legendre."], s: no("Lambert_Honore&pid=708492") },
  svezina: { c: "b", n: "Marie-Sophie Vézina", y: [1843, 1883], m: "24 janvier 1859, Saint-Maurice", f: ["Fille d'Antoine Vézina et de Marguerite Toutant."], s: no("Lambert_Honore&pid=708492") },
  arthurd: { c: "b", n: "Arthur Drolet", y: [1864, 1939], par: ["charlesd", "mlaperriere"], b: "25 avril 1864, Notre-Dame-du-Mont-Carmel", m: "4 mai 1886, Notre-Dame-du-Mont-Carmel", d: "25 juin 1939, Shawinigan-Sud", f: ["Il se remarie à 66 ans, en 1930, avec Emma Bourque."], s: no("Drolet_Arthur&pid=1818445") },
  mbedard: { c: "b", n: "Marie Bédard", b: "18 octobre 1866", m: "4 mai 1886, Notre-Dame-du-Mont-Carmel", f: ["Fille de Jean-Baptiste Bédard et de Célina Linteau."], s: no("Drolet_Arthur&pid=1818445") },
  charlesd: { c: "b", n: "Charles Drolet", y: [1839, 1915], par: ["micheld", "eleclerc"], b: "25 février 1839, Sainte-Catherine-de-Fossambault", m: "29 octobre 1861, Neuville", d: "3 février 1915, Shawinigan", s: no("Drolet_Charles&pid=353744") },
  mlaperriere: { c: "b", n: "Marie-Élisabeth Laperrière", b: "30 décembre 1841, Neuville", m: "29 octobre 1861, Neuville", f: ["Fille de Joseph Laperrière et de Marie-Josephe Duchesne."], s: no("Drolet_Charles&pid=353744") },
  micheld: { c: "b", n: "Michel Drolet", y: [1809, 1860], s: no("Drolet_Charles&pid=353744") },
  eleclerc: { c: "b", n: "Esther Leclerc", b: "30 août 1817", s: no("Drolet_Charles&pid=353744") },
  josephadam2: { c: "a", n: "Joseph Adam", y: [1820, 1913], par: ["louisadam", "lgrimard"], b: "30 octobre 1820 (un autre arbre dit 21 septembre 1821)", m: "16 novembre 1847, Sainte-Geneviève-de-Batiscan", d: "4 mars 1913, Saint-Narcisse", f: ["Il a vécu plus de 90 ans."], s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/belierlion1?lang=fr&n=adam&oc=3&p=joseph"]] },
  mrousseau: { c: "a", n: "Marguerite Rousseau", y: [1825, 1909], m: "16 novembre 1847, Sainte-Geneviève-de-Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/belierlion1?lang=fr&n=adam&oc=3&p=joseph"]] },
  louisadam: { c: "a", n: "Louis Adam", par: ["josephadam3", "fbertrand"], b: "12 octobre 1795, Sainte-Geneviève-de-Batiscan (un autre arbre dit 1799)", m: "27 février 1821, Sainte-Anne-de-la-Pérade", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&oc=1&p=louis"]] },
  lgrimard: { c: "a", n: "Louise Brière dite Grimard", m: "27 février 1821, Sainte-Anne-de-la-Pérade", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&oc=1&p=louis"]] },
  josephadam3: { c: "a", n: "Joseph Adam", y: [1768, 1849], par: ["josephadam4", "cthiffault"], b: "7 avril 1768, Sainte-Geneviève-de-Batiscan", m: "26 janvier 1795, Batiscan", d: "5 novembre 1849", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&oc=10&p=joseph"]] },
  fbertrand: { c: "a", n: "Françoise Bertrand dite St-Arnaud", b: "1774", m: "26 janvier 1795, Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&oc=10&p=joseph"]] },
  josephadam4: { c: "a", n: "Joseph Adam", y: [1739, 1796], par: ["ignacea", "fbaribeau"], s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&oc=10&p=joseph"]] },
  cthiffault: { c: "a", n: "Marie-Charlotte Thiffault", y: [1745, 1775], b: "vers 1745", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&oc=10&p=joseph"]] },
  ignacea: { c: "a", n: "Ignace Adam", y: [1710, 1792], par: ["jbadam", "cguillet"], b: "24 novembre 1710, Batiscan", m: "3 février 1736, Batiscan", d: "8 août 1792, Sainte-Geneviève-de-Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&p=ignace"]] },
  fbaribeau: { c: "a", n: "Françoise Baribeau", y: [1714, 1749], m: "3 février 1736, Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&p=ignace"]] },
  jbadam: { c: "a", n: "Jean-Baptiste Adam", y: [1678, 1730], par: ["jeanadam", "mmezeray"], b: "10 décembre 1678, Lauzon", m: "16 avril 1708, Batiscan", d: "7 septembre 1730, Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&p=ignace"]] },
  cguillet: { c: "a", n: "Catherine Guillet dite St-Mars", y: [1689, 1752], m: "16 avril 1708, Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&p=ignace"]] },
  jeanadam: { c: "a", n: "Jean Adam", y: [1644, 1711], b: "vers 1644", m: "1673", f: ["Le plus ancien Adam trouvé pour l'instant."], s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&p=ignace"]] },
  mmezeray: { c: "a", n: "Marie Mezeray dite Nopces", y: [1657, 1714], m: "1673", f: ["Fille de René Mezeray et de Nicole-Madeleine Gareman."], s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=adam&p=ignace"]] },
  ptayotte: { c: "a", n: "Pierre-Télesphore Ayotte", y: [1815, 1899], par: ["josephay3", "jrouillard"], b: "11 mai 1815, Sainte-Geneviève-de-Batiscan", m: "2 février 1836 (un autre arbre dit 1839), Sainte-Geneviève-de-Batiscan", d: "23 août 1899, Sainte-Geneviève-de-Batiscan", j: "Cultivateur", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/dany0125?lang=fr&n=ayotte&p=pierre+telesphore"]] },
  hstarnaud: { c: "a", n: "Henriette St-Arnaud", y: [1818, 1886], s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/dany0125?lang=fr&n=ayotte&p=pierre+telesphore"]] },
  josephay3: { c: "a", n: "Joseph Ayotte", y: [1783, 1846], b: "24 mai 1783, Sainte-Geneviève-de-Batiscan", m: "1808, Sainte-Geneviève-de-Batiscan", d: "29 octobre 1846, Sainte-Geneviève-de-Batiscan", f: ["Les arbres en ligne ne s'entendent pas sur lui : l'un le remplace par un Joseph-Simon né en 1756. La lignée s'arrête donc ici."], s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/dany0125?lang=fr&n=ayotte&oc=3&p=joseph"]] },
  jrouillard: { c: "a", n: "Josephte Rouillard dite Pronovost", m: "1808, Sainte-Geneviève-de-Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/dany0125?lang=fr&n=ayotte&oc=3&p=joseph"]] },
  fxfrigon: { c: "a", n: "François-Xavier Frigon", y: [1821, 1897], par: ["ignacef", "mrouillard"], b: "4 avril 1821, Sainte-Anne-de-la-Pérade", m: "13 juillet 1841", d: "14 avril 1897, Saint-Prosper", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&oc=2&p=francois"]] },
  mgagnon: { c: "a", n: "Marie Gagnon", y: [1820, 1857], m: "13 juillet 1841", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&oc=2&p=francois"]] },
  ignacef: { c: "a", n: "Ignace Frigon", y: [1781, 1863], par: ["antoinef", "jmassicotte"], s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&oc=2&p=francois"]] },
  mrouillard: { c: "a", n: "Marguerite Rouillard dite Pronovost", d: "1855", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&oc=2&p=francois"]] },
  antoinef: { c: "a", n: "Antoine Frigon", y: [1750, 1809], par: ["antoinepf", "matrottier"], b: "7 janvier 1750, Batiscan", m: "31 janvier 1774, Sainte-Geneviève-de-Batiscan", d: "24 novembre 1809 (un autre arbre dit 1808)", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&p=antoine"]] },
  jmassicotte: { c: "a", n: "Josèphe Massicotte", b: "1754", m: "31 janvier 1774, Sainte-Geneviève-de-Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&p=antoine"]] },
  antoinepf: { c: "a", n: "Antoine-Pierre Frigon", y: [1716, 1802], par: ["jffrigon", "gperrot"], b: "26 avril 1716, Batiscan", m: "26 février 1748, Batiscan", d: "22 mai 1802, Sainte-Geneviève-de-Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&p=antoine"]] },
  matrottier: { c: "a", n: "Marie-Anne Trottier", y: [1721, 1786], m: "26 février 1748, Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&p=antoine"]] },
  jffrigon: { c: "a", n: "Jean-François Frigon", y: [1674, 1755], par: ["ffrigon", "chamois"], b: "vers 1674", m: "1715", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&p=antoine"]] },
  gperrot: { c: "a", n: "Marie-Gertrude Perrot", y: [1688, 1773], m: "1715", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/perron?lang=fr&n=frigon&p=antoine"]] },
  ffrigon: { c: "a", n: "François Frigon", m: "1670, Batiscan", d: "mai 1724, Batiscan", j: "Fermier et voyageur", f: ["Son origine est inconnue. Il arrive vers 1665, d'abord comme domestique."], s: [["Dossier sur François Frigon et Marie-Claude Chamois", "https://dubuc-landry.ca/autres/Frigon-Francois-Marie-Claude-Chamois.pdf"]] },
  chamois: { c: "a", n: "Marie-Claude Chamois", b: "1656, Paris", m: "1670, Batiscan", f: ["Une Fille du Roi. On ignore où et quand elle est morte."], s: [["Dossier sur François Frigon et Marie-Claude Chamois", "https://dubuc-landry.ca/autres/Frigon-Francois-Marie-Claude-Chamois.pdf"]] },
  thomasb: { c: "q", cert: "probable", n: "Thomas Bergeron", y: [1804, 1883], par: ["josephb1", "matrottier2"], b: "15 octobre 1804, Batiscan", m: "7 juin 1830, Batiscan", d: "25 février 1883, Saint-Narcisse", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/bergeron2?lang=fr&n=bergeron&oc=2&p=thomas"]] },
  mlacroix: { c: "q", cert: "probable", n: "Marguerite Lacroix", y: [1804, 1877], m: "7 juin 1830, Batiscan", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/bergeron2?lang=fr&n=bergeron&oc=2&p=thomas"]] },
  josephb1: { c: "q", n: "Joseph Bergeron", y: [1776, 1854], m: "1800", f: ["Fils de Joseph Bergeron (1745-1816) et de Marguerite-Françoise Rivard."], s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/bergeron2?lang=fr&n=bergeron&oc=2&p=thomas"]] },
  matrottier2: { c: "q", n: "Marie-Anne Trottier", m: "1800", s: [["Geneanet (arbre familial)", "https://gw.geneanet.org/bergeron2?lang=fr&n=bergeron&oc=2&p=thomas"]] },
});

export const LIGNEES = [
  { c: "q", n: "Quessy", o: "D'Irlande, puis d'Acadie", ids: ["roger", "jean2", "jean3", "josephq", "joachim", "lubin", "gedeon", "po", "walter", "benoit", "robert", "nathalie", "marc"] },
  { c: "j", n: "Perron dit Suire", o: "De La Rochelle, en France", ids: ["danielp", "antoinep", "pierrep", "jbperron", "etiennep", "achillep", "casimir", "mvperron"] },
  { c: "p", n: "Pilote", o: "De La Rochelle, en France", ids: ["leonardp", "jeanp", "charlesp", "fbpilote", "barnabe1", "barnabe2", "louispilote", "pamela"] },
  { c: "s", n: "Bertrand dit St-Arnaud", o: "De Normandie, en France", ids: ["pjbertrand", "jbbertrand", "ljbertrand", "josbertrand", "jbsa", "ferdinand", "annette"] },
  { c: "s", n: "Bonenfant", o: "De Vendée, en France", ids: ["andreb", "ajbon", "alexisb", "jbbon", "adrien", "amanda"] },
  { c: "j", n: "Jean", o: "De la Côte-du-Sud, puis de Charlevoix", ids: ["pierrej0", "pierrej1", "pierrej2", "fxjean", "francoisj", "boniface", "ernest", "achillej", "fernand", "nicole"] },
  { c: "a", n: "Adam", o: "De Batiscan et de Saint-Narcisse (probable)", ids: ["jeanadam", "jbadam", "ignacea", "josephadam4", "josephadam3", "louisadam", "josephadam2", "josephadam", "alfred", "catherine"] },
  { c: "a", n: "Frigon", o: "De Batiscan (probable)", ids: ["ffrigon", "jffrigon", "antoinepf", "antoinef", "ignacef", "fxfrigon", "annafrigon", "alice", "catherine"] },
  { c: "b", n: "Massé dit Beaumier", o: "De Cholet, en France (hypothèse)", ids: ["jmasse1", "jbmasse", "jmasse2", "fbeaumier", "isaie", "henri", "tancrede", "jeannedarc", "nicole"] },
];

// Ce qu'on sait, et ce qu'on devine, sur l'origine de Roger.
export const ROGER = {
  intro: "Aucun document ne nomme les parents de Roger ni l'endroit où il est né. Il reste un témoignage et les recensements acadiens. Chaque point est classé selon la solidité des preuves.",
  points: [
    ["Solide", "Il était irlandais", "En 1685, à Beaubassin, son témoignage est inscrit au nom de « Roger Kessy, de nationalité irlandaise », âgé d'environ 35 ans. C'est le seul document qui le dit."],
    ["Solide", "Il était à Port-Royal en 1671", "Le recensement de 1671 nomme « Roger Kriessy », laboureur, 25 ans, avec sa femme Marie Poirier (22 ans), leur fille Marie (2 ans), 3 bêtes à cornes et 2 moutons. En 1686, il est rendu à Beaubassin."],
    ["Solide", "Il a témoigné dans un procès pour sorcellerie", "En 1684, à Beaubassin, des vaches des Kessy tombent malades après que Mme Kessy a refusé la main de sa fille à Jean Campagna. Celui-ci est accusé de sorcellerie, et la famille fait des dépositions. C'est probablement ce témoignage qui dit Roger irlandais."],
    ["Probable", "Il est venu par la Nouvelle-Angleterre, pas par la France", "Port-Royal était sous domination anglaise de 1654 à 1670 et commerçait surtout avec Boston. Il apparaît à cette période, et aucun navire ni contrat français ne le nomme. L'historien Bona Arsenault en fait un jeune réfugié irlandais arrivé vers 1665."],
    ["Plausible", "Il est arrivé comme serviteur engagé ou forcé", "Entre 1652 et 1659, le régime de Cromwell a envoyé des dizaines de milliers d'Irlandais aux colonies, dont beaucoup d'enfants. Le Goodfellow a amené de jeunes Irlandais à Boston en 1654, pour des termes de 9 à 11 ans. Un garçon né vers 1646 aurait pu finir un tel terme, puis monter en Acadie. Les dates concordent, mais aucun document ne le relie à un navire."],
    ["Supposition", "Kessy était d'abord Casey ou Cassidy", "Les greffiers ont écrit Kessy, Kuessy, Kriessy, Karsy et Quessy. Casey (Ó Cathasaigh) est le plus proche à l'oreille, et des descendants américains ont repris Casey. On propose aussi Cassidy. Rien ne tranche, et on ne peut nommer aucun comté d'Irlande."],
    ["Non prouvé", "Son père était un Michael Caissie", "Des arbres en ligne lui donnent pour père « Michael Caissie, né vers 1623 », sans citer de document. Le dictionnaire des familles acadiennes de Stephen White, la référence, ne nomme pas ses parents et n'affirme même pas une naissance en Irlande."],
  ],
  s: [
    ["WeRelate : recensements, témoignage de 1685, avis d'Arsenault et de White", "https://www.werelate.org/wiki/Person:Roger_Caissie_(1)"],
    ["Jean Campagna le sorcier (Musée des Acadiens des Pubnicos)", "https://www.museeacadien.ca/post/74-jean-campagna-the-sorcerer"],
    ["L'Acadie de 1654 à 1670", "https://freepages.rootsweb.com/~acadiancajun/genealogy/acadia2.htm"],
    ["Les serviteurs irlandais du Goodfellow", "https://historicipswich.net/2022/12/23/samuel-symonds-servants"],
    ["Serviteurs engagés irlandais (Wikipédia)", "https://www.wikipedia.org/wiki/Irish_indentured_servants"],
  ],
};
