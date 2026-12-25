// Les proches qui ne sont pas des ancêtres directs : frères et sœurs, oncles et tantes, cousins.
// Mêmes champs que dans donnees.js, plus x : "h" ou "f" (absent si on ne sait pas).
// « par » suffit pour les relier : l'application en déduit les frères, sœurs, oncles, tantes et cousins.
// Demi-frère ou demi-sœur : null à la place de l'autre parent. Identifiant : lettres minuscules et chiffres seulement.
// Vie privée : pour une personne possiblement vivante, le nom seulement, sauf accord de la famille.
const EMIGRANTS = [["Répertoire des émigrants de Saint-Narcisse, Guy Parent", "https://migrationsfrancophones.ustboniface.ca/wp-content/uploads/2025/12/Repertoire_des_emigrants_de_Saint-Narcisse_vers_Etats-Unis_1860-1930_V4.pdf.pdf"]];

export const PROCHES = {
  // Enfants de Robert Quessy et Nicole Jean
  stevequessy: { c: "q", n: "Steve Quessy", par: ["robert", "nicole"], x: "h" },
  manonquessy: { c: "q", n: "Manon Quessy", par: ["robert", "nicole"], x: "f" },

  // Enfants de Walter Quessy et Annette St-Arnaud
  lucienferdinandquessy: { c: "q", n: "Lucien-Ferdinand Quessy", par: ["walter", "annette"], x: "h", y: [1918, 1918], f: ["Il n'a vécu qu'un jour."] },
  aurorequessy: { c: "q", n: "Aurore Quessy", par: ["walter", "annette"], x: "f", y: [1920, 2011], f: ["Religieuse dominicaine sous le nom de sœur Marguerite de Hongrie."] },
  leonquessy: { c: "q", n: "Léon Quessy", par: ["walter", "annette"], x: "h", y: [1921, 1991], f: ["Marié à Marcelle Cossette."] },
  clovisquessy: { c: "q", n: "Clovis Quessy", par: ["walter", "annette"], x: "h", y: [1922, 1974], f: ["Marié à Louise Cossette."] },
  raymondquessy: { c: "q", n: "Raymond Quessy", par: ["walter", "annette"], x: "h", y: [1923, 2014] },
  hermylequessy: { c: "q", n: "Hermyle Quessy", par: ["walter", "annette"], x: "h", y: [1924, 1994] },
  irenequessy: { c: "q", n: "Irène Quessy", par: ["walter", "annette"], x: "f", b: "1925", f: ["Religieuse dominicaine."] },
  evaquessy: { c: "q", n: "Éva Quessy", par: ["walter", "annette"], x: "f", y: [1926, 2019], f: ["Mariée à Uldoric Cloutier, puis à Jules Toutant."] },
  mariequessy: { c: "q", n: "Marie Quessy", par: ["walter", "annette"], x: "f", y: [1926, 1926], f: ["Jumelle d'Éva, morte à la naissance en 1926."] },
  lucquessy: { c: "q", n: "Luc Quessy", par: ["walter", "annette"], x: "h", y: [1931, 1992] },
  rochquessy: { c: "q", n: "Roch Quessy", par: ["walter", "annette"], x: "h", y: [1933, 2020], f: ["Enseignant à Trois-Rivières."] },
  charlesquessy: { c: "q", n: "Charles Quessy", par: ["walter", "annette"], x: "h", y: [1936, 2022], f: ["De Saint-Narcisse."] },
  hervegastonquessy: { c: "q", n: "Hervé-Gaston Quessy", par: ["walter", "annette"], x: "h", y: [1937, 1937], f: ["Mort à sept semaines."] },
  julienquessy: { c: "q", n: "Julien Quessy", par: ["walter", "annette"], x: "h", d: "2022", f: ["Le 19e enfant de la famille."] },

  // Enfants de Pierre-Onésime Quessy
  donatquessy: { c: "q", n: "Donat Quessy", par: ["po", "ev"], x: "h", y: [1894, 1969], b: "2 septembre 1894, Waterbury, Connecticut", f: ["Marié à Alice Lanouette.", "À Waterbury, il a été enregistré sous le nom d'Onésime."], s: EMIGRANTS },
  arthurquessy: { c: "q", n: "Arthur Quessy", par: ["po", "ev"], x: "h", y: [1898, 1899], b: "2 mars 1898, Waterbury, Connecticut", d: "6 décembre 1899, Saint-Narcisse", f: ["Il est mort cinq mois après sa mère."], s: EMIGRANTS },
  antoinettequessy: { c: "q", n: "Antoinette Quessy", par: ["po", null], x: "f", y: [1902, 1932], f: ["Demi-sœur de Walter, fille d'Éléonore Cossette. Mariée à Samuel Trépanier."] },

  // Enfants de Gédéon Quessy
  adelinequessy: { c: "q", n: "Adeline Quessy", par: ["gedeon", "mathilde"], x: "f", b: "vers 1865", f: ["Mariée à François Cossette."] },
  louisquessy: { c: "q", n: "Louis Quessy", par: ["gedeon", "mathilde"], x: "h", y: [1868, 1943], f: ["Marié à Mélanda Jacob, puis à Audiana Tessier."] },

  // Enfants de Lubin Quessy
  legerquessy: { c: "q", n: "Léger Quessy dit Leblond", par: ["lubin", "victoire"], x: "h", y: [1842, 1911], f: ["Cultivateur, mort à Lac-à-la-Tortue."] },
  eugenequessy: { c: "q", n: "Eugène Quessy", par: ["lubin", "victoire"], x: "h", b: "1844", f: ["Marié à Angèle Arsenault, puis à Rose-Délima Veillette."] },
  elzirequessy: { c: "q", n: "Elzire Quessy", par: ["lubin", "victoire"], x: "f", b: "1847", f: ["Mariée à Édouard Bissonnette."] },
  marcellinquessy: { c: "q", n: "Marcellin Quessy", par: ["lubin", "victoire"], x: "h", y: [1849, 1914], m: "17 janvier 1893, Saint-Narcisse", d: "13 juin 1914, Grand-Mère", f: ["Cultivateur. Marié à Philomène Rousseau."] },
  olivequessy: { c: "q", n: "Olive Quessy", par: ["lubin", "victoire"], x: "f", y: [1851, 1853] },
  vitalinequessy: { c: "q", n: "Vitaline Quessy", par: ["lubin", "victoire"], x: "f", y: [1852, 1885] },
  josephquessy: { c: "q", n: "Joseph Quessy", par: ["lubin", "victoire"], x: "h", y: [1853, 1936], f: ["Marié à Jeanne Veillette."] },
  basilistequessy: { c: "q", n: "Basiliste Quessy", par: ["lubin", "victoire"], x: "f", y: [1855, 1856] },
  elmirequessy: { c: "q", n: "Elmire Quessy", par: ["lubin", "victoire"], x: "f", b: "1858", f: ["Mariée à Joseph Lacerte."] },

  // Enfants de Joachim Quessy
  juliequessy: { c: "q", n: "Julie Quessy", par: ["joachim", "therese"], x: "f", y: [1795, 1847] },
  mariechristinequessy: { c: "q", n: "Marie-Christine Quessy", par: ["joachim", "therese"], x: "f", b: "1798", f: ["Mariée à Augustin Baribeau, puis à Charles Bourgault."] },
  louisequessy: { c: "q", n: "Louise Quessy", par: ["joachim", "therese"], x: "f", b: "1800", f: ["Mariée à François, puis à Michel Massicotte."] },
  mariebarbequessy: { c: "q", n: "Marie-Barbe Quessy", par: ["joachim", "therese"], x: "f", y: [1802, 1817] },
  theresequessy: { c: "q", n: "Thérèse Quessy", par: ["joachim", "therese"], x: "f", y: [1804, 1876], f: ["Mariée à Jean-Baptiste Godin."] },
  dominiquequessy: { c: "q", n: "Dominique Quessy", par: ["joachim", "therese"], x: "h", y: [1808, 1883], f: ["Marié à Josephte Quessy. Ancêtre d'une autre grande branche de Saint-Narcisse."] },
  francoisnoelquessy: { c: "q", n: "François-Noël Quessy", par: ["joachim", "therese"], x: "h", y: [1810, 1822] },
  opportunequessy: { c: "q", n: "Opportune Quessy", par: ["joachim", "therese"], x: "f", y: [1813, 1847], f: ["Mariée à son cousin Laurent Quessy."] },
  pierrequessy: { c: "q", n: "Pierre Quessy", par: ["joachim", "therese"], x: "h", y: [1815, 1889], f: ["Marié à Émilie Brunelle, puis à Émilie Turcotte."] },

  // Enfants de Joseph Quessy
  josephquessy1767: { c: "q", n: "Joseph Quessy", par: ["josephq", "theotiste"], x: "h", b: "1767", f: ["Marié à Josephte Lafond."] },
  nicolasquessy: { c: "q", n: "Nicolas Quessy", par: ["josephq", "theotiste"], x: "h", y: [1769, 1770] },
  margueritequessy: { c: "q", n: "Marguerite Quessy", par: ["josephq", "theotiste"], x: "f", y: [1774, 1834], f: ["Mariée à Pierre Gouin, puis à Joseph Tousignant."] },
  pierrequessy1777: { c: "q", n: "Pierre Quessy", par: ["josephq", "theotiste"], x: "h", y: [1777, 1802] },
  louisquessy1780: { c: "q", n: "Louis Quessy", par: ["josephq", "theotiste"], x: "h", b: "1780", f: ["Marié à Madeleine Généreux."] },
  mariejosephequessy: { c: "q", n: "Marie-Josephe Quessy", par: ["josephq", "theotiste"], x: "f", b: "1780" },
  louisequessy1781: { c: "q", n: "Louise Quessy", par: ["josephq", "theotiste"], x: "f", y: [1781, 1856], f: ["Mariée à Joseph Veillette."] },
  genevievequessy: { c: "q", n: "Geneviève Quessy", par: ["josephq", "theotiste"], x: "f", b: "1782" },
  jeanbaptistequessy: { c: "q", n: "Jean-Baptiste Quessy", par: ["josephq", "theotiste"], x: "h", b: "1784", f: ["Marié à Marie Bigot, puis à Marguerite Perron."] },
  rosaliequessy: { c: "q", n: "Rosalie Quessy", par: ["josephq", "theotiste"], x: "f", y: [1784, 1804], f: ["Jumelle de Jean-Baptiste, mariée à Michel Lefebvre."] },
  antoinequessy: { c: "q", n: "Antoine Quessy", par: ["josephq", "theotiste"], x: "h", b: "1785" },
  francoisquessy: { c: "q", n: "François Quessy dit Leblond", par: ["josephq", "theotiste"], x: "h", b: "1787", f: ["Marié à Marguerite Houle."] },

  // Enfants de Jean Quessy
  armandquessy: { c: "q", n: "Armand Quessy", par: ["jean3", "mbourgeois"], x: "h", y: [1732, 1776], f: ["Pilote, mort à Québec. Marié à Marguerite Mouton."] },
  lucecaissie: { c: "q", n: "Luce Caissie", par: ["jean3", "mbourgeois"], x: "f", b: "1734", f: ["Mariée à Jean-Baptiste Cyr, puis à Jean-Baptiste-Guillaume Leprevost."] },
  jeanquessy: { c: "q", n: "Jean Quessy", par: ["jean3", "mbourgeois"], x: "h", y: [1736, 1786], f: ["Mort à Québec. Marié à Louise Forton."] },
  nicolasquessy1743: { c: "q", n: "Nicolas Quessy", par: ["jean3", "mbourgeois"], x: "h", y: [1743, 1813], f: ["Cultivateur à Batiscan. Marié à Isabelle Bourque."] },

  // Enfants de Benoit Quessy et Catherine Adam. Les personnes possiblement vivantes : le nom seulement.
  lorrainequessy: { c: "q", n: "Lorraine Quessy", par: ["benoit", "catherine"], x: "f", y: [1950, 2023], d: "11 juillet 2023, Hôpital du Centre-de-la-Mauricie", s: [["Avis de décès de Lorraine Quessy", "https://necrologie.cn2i.ca/lorraine-quessy/avis-de-deces/le-nouvelliste/100021514"]] },
  andrequessy: { c: "q", n: "André Quessy", par: ["benoit", "catherine"], x: "h" },
  gillesquessy: { c: "q", n: "Gilles Quessy", par: ["benoit", "catherine"], x: "h" },
  claudequessy: { c: "q", n: "Claude Quessy", par: ["benoit", "catherine"], x: "h" },
  pierrequessy2: { c: "q", n: "Pierre Quessy", par: ["benoit", "catherine"], x: "h" },
  rejeanquessy: { c: "q", n: "Réjean Quessy", par: ["benoit", "catherine"], x: "h", d: "avant juillet 2023", s: [["Avis de décès de Lorraine Quessy", "https://necrologie.cn2i.ca/lorraine-quessy/avis-de-deces/le-nouvelliste/100021514"]] },
  huguettequessy: { c: "q", n: "Huguette Quessy", par: ["benoit", "catherine"], x: "f", d: "avant juillet 2023", s: [["Avis de décès de Lorraine Quessy", "https://necrologie.cn2i.ca/lorraine-quessy/avis-de-deces/le-nouvelliste/100021514"]] },

  // Enfants de Fernand Jean et Jeanne d'Arc Beaumier : le nom seulement
  denisjean: { c: "j", n: "Denis Jean", par: ["fernand", "jeannedarc"], x: "h" },
  robertjean: { c: "j", n: "Robert Jean", par: ["fernand", "jeannedarc"], x: "h" },

  // Famille d'Alphonse Beaumier et de Lucinda Beaupré
  armandbeaumier: { c: "b", n: "Armand Beaumier", par: ["alphonseb", "lucindab"], x: "h", y: [1919, 2010], b: "29 septembre 1919, Almaville", m: "25 août 1945, Trois-Rivières", d: "16 mars 2010, Shawinigan-Sud", f: ["Marié à Blandine Cloutier."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1997915"]] },
  ireneebeaumier: { c: "b", n: "Irénée Beaumier", par: ["alphonseb", null], x: "h", b: "1er janvier 1904, Notre-Dame-du-Mont-Carmel", m: "8 août 1927, Shawinigan-Sud", f: ["Fils de Mérilda Brière. Marié à Germaine Sigman."], s: [["Geneanet (arbres familiaux)", "https://en.geneanet.org/fonds/individus/?go=1&nom=BEAUMIER&place__0__=Shawinigan-Sud&size=50"]] },
  romeobeaumier: { c: "b", n: "Roméo Beaumier", par: ["alphonseb", null], x: "h", y: [1906, 1983], m: "1937, Shawinigan-Sud", d: "6 mars 1983", f: ["Fils de Mérilda Brière. Marié à Germaine Drolet."], s: [["Geneanet (arbres familiaux)", "https://en.geneanet.org/fonds/individus/?go=1&nom=BEAUMIER&place__0__=Shawinigan-Sud&size=50"]] },
  georgesbeaumier: { c: "b", n: "Georges Beaumier", par: ["n1491021", "n1491022"], x: "h", y: [1867, 1957], f: ["Marié à Joséphine Thellend."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1491021"]] },
  elisebeaumier: { c: "b", n: "Élise Beaumier", par: ["n1491021", "n1491022"], x: "f", y: [1868, 1949], f: ["Mariée à Charles-Honoré Loranger."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1491021"]] },
  josephbeaumier: { c: "b", n: "Joseph Beaumier", par: ["n1491021", "n1491022"], x: "h", y: [1870, 1961], f: ["Marié à Clothilde Brière."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1491021"]] },
  aureliebeaumier: { c: "b", n: "Aurélie Beaumier", par: ["n1491021", "n1491022"], x: "f", y: [1874, 1914], f: ["Mariée à Joseph Brière."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1491021"]] },
  edmondbeaumier: { c: "b", n: "Edmond Beaumier", par: ["n1491021", "n1491022"], x: "h", y: [1876, 1957], f: ["Marié à Marie Gauvin."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1491021"]] },
  rosannabeaumier: { c: "b", n: "Rosanna Beaumier", par: ["n1491021", "n1491022"], x: "f", y: [1886, 1964], f: ["Mariée à Albert Lord."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1491021"]] },
  blanchebeaupre: { c: "b", n: "Blanche-Alexandra Beaupré", par: ["n1824016", "n1824017"], x: "f", y: [1885, 1916], f: ["Mariée à Hormidas Dupont."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1824016"]] },
  marielouisebeaupre: { c: "b", n: "Marie-Louise Beaupré", par: ["n1824016", "n1824017"], x: "f", b: "1891", f: ["Mariée à Émile Ricard."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1824016"]] },
  bernadettebeaupre: { c: "b", n: "Bernadette Beaupré", par: ["n1824016", "n1824017"], x: "f", y: [1892, 1915], f: ["Mariée à Donat Marchand. Morte à 22 ans."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1824016"]] },
  jeannettebeaupre: { c: "b", n: "Jeannette Beaupré", par: ["n1824016", "n1824017"], x: "f", b: "1895", s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1824016"]] },
  fbeaumier: { c: "b", n: "François Massé dit Beaumier", par: ["jmasse2", "jcrevier"], x: "h", y: [1782, 1857], b: "vers 1782", m: "28 septembre 1824, Batiscan", d: "2 septembre 1857, Cap-de-la-Madeleine", j: "Cultivateur", f: ["Marié à Marie-Anne Gendron. Il meurt deux mois après son fils Isaïe."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=908597"]] },
  isaie: { c: "b", n: "Isaïe Beaumier", par: ["fbeaumier"], x: "h", y: [1826, 1857], b: "11 janvier 1826, Cap-de-la-Madeleine", m: "6 février 1855, Cap-de-la-Madeleine", d: "26 juin 1857, sur le fleuve Saint-Laurent", j: "Timonier", f: ["Marié à Sarah Loranger."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1669619"]] },

  // Enfants d'Yvan Lamothe et Desneiges Martin. Pour les vivants, le nom seulement (choix de la famille).
  ritalamothe: { c: "l", n: "Rita Lamothe", par: ["yvan", "desneiges"], x: "f" },
  raymondlamothe: { c: "l", n: "Raymond Lamothe", par: ["yvan", "desneiges"], x: "h" },
  denislamothe: { c: "l", n: "Denis Lamothe", par: ["yvan", "desneiges"], x: "h" },
  michellamothe: { c: "l", n: "Michel Lamothe", par: ["yvan", "desneiges"], x: "h" },
  gilleslamothe: { c: "l", n: "Gilles Lamothe", par: ["yvan", "desneiges"], x: "h", y: [1953, 2023], d: "18 juin 2023", f: ["Il demeurait à Shawinigan. Il est mort à 70 ans."] },

  // Enfants d'Achille Jean et Pamela Pilotte
  mauricejean: { c: "j", n: "Maurice Jean", par: ["achillej", "pamela"], x: "h" },
  gabriellejean: { c: "j", n: "Gabrielle Jean", par: ["achillej", "pamela"], x: "f", d: "2015", f: ["Elle a vécu jusqu'à 90 ans. Ses funérailles ont eu lieu à l'église Sainte-Jeanne-d'Arc de Shawinigan-Sud."], s: [["Avis de décès de Gabrielle Jean", "https://www.cooperativefunerairemauricie.com/avis-de-deces/defunt/gabrielle-jean/1678"]] },
  laurettejean: { c: "j", n: "Laurette Jean", par: ["achillej", "pamela"], x: "f" },

  // Enfants de Joseph Ayotte et Anna Frigon
  annetteayotte: { c: "a", n: "Annette Ayotte", par: ["josephayotte", "annafrigon"], x: "f", d: "1924", f: ["Elle a épousé Ernest Adam. Après sa mort, il s'est remarié avec sa sœur Delvina."] },
  delvinaayotte: { c: "a", n: "Delvina Ayotte", par: ["josephayotte", "annafrigon"], x: "f", m: "1927", f: ["Elle a épousé Ernest Adam, le veuf de sa sœur Annette."] },

  theotimeayotte: { c: "a", n: "Théotime Ayotte", par: ["josephayotte", "annafrigon"], x: "h", b: "29 septembre 1879, Saint-Narcisse", m: "29 septembre 1901, Lowell, Massachusetts", f: ["Marié à Alma Dumont le jour de ses 22 ans, à Lowell.", "Il revient à Saint-Narcisse, où il a dix enfants en 1921."], s: EMIGRANTS },
  adelardayotte: { c: "a", n: "Adélard Ayotte", par: ["josephayotte", "annafrigon"], x: "h", y: [1881, 1972], b: "21 mars 1881, Saint-Narcisse", m: "25 septembre 1904, Lowell, Massachusetts", d: "25 octobre 1972, Lowell, Massachusetts", f: ["Aussi appelé Dolard. Marié à Anna Decelles.", "Son fils George est devenu maire de Lowell."], s: EMIGRANTS },
  georgeayotte: { c: "a", n: "George Ayotte", par: ["adelardayotte", null], x: "h", y: [1907, 1998], b: "20 avril 1907, Lowell, Massachusetts", m: "2 septembre 1929", d: "13 août 1998, Lowell, Massachusetts", j: "Maire de Lowell", f: ["Marié à Delia Thibault."], s: [...EMIGRANTS, ["Société historique de Lowell, les maires", "https://www.lowellhistoricalsociety.org/wp-content/uploads/2023/06/lowellmayorsburiedver2.pdf"]] },
  alcideayotte: { c: "a", n: "Alcide Ayotte", par: ["theotimeayotte", null], x: "h", y: [1910, 2001], b: "16 mars 1910, Saint-Narcisse", m: "5 septembre 1936, Saint-Maurice", d: "13 septembre 2001, Waterbury, Connecticut", f: ["Parti à Waterbury en 1928, il y a vécu jusqu'à sa mort. Marié à Laurentia Lemire Gonneville."], s: EMIGRANTS },
  hortenseayotte: { c: "a", n: "Hortense Ayotte", par: ["theotimeayotte", null], x: "f", y: [1915, 1997], b: "20 mai 1915, Saint-Narcisse", m: "24 novembre 1938, Saint-Narcisse", d: "16 avril 1997, Waterbury, Connecticut", f: ["Mariée à Rémi Bisaillon, de Waterbury."], s: EMIGRANTS },

  // Enfants de Joseph Bergeron : avec Marie Dessureault, puis ceux de sa première femme, Rose-de-Lima
  gilbertbergeron: { c: "q", n: "Gilbert Bergeron", par: ["jbergeron", "mdessureault"], x: "h", y: [1871, 1948], b: "27 juillet 1871, Saint-Narcisse", m: "12 octobre 1890, Waterbury, Connecticut", d: "6 octobre 1948, Saint-Narcisse", f: ["Marié à Lucienne Dessureau. Revenu à Saint-Narcisse avant 1901."], s: EMIGRANTS },
  josephinebergeron: { c: "q", n: "Joséphine Bergeron", par: ["jbergeron", "mdessureault"], x: "f", y: [1873, 1902], b: "22 janvier 1873, Saint-Narcisse", m: "18 juillet 1892, Waterbury, Connecticut", d: "29 septembre 1902, Waterbury, Connecticut", f: ["Mariée à Majorique Gauthier, lui aussi de Saint-Narcisse.", "Comme sa sœur Virginie, elle est morte avant 30 ans."], s: EMIGRANTS },
  narcissebergeron: { c: "q", n: "Narcisse Bergeron", par: ["jbergeron", null], x: "h", y: [1854, 1908], b: "27 octobre 1854, Saint-Narcisse", m: "6 novembre 1877, Saint-Narcisse", d: "10 novembre 1908, Waterbury, Connecticut", f: ["Marié à Jeanne Gervais, puis à Zoé Jacob.", "Au recensement américain de 1900, il s'appelle Nelson."], s: EMIGRANTS },
  arcadebergeron: { c: "q", n: "Arcade Bergeron", par: ["jbergeron", null], x: "h", y: [1859, 1922], b: "11 mars 1859, Saint-Narcisse", d: "30 juillet 1922, Dakota du Nord", f: ["Marié à Felicia Moussette en 1886, père de onze enfants."], s: EMIGRANTS },
  theophilebergeron: { c: "q", n: "Théophile Bergeron", par: ["jbergeron", null], x: "h", y: [1862, 1945], b: "14 mars 1862, Saint-Narcisse", m: "26 janvier 1885, Saint-Narcisse", d: "3 février 1945, La Mesa, Californie", f: ["Marié à Philomène Trépanier."], s: EMIGRANTS },

  // Famille de Dominique Quessy, frère de Lubin
  josephtequessy: { c: "q", n: "Marie-Josephte Quessy", par: ["jeanbaptistequessy", null], x: "f", y: [1811, 1896], b: "8 février 1811, Batiscan", m: "6 juillet 1844, Batiscan", d: "20 juillet 1896, Meriden, Connecticut", f: ["Mariée à son cousin Dominique Quessy."], s: EMIGRANTS },
  georgesquessy: { c: "q", n: "Georges Quessy", par: ["dominiquequessy", "josephtequessy"], x: "h", y: [1852, 1920], b: "21 avril 1852, Sainte-Geneviève-de-Batiscan", m: "25 novembre 1879", d: "22 novembre 1920, Grand-Mère", f: ["Marié à Aurélie Adam, puis à Sophie Laquerre."], s: EMIGRANTS },
  trefflequessy: { c: "q", n: "Trefflé Quessy", par: ["dominiquequessy", "josephtequessy"], x: "h", y: [1850, 1926], b: "3 septembre 1850, Sainte-Geneviève-de-Batiscan", m: "2 novembre 1873, Saint-Narcisse", d: "17 janvier 1926, Saint-Narcisse", f: ["Marié à Élise Adam, la sœur d'Aurélie."], s: EMIGRANTS },
  herminiequessy: { c: "q", n: "Herminie Quessy", par: ["trefflequessy", null], x: "f", y: [1885, 1919], b: "30 avril 1885, Saint-Narcisse", m: "14 août 1906, Saint-Narcisse", d: "24 juillet 1919, Saint-Narcisse", f: ["Mariée à Philippe Landry. Le couple a vécu à Providence, au Rhode Island."], s: EMIGRANTS },

  // Enfants de Casimir Trépanier et Marguerite Arsenault
  narcissetrepanier: { c: "q", n: "Narcisse Trépanier", par: ["n863128", "n856440"], x: "h", b: "11 juillet 1835, Saint-Stanislas", m: "24 septembre 1855, Saint-Narcisse", f: ["Marié à Éléonore Drouin, puis à Séraphine Garceau."], s: EMIGRANTS },
  legertrepanier: { c: "q", n: "Léger Trépanier", par: ["n863128", "n856440"], x: "h", y: [1838, 1920], b: "24 septembre 1838, Saint-Stanislas", m: "30 juillet 1861, Saint-Narcisse", d: "1920, Hérouxville", f: ["Trois fois marié et deux fois veuf, il a vécu au Connecticut après 1885."], s: EMIGRANTS },

  // Autres frères et sœurs nommés dans les fiches
  benoitstarnaud: { c: "s", n: "Benoit St-Arnaud", par: ["ferdinand", "amanda"], x: "h", f: ["Son neveu Benoit Quessy porte probablement son prénom."] },
  // Les dix enfants d'Ernest Jean et de Marie-Virginie Perron, d'après la fiche d'Ernest. Achille est le deuxième.
  josephjean: { c: "j", n: "Joseph Jean", par: ["ernest", "mvperron"], x: "h", b: "16 octobre 1884, Les Éboulements", f: ["Marié à Alma Pilote. L'aîné des dix enfants."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1899037"]] },
  mariealicejean: { c: "j", n: "Marie-Alice Jean", par: ["ernest", "mvperron"], x: "f", b: "10 mars 1888, Les Éboulements", d: "4 septembre 1979", f: ["Mariée à Alfred Caron. Elle a vécu 91 ans."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1300590"]] },
  rosannajean: { c: "j", n: "Rosanna Jean", par: ["ernest", "mvperron"], x: "f", b: "10 janvier 1890, Les Éboulements", f: ["Mariée à Télesphore Gagnon."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=2161803"]] },
  julianajean: { c: "j", n: "Juliana Jean", par: ["ernest", "mvperron"], x: "f", b: "27 janvier 1892, Les Éboulements", d: "17 avril 1972", f: ["Mariée à Charles Boucher."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=632259"]] },
  emmajean: { c: "j", n: "Emma Jean", par: ["ernest", "mvperron"], x: "f", b: "11 mars 1893, Les Éboulements", d: "9 octobre 1959", f: ["Mariée à Arthur Racine."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=2161717"]] },
  antoniajean: { c: "j", n: "Antonia Jean", par: ["ernest", "mvperron"], x: "f", b: "30 septembre 1896, Les Éboulements", d: "13 avril 1971", f: ["Mariée à Elphège Guertin."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=2161755"]] },
  elisejean: { c: "j", n: "Élise Jean", par: ["ernest", "mvperron"], x: "f", b: "23 octobre 1898, Les Éboulements", d: "23 mai 1978", f: ["Mariée à Odilon Dion. La dernière des dix."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=2161777"]] },
  lucejean: { c: "j", n: "Luce Jean", par: ["ernest", "mvperron"], x: "f", b: "13 avril 1895, Les Éboulements", m: "5 septembre 1921, Lévis", f: ["Née le même jour que son frère Clovis : des jumeaux.", "Elle n'est pas morte jeune : à 26 ans, elle épouse Émeri Baril à l'église Notre-Dame-de-la-Victoire de Lévis.", "L'acte la dit alors de Saint-Marc-de-Shawinigan, comme son frère Achille, et dit son mari de Saint-Jean-de-Macamic, en Abitibi : le couple est donc probablement parti vivre là-bas, en pays de colonisation, à 700 km de Shawinigan.", "Aucun enfant n'est inscrit à son nom dans les fiches en ligne, et sa date de décès n'y est pas."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=2202628"]] },
  clovisjean: { c: "j", n: "Clovis Jean", par: ["ernest", "mvperron"], x: "h", b: "13 avril 1895, Les Éboulements", d: "9 juin 1979", f: ["Né le même jour que sa sœur Luce : des jumeaux.", "Marié à Dora Bourassa."], s: [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=1990134"]] },
  euphrosinebertrand: { c: "s", n: "Euphrosine Bertrand dit St-Arnaud", par: ["josbertrand", "mgermain"], x: "f", b: "8 septembre 1815, Sainte-Geneviève-de-Batiscan", f: ["Jumelle de Jean-Baptiste."] },
};

// Les autres branches Quessy, relevées dans les fiches Quessy de Nos Origines (24 décembre 2026).
// [id, nom, "h" ou "f", parents, naissance, décès, numéro de la fiche, faits, autres champs]
const BRANCHES = [
  // Enfants de Roger, puis de son fils Jean : le nom s'écrit alors Caissie
  ["mariecaissie1669", "Marie Caissie", "f", ["roger", "mfpoirier"], 1669, null, 19076, ["Mariée à Toussaint Doucet."]],
  ["pierrecaissie", "Pierre Caissie", "h", ["roger", "mfpoirier"], 1678, 1741, 1036444, ["Marié à Thérèse Mirande."]],
  ["guillaumecaissie", "Guillaume Caissie", "h", ["roger", "mfpoirier"], 1680, null, 652485, ["Marié à Jeanne Pellerin."]],
  ["michelcaissie", "Michel Caissie", "h", ["roger", "mfpoirier"], 1684, 1733, 111739, ["Marié à Madeleine Gaudet."]],
  ["mariecaissie1697", "Marie Caissie", "f", ["roger", "mfpoirier"], 1697, 1758, 151049, ["Mariée à Pierre Deveau."]],
  ["margueritecaissie1696", "Marguerite Quessy (Caissie)", "f", ["jean2", "abourgeois"], 1696, null, 119675, ["Mariée à François Mongeon."]],
  ["annecaissie1700", "Anne Caissie", "f", ["jean2", "abourgeois"], 1700, null, 87546, ["Mariée à Michel Boudreau, puis à Germain Hébert."]],
  ["jacquescaissie", "Jacques Caissie", "h", ["jean2", null], 1709, 1758, 424338, ["Fils de Cécile Hébert, la deuxième femme de Jean. Marié à Marie-Josèphe Olivier."], { d: "13 décembre 1758, en mer, pendant la déportation vers la France" }],
  ["brigittecaissie", "Brigitte Caissie", "f", ["jean2", null], 1711, 1742, 424339, ["Mariée à Antoine L'Enfant."]],
  ["mariecaissie1712", "Marie Caissie", "f", ["jean2", null], 1712, 1787, 421885, ["Mariée à Michel Grossin et à Charles Hébert."]],
  ["cecilecaissie", "Cécile Caissie", "f", ["jean2", null], 1714, 1768, 424345, ["Mariée trois fois."]],
  ["margueritecaissie1716", "Marguerite Caissie", "f", ["jean2", null], 1716, 1787, 424354, ["Mariée à Christophe Delaunay et à Joseph Le Prieur."]],
  ["madeleinecaissie", "Madeleine Caissie", "f", ["jean2", null], 1718, 1765, 424369, ["Mariée à Jean-Baptiste Abel et à Louis Lemonnier."]],
  ["annecaissie1720", "Anne Caissie", "f", ["jean2", null], 1720, null, 424372, ["Mariée à Louis Clémenceau."]],
  ["michelcaissie1721", "Michel Caissie", "h", ["jean2", null], 1721, null, 424374, ["Marié à Marguerite Henry."]],
  ["francoisecaissie", "Françoise Caissie", "f", ["jean2", null], 1723, 1764, 424380, ["Mariée à Claude Tandau."]],
  ["marieblanchecaissie", "Marie-Blanche Caissie", "f", ["jean2", null], 1726, 1758, 424385, ["Mariée à Charles Pothier."], { d: "13 décembre 1758, en mer, pendant la déportation vers la France" }],
  ["jeannecaissie", "Jeanne Caissie", "f", ["jean2", null], 1729, 1758, 424388, ["Mariée à Jean-Baptiste Butteau."]],
  ["paulcaissie", "Paul Caissie", "h", ["jean2", null], 1731, 1763, 424392, ["Marié trois fois."]],
  ["rosaliecaissie", "Rosalie Caissie", "f", ["jean2", null], 1733, 1808, 424397, ["Mariée à Raymond Léger."]],

  // Québec : enfants d'Armand (1732) et de Jean (1736)
  ["margueritequessy1774", "Marguerite Quessy", "f", ["armandquessy"], 1774, null, 2143191, ["Mariée à Antoine Letard."]],
  ["jeanquessy1769", "Jean Quessy", "h", ["jeanquessy"], 1769, null, 1391366, ["Marié à Suzanne Damien."]],
  ["marielouisequessy1773", "Marie-Louise Quessy", "f", ["jeanquessy"], 1773, 1847, 932860, ["Mariée à Joseph-Benoit Fortin."]],
  ["genevievequessy1780", "Geneviève Quessy", "f", ["jeanquessy"], 1780, null, 1461787, ["Mariée à François Lafontaine."]],
  ["felicitequessy", "Félicité Quessy", "f", ["jeanquessy"], 1784, 1816, 1010924, ["Mariée à Ambroise Leclerc."]],

  // Batiscan et Carleton : enfants de Nicolas (1743)
  ["madeleinequessy1775", "Madeleine-Marguerite Quessy", "f", ["nicolasquessy1743"], 1775, 1832, 783395, ["Mariée à Hyacinthe Rouillard."]],
  ["elisabethquessy", "Élisabeth Quessy", "f", ["nicolasquessy1743"], 1777, 1855, 482520, ["Mariée à François Brunel."]],
  ["josephcaissy", "Joseph Caissy", "h", ["nicolasquessy1743"], 1782, 1866, 659211, ["Parti s'établir en Gaspésie, il y a eu douze enfants avec Marie-Reine Bourg."], { b: "12 janvier 1782, Batiscan", m: "4 septembre 1810, Carleton", d: "19 janvier 1866, Carleton" }],
  ["nicolasquessy1784", "Nicolas Quessy", "h", ["nicolasquessy1743"], 1784, 1849, 1164978, ["Resté célibataire."]],
  ["louisequessy1785", "Louise Quessy", "f", ["nicolasquessy1743"], 1785, 1860, 752018, ["Mariée à Jean-Baptiste Beaufort."]],
  ["amandquessy", "Amand Quessy", "h", ["nicolasquessy1743"], 1786, 1868, 1269266, ["Cultivateur à Batiscan. Marié à Madeleine Quessy, puis à Euphémie Quessy."], { m: "4 septembre 1837, Batiscan (avec Euphémie)" }],
  ["urbainquessy", "Urbain Quessy", "h", ["nicolasquessy1743"], 1790, 1868, 1683174, ["Marié trois fois : à Marie Deslauriers, à Sophie Marchand et à Marie-Josephe Létourneau."], { b: "27 octobre 1790, Batiscan", d: "juillet 1868, Carleton" }],
  ["mariequessy1794", "Marie Quessy", "f", ["nicolasquessy1743"], 1794, 1849, 1699436, ["Mariée à Casimir Déry."]],
  ["judithquessy", "Judith Quessy", "f", ["nicolasquessy1743"], 1798, 1853, 1504575, ["Mariée à Jean-Paschal Grandmont."]],
  ["nicolascaissy", "Nicolas Caissy", "h", ["josephcaissy"], 1810, 1858, 2031739, ["Marié à Virginie Laviolette."]],
  ["edouardcaissy", "Édouard Caissy", "h", ["josephcaissy"], 1814, null, 1300415, ["Marié à Madeleine Godbout."]],
  ["abrahamcaissy", "Abraham Caissy", "h", ["josephcaissy"], 1816, 1895, 1576061, ["Marié à Marguerite Anglehart et à Judith Cyr."]],
  ["hippolytecaissie", "Hippolyte Caissie", "h", ["josephcaissy"], 1818, 1880, 1752811, ["Marié à Marie-Louise Offroy."]],
  ["josephcaissy1819", "Joseph Caissy", "h", ["josephcaissy"], 1819, 1885, 1989875, ["Marié à Marguerite Gauthier."]],
  ["marielouisecaissy", "Marie-Louise Caissy", "f", ["josephcaissy"], 1820, 1904, 2366084, ["Mariée à Charles-Dougall Stewart."]],
  ["lucillecaissy", "Lucille Caissy", "f", ["josephcaissy"], 1822, 1886, 658453, ["Mariée à Jean Guité."]],
  ["benonicaissy", "Bénoni-Benoit Caissy", "h", ["josephcaissy"], 1825, 1878, 1681839, ["Marié à Denise Allard."]],
  ["mariedenisecaissy", "Marie-Denise Caissy", "f", ["josephcaissy"], 1827, 1854, 2028119, ["Mariée à Jean-Louis Cyr."]],
  ["leandrecaissy", "Léandre Caissy", "h", ["josephcaissy"], 1831, 1907, 1468664, []],
  ["felixquessy", "Félix Quessy", "h", ["urbainquessy"], 1825, null, 1750120, ["Marié à Cécile Bernard."]],
  ["armandquessy1834", "Lamant-Armand Quessy", "h", ["urbainquessy"], 1834, null, 1750803, ["Marié à Ann Glaspey."]],
  ["olympequessy", "Olympe Quessy", "f", ["urbainquessy"], 1836, 1901, 1751405, ["Mariée à Guillaume Lévesque."]],
  ["margueritequessy1837", "Marguerite Quessy", "f", ["urbainquessy"], 1837, 1908, 1749158, ["Mariée à Jean-Louis Diotte."]],
  ["josephinequessy1839", "Joséphine Quessy", "f", ["urbainquessy"], 1839, 1896, 1749697, ["Mariée à Nabor Anglehart."]],
  ["xavierquessy", "Xavier Quessy", "h", ["urbainquessy"], 1841, 1930, 1683507, ["Marié à Clémentine Lebel.", "Il est aussi inscrit « Caissy-Quessy »."], { b: "26 janvier 1841, Carleton", d: "13 août 1930, Saint-Omer (Gaspésie)" }],
  ["johnquessy", "Jean « John » Quessy", "h", ["urbainquessy"], 1842, 1902, 1750403, ["Marié à Brigitte Turgeon."]],
  ["philomenequessy", "Philomène Quessy", "f", ["urbainquessy"], 1844, 1918, 1749194, ["Mariée à Fabien Audet."]],
  ["michelquessy1846", "Michel Quessy", "h", ["urbainquessy"], 1846, 1892, 1749182, ["Marié à Apolline Lévesque."]],
  ["fxquessy1837", "François-Xavier Quessy", "h", ["amandquessy", "euphemiequessy"], 1837, null, 1503494, ["Marié à Claire Lebœuf."], { b: "17 juin 1837, Batiscan", m: "28 janvier 1856, Batiscan" }],
  ["henriquessy1856", "Henri Quessy", "h", ["fxquessy1837"], 1856, null, 1581472, ["Marié à Célina St-Arnaud."]],
  ["henryquessy1879", "Henry Quessy", "h", ["henriquessy1856"], 1879, 1963, 1838012, ["Marié à Antoinette Thibault."]],
  ["hectorquessy1911", "Hector Quessy", "h", ["henryquessy1879"], 1911, 1981, 2189017, ["Marié à Yvette Tousignant."]],

  // Enfants de Joseph (1767) et Josephte Lafond
  ["pierrequessy1798", "Pierre Quessy dit Leblond", "h", ["josephquessy1767"], 1798, 1877, 1699688, ["Cultivateur. Marié à Angèle Lévesque.", "La plupart de ses enfants sont inscrits sous le seul nom de Leblond."], { m: "7 août 1827, Sainte-Anne-de-la-Pérade", d: "2 août 1877, Sainte-Anne-de-la-Pérade" }],
  ["luciequessy", "Lucie Quessy", "f", ["josephquessy1767"], 1800, null, 1698091, ["Mariée à Pierre Gervais."]],
  ["louisquessy1806", "Louis Quessy", "h", ["josephquessy1767"], 1806, null, 921330, ["Marié à Angélique Massicotte."]],
  ["laurentquessy", "Laurent Quessy", "h", ["josephquessy1767"], 1814, 1887, 678223, ["Marié à sa cousine Opportune Quessy, puis à Rose-de-Lima Trottier.", "Il est inhumé sous le nom de Laurent Leblond."], { b: "21 octobre 1814, Sainte-Geneviève-de-Batiscan", m: "22 octobre 1838, Batiscan (avec Opportune)", d: "8 septembre 1887, Sainte-Geneviève-de-Batiscan" }],
  ["georgesleblond", "Georges Leblond", "h", ["pierrequessy1798"], 1838, 1896, 1835945, ["Marié à Delphine Arcand."]],
  ["mariedeliaquessy", "Marie-Délia Quessy", "f", ["pierrequessy1798"], 1843, 1910, 2352119, ["Mariée à Hercule Germain."]],
  ["zotiquequessy", "Jean-Baptiste-Zotique Quessy", "h", ["pierrequessy1798"], 1846, null, 1764519, ["Marié à Emma Deveau."]],
  ["henriettequessy", "Henriette Quessy", "f", ["louisquessy1806"], 1834, null, 651494, ["Mariée à Urbain Boisvert."]],
  ["guillaumequessy", "Guillaume Quessy", "h", ["louisquessy1806"], 1836, null, 918994, ["Marié à Philomène Marchildon."], { b: "14 février 1836, Saint-Stanislas", m: "14 mai 1860, Saint-Stanislas" }],
  ["juliequessy1851", "Julie Quessy", "f", ["louisquessy1806"], 1851, null, 925530, ["Mariée à Soter Chavigny."]],
  ["florenceleblond", "Florence Leblond", "f", ["laurentquessy", "opportunequessy"], 1839, null, 1900426, ["Mariée à Samuel Thiffault."]],
  ["zeliequessy", "Zélie Quessy", "f", ["laurentquessy", "opportunequessy"], 1841, 1907, 2191087, ["Mariée à Joseph Houde."]],
  ["hubertquessy", "Hubert Quessy", "h", ["laurentquessy", "opportunequessy"], 1843, 1868, 2070420, ["Marié à Hélie Thiffault. Mort à 25 ans."]],
  ["amandaquessy", "Amanda Quessy", "f", ["hubertquessy"], 1868, 1905, 1977852, ["Mariée à Arthur Richer.", "Elle avait cinq mois à la mort de son père."]],

  // Enfants de Louis (1780) et de François dit Leblond (1787)
  ["josephlouisquessy", "Joseph-Louis Quessy", "h", ["louisquessy1780"], 1807, null, 2007370, ["Marié à Rachel Brousseau."]],
  ["narcissequessy", "Narcisse Quessy", "h", ["francoisquessy"], 1810, null, 1325264, ["C'est peut-être lui qui épouse Marguerite Bonami-Lespérance à Sorel en 1836."]],

  // Enfants de Jean-Baptiste (1784) : Marie Bigot, puis Marguerite Perron
  ["euphemiequessy", "Euphémie Quessy", "f", ["jeanbaptistequessy", null], 1812, 1890, 1269265, ["Mariée à Amand Quessy, le cousin de son père, puis à Louis Bouchard."]],
  ["elzearquessy", "Elzéar Quessy", "h", ["jeanbaptistequessy", null], 1813, 1858, 649660, ["Marié à Marie-Éléonore L'Heureux."], { b: "11 septembre 1813, Batiscan", m: "19 avril 1841, Batiscan", d: "13 janvier 1858, Saint-Narcisse" }],
  ["hectorquessy", "Hector Quessy", "h", ["jeanbaptistequessy", null], 1814, 1894, 1931808, ["Marié à Marie-Louise Pronovost."], { m: "5 novembre 1855, Sainte-Geneviève-de-Batiscan", d: "21 mars 1894, Lac-à-la-Tortue" }],
  ["victoirequessy", "Victoire Quessy", "f", ["jeanbaptistequessy", null], 1819, 1860, 1269244, ["Mariée à François Lefebvre."]],
  ["marcelquessy", "Antoine-Marcel Quessy", "h", ["jeanbaptistequessy", null], 1822, 1879, 1290116, ["Journalier et navigateur. Marié à Tharsile Cinq-Mars."], { b: "16 janvier 1822, Batiscan", m: "26 janvier 1847, Batiscan", d: "21 mai 1879, Batiscan" }],
  ["mariequessy1824", "Marie Quessy", "f", ["jeanbaptistequessy"], 1824, null, 1148713, ["Fille de Marguerite Perron. Mariée à Pierre Bordeleau."]],
  ["louisrenequessy", "Louis-René Quessy", "h", ["jeanbaptistequessy"], 1840, null, 1205125, ["Fils de Marguerite Perron. Marié à Marie Trottier."]],
  ["cesairequessy", "Marie-Césaire Quessy", "f", ["elzearquessy"], 1842, null, 649663, ["Mariée à Thomas Brouillette."]],
  ["adelaidequessy", "Adélaïde Quessy", "f", ["elzearquessy"], 1846, null, 921738, []],
  ["clarissequessy", "Clarisse Quessy", "f", ["elzearquessy"], 1847, 1887, 648122, ["Mariée à Joseph Gervais."]],
  ["elzearquessy1848", "Elzéar Quessy", "h", ["elzearquessy"], 1848, null, 921739, []],
  ["eutichianequessy", "Eutichiane Quessy", "f", ["elzearquessy"], 1852, null, 921745, []],
  ["nazairequessy", "Nazaire Quessy", "h", ["elzearquessy"], 1856, 1940, 0, ["Marié à Emma Despins, morte en 1904."], { b: "12 juillet 1856, Saint-Narcisse", m: "24 septembre 1882, Saint-Narcisse", d: "16 septembre 1940, Meriden, Connecticut" }],
  ["basilicequessy", "Basilice Quessy", "f", ["hectorquessy"], 1861, 1907, 2201677, ["Mariée à Léon Beauchemin et à Ludger Chaîné."]],
  ["luminaquessy", "Lumina Quessy", "f", ["hectorquessy"], 1869, 1900, 1931800, ["Mariée à Edmond Maurier."]],
  ["eugenequessy1871", "Eugène Quessy", "h", ["hectorquessy"], 1871, null, 1981647, ["Marié à Léocadie Pronovost."]],
  ["eugenequessy1855", "Eugène Quessy", "h", ["marcelquessy"], 1855, null, 1814203, ["Marié à Arthémise Keable."]],
  ["adelaquessy", "Adéla Quessy", "f", ["eugenequessy1855"], 1882, 1934, 1814209, ["Mariée à Edward Allard et à Oscar Lafond."]],

  // Petits-enfants de Joachim : par Trefflé et Georges, fils de Dominique
  ["theodulequessy", "Théodule Quessy", "h", ["trefflequessy", null], 1874, 1955, 2256277, ["Marié à Aurise Veillette."]],
  ["josephquessy1883", "Joseph Quessy", "h", ["trefflequessy", null], 1883, null, 1900350, ["Marié à Joséphine St-Arnaud."]],
  ["hormidasquessy", "Hormidas Quessy", "h", ["trefflequessy", null], 1887, null, 901211, ["Marié à Jeanne Massicotte."]],
  ["raymondquessy1892", "Raymond Quessy", "h", ["trefflequessy", null], 1892, null, 703499, ["Marié à Marie-Louise Thibault."]],
  ["alfredquessy1895", "Alfred Quessy", "h", ["trefflequessy", null], 1895, 1963, 74620, ["Marié à Annette Mathon."]],
  ["prosperquessy", "Prosper Quessy", "h", ["theodulequessy"], 1901, 1950, 2112946, ["Marié à Jeannette Fernet."]],
  ["rachelquessy", "Rachel Quessy", "f", ["josephquessy1883"], 1909, 1992, 1626737, ["Mariée à Cléophas Hallé."]],
  ["berthequessy", "Berthe Quessy", "f", ["josephquessy1883"], 1913, 1995, 1683636, ["Mariée à Lucien Veillette."]],
  ["yvonnequessy", "Yvonne Quessy", "f", ["josephquessy1883"], 1917, 1971, 2325372, ["Mariée à Joseph-Léopold Veillette."]],
  ["herminiequessy1893", "Herminie Quessy", "f", ["georgesquessy"], 1893, 1926, 1640383, ["Fille de Sophie Laquerre. Mariée à Johnny Bellefeuille et à Lucien Veillette."]],

  // Petits-enfants de Joachim : par Pierre (1815)
  ["francoisquessy1844", "François Quessy", "h", ["pierrequessy"], 1844, null, 1948978, ["Fils d'Émilie Brunelle. Marié à Eutychiane Marchildon."]],
  ["georgesquessy1861", "Georges Quessy", "h", ["pierrequessy"], 1861, null, 2084329, ["Marié à Marie-Arline Marchildon, puis à Amanda Thiffault."], { m: "4 juillet 1882, Sainte-Geneviève-de-Batiscan" }],
  ["pierrequessy1862", "Pierre Quessy", "h", ["pierrequessy"], 1862, null, 1791672, ["Journalier. Marié à Arline Pronovost."], { m: "17 avril 1883, Sainte-Geneviève-de-Batiscan" }],
  ["alphonsinequessy", "Marie-Alphonsine Quessy", "f", ["pierrequessy"], 1863, 1942, 1845434, ["Mariée à Joseph Paquin et à François-Xavier St-Arnaud."]],
  ["aureliequessy", "Aurélie Quessy", "f", ["francoisquessy1844"], 1873, 1944, 2294196, ["Mariée à Arthur Goyette."]],
  ["fxquessy1876", "François-Xavier Quessy", "h", ["francoisquessy1844"], 1876, null, 2297116, ["Marié à Victoria Kiolet."]],
  ["berthaquessy", "Bertha Quessy", "f", ["francoisquessy1844"], 1881, 1930, 2355669, ["Mariée à Wilbrod Dessureau."]],
  ["leopoldquessy", "Léon-Léopold Quessy", "h", ["georgesquessy1861"], 1887, 1973, 2348206, ["Marié à Agnès Chrétien."]],
  ["theotimequessy", "Théotime Quessy", "h", ["georgesquessy1861"], 1889, null, 2336991, ["Marié à Antoinette Deveau."]],
  ["brunoquessy", "Bruno Quessy", "h", ["georgesquessy1861"], 1891, 1964, 1349402, ["Marié à Cécile Lacroix."]],
  ["alfredquessy1892", "Alfred Quessy", "h", ["georgesquessy1861"], 1892, 1973, 2171091, ["Marié à Victorine Leblond."]],
  ["anselmequessy", "Anselme Quessy", "h", ["georgesquessy1861"], 1904, 1987, 2153116, ["Marié à Jeannette Lahaie. Leurs enfants ont vécu à Shawinigan."]],
  ["jeanpaulquessy", "Jean-Paul Quessy", "h", ["brunoquessy"], 1916, 2001, 1783563, ["Marié à Catherine Durand."]],
  ["aldeaquessy", "Aldéa Quessy", "f", ["pierrequessy1862"], 1885, null, 726877, ["Mariée à Charles Proulx."]],
  ["albertquessy", "Albert Quessy", "h", ["pierrequessy1862"], 1886, 1940, 2139116, ["Marié à Rose-Anna Champagne."]],
  ["marielouisequessy1888", "Marie-Louise Quessy", "f", ["pierrequessy1862"], 1888, null, 1794152, ["Mariée à Théotime Champagne."]],
  ["marierosequessy", "Marie-Rose Quessy", "f", ["pierrequessy1862"], 1890, 1957, 2139124, ["Mariée à Wilfrid Telmosse."]],
  ["octavequessy", "Octave Quessy", "h", ["pierrequessy1862"], 1892, 1975, 1791661, ["Marié à Séverine Champagne."]],
  ["louisphilippequessy", "Louis-Philippe Quessy", "h", ["pierrequessy1862"], 1905, 1964, 2047561, ["Marié à Marie-Aimée Mongrain."]],

  // Petits-enfants de Lubin : par Léger et Marcellin
  ["marieemmaquessy", "Marie-Emma Quessy", "f", ["legerquessy"], 1890, 1960, 1642341, ["Mariée à Sinaï Veillette."]],
  ["mariejeannequessy", "Marie-Jeanne Quessy", "f", ["legerquessy"], 1893, 1946, 2364491, ["Mariée à Martial Cadot."]],
  ["wilsonquessy", "Wilson Quessy", "h", ["marcellinquessy"], 1898, 1978, 2309006, ["Marié à Cécile McKenzie et à Isola Savard."]],
  ["albertquessy1935", "Albert Quessy", "h", ["wilsonquessy"], 1935, 1959, 2309003, ["Marié à Estelle Labonté. Mort à 24 ans."]],
];
for (const [id, n, x, par, ne, mort, pid, f, plus] of BRANCHES) {
  PROCHES[id] = { c: "q", n, par, x, ...(mort ? { y: [ne, mort] } : { b: String(ne) }), f,
    s: pid ? [["Nos Origines", "https://www.nosorigines.qc.ca/GenealogieQuebec.aspx?pid=" + pid]] : EMIGRANTS, ...plus };
}
