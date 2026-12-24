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
  trefflequessy: { c: "q", n: "Trefflé Quessy", par: ["dominiquequessy", "josephtequessy"], x: "h", m: "1873", f: ["Marié à Élise Adam, la sœur d'Aurélie."], s: EMIGRANTS },
  herminiequessy: { c: "q", n: "Herminie Quessy", par: ["trefflequessy", null], x: "f", y: [1885, 1919], b: "30 avril 1885, Saint-Narcisse", m: "14 août 1906, Saint-Narcisse", d: "24 juillet 1919, Saint-Narcisse", f: ["Mariée à Philippe Landry. Le couple a vécu à Providence, au Rhode Island."], s: EMIGRANTS },

  // Enfants de Casimir Trépanier et Marguerite Arsenault
  narcissetrepanier: { c: "q", n: "Narcisse Trépanier", par: ["n863128", "n856440"], x: "h", b: "11 juillet 1835, Saint-Stanislas", m: "24 septembre 1855, Saint-Narcisse", f: ["Marié à Éléonore Drouin, puis à Séraphine Garceau."], s: EMIGRANTS },
  legertrepanier: { c: "q", n: "Léger Trépanier", par: ["n863128", "n856440"], x: "h", y: [1838, 1920], b: "24 septembre 1838, Saint-Stanislas", m: "30 juillet 1861, Saint-Narcisse", d: "1920, Hérouxville", f: ["Trois fois marié et deux fois veuf, il a vécu au Connecticut après 1885."], s: EMIGRANTS },

  // Autres frères et sœurs nommés dans les fiches
  benoitstarnaud: { c: "s", n: "Benoit St-Arnaud", par: ["ferdinand", "amanda"], x: "h", f: ["Son neveu Benoit Quessy porte probablement son prénom."] },
  lucejean: { c: "j", n: "Luce Jean", par: ["ernest", "mvperron"], x: "f", b: "1895", f: ["Née le même jour que Clovis : probablement des jumeaux."] },
  clovisjean: { c: "j", n: "Clovis Jean", par: ["ernest", "mvperron"], x: "h", b: "1895", f: ["Né le même jour que Luce : probablement des jumeaux."] },
  euphrosinebertrand: { c: "s", n: "Euphrosine Bertrand dit St-Arnaud", par: ["josbertrand", "mgermain"], x: "f", b: "8 septembre 1815, Sainte-Geneviève-de-Batiscan", f: ["Jumelle de Jean-Baptiste."] },
};
