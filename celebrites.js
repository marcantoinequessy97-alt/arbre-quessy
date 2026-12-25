// Les célébrités qui descendent d'un même ancêtre que Marc-Antoine.
// Chaque lien est pris dans une source publiée, et le chemin de Marc-Antoine est calculé dans l'arbre.
// Rien n'est inventé : quand la source ne donne pas toutes les générations, on le dit.

const S = {
  perche: (p, t) => [t, `https://www.perche-quebec.com/${p}`],
  prestige: ["Magazine Prestige, Madonna descend d'Abraham Martin", "https://magazineprestige.com/madonna-la-reine-de-la-pop-descend-d-abraham-martin/"],
  tfcg: ["The French-Canadian Genealogist, Madonna", "https://www.tfcg.ca/madonna-french-canadian-ancestry"],
  ancestry: ["Ancestry.ca, Bieber, Gosling et Lavigne sont cousins", "https://www.newswire.ca/news-releases/maybe-talent-runs-in-the-family---superstars-bieber-gosling-and-lavigne-are-cousins-ancestryca-510912101.html"],
  beyonce: ["The French-Canadian Genealogist, les racines acadiennes de Beyoncé", "https://www.tfcg.ca/beyonces-acadian-roots"],
};

// [id, nom, qui, pays, ancêtre dans l'arbre, ce qu'on dit de l'ancêtre, sa descendance (du plus ancien à la célébrité), note, sources]
export const CELEBRES = [
  ["dion", "Céline Dion", "Chanteuse", "Québec", "n3544", "Jean Guyon, maître maçon venu du Perche en 1634",
    ["Jean Guyon (1619-1694)", "Pierre Guyon (1670-1697)", "Louis Guyon (né en 1697)", "Joseph-Joachim Guyon (1728-1793)", "Joseph Dion (1781-1810)", "Joseph Dion (1804-1876)", "Joseph Dion (1833-1905)", "Adélard Dion (vers 1870-1940)", "Joseph-Charles-Adélard Dion (1895-1957)", "Adhémar Dion (1923-2003)", "Céline Dion (née en 1968)"],
    "Une partie des descendants de Jean Guyon ont changé leur nom en Dion. Sa mère descend du même couple, ce qui est rare.",
    [S.perche("celine-dion/individus/celine-dion-en.htm", "Perche-Québec, Céline Dion")]],
  ["madonna", "Madonna", "Chanteuse", "États-Unis", "n644", "Julien Fortin, né en 1621 dans la Sarthe",
    ["Charles Fortin (1656-1735)", "Louis Fortin (1690-1749)", "Augustin-Magloire Fortin (1739-1800)", "Augustin Fortin (1786-1870)", "Narcisse Fortin (mort en 1896 au Michigan)", "Narcisse-Nelson Fortin (1860-1903)", "Willard Fortin (1903-1959)", "Madonna Louise Fortin (1933-1963)", "Madonna (née en 1958)"],
    "Sa mère s'appelait Madonna Fortin. Marc-Antoine descend de Jacques Fortin, le frère de Charles. Les deux sources diffèrent sur un prénom à la cinquième génération.",
    [S.perche("madonna/individus/madonna.htm", "Perche-Québec, Madonna"), S.tfcg, S.prestige]],
  ["leon", "Le pape Léon XIV", "Pape", "États-Unis", "n775", "Gaspard Boucher, parti de Mortagne-au-Perche vers 1634",
    ["Pierre Boucher (1622-1717)", "Lambert Boucher de Grandpré (1656-1699)", "Louis Boucher de Grandpré (baptisé en 1695)", "Charles-Louis Boucher de Grandpré (1745-1809)", "Olympe-Céleste Grandpré (vers 1781-1833)", "Céleste Lemelle (vers 1814-1877)", "Ferdinand-David Baquié (1837-1883)", "Louise Baquié (1868-1945)", "Mildred Agnes Martinez (1911-1990)", "Robert Francis Prevost, Léon XIV (né en 1955)"],
    "Marc-Antoine descend de Marie Boucher, la sœur de Pierre. La famille du pape est passée par la Louisiane.",
    [S.perche("leon-xiv/individus/leo-xiv-en.htm", "Perche-Québec, Léon XIV")]],
  ["camilla", "La reine Camilla", "Reine du Royaume-Uni", "Angleterre", "n36109", "Jean-Baptiste Trottier, né en 1646 en pleine mer, à bord du Cardinal",
    [], "La source nomme les ancêtres sans donner toutes les générations. Elle partage aussi avec Marc-Antoine Gaspard Boucher, Zacharie Cloutier et Jean Guyon.",
    [S.perche("queen-camilla/individus/queen-camilla.htm", "Perche-Québec, la reine Camilla")]],
  ["kerouac", "Jack Kerouac", "Écrivain", "États-Unis", "n3543", "Barbe Guyon, mariée à Pierre Paradis",
    ["Marie Paradis (vers 1639-1708)", "Louise Baucher", "Marie-Louise Asselin (née en 1690)", "Catherine Rioux (née en 1713)", "Véronique-Marie Lepage (née en 1740)", "Isabelle Bonenfant (1771-1840)", "Élisabeth Gagnon (née en 1789)", "Marcelline Dubé (1820-1892)", "Marie Hudon (vers 1854)", "Joséphine Jean (1875-1896)", "Gabrielle Levesque (1895-1972)", "Jack Kerouac (1922-1969)"],
    "De mère en fille sur presque toute la chaîne. Marc-Antoine descend de la même Barbe Guyon, par sa fille Madeleine Paradis.",
    [S.perche("jack-kerouac/individus/jack-kerouac-en.htm", "Perche-Québec, Jack Kerouac")]],
  ["carrey", "Jim Carrey", "Acteur", "Ontario", "n3542", "Pierre Paradis, arrivé vers 1652",
    [], "La source liste 46 pionniers du Perche dans son ascendance. Au moins seize sont aussi des ancêtres de Marc-Antoine, dont Zacharie Cloutier, Jean Guyon, Nicolas Gaudry et Jean Roussin.",
    [S.perche("jim-carrey/individus/jim-carrey-en.htm", "Perche-Québec, Jim Carrey")]],
  ["jolie", "Angelina Jolie", "Actrice", "États-Unis", "n36170", "Nicolas Rivard dit Lavigne (1617-1701)",
    [], "La source liste 45 pionniers du Perche dans sa lignée maternelle. Une quinzaine sont aussi des ancêtres de Marc-Antoine, dont Robert Drouin, Louis Gagné, Henri Pinguet et Noël Langlois.",
    [S.perche("angelina-jolie/individus/angelina-jolie-en.htm", "Perche-Québec, Angelina Jolie")]],
  ["clinton", "Hillary Clinton", "Femme politique", "États-Unis", "n775", "Gaspard Boucher, encore lui",
    [], "La source nomme cinq pionniers du Perche dans son ascendance. Deux sont aussi des ancêtres de Marc-Antoine : Gaspard Boucher et Jean Guyon.",
    [S.perche("hillary-clinton/individus/hillary-clinton-en.htm", "Perche-Québec, Hillary Clinton")]],
];

// Célébrités souvent citées, mais dont l'ancêtre n'est pas dans l'arbre.
export const SANS_LIEN = [
  ["Justin Bieber, Ryan Gosling et Avril Lavigne", "Ils descendent tous les trois de Mathurin Roy et de Marguerite Biré, mariés à La Rochelle en 1637. Ce couple n'est pas dans l'arbre.", S.ancestry],
  ["Justin Trudeau", "Son premier ancêtre au pays est Étienne Truteau, arrivé en 1659. Il n'est pas dans l'arbre, et les Trottier de la famille sont une autre lignée.", S.perche("justin-trudeau/individus/justin-trudeau-en.htm", "Perche-Québec, Justin Trudeau")],
  ["Beyoncé", "Ses racines acadiennes passent par Joseph Broussard dit Beausoleil, qui n'est pas un ancêtre de Marc-Antoine, même si sa famille a vécu au même endroit.", S.beyonce],
];

export function celebrites(o, qui) {
  const { P, esc, main, nomCourt, annees } = o;
  const vedette = CELEBRES.find((c) => c[0] === qui);
  // Le chemin le plus court de Marc-Antoine jusqu'à un ancêtre.
  const chemin = (but) => {
    const vu = new Set(), file = [["marc", ["marc"]]];
    while (file.length) {
      const [id, route] = file.shift();
      if (id === but) return route;
      for (const x of P[id]?.par || []) if (x && P[x] && !vu.has(x)) { vu.add(x); file.push([x, [...route, x]]); }
    }
    return null;
  };
  const initiales = (n) => n.replace(/^(Le |La )/, "").split(/[ -]/).filter((m) => /^[A-ZÉÈÀÎÔ]/.test(m)).slice(0, 2).map((m) => m[0]).join("");
  const degre = (a, b) => (a && b ? Math.min(a, b) - 1 : 0);
  const rang = (n) => ["", "premier", "deuxième", "troisième", "quatrième", "cinquième", "sixième", "septième", "huitième", "neuvième", "dixième", "onzième", "douzième", "treizième"][n] || `${n}e`;

  if (!vedette) {
    main.innerHTML = `<div class="cadre"><h1>Célébrités</h1>
      <p>Des gens connus descendent des mêmes ancêtres que vous. Touchez un nom pour voir le chemin, génération par génération.</p>
      <div class="vedettes-liste">${CELEBRES.map((c) => {
        const route = chemin(c[4]);
        return `<a class="ligne une" href="#celebrites-${c[0]}"><em class="medaillon" style="--f:var(--t${CELEBRES.indexOf(c) % 4})" aria-hidden="true">${esc(initiales(c[1]))}</em>
          <b>${esc(c[1])}</b><span>${esc(c[2])}, ${esc(c[3])}. Ancêtre commun : ${esc(nomCourt(c[4]))}${route ? `, ${route.length - 1} générations avant vous` : ""}.</span></a>`;
      }).join("")}</div>
      <h2>Souvent cités, mais sans lien trouvé</h2>
      <ul class="sans-lien">${SANS_LIEN.map(([n, t, s]) => `<li><b>${esc(n)}</b><p>${esc(t)}</p><a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a></li>`).join("")}</ul>
      <p class="pale">Ces liens viennent d'auteurs qui ont publié la généalogie de ces personnes. Aucun acte n'a été vérifié ici. Un ancêtre du 17e siècle peut avoir des centaines de milliers de descendants : être cousin de cette façon est courant au Québec.</p></div>`;
    return;
  }

  const [, nomv, metier, pays, anc, quoi, suite, note, sources] = vedette;
  const route = chemin(anc) || [];
  const d = degre(route.length - 1, suite.length ? suite.length : 0);
  const carte = (t, s, cl) => `<li class="${cl || ""}"><b>${esc(t)}</b>${s ? `<span>${esc(s)}</span>` : ""}</li>`;
  main.innerHTML = `<div class="cadre vedette-fiche"><a class="retour" href="#celebrites">Toutes les célébrités</a>
    <h1>${esc(nomv)} et vous</h1>
    <p class="genre">${esc(metier)}, ${esc(pays)}</p>
    <div class="ancetre-commun"><span>Ancêtre commun</span><b>${esc(nomCourt(anc))}</b><span>${esc(quoi)}</span>
      <a class="bouton" href="#p-${esc(anc)}">Voir sa fiche</a></div>
    ${d > 1 ? `<p class="lien-resume">Vous êtes cousins au ${rang(d)} degré, de loin.</p>` : ""}
    <p>${esc(note)}</p>
    <div class="deux-chemins">
      <section><h2>Votre chemin</h2><ol class="chaine">${route.slice().reverse().map((id, i) => carte(nomCourt(id), annees(id) || "", i === route.length - 1 ? "fin" : "")).join("")}</ol></section>
      ${suite.length ? `<section><h2>Le sien</h2><ol class="chaine">${carte(nomCourt(anc), annees(anc) || "")}${suite.map((t, i) => carte(t, "", i === suite.length - 1 ? "fin autre" : "")).join("")}</ol></section>` : ""}
    </div>
    <details><summary>D'où vient cette information?</summary><ul class="sources">${sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join("")}</ul>
      <p class="pale">Le chemin de votre côté est calculé dans l'arbre du site. Celui de ${esc(nomv)} vient de la source.</p></details></div>`;
}
