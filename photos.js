// Les images de l'application.
// PORTRAITS : la photo d'une personne, montrée sur sa fiche et dans l'arbre. { identifiant: { src, credit } }
//   Vie privée : jamais de photo d'une personne vivante sans son accord.
export const PORTRAITS = {
};

// IMAGES : des lieux, des cartes et des documents libres de droits. Ce ne sont jamais des portraits de la famille.
//   Réduites ou recadrées pour l’application.
//   src fichier · alt description · legende · credit [auteur et licence, adresse de la source]
//   devine : la bonne réponse quand l’image sert dans le quiz
//   qui : identifiants visés en premier · lieux : montrée aussi à ceux qui y sont nés, mariés ou morts
export const IMAGES = [
  { id: "portroyal", src: "photos/portroyal.jpg", w: 405, h: 276, alt: "Dessin ancien d'un ensemble de bâtiments de bois autour d'une cour",
    legende: "L'habitation de Port-Royal, en Acadie, dessinée par Champlain vers 1612.", credit: ["Samuel de Champlain, domaine public", "https://commons.wikimedia.org/wiki/File:Port_Royal,_Nova_Scotia_-_circa_1612_-_Project_Gutenberg_etext_20110.jpg"],
    qui: ["roger", "mfpoirier"], lieux: ["Port-Royal"] },
  { id: "acadie", src: "photos/acadie.jpg", w: 1000, h: 642, alt: "Carte ancienne de l'Acadie en noir et blanc",
    legende: "L'Acadie sur une carte française de 1757.", credit: ["Jacques-Nicolas Bellin, domaine public", "https://commons.wikimedia.org/wiki/File:Acadie_1757.gif"],
    qui: ["jean2"], lieux: ["Beaubassin", "Acadie", "Cap-de-Sable"] },
  { id: "deportation", src: "photos/deportation.jpg", w: 753, h: 432, alt: "Tableau d'une foule rassemblée devant une église au bord de l'eau",
    legende: "La déportation des Acadiens à Grand-Pré, imaginée par un peintre en 1893.", credit: ["George Craig, domaine public", "https://commons.wikimedia.org/wiki/File:Deportation_Grand-Pr%C3%A9.jpg"],
    qui: ["jean3", "josephq", "theotiste", "mbourgeois"], lieux: [] },
  { id: "filles", src: "photos/filles.jpg", w: 1000, h: 605, alt: "Peinture de jeunes femmes accueillies par des soldats et des notables",
    legende: "L'arrivée de Filles du roi à Québec en 1667, imaginée par un peintre.", credit: ["C. W. Jefferys, domaine public", "https://commons.wikimedia.org/wiki/File:The_Arrival_of_the_French_Girls_at_Quebec,_1667_-_C.W._Jefferys.jpg"],
    qui: ["lgargottin", "chamois"], lieux: [] },
  { id: "canot", src: "photos/canot.jpg", w: 1000, h: 554, alt: "Peinture d'un grand canot d'écorce sur un lac dans la brume",
    legende: "Des voyageurs en canot sur le lac Supérieur, peints en 1869.", credit: ["Frances Anne Hopkins, domaine public", "https://commons.wikimedia.org/wiki/File:Canoes_in_a_Fog,_Lake_Superior.jpg"],
    qui: ["jbbertrand", "mjbronsard", "ffrigon"], lieux: [] },
  { id: "rochelle", src: "photos/rochelle.jpg", w: 1000, h: 628, alt: "Tableau d'un port animé avec des bateaux et deux tours",
    legende: "Le port de La Rochelle, peint en 1762.", credit: ["Joseph Vernet, domaine public", "https://commons.wikimedia.org/wiki/File:Vernet_-_Vue_du_port_de_la_Rochelle.jpg"],
    qui: ["danielp"], lieux: ["La Rochelle"], devine: "La Rochelle" },
  { id: "habitant", src: "photos/habitant.jpg", w: 640, h: 420, alt: "Peinture d'une ferme de bois en hiver avec un traîneau et un cheval",
    legende: "Une ferme du Bas-Canada en hiver, peinte en 1856.", credit: ["Cornelius Krieghoff, domaine public", "https://commons.wikimedia.org/wiki/File:%27The_Habitant_Farm%27_,_oil_on_canvas_painting_by_Cornelius_Krieghoff,_1856,_National_Gallery_of_Canada.jpg"],
    qui: ["gedeon", "mathilde"], lieux: [] },
  { id: "batiscan", src: "photos/batiscan.jpg", w: 1000, h: 373, alt: "Le fleuve Saint-Laurent vu du quai, avec une petite tour de signal",
    legende: "Le fleuve Saint-Laurent au quai de Batiscan, en 2024.", credit: ["Veillg1, CC0", "https://commons.wikimedia.org/wiki/File:Batiscan_(Qu%C3%A9bec)-Vue_vers_l%27est_sur_la_rive_nord_du_fleuve_Saint-Laurent_%C3%A0_la_hauteur_du_hangar_fluvial-2024-10-06.jpg"],
    qui: ["joachim"], lieux: ["Batiscan"], devine: "Batiscan" },
  { id: "genevieve", src: "photos/genevieve.jpg", w: 1000, h: 750, alt: "Église de pierre à deux clochers derrière des maisons",
    legende: "L'église de Sainte-Geneviève-de-Batiscan, en 2010.", credit: ["Harfang, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Sainte-Genevi%C3%A8ve_de_Batiscan.jpg"],
    qui: [], lieux: ["Sainte-Geneviève-de-Batiscan"], devine: "Sainte-Geneviève-de-Batiscan" },
  { id: "narcisse", src: "photos/narcisse.jpg", w: 1000, h: 760, alt: "Grande église de pierre à deux clochers sous un ciel bleu",
    legende: "L'église de Saint-Narcisse, en 2011.", credit: ["Bernard Gagnon, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint-Narcisse_01.jpg"],
    qui: [], lieux: ["Saint-Narcisse"], devine: "Saint-Narcisse" },
  { id: "eboulements", src: "photos/eboulements.jpg", w: 1000, h: 750, alt: "Collines enneigées et ciel rose au-dessus du fleuve",
    legende: "Les Éboulements à l'aube, en 2004.", credit: ["Jean-Philippe Tremblay, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Les_%C3%89boulements_%C3%A0_l%27aube_l%27hiver.jpg"],
    qui: [], lieux: ["Les Éboulements"] },
  { id: "eboulements2", src: "photos/eboulements2.jpg", w: 1000, h: 666, alt: "Village et son clocher sur une colline enneigée",
    legende: "Le village des Éboulements, en 2016.", credit: ["Cephas, CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Les_Eboulements_2016.JPG"],
    qui: [], lieux: ["Les Éboulements"], devine: "Les Éboulements" },
  { id: "cap", src: "photos/cap.jpg", w: 1000, h: 977, alt: "Basilique de pierre au toit pointu vert-de-gris",
    legende: "La basilique Notre-Dame-du-Cap, au Cap-de-la-Madeleine, en 2009.", credit: ["Saffron Blaze, CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Basilique_Notre-Dame_du_Cap.jpg"],
    qui: [], lieux: ["Cap-de-la-Madeleine"], devine: "Cap-de-la-Madeleine" },
  { id: "shawinigan", src: "photos/shawinigan.jpg", w: 1000, h: 640, alt: "Rue de terre bordée de maisons à galeries, avec une charrette à cheval",
    legende: "La 3e Rue à Shawinigan, vers 1914.", credit: ["Carte postale, BAnQ, domaine public", "https://commons.wikimedia.org/wiki/File:3e_rue,_Shawinigan_falls_BAnQ_CP_023683_CON.jpg"],
    qui: ["robert"], lieux: ["Shawinigan"], devine: "Shawinigan" },
  { id: "briqueterie", src: "photos/briqueterie.jpg", w: 1000, h: 757, alt: "Briqueterie de bois au bord d'une voie ferrée",
    legende: "Une briqueterie de Shawinigan, vers 1900.", credit: ["Photographe inconnu, domaine public", "https://commons.wikimedia.org/wiki/File:Briqueterie_%C3%A0_Shawinigan.jpg"],
    qui: [], lieux: ["Shawinigan"] },
];
