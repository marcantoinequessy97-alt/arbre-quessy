// L'onglet ADN : ce que disent les signatures publiées pour des ancêtres de l'arbre.
// Règle : on parle des ancêtres et des lignées. Aucun résultat de test d'une personne vivante n'est nommé ici.
const FG = "https://www.francogene.com/";
const PERES = ["FrancoGène, signatures ADN des lignées paternelles", FG + "triangulation/y.php"];
const MERES = ["FrancoGène, signatures ADN des lignées maternelles", FG + "triangulation/mt.php"];
const FICHE_ROGER = ["FrancoGène, fiche ADN de Roger Quessy et Marie-Françoise Poirier", FG + "ymtx/gfangfna.php?no=84041"];

// [personne, signature, groupe]. On garde seulement les couples du catalogue qui sont les mêmes que dans l'arbre.
export const SIGNATURES = {
  pere: [
    ["roger", "R1b-FGC5628/Y4010", FICHE_ROGER],
    ["n940573", "C2-Z30754"], ["n4671", "G2-BY196985"], ["n3544", "R1b-A1090"], ["n1214", "R1b-FT202318"], ["n3934", "R1b-FTA73557"],
    ["n1743", "R1b-FT188522"], ["n5076", "R1b-Z16868"], ["n1016", "R1b-FTB59434"], ["n3327", "R1b-FT397034"], ["n3957", "I1-FTC28328"],
    ["n1537", "R1b-CTS12023/DF95"], ["n1551", "R1b-FTB62462"], ["n644", "R1b-BY67350"], ["n2579", "R1b-FT421641"], ["n16185", "R1b-FGC22538"],
    ["n8152", "R1b-FTA73560"], ["n8164", "R1b-FT36442"], ["n1115842", "R1b-S8469"], ["n19097", "J2-Z15977"], ["n33464", "I1-L338/S1954"],
    ["n940586", "R1b-BY53580"], ["n7778", "R1b-FT273461"], ["n18526", "J2-BY63672"],
  ],
  mere: [
    ["flanglois", "H44a1"], ["n4291", "H44a1"], ["n86243", "A2"], ["mfpoirier", "HV4a1a4", FICHE_ROGER], ["n631758", "HV4a1a4"],
    ["n33465", "X2b4"], ["n691155", "U6a7a"], ["n5733", "T2c1d-T152C!"], ["n940599", "H14b1"], ["n650307", "H4a1"], ["n115167", "H5a1"],
    ["n8165", "H3a1"], ["n8156", "H13a1a4"], ["n51840", "H1c3b"], ["jmotin", "H3q"], ["n1354", "K1a"], ["n4672", "K1a4a1"],
    ["n1017", "J2b1a1"], ["n5077", "U5b1f1a"], ["n3545", "T2b3-C151T"], ["lgargottin", "V"], ["n776", "J1c5a1"],
  ],
};
export const signatureDe = (id) => {
  for (const sorte of ["pere", "mere"]) { const s = SIGNATURES[sorte].find((x) => x[0] === id); if (s) return { sorte, signature: s[1], source: s[2] || (sorte === "pere" ? PERES : MERES) }; }
};

const DECOUVERTES = [
  { qui: "roger", mot: "Irlande", titre: "Roger venait du sud-ouest de l'Irlande", degre: "Probable",
    texte: "Quatre hommes qui descendent de lui de père en fils ont la même signature, R1b-L226, le « type irlandais III ». Elle se concentre dans les comtés de Clare, de Limerick et de Tipperary. C'est celle de la parenté du roi Brian Boru.",
    limite: "La signature est déduite en comparant les quatre tests. Elle désigne une région, pas les parents de Roger.", s: FICHE_ROGER, plus: ["#roger", "Lire l'enquête sur Roger"] },
  { qui: "roger", mot: "Limerick", titre: "Un cousin lointain : l'ancêtre de Louis Riel", degre: "Indice",
    texte: "Jean-Baptiste Riel dit l'Irlande, l'ancêtre de Louis Riel, est dans le même rameau rare que Roger. Son acte de mariage de 1704 dit d'où il vient : la paroisse Saint-Pierre, dans la ville de Limerick. C'est l'indice le plus concret sur le coin de pays de Roger.",
    limite: "Le lien entre les deux hommes peut remonter à plusieurs siècles. Et aucune lignée Casey connue n'a été trouvée dans ce rameau.", s: ["FrancoGène, fiche ADN de Jean-Baptiste Riel dit l'Irlande", FG + "ymtx/gfangfna.php?no=008370"] },
  { qui: "n86243", mot: "Premières Nations", titre: "Une aïeule autochtone", degre: "Probable",
    texte: "Les descendantes de Marie-Christine Hautbois, de mère en fille, portent la signature A2. Ce groupe est celui de peuples des Amériques. Sa mère était donc autochtone elle aussi.",
    limite: "L'ADN ne dit pas de quelle nation elle venait.", s: MERES },
  { qui: "n5008", mot: "Québec", titre: "De Marc-Antoine à Hélène Desportes, de mère en fille", degre: "Probable",
    texte: "En remontant seulement les mères, l'arbre arrive à Hélène Desportes, qui serait le premier enfant de parents européens né à Québec. Sa mère, Françoise Langlois, a une signature publiée : H44a1.",
    limite: "C'est la signature attendue si chaque lien de l'arbre est exact. Seul un test le confirmerait.", s: MERES, plus: ["#adn-mere", "Voir toute la lignée"] },
  { qui: "n940573", mot: "Acadie", titre: "Le secret des Doucet", degre: "Probable",
    texte: "Les hommes qui portent le nom Doucet depuis l'Acadie ont un chromosome Y autochtone. Le Germain Doucet qui a continué le nom n'était donc probablement pas le fils par le sang du commandant de Port-Royal.",
    limite: "L'arbre passe par Marguerite Doucet, pas par ce Germain. La lignée ne change donc pas.", s: PERES },
  { qui: "n33465", mot: "Mythe corrigé", titre: "Radegonde Lambert n'était pas autochtone", degre: "Probable",
    texte: "On a souvent écrit qu'elle était mi'kmaq. Sa signature, X2b4, est européenne. Sa mère venait donc très probablement de France.",
    limite: "La signature parle seulement de sa lignée maternelle.", s: ["DNAeXplained, X2b4 est européen", "https://dna-explained.com/2016/09/14/haplogroup-x2b4-is-european-not-native-american/"] },
  { qui: "n691155", mot: "Longue route", titre: "Edmée Lejeune et l'Afrique du Nord", degre: "Contexte",
    texte: "Sa signature est U6a7a. Le groupe U6 se trouve surtout en Afrique du Nord, et aussi en Espagne et au Portugal. Une aïeule très lointaine d'Edmée, de mère en fille, venait donc probablement de ce côté de la Méditerranée.",
    limite: "Cela peut remonter à des milliers d'années. Edmée elle-même a pu naître en France.", s: ["BMC Genetics, étude sur le groupe U6", "https://link.springer.com/article/10.1186/1471-2156-4-15"] },
  { qui: "n4291", mot: "Deux sœurs", titre: "Marguerite et Françoise Langlois, même signature", degre: "Concorde",
    texte: "Marguerite, la femme d'Abraham Martin, et Françoise, la mère d'Hélène Desportes, sont dites sœurs. Le catalogue leur donne la même signature maternelle, H44a1, comme on s'y attend pour deux sœurs. Elles sont toutes les deux dans l'arbre.",
    limite: "Une même signature est normale entre sœurs, mais ne le prouve pas à elle seule.", s: MERES },
  { qui: "mfpoirier", mot: "Acadie", titre: "La mère de la première Quessy", degre: "Probable",
    texte: "Marie-Françoise Poirier, la femme de Roger, était la fille de Jean Poirier et de Jeanne Chebrat, selon le généalogiste Denis Beauregard. Le catalogue donne à la mère et à la fille la même signature, HV4a1a4, un groupe européen.",
    limite: "La signature de Marie-Françoise est prédite à partir de sa parenté, pas mesurée. Elle ne prouve donc pas le lien.", s: FICHE_ROGER, plus: ["#p-n631758", "Voir Jeanne Chebrat"] },
];

const VUES = [["mere", "De mère en fille"], ["pere", "De père en fils"], ["tous", "De tous côtés"]];

export function ongletAdn({ P, RACINE, main, esc, nom, nomCourt, annees, medaillon, enfant, sansAccent }, depart) {
  const lien = ([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;
  const connu = (x) => x && P[x]?.n;
  // Les mères, de la plus ancienne à Marc-Antoine
  const mamans = [RACINE];
  while (connu(P[mamans[0]].par?.[1])) mamans.unshift(P[mamans[0]].par[1]);
  // La lignée des Quessy, de Roger à Marc-Antoine
  const quessy = ["roger"];
  while (enfant(quessy[quessy.length - 1])) quessy.push(enfant(quessy[quessy.length - 1]));

  const maillon = (id, i, texte = "", classe = "") => `<li class="${classe}" style="--i:${i}"><a href="#p-${id}">${medaillon(id)}<span><b>${esc(nomCourt(id))}</b><small>${esc(texte || annees(id))}</small></span></a></li>`;
  const chaine = {
    mere: () => {
      const s = signatureDe(mamans[0]);
      return `<p>Chaque mère donne son <b>ADN mitochondrial</b> à tous ses enfants, mais seules ses filles le transmettent. En suivant les mères, on remonte ${mamans.length - 1} générations.</p>
        ${s ? `<p class="signature"><small>Signature publiée pour ${esc(nom(mamans[0]))}</small><b>${esc(s.signature)}</b></p>` : ""}
        <ol class="helice rose">${mamans.map((id, i) => maillon(id, i, id === "n5008" ? "Peut-être le premier enfant de parents européens né à Québec" : "")).join("")}</ol>
        <p class="pale">Personne de la famille proche n'a donné de test pour ce site. C'est la signature attendue si chaque lien de l'arbre est exact.</p>`;
    },
    pere: () => {
      const coupe = quessy.findIndex((id, i) => i && P[id].par[0] !== quessy[i - 1]);
      const fin = coupe < 0 ? quessy.length : coupe;
      // La coupure se fait après la première femme de la chaîne : elle n'a pas de chromosome Y.
      const femme = fin - 1;
      return `<p>Un père donne son <b>chromosome Y</b> à ses fils seulement. Il suit donc souvent le nom de famille.</p>
        <p class="signature"><small>Signature publiée pour Roger Quessy</small><b>R1b-L226</b></p>
        <ol class="helice bleue">${quessy.slice(0, femme).map((id, i) => maillon(id, i, id === "roger" ? "Né vers 1648 en Irlande" : "")).join("")}
          <li class="coupure" style="--i:${femme}"><span><b>Le chromosome Y des Quessy s'arrête ici pour ${esc(nomCourt(quessy[femme]).split(" ")[0])}</b><small>Une fille n'en reçoit pas. Marc-Antoine a reçu celui de son père, un Lamothe.</small></span></li></ol>
        <p class="pale">Du côté des Lamothe, l'arbre s'arrête à Yvan. On ne peut donc y relier aucune signature pour l'instant.</p>`;
    },
    tous: () => `<p>Le reste de l'ADN vient de tous les ancêtres, mais il est coupé en deux à chaque génération. Reculez dans le temps pour voir ce qu'il en reste.</p>
      <div class="reculer"><output id="dose" for="recul"></output>
        <input id="recul" type="range" min="1" max="12" value="1" aria-label="Nombre de générations en arrière"><div class="bornes" aria-hidden="true"><span>Sa mère</span><span>Roger</span></div></div>
      <p class="pale">Moyennes calculées pour une seule lignée. Un ancêtre qui revient par plusieurs branches peut avoir laissé un peu plus. ${lien(["Source : Graham Coop, généticien", "https://gcbias.org/2013/11/04/how-much-of-your-genome-do-you-inherit-from-a-particular-ancestor/"])}</p>`,
  };

  main.innerHTML = `<section class="bande adn-tete"><div class="brins" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="--n:${i}"></i>`).join("")}</div>
      <h1>Ce que dit l'ADN</h1><p>Des descendants d'aujourd'hui ont fait des tests. Leurs résultats publiés parlent de ${SIGNATURES.pere.length + SIGNATURES.mere.length} ancêtres de cet arbre.</p></section>
    <div class="cadre adn">
      <h2 id="lignees">Suivez l'ADN dans la famille</h2>
      <div class="choix-adn" role="group" aria-label="Sorte d'ADN">${VUES.map(([v, t]) => `<button data-vue="${v}">${t}</button>`).join("")}</div>
      <div id="chaine" aria-live="polite"></div>
      <h2>Ce qu'on a découvert</h2>
      ${DECOUVERTES.map((d) => `<details class="decouverte"><summary><em>${esc(d.mot)}</em><b>${esc(d.titre)}</b><span>${esc(d.degre)}</span></summary>
        <p>${esc(d.texte)}</p><p class="limite"><b>À savoir :</b> ${esc(d.limite)}</p><p class="suite-adn"><a class="bouton" href="#p-${d.qui}">Voir ${esc(nomCourt(d.qui))}</a>${d.plus ? `<a class="bouton" href="${d.plus[0]}">${esc(d.plus[1])}</a>` : ""}</p><small>Source : ${lien(d.s)}</small></details>`).join("")}
      <details class="decouverte toutes"><summary><em>Pour les curieux</em><b>Toutes les signatures</b><span>${SIGNATURES.pere.length + SIGNATURES.mere.length} ancêtres</span></summary>
      <label class="filtre"><span>Chercher un nom ou un groupe</span><input id="filtre" type="search" placeholder="Cloutier, H44a1..." autocomplete="off"></label>
      <div id="signatures"></div></details>
      <h2>Pour aller plus loin</h2>
      <p>Un homme né Quessy, de père en fils, pourrait faire un test complet du chromosome Y. En le comparant aux Casey d'Irlande, on pourrait trouver la bonne famille.</p>
      <p>Un test touche aussi la parenté de la personne. Il vaut mieux en parler en famille avant, et ne rien publier sans l'accord de celui ou celle qui l'a fait.</p>
      <details><summary>D'où viennent ces informations?</summary><ul class="sources">${[PERES, MERES, FICHE_ROGER, ["Projet R-L226 de FamilyTreeDNA", "https://www.familytreedna.com/groups/r-l226-project/about/background"]].map((s) => `<li>${lien(s)}</li>`).join("")}</ul><p class="pale">Le catalogue de Denis Beauregard relie une signature à un ancêtre quand plusieurs descendants testés concordent. Certaines entrées sont prédites ou reposent sur peu de tests.</p></details>
    </div>`;

  const $ = (s) => main.querySelector(s);
  function montrer(vue) {
    main.querySelectorAll("[data-vue]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.vue === vue));
    $("#chaine").innerHTML = chaine[vue]();
    if (vue === "tous") { $("#recul").addEventListener("input", doser); doser(); }
  }
  function doser() {
    const k = +$("#recul").value, id = quessy[quessy.length - 1 - k], part = 100 / 2 ** k;
    // Coop : environ 22 + 33(k - 1) morceaux, répartis entre 2^(k - 1) ancêtres. La chance de n'en recevoir aucun suit une loi de Poisson.
    const rien = Math.round(100 * Math.exp(-(22 + 33 * (k - 1)) / 2 ** (k - 1)));
    const pct = part.toLocaleString("fr-CA", { maximumFractionDigits: part < 0.1 ? 3 : part < 10 ? 1 : 0 });
    $("#dose").innerHTML = `<a href="#p-${id}">${medaillon(id)}<b>${esc(nomCourt(id))}</b></a><strong>${pct} %</strong><span>de l'ADN de Marc-Antoine, en moyenne${k > 1 ? `, soit 1 partie sur ${(2 ** k).toLocaleString("fr-CA")}` : ""}</span>
      <i class="jauge"><i style="width:${Math.max(part, 0.4)}%"></i></i><span>${rien < 1 ? "Il en reste toujours un peu." : `Environ ${rien} chances sur 100 qu'il n'en reste rien du tout.`}</span>`;
  }
  function lister() {
    const mot = sansAccent($("#filtre").value.trim());
    const bloc = (sorte, titre) => {
      const l = SIGNATURES[sorte].filter(([id, s]) => connu(id) && sansAccent(`${nom(id)} ${s}`).includes(mot));
      return l.length ? `<h3>${titre}</h3><ul class="liste-adn">${l.map(([id, s]) => `<li><a href="#p-${id}"><b>${esc(nomCourt(id))}</b><code>${esc(s)}</code></a></li>`).join("")}</ul>` : "";
    };
    $("#signatures").innerHTML = bloc("mere", "Lignées maternelles") + bloc("pere", "Lignées paternelles") || `<p class="pale">Rien ne correspond. Essayez un autre mot.</p>`;
  }
  main.querySelector(".choix-adn").addEventListener("click", (e) => { const v = e.target.dataset.vue; if (v) montrer(v); });
  $("#filtre").addEventListener("input", lister);
  montrer(chaine[depart] ? depart : "mere"); lister();
}
