// Les proches qui ne sont pas des ancêtres directs : frères et sœurs, oncles et tantes, cousins.
// Mêmes champs que dans donnees.js, plus x : "h" ou "f" (absent si on ne sait pas).
// « par » suffit pour les relier : l'application en déduit les frères, sœurs, oncles, tantes et cousins.
// Demi-frère ou demi-sœur : null à la place de l'autre parent. Identifiant : lettres minuscules et chiffres seulement.
// Vie privée : pour une personne possiblement vivante, le nom seulement, sauf accord de la famille.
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
  donatquessy: { c: "q", n: "Donat Quessy", par: ["po", "ev"], x: "h", y: [1894, 1969], f: ["Marié à Alice Lanouette."] },
  arthurquessy: { c: "q", n: "Arthur Quessy", par: ["po", "ev"], x: "h", y: [1898, 1899] },
  antoinettequessy: { c: "q", n: "Antoinette Quessy", par: ["po", null], x: "f", y: [1902, 1932], f: ["Demi-sœur de Walter, fille d'Éléonore Cossette. Mariée à Samuel Trépanier."] },

  // Enfants de Gédéon Quessy
  adelinequessy: { c: "q", n: "Adeline Quessy", par: ["gedeon", "mathilde"], x: "f", b: "vers 1865", f: ["Mariée à François Cossette."] },
  louisquessy: { c: "q", n: "Louis Quessy", par: ["gedeon", "mathilde"], x: "h", y: [1868, 1943], f: ["Marié à Mélanda Jacob, puis à Audiana Tessier."] },

  // Enfants de Lubin Quessy
  legerquessy: { c: "q", n: "Léger Quessy dit Leblond", par: ["lubin", "victoire"], x: "h", y: [1842, 1911], f: ["Cultivateur, mort à Lac-à-la-Tortue."] },
  eugenequessy: { c: "q", n: "Eugène Quessy", par: ["lubin", "victoire"], x: "h", b: "1844", f: ["Marié à Angèle Arsenault, puis à Rose-Délima Veillette."] },
  elzirequessy: { c: "q", n: "Elzire Quessy", par: ["lubin", "victoire"], x: "f", b: "1847", f: ["Mariée à Édouard Bissonnette."] },
  marcellinquessy: { c: "q", n: "Marcellin Quessy", par: ["lubin", "victoire"], x: "h", y: [1849, 1914], f: ["Marié à Philomène Rousseau."] },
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
  opportunequessy: { c: "q", n: "Opportune Quessy", par: ["joachim", "therese"], x: "f", y: [1813, 1847], f: ["Mariée à Laurent Quessy."] },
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

  // Autres frères et sœurs nommés dans les fiches
  benoitstarnaud: { c: "s", n: "Benoit St-Arnaud", par: ["ferdinand", "amanda"], x: "h", f: ["Son neveu Benoit Quessy porte probablement son prénom."] },
  lucejean: { c: "j", n: "Luce Jean", par: ["ernest", "mvperron"], x: "f", b: "1895", f: ["Née le même jour que Clovis : probablement des jumeaux."] },
  clovisjean: { c: "j", n: "Clovis Jean", par: ["ernest", "mvperron"], x: "h", b: "1895", f: ["Né le même jour que Luce : probablement des jumeaux."] },
  euphrosinebertrand: { c: "s", n: "Euphrosine Bertrand dit St-Arnaud", par: ["josbertrand", "mgermain"], x: "f", b: "8 septembre 1815, Sainte-Geneviève-de-Batiscan", f: ["Jumelle de Jean-Baptiste."] },
};
