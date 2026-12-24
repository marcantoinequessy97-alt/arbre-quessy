import { P, RACINE, FAMILLES, LIGNEES, ROGER } from "./donnees.js";
import { PROCHES } from "./proches.js";
import { ANECDOTES, DEGRES } from "./anecdotes.js";
import { PORTRAITS, IMAGES } from "./photos.js";

const $ = (s) => document.querySelector(s);
const main = $("#contenu");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]).replace(/« /g, "«\u00a0").replace(/ ([»:;])/g, "\u00a0$1");
const sansAccent = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ---------- Liens calculés à partir de « par » ----------
// Un ancêtre peut revenir dans deux branches : « enfants » les garde toutes, la plus courte en premier.
const enfants = {}, mere = {}, profondeur = { [RACINE]: 0 };
for (const file = [RACINE]; file.length;) {
  const id = file.shift();
  (P[id].par || []).forEach((x, i) => {
    if (!x) return;
    (enfants[x] ??= []).push(id);
    mere[x] = i === 1;
    if (!(x in profondeur)) { profondeur[x] = profondeur[id] + 1; file.push(x); }
  });
}
const enfant = (id) => enfants[id]?.[0];

// Les proches (frères, sœurs, oncles, tantes, cousins) rejoignent les ancêtres : tout le monde a sa fiche.
for (const id in PROCHES) if (!(id in P)) P[id] = PROCHES[id];
const connus = Object.keys(P).filter((id) => P[id].n && (id in profondeur || id in PROCHES));
const parents = (id) => (P[id].par || []).filter((x) => x && P[x]?.n);
const sansDouble = (ids) => [...new Set(ids)];
const naissance = (id) => +(P[id].y?.[0] || P[id].b?.match(/\d{4}/)?.[0] || 9999);
const tousEnfants = {};
for (const id of connus) for (const x of parents(id)) (tousEnfants[x] ??= []).push(id);
for (const x in tousEnfants) tousEnfants[x].sort((a, b) => naissance(a) - naissance(b));
const enfantsDe = (id) => tousEnfants[id] || [];
const fratrie = (id) => sansDouble(parents(id).flatMap(enfantsDe)).filter((x) => x !== id).sort((a, b) => naissance(a) - naissance(b));
const conjoints = (id) => sansDouble(enfantsDe(id).flatMap(parents)).filter((x) => x !== id);
const demi = (a, b) => [a, b].every((x) => P[x].par?.length === 2) && P[a].par.filter((x) => P[b].par.includes(x)).length < 2;
// Combien de générations avant Marc-Antoine
const generation = (id) => profondeur[id] ?? (parents(id).length ? generation(parents(id)[0]) - 1 : 0);

const nom = (id) => P[id].n || "À trouver";
const nomCourt = (id) => nom(id).replace(/ \(.*\)/, "").replace(/ dit .*/, "");
const prenom = (id) => (P[id].n || "?").split(" ")[0];
const couleur = (id) => FAMILLES[P[id].c][1];
const de = (n) => (/^[aeiouyhâàéèêëîïôœùûü]/i.test(n) ? "d'" : "de ") + n;
const lienDe = (id) => (enfant(id) ? `${mere[id] ? "Mère" : "Père"} ${de(nom(enfant(id)))}` : "");
// Le mot juste selon la personne : femme, homme, ou les deux si on ne sait pas
const genre = (id, f, h, ou = `${h} ou ${f}`) => { const x = id in mere ? (mere[id] ? "f" : "h") : P[id].x; return x === "f" ? f : x === "h" ? h : ou; };
const majuscule = (t) => t[0].toUpperCase() + t.slice(1);
const frereDe = (id, x, qui = prenom(x)) => `${demi(id, x) ? "demi-" : ""}${genre(id, "sœur", "frère")} ${de(qui)}`;
function parenteProche(id) {
  const qui = de(prenom(RACINE)), ps = parents(id);
  const frere = fratrie(id).find((x) => x in profondeur);
  if (frere) {
    const g = profondeur[frere];
    if (!g) return majuscule(frereDe(id, RACINE));
    if (g > 3) return majuscule(`${demi(id, frere) ? "demi-" : ""}${genre(id, "sœur", "frère")} ${de(nomCourt(frere))}`);
    const t = g === 1 ? genre(id, "tante", "oncle") : "arrière-".repeat(g - 2) + genre(id, "grand-tante", "grand-oncle");
    return majuscule(`${t} ${qui}`);
  }
  const oncle = ps.find((x) => fratrie(x).some((y) => profondeur[y] === 1));
  if (oncle) return `${genre(id, "Cousine", "Cousin")} ${qui}`;
  if (ps.length) return `${genre(id, "Fille", "Fils")} ${de(nomCourt(ps[0]))}`;
  return enfantsDe(id).length ? `${genre(id, "Mère", "Père", "Parent")} ${de(nomCourt(enfantsDe(id)[0]))}` : "";
}
// Le lien avec Marc-Antoine, en mots de tous les jours
function parente(id) {
  if (!(id in profondeur)) return parenteProche(id);
  const g = profondeur[id], qui = de(prenom(RACINE));
  if (!g) return "Le point de départ de l'arbre";
  if (g === 1) return `${mere[id] ? "Mère" : "Père"} ${qui}`;
  if (g > 4) return `Ancêtre ${qui}, ${g} générations plus tôt`;
  const t = "arrière-".repeat(g - 2) + (mere[id] ? "grand-mère " : "grand-père ") + qui;
  return majuscule(t);
}
function annees(id) {
  const p = P[id];
  if (p.y && p.y[0] === p.y[1]) return `${p.y[0]}`;
  if (p.y) return `${p.y[0]} – ${p.ya || ""}${p.y[1]}`;
  const an = p.b?.match(/\d{4}/)?.[0], fin = p.d?.match(/^\d{4}$/)?.[0];
  return an ? `${/probabl|vers/.test(p.b) ? "vers " : ""}${an}` : fin ? `… – ${fin}` : "";
}
// Le lien le plus fragile sur le chemin le plus sûr jusqu'à Marc-Antoine : { force: 0 sûr, 1 probable, 2 hypothèse ; ou }
const fragilites = {};
function fragilite(id) {
  if (fragilites[id]) return fragilites[id];
  const force = { probable: 1, hypothese: 2 }[P[id].cert] || 0;
  const suites = (id in profondeur ? enfants[id] || [] : parents(id)).map(fragilite).sort((a, b) => a.force - b.force);
  const suite = suites[0] || { force: 0 };
  return (fragilites[id] = suite.force >= force ? suite : { force, ou: id });
}
const douteux = (id) => fragilite(id).force > 0;

let recherche = "", vue = null;

// ---------- Arbre : une personne, ses parents, ses grands-parents ----------
// La photo de la personne si la famille en a donné une, sinon ses initiales à la couleur de sa famille
const initiales = (id) => { const m = nomCourt(id).split(" "); return m[0][0] + (m.length > 1 ? m[m.length - 1].replace(/^(d'|St-)/, "")[0] : ""); };
const medaillon = (id) => PORTRAITS[id] ? `<img class="medaillon" src="${esc(PORTRAITS[id].src)}" alt="">` : `<em class="medaillon" style="--f:${couleur(id)}" aria-hidden="true">${esc(initiales(id))}</em>`;
const MOT = { probable: "probable", hypothese: "hypothèse" };
function carte(id, taille = "", mode = "p", lien = "") {
  if (!id || !P[id].n) return `<div class="carte vide ${taille}"><b>?</b><span>À trouver</span></div>`;
  // Un mot trop long pour une petite case serait coupé en deux : on réduit les lettres.
  const long = Math.max(...nomCourt(id).split(/[\s-]/).map((m) => m.length)) > 9 ? "long" : "";
  return `<a class="carte ${taille} ${long} ${P[id].cert ? "incertain" : ""}" href="#${mode}-${id}" style="--f:${couleur(id)}">${taille && !PORTRAITS[id] ? "" : medaillon(id)}<b>${esc(nomCourt(id))}</b>${lien ? `<span>${esc(lien)}</span>` : ""}<span>${esc(annees(id))}</span>${P[id].cert ? `<i>${MOT[P[id].cert]}</i>` : ""}</a>`;
}
const pont = `<div class="pont"></div><div class="tige"></div>`;
function schema(id) {
  const p = P[id], connu = (x) => x && P[x].n;
  if (!p.par?.some(connu)) return `<p class="fin">On ne connaît pas encore ses parents.</p>`;
  const gp = p.par.some((x) => connu(x) && P[x].par?.some(connu));
  return `${gp ? `<div class="rang">Ses grands-parents</div>` : ""}
    <div class="deux">${p.par.map((x) => `<div class="cote">${connu(x) && P[x].par?.some(connu) ? `<div class="deux">${P[x].par.map((y) => carte(y, "petite")).join("")}</div>${pont}` : ""}${carte(x)}</div>`).join("")}</div>
    ${pont}`;
}
const mention = ([, degre, , source]) => `<small>${degre === "doc" ? "" : `${DEGRES[degre]}${source ? ". " : ""}`}${source ? `Source : <a href="${esc(source[1])}" target="_blank" rel="noopener noreferrer">${esc(source[0])}</a>` : ""}</small>`;
const histoire = (a) => `<li>${esc(a[2])}${mention(a)}</li>`;

// ---------- Images et histoires en vedette ----------
// L'image choisie pour la personne, sinon celle d'un lieu de sa vie
function imageDe(id) {
  const p = P[id], choisie = IMAGES.find((i) => i.qui.includes(id));
  if (choisie) return choisie;
  for (const t of [p.b, p.m, p.d]) {
    const lieu = t?.split(", ").slice(1).join(", ");
    const ici = lieu ? IMAGES.filter((i) => i.lieux.some((l) => lieu.startsWith(l))) : [];
    // Plusieurs images d'un même lieu : on les répartit entre les personnes.
    if (ici.length) return ici[[...id].reduce((n, c) => n + c.charCodeAt(0), 0) % ici.length];
  }
}
const image = (cle) => IMAGES.find((i) => i.id === cle);
const figure = (i) => !i ? "" : `<figure><img src="${esc(i.src)}" alt="${esc(i.alt)}" loading="lazy" width="${i.w}" height="${i.h}"><figcaption>${esc(i.legende)} <a href="${esc(i.credit[1])}" target="_blank" rel="noopener noreferrer">${esc(i.credit[0])}</a></figcaption></figure>`;
let dernier = -1;
function auHasard() {
  let n; do n = Math.floor(Math.random() * ANECDOTES.length); while (n === dernier);
  dernier = n;
  const a = ANECDOTES[n];
  return `<p class="etiquette">Le saviez-vous?</p><a class="de" href="#p-${a[0]}">${medaillon(a[0])}<span><b>${esc(nomCourt(a[0]))}</b>${esc(parente(a[0]))}</span></a><p>${esc(a[2])}</p>${mention(a)}<button class="autre" data-autre>Une autre histoire</button>`;
}
const vedettes = () => `<section class="vedette" aria-live="polite">${auHasard()}</section>
  <a class="invitation" href="#voyage"><img src="${image("canot").src}" alt=""><b>Le voyage des Quessy</b><span>De l'Irlande à aujourd'hui, une génération à la fois</span></a>`;

// ---------- Le voyage des Quessy ----------
const CHAPITRES = [
  ["L'Acadie", "Roger, un Irlandais, se marie à Port-Royal en 1668. La famille vit en Acadie pendant près d'un siècle.", ["roger", "jean2", "jean3"], "acadie"],
  ["Batiscan, après la déportation", "Chassés d'Acadie, les Quessy recommencent leur vie au bord du Saint-Laurent.", ["josephq", "joachim"], "deportation"],
  ["Saint-Narcisse", "La famille quitte les vieilles terres de Batiscan pour une paroisse toute neuve, un peu plus loin du fleuve.", ["lubin", "gedeon", "po"], "narcisse"],
  ["Un détour par le Connecticut", "Vers 1896, les parents de Walter sont à Waterbury, aux États-Unis. Ils reviennent ensuite à Saint-Narcisse.", ["walter"], "waterbury"],
  ["De Shawinigan-Sud à aujourd'hui", "Benoit meurt à Shawinigan-Sud, où son fils Robert s'est marié en 1965.", ["benoit", "robert", "nathalie", "marc"], "shawinigan"],
];
function vueVoyage() {
  main.innerHTML = `<div class="cadre voyage"><h1>Le voyage des Quessy</h1><p class="pale">Treize générations, de père ou de mère en enfant. Touchez quelqu'un pour ouvrir sa fiche.</p>
    ${CHAPITRES.map(([titre, texte, ids, cle]) => `<section><h2>${titre}</h2><p>${esc(texte)}</p>${figure(image(cle))}<ol>${ids.map((id) => {
        const a = ANECDOTES.find((x) => x[0] === id && x[1] === "doc")?.[2] || P[id].f?.[0] || "";
        return `<li><a class="de" href="#p-${id}">${medaillon(id)}<span><b>${esc(nomCourt(id))}</b>${esc(annees(id))}</span></a><p>${esc(a)}</p></li>`;
      }).join("")}</ol></section>`).join("")}
    <a class="bouton" href="#arbre">Revenir à l'arbre</a></div>`;
}

// ---------- La famille proche, en groupes ----------
function groupes(id) {
  const ps = parents(id);
  // Deux Robert parmi les parents et grands-parents : on écrit alors le nom au complet.
  const proches = [...ps, ...ps.flatMap(parents)];
  const court = (x) => proches.filter((y) => prenom(y) === prenom(x)).length > 1 ? nomCourt(x) : prenom(x);
  const autour = (ids) => ids.flatMap((x) => fratrie(x).map((y) => [y, frereDe(y, x, court(x))]));
  const seuls = (l) => { const vus = new Set(); return l.filter(([x]) => x !== id && !vus.has(x) && vus.add(x)); };
  const simples = (ids) => seuls(ids.map((x) => [x, ""]));
  const enfantDe = (ids) => seuls(ids.flatMap((x) => enfantsDe(x).map((y) => [y, `enfant ${de(prenom(x))}`])));
  const oncles = seuls(autour(ps));
  return {
    parents: ["Parents", ps.map((x) => [x, genre(x, "mère", "père", "parent")])],
    fratrie: ["Frères et sœurs", simples(fratrie(id)).map(([x]) => [x, demi(x, id) ? genre(x, "demi-sœur", "demi-frère") : ""])],
    conjoints: ["Autre parent de ses enfants", simples(conjoints(id))],
    enfants: ["Enfants", simples(enfantsDe(id))],
    oncles: ["Oncles et tantes", oncles],
    cousins: ["Cousins et cousines", enfantDe(oncles.map(([x]) => x))],
    neveux: ["Neveux et nièces", enfantDe(fratrie(id))],
    aieux: ["Grands-parents", seuls(ps.flatMap((x) => parents(x).map((y) => [y, `${genre(y, "mère", "père", "parent")} ${de(court(x))}`])))],
    grandsOncles: ["Grands-oncles et grands-tantes", seuls(autour(ps.flatMap(parents)))],
  };
}
const grille = (l, mode) => `<div class="grille">${l.map(([x, lien]) => carte(x, "", mode, lien)).join("")}</div>`;
// Dans la fiche, un long groupe reste replié pour ne pas cacher l'histoire.
const groupe = ([titre, l]) => !l.length ? "" : l.length <= 8 ? `<h2>${titre}</h2>${grille(l, "p")}`
  : `<details class="famille"><summary><b>${titre}</b><span>${l.length} personnes</span></summary>${grille(l, "p")}</details>`;
const bascule = (id, mode) => `<nav class="bascule" aria-label="Façon de voir">${[["p", "Son arbre"], ["f", "Sa famille"]].map(([m, t]) => `<a href="#${m}-${id}" ${m === mode ? `aria-current="true"` : ""}>${t}</a>`).join("")}</nav>`;
function vueFamille(id) {
  const g = Object.values(groupes(id)).filter(([, l]) => l.length);
  main.innerHTML = `<section class="bande"><div class="schema">${bascule(id, "f")}
      <div class="ici">${medaillon(id)}<h1>${esc(nom(id))}</h1><p>${esc(parente(id))}</p></div>
      <p class="aide sous">Touchez quelqu'un pour voir sa famille.</p></div></section>
    <div class="cadre">${g.map(([titre, l]) => `<h2>${titre}</h2>${grille(l, "f")}`).join("")}
      <a class="bouton" href="#p-${id}">Lire la fiche ${esc(de(prenom(id)))}</a>
      ${id === RACINE ? "" : `<a class="bouton" href="#f-${RACINE}">Revenir à ${esc(prenom(RACINE))}</a>`}</div>`;
}

function vuePersonne(id) {
  const p = P[id], f = fragilite(id), es = enfants[id] || [], g = groupes(id);
  const autres = g.enfants[1].filter(([x]) => !es.includes(x));
  const dates = [["Naissance", p.b || (p.y && String(p.y[0]))], ["Mariage", p.m], ["Décès", p.d || (p.y && String(p.y[1]))], ["Métier", p.j]].filter((d) => d[1]);
  const conjoint = es[0] ? parents(es[0]).find((x) => x !== id) : conjoints(id)[0];
  const mot = f.force === 2 ? "une hypothèse" : "seulement probable";
  const avis = !f.ou ? "" : f.ou === id
    ? `<b>Pas certain.</b> Que cette personne soit ${es[0] ? `${mere[id] ? "la mère" : "le père"} ${esc(de(nom(es[0])))}` : `l'enfant ${esc(de(nom(parents(id)[0])))}`} est ${mot}.`
    : `<b>Pas certain.</b> Cette branche passe par <a href="#p-${f.ou}">${esc(nom(f.ou))}</a>, dont le lien avec ${esc(nom(enfant(f.ou)))} est ${mot}.`;
  const histoires = ANECDOTES.filter((a) => a[0] === id);
  main.innerHTML = `<section class="bande"><div class="schema">${bascule(id, "p")}
      ${id === RACINE ? `<p class="aide">Touchez une personne pour voir ses parents et lire son histoire. Pour les oncles, tantes, frères et sœurs, touchez « Sa famille ».</p>` : ""}
      ${schema(id)}
      <div class="ici">${medaillon(id)}<h1>${esc(nom(id))}</h1><p>${esc(parente(id))}</p></div>
      ${es.length ? `<div class="tige"></div><div class="rang">Son enfant dans l'arbre</div><div class="bas">${es.map((x) => carte(x)).join("")}</div>` : ""}
    </div></section>
    <article class="cadre">
      ${id === RACINE ? vedettes() : ""}
      ${avis ? `<p class="avis">${avis}</p>` : ""}
      ${dates.length ? `<dl class="dates">${dates.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join("")}${conjoint ? `<div><dt>${es[0] === RACINE ? "Autre parent" : "En couple avec"}</dt><dd><a href="#p-${conjoint}">${esc(nom(conjoint))}</a></dd></div>` : ""}</dl>` : ""}
      ${id === RACINE ? "" : figure(imageDe(id))}
      ${groupe(g.fratrie)}${groupe([es.length ? "Ses autres enfants" : "Ses enfants", autres])}${groupe(g.oncles)}
      ${histoires.length || p.f ? `<h2>Son histoire</h2><ul class="histoires">${histoires.map(histoire).join("")}${(p.f || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      ${id === "roger" ? `<a class="bouton" href="#roger">D'où venait Roger?</a>` : ""}
      ${p.s ? `<details><summary>D'où viennent ces informations?</summary><ul class="sources">${p.s.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join("")}</ul></details>` : ""}
      ${id === RACINE ? `<a class="bouton" href="#complet">Voir tout l'arbre d'un coup</a>` : `<a class="bouton" href="#arbre">Revenir à ${esc(prenom(RACINE))}</a>`}
    </article>`;
}

// ---------- Chercher ----------
const ligne = (id) => `<a class="ligne" href="#p-${id}"><b>${esc(nom(id))}</b><span>${esc([annees(id), parente(id)].filter(Boolean).join(" · "))}</span></a>`;
function vueChercher() {
  main.innerHTML = `<div class="cadre"><h1>Chercher</h1>
    <input class="cherche" type="search" placeholder="Un nom, un village, une année" aria-label="Chercher un nom, un village ou une année" value="${esc(recherche)}">
    <p class="pale" id="compte" role="status"></p><div id="resultats"></div></div>`;
  $(".cherche").addEventListener("input", (e) => { recherche = e.target.value; lister(); });
  lister();
}
function lister() {
  const mots = sansAccent(recherche).split(/\s+/).filter(Boolean);
  if (!mots.length) {
    $("#compte").textContent = "Ou choisissez une famille :";
    $("#resultats").innerHTML = LIGNEES.map((l) => `<details class="famille"><summary><b>${esc(l.n)}</b><span>${esc(l.o)} · ${l.ids.length} générations</span></summary>${l.ids.map(ligne).join("")}</details>`).join("")
      + `<details class="famille"><summary><b>Tout le monde</b><span>${connus.length} personnes, de A à Z</span></summary>${[...connus].sort((a, b) => nom(a).localeCompare(nom(b), "fr")).map(ligne).join("")}</details>`;
    return;
  }
  const contient = (t) => mots.every((m) => sansAccent(t).includes(m));
  const foin = (id) => { const p = P[id]; return [p.n, p.b, p.m, p.d, p.j, p.y?.join(" "), ...(p.t || []), ...(p.f || []), ...ANECDOTES.filter((a) => a[0] === id).map((a) => a[2])].join(" "); };
  // Ceux dont le nom correspond passent avant ceux dont seule l'histoire correspond.
  const ids = connus.filter((id) => contient(foin(id))).sort((a, b) => contient(nom(b)) - contient(nom(a)) || generation(a) - generation(b));
  $("#compte").textContent = ids.length ? `${ids.length} personne${ids.length > 1 ? "s" : ""}` : "Personne ne correspond. Essayez un autre mot.";
  $("#resultats").innerHTML = ids.map(ligne).join("");
}

// ---------- Histoires ----------
function vueHistoires() {
  const ids = [...new Set(ANECDOTES.map((a) => a[0]))];
  main.innerHTML = `<div class="cadre"><h1>Histoires</h1>
    <p class="pale">Touchez un nom pour voir la personne dans l'arbre.</p>
    ${vedettes()}
    <a class="ligne une" href="#roger"><b>D'où venait Roger, le premier Quessy?</b><span>Ce qu'on sait, et ce qu'on devine</span></a>
    ${ids.map((id) => `<section class="qui">${ligne(id)}<ul class="histoires">${ANECDOTES.filter((a) => a[0] === id).map(histoire).join("")}</ul></section>`).join("")}</div>`;
}
function vueRoger() {
  main.innerHTML = `<div class="cadre"><h1>D'où venait Roger?</h1><p>${esc(ROGER.intro)}</p>
    <ul class="preuves">${ROGER.points.map(([d, t, x]) => `<li><div class="degre">${esc(d)}</div><h2>${esc(t)}</h2><p>${esc(x)}</p></li>`).join("")}</ul>
    <a class="bouton" href="#p-roger">Voir Roger dans l'arbre</a>
    <details><summary>D'où viennent ces informations?</summary><ul class="sources">${ROGER.s.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join("")}</ul></details></div>`;
}

// ---------- Tout l'arbre d'un coup ----------
function vueComplet() {
  main.innerHTML = `<section class="bande"><p class="aide">Glissez pour vous déplacer, pincez pour zoomer. Touchez une personne pour l'ouvrir. Cette vue montre seulement les ancêtres directs.</p>
    <div class="complet"><svg id="carte" role="group" aria-label="Tout l'arbre"><g id="plan"></g></svg><div class="zoom"><button data-zoom="1.4" aria-label="Agrandir">+</button><button data-zoom="0.71" aria-label="Réduire">−</button><button data-zoom="tout">Tout voir</button></div></div>
    <p class="aide">Contour pointillé : lien pas certain.</p></section>`;
  dessinerComplet();
}

// Arbre complet : déplacement au doigt, zoom à deux doigts ou à la molette
const L = 176, H = 40, PX = 212, PY = 48;
let plan = null;
function calculerPlan() {
  const pos = {}; let rang = 0;
  (function placer(id) {
    if (pos[id]) return pos[id].y; // ancêtre présent dans deux branches : une seule case
    const ps = (P[id].par || []).filter(Boolean);
    const ys = ps.map(placer);
    const y = ys.length ? (ys[0] + ys[ys.length - 1]) / 2 : rang++ * PY;
    pos[id] = { x: profondeur[id] * PX, y };
    return y;
  })(RACINE);
  let h = "";
  for (const id in pos) for (const x of (P[id].par || []).filter(Boolean)) {
    const a = pos[id], b = pos[x];
    h += `<path class="fil" d="M${a.x + L},${a.y + H / 2}H${a.x + (L + PX) / 2}V${b.y + H / 2}H${b.x}"/>`;
  }
  for (const id in pos) {
    const n = nom(id);
    h += `<g class="case ${P[id].n ? "" : "vide"} ${douteux(id) ? "incertain" : ""}" data-va="${id}" tabindex="0" role="link" aria-label="${esc(n + ", " + lienDe(id))}" style="--f:${couleur(id)}" transform="translate(${pos[id].x},${pos[id].y})"><rect width="${L}" height="${H}" rx="6"/><text x="10" y="17">${esc(n.length > 26 ? n.slice(0, 25) + "…" : n)}</text><text class="an" x="10" y="32">${esc(annees(id))}</text></g>`;
  }
  plan = { pos, h, w: Math.max(...Object.values(pos).map((p) => p.x)) + L, ht: rang * PY };
}
function dessinerComplet() {
  if (!plan) calculerPlan();
  $("#plan").innerHTML = plan.h;
  const svg = $("#carte");
  vue ? appliquerVue() : toutVoir();
  const doigts = new Map(); let bouge = 0;
  svg.onpointerdown = (e) => { if (!doigts.size) bouge = 0; doigts.set(e.pointerId, [e.clientX, e.clientY]); };
  svg.onpointermove = (e) => {
    const av = doigts.get(e.pointerId);
    if (!av) return;
    const ap = [e.clientX, e.clientY];
    if (doigts.size === 1) {
      vue.x += ap[0] - av[0]; vue.y += ap[1] - av[1];
      bouge += Math.abs(ap[0] - av[0]) + Math.abs(ap[1] - av[1]);
      doigts.set(e.pointerId, ap); appliquerVue();
      // La capture attend un vrai glissement, sinon le toucher simple n'atteint plus la case.
      if (bouge > 8 && !svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
    } else if (doigts.size === 2) {
      const autre = [...doigts].find(([i]) => i !== e.pointerId)[1];
      const dist = (a) => Math.hypot(a[0] - autre[0], a[1] - autre[1]) || 1;
      const b = svg.getBoundingClientRect();
      bouge = 99; doigts.set(e.pointerId, ap);
      zoomer(dist(ap) / dist(av), (ap[0] + autre[0]) / 2 - b.left, (ap[1] + autre[1]) / 2 - b.top);
    }
  };
  svg.onpointerup = svg.onpointercancel = svg.onpointerleave = (e) => doigts.delete(e.pointerId);
  svg.addEventListener("click", (e) => { if (bouge > 8) e.stopPropagation(); }, true);
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    const b = svg.getBoundingClientRect();
    zoomer(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - b.left, e.clientY - b.top);
  }, { passive: false });
}
const appliquerVue = () => $("#plan").setAttribute("transform", `translate(${vue.x},${vue.y}) scale(${vue.k})`);
function zoomer(f, x, y) {
  const k = Math.min(3, Math.max(0.08, vue.k * f)); f = k / vue.k;
  vue = { k, x: x - (x - vue.x) * f, y: y - (y - vue.y) * f };
  appliquerVue();
}
function toutVoir() {
  const r = $("#carte").getBoundingClientRect(), k = Math.min((r.width - 16) / plan.w, (r.height - 16) / plan.ht);
  vue = { k, x: (r.width - plan.w * k) / 2, y: (r.height - plan.ht * k) / 2 };
  appliquerVue();
}


// ---------- Navigation ----------
// Adresses : #arbre, #p-roger (fiche), #f-roger (famille), #chercher, #histoires, #roger, #voyage, #complet. Les anciennes marchent encore.
const ANCIENNES = { personnes: "chercher", lignees: "chercher", anecdotes: "histoires" };
let premiere = true;
function router() {
  let [page, id] = location.hash.replace(/^#\/?/, "").split(/[/-]/);
  page = ANCIENNES[page] || page;
  let titre = "", onglet = page;
  if (page === "chercher") { vueChercher(); titre = "Chercher"; }
  else if (page === "histoires") { vueHistoires(); titre = "Histoires"; }
  else if (page === "roger") { vueRoger(); titre = "D'où venait Roger?"; onglet = "histoires"; }
  else if (page === "voyage") { vueVoyage(); titre = "Le voyage des Quessy"; onglet = "histoires"; }
  else if (page === "complet") { vueComplet(); titre = "Tout l'arbre"; onglet = "arbre"; }
  else {
    const qui = Object.hasOwn(P, id ?? "") && connus.includes(id) ? id : RACINE;
    page === "f" ? vueFamille(qui) : vuePersonne(qui); titre = qui === RACINE ? "" : nom(qui); onglet = "arbre";
  }
  document.title = (titre ? titre + " · " : "") + "L'arbre des Quessy";
  document.querySelectorAll("[data-onglet]").forEach((a) => a.dataset.onglet === onglet ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  scrollTo(0, 0);
  if (!premiere) main.focus({ preventScroll: true });
  premiere = false;
}
// La case touchée glisse jusqu'à sa place dans la nouvelle page, sauf si l'appareil demande moins d'animations.
let touchee = null;
addEventListener("hashchange", () => {
  const case_ = touchee; touchee = null;
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return router();
  if (case_?.isConnected) { const ici = $(".ici"); if (ici) ici.style.viewTransitionName = "none"; case_.style.viewTransitionName = "personne"; }
  document.startViewTransition(router).finished.catch(() => {});
});
document.addEventListener("click", (e) => {
  touchee = e.target.closest?.("a.carte") || null;
  const c = e.target.closest?.("[data-va],[data-zoom],[data-autre],.saut");
  if (!c) return;
  const d = c.dataset;
  if (d.va) { if (P[d.va].n) location.hash = `#p-${d.va}`; }
  else if ("autre" in d) { const v = c.closest(".vedette"); v.innerHTML = auHasard(); v.querySelector("button").focus({ preventScroll: true }); }
  else if (d.zoom) { const r = $("#carte").getBoundingClientRect(); d.zoom === "tout" ? toutVoir() : zoomer(+d.zoom, r.width / 2, r.height / 2); }
  else { e.preventDefault(); main.focus(); }
});
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".case")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
});
router();
// Dans l'artefact Claude, le service worker est refusé : l'arbre marche sans lui, mais pas hors ligne.
try { navigator.serviceWorker?.register("sw.js").catch(() => {}); } catch {}
