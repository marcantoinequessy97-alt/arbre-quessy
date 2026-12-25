import { P, RACINE, FAMILLES, LIGNEES, ROGER } from "./donnees.js";
import { PROCHES } from "./proches.js";
import { ANECDOTES, DEGRES } from "./anecdotes.js";
import { PORTRAITS, IMAGES } from "./photos.js";
import { voyage, carteFamille } from "./interactif.js";
import { quiz } from "./quiz.js";
import { celebrites } from "./celebrites.js";
import { ongletAdn, signatureDe } from "./adn.js";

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
    (enfants[x] = enfants[x] || []).push(id);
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
for (const id of connus) for (const x of parents(id)) (tousEnfants[x] = tousEnfants[x] || []).push(id);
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

// Le chemin d'un ancêtre jusqu'à Marc-Antoine, une génération à la fois
function chemin(id) {
  const l = [id];
  while (l[0] !== undefined && l[l.length - 1] !== RACINE && enfant(l[l.length - 1])) l.push(enfant(l[l.length - 1]));
  return l.length < 4 || l[l.length - 1] !== RACINE ? "" : `<h2>Le chemin jusqu'à ${esc(prenom(RACINE))}</h2><div class="chemin" tabindex="0">${l.map((x, i) => `<a href="#p-${x}" style="--i:${i}">${medaillon(x)}<b>${esc(prenom(x))}</b><span>${esc(annees(x).match(/\d{4}/)?.[0] || "")}</span></a>`).join("")}</div>`;
}

// ---------- Accueil ----------
const TUILES = [
  ["#arbre", "narcisse", "L'arbre", "Voir ma famille", 0],
  ["#carte", "acadie", "La carte", "Suivre leur trajet", 1],
  ["#voyage", "canot", "Le voyage", "13 générations en images", 2],
  ["#quiz", "habitant", "Le quiz", "Jouer seul ou à deux", 3],
  ["#celebrites", "quebec", "Les célébrités", "Vos cousins connus", 1],
];
const DIAPOS = ["habitant", "kinsale", "canot", "eboulements3", "chutes", "glaces"];
function vueAccueil() {
  const proches = [RACINE, ...parents(RACINE), ...parents(RACINE).flatMap(parents), ...fratrie(parents(RACINE)[1] || RACINE), ...fratrie(parents(RACINE)[0] || RACINE)];
  main.innerHTML = `<section class="heros"><div class="diapos" aria-hidden="true">${DIAPOS.map(image).filter(Boolean).map((i, n, l) => `<img src="${esc(i.src)}" alt="" style="--n:${n};--total:${l.length}">`).join("")}</div>
      <div class="feuilles" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => `<svg viewBox="0 0 24 24" style="--i:${i}"><path d="M12 1l2 4 3-1-1 5 4-1-1 3 3 1-5 4 1 2-5-1v6h-2v-6l-5 1 1-2-5-4 3-1-1-3 4 1-1-5 3 1z"/></svg>`).join("")}</div>
      <div class="accroche"><h1>D'où venez-vous, ${esc(prenom(RACINE))}?</h1><p>De l'Irlande à la Mauricie, <b data-compte="${connus.length}">${connus.length}</b> personnes ont une place dans cette histoire.</p>
      <a class="gros" href="#voyage">Commencer le voyage</a></div></section>
    <div class="cadre accueil"><nav class="tuiles" aria-label="À découvrir">${TUILES.map(([va, cle, t, d, c]) => `<a href="${va}" style="--c:var(--t${c})"><img src="${image(cle).src}" alt=""><b>${t}</b><span>${d}</span></a>`).join("")}</nav>
      <h2>Ma famille proche</h2><div class="chemin libre" tabindex="0">${sansDouble(proches).map((x, i) => `<a href="#f-${x}" style="--i:${i}">${medaillon(x)}<b>${esc(prenom(x))}</b><span>${esc(x === RACINE ? "moi" : parente(x).replace(/ de .*/, "").toLowerCase())}</span></a>`).join("")}</div>
      <button class="hasard" data-hasard><span aria-hidden="true">?</span><b>Rencontrer quelqu'un au hasard</b></button>
      <section class="vedette" aria-live="polite">${auHasard()}</section>
      ${EN_LIGNE ? `<p class="version">Site mis à jour le ${esc(VERSION.toLocaleString("fr-CA", { dateStyle: "long", timeStyle: "short" }))}<button data-actualiser>Chercher une nouvelle version</button></p>` : ""}</div>`;
  const compte = $("[data-compte]"), but = connus.length;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const t0 = performance.now();
  requestAnimationFrame(function monter(t) {
    const x = Math.min(1, Math.max(0, (t - t0) / 1400));
    compte.textContent = Math.round(but * (1 - (1 - x) ** 3));
    if (x < 1 && compte.isConnected) requestAnimationFrame(monter);
  });
}
// Les noms défilent, puis s'arrêtent sur quelqu'un qui a une histoire
function rencontrer(bouton) {
  const ids = sansDouble(ANECDOTES.map((a) => a[0])).filter((id) => connus.includes(id)), b = bouton.querySelector("b");
  if (bouton.disabled) return;
  bouton.disabled = true;
  let n = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 14;
  (function tour() {
    const id = ids[Math.floor(Math.random() * ids.length)];
    b.textContent = nomCourt(id);
    if (!bouton.isConnected) return;
    if (--n > 0) setTimeout(tour, 60 + (14 - n) * 14);
    else setTimeout(() => { if (bouton.isConnected) location.hash = `#p-${id}`; }, 500);
  })();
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
    petitsEnfants: ["Petits-enfants", enfantDe(enfantsDe(id))],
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

// Les enfants d'une personne, l'un sous l'autre. Chaque ligne s'ouvre sur ses propres enfants, aussi loin que l'arbre descend.
const nombre = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
function descente(id) {
  const plusieurs = conjoints(id).length > 1;
  return `<ul class="descente">${enfantsDe(id).map((x) => {
    const n = enfantsDe(x).length, autre = plusieurs && parents(x).find((y) => y !== id);
    const infos = [annees(x), autre ? `avec ${nomCourt(autre)}` : ""].filter(Boolean).join(" · ");
    return `<li class="${x in profondeur ? "vers" : ""}"><div class="descendant"><a href="#p-${x}">${medaillon(x)}<span><b>${esc(nomCourt(x))}</b><small>${esc(infos)}</small></span></a>${n ? `<button data-enfants="${x}" aria-expanded="false" aria-label="${esc(`${nombre(n, "enfant")} ${de(nomCourt(x))}`)}">${nombre(n, "enfant")}</button>` : ""}</div></li>`;
  }).join("")}</ul>`;
}
function deplier(b) {
  const li = b.closest("li"), ouvert = b.getAttribute("aria-expanded") === "true";
  if (ouvert) li.querySelector(":scope > .descente").remove(); else li.insertAdjacentHTML("beforeend", descente(b.dataset.enfants));
  b.setAttribute("aria-expanded", !ouvert);
}
// La signature ADN publiée pour cet ancêtre, s'il y en a une
const ligneAdn = (id) => { const s = signatureDe(id); return s ? `<a class="ligne une" href="#adn"><b>Signature ADN de sa lignée ${s.sorte === "pere" ? "paternelle" : "maternelle"} : ${esc(s.signature)}</b><span>Voir ce que dit l'ADN</span></a>` : ""; };
function vuePersonne(id) {
  const p = P[id], f = fragilite(id), es = enfants[id] || [], g = groupes(id);
  const petits = g.enfants[1].length, suivants = g.petitsEnfants[1].length;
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
      ${petits ? `<div class="tige"></div><div class="rang"><b>${petits > 1 ? `Ses ${petits} enfants` : "Son enfant"}</b>${suivants ? `<br>Touchez + pour voir ses petits-enfants.` : ""}</div>${descente(id)}${id in profondeur ? `<p class="aide sous">En jaune : le chemin jusqu'à ${esc(prenom(RACINE))}.</p>` : ""}` : ""}
    </div></section>
    <article class="cadre">
      ${avis ? `<p class="avis">${avis}</p>` : ""}
      ${dates.length ? `<dl class="dates">${dates.map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join("")}${conjoint ? `<div><dt>${es[0] === RACINE ? "Autre parent" : "En couple avec"}</dt><dd><a href="#p-${conjoint}">${esc(nom(conjoint))}</a></dd></div>` : ""}</dl>` : ""}
      ${id === RACINE ? "" : figure(imageDe(id))}
      ${chemin(id)}
      ${groupe(g.fratrie)}${groupe(g.oncles)}
      ${histoires.length || p.f ? `<h2>Son histoire</h2><ul class="histoires">${histoires.map(histoire).join("")}${(p.f || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
      ${ligneAdn(id)}
      ${id === "roger" ? `<a class="bouton" href="#roger">D'où venait Roger?</a>` : ""}
      ${p.s ? `<details><summary>D'où viennent ces informations?</summary><ul class="sources">${p.s.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join("")}</ul></details>` : ""}
      ${id === RACINE ? `<a class="bouton" href="#complet">Voir tout l'arbre</a>` : `<a class="bouton" href="#p-${RACINE}">Revenir à ${esc(prenom(RACINE))}</a>`}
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
    <a class="bouton" href="#adn-pere">Voir ce que dit l'ADN</a>
    <a class="bouton" href="#p-roger">Voir Roger dans l'arbre</a>
    <details><summary>D'où viennent ces informations?</summary><ul class="sources">${ROGER.s.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join("")}</ul></details></div>`;
}

// ---------- Tout l'arbre d'un coup ----------
// À la verticale, comme les fiches : la personne en bas, ses parents au-dessus. Les branches s'ouvrent une à la fois.
const L = 88, H = 84, ENTRE = 72, PY = H + ENTRE;
const RANGS = [prenom(RACINE), "Parents", "Grands-parents", "Arrière-grands-parents"];
const rangDe = (g) => RANGS[g] || `${g} générations plus tôt`;
const parentsNotes = (id) => (P[id].par || []).filter((x) => x && P[x]);
const aParents = (id) => parentsNotes(id).some((x) => P[x].n);
// Une même personne peut paraître dans deux branches : chaque case est donc repérée par son chemin depuis le bas.
const DEBUT = [RACINE, ...parentsNotes(RACINE).map((x) => `${RACINE}/${x}`)];
let ouverts = new Set(DEBUT), sens = -1, plan = null, glisse = 0;
function vueComplet() {
  main.innerHTML = `<section class="bande"><p class="aide">Touchez <b>+</b> pour voir les parents d'une personne, ou son nom pour lire sa fiche.</p>
    <div class="complet"><svg id="plan-arbre" role="group" aria-label="Tout l'arbre"><g id="plan"></g></svg><div id="rangs" aria-hidden="true"></div></div>
    <div class="commandes loupe"><button data-zoom="1.4" aria-label="Agrandir">+</button><button data-zoom="0.71" aria-label="Réduire">−</button><button data-zoom="tout">Recentrer</button></div>
    <div class="commandes"><button data-arbre="quessy">Remonter jusqu'à Roger</button><button data-arbre="plus">Une génération de plus</button><button data-arbre="debut">Refermer</button><button data-arbre="sens">Inverser le sens</button></div>
    <p class="aide">Contour pointillé : lien pas certain. Cette vue montre seulement les ancêtres directs.</p></section>`;
  dessinerComplet();
  return () => cancelAnimationFrame(glisse);
}
// Place les cases : chaque personne est centrée sous ses parents, et les branches se serrent sans se toucher.
function calculerPlan() {
  const cases = {};
  // bords[n] = [gauche, droite] de la branche, n générations plus haut, par rapport à la personne
  const placer = (id, cle, g) => {
    const c = (cases[cle] = { id, cle, g, dx: 0, parents: [] });
    const bords = [[0, L]];
    if (!ouverts.has(cle)) return { c, bords };
    const branches = parentsNotes(id).map((x) => placer(x, `${cle}/${x}`, g + 1));
    if (!branches.length) return { c, bords };
    let ecart = 0;
    if (branches[1]) branches[0].bords.forEach((b, n) => { const d = branches[1].bords[n]; if (d) ecart = Math.max(ecart, b[1] - d[0] + (n ? 20 : 8)); });
    branches.forEach((b, i) => {
      b.c.dx = branches[1] ? (i ? ecart / 2 : -ecart / 2) : 0;
      c.parents.push(b.c.cle);
      b.bords.forEach(([a, z], n) => {
        const v = (bords[n + 1] = bords[n + 1] || [Infinity, -Infinity]);
        v[0] = Math.min(v[0], a + b.c.dx); v[1] = Math.max(v[1], z + b.c.dx);
      });
    });
    return { c, bords };
  };
  const { bords } = placer(RACINE, RACINE, 0);
  (function poser(c, x) { c.x = x; c.y = sens * c.g * PY; for (const k of c.parents) poser(cases[k], x + cases[k].dx); })(cases[RACINE], 0);
  const x0 = Math.min(...bords.map((b) => b[0])), x1 = Math.max(...bords.map((b) => b[1])), n = bords.length;
  // Une génération de plus en hauteur laisse la place aux boutons « + »
  plan = { cases, n, x: x0, w: x1 - x0, y: sens < 0 ? -(n - 1) * PY - 40 : -8, h: (n - 1) * PY + H + 48 };
}
// Le nom sur trois lignes au plus, coupé aux espaces et aux traits d'union
function lignesNom(id) {
  const l = [""];
  for (const m of nomCourt(id).match(/[^\s-]+-?|-/g)) {
    const d = l[l.length - 1], colle = !d || d.endsWith("-") ? d + m : `${d} ${m}`;
    if (!d || colle.length <= 12) l[l.length - 1] = colle; else l.push(m);
  }
  if (l.length > 3) { l.length = 3; l[2] += "…"; }
  return l.map((t) => (t.length > 14 ? t.slice(0, 13) + "…" : t));
}
function peindrePlan(anciennes = {}) {
  const { cases, n } = plan, or = new Set(cheminVers("roger"));
  let fonds = "", fils = "", dores = "", h = "";
  for (let g = 0; g < n; g++) fonds += `<rect class="rangee ${g % 2 ? "" : "claire"}" x="-60000" width="120000" y="${sens * g * PY - (sens < 0 ? 44 : 28)}" height="${PY}"/>`;
  for (const cle in cases) {
    const c = cases[cle], { id } = c, neuve = cle in anciennes ? "" : "neuve";
    const haut = sens < 0 ? c.y : c.y + H, mx = c.x + L / 2;
    for (const k of c.parents) {
      const p = cases[k], trait = `M${mx},${haut}V${haut + sens * 44}H${p.x + L / 2}V${sens < 0 ? p.y + H : p.y}`;
      if (or.has(k)) dores += `<path class="fil dore ${k in anciennes ? "" : "neuve"}" d="${trait}"/>`;
      else fils += `<path class="fil ${k in anciennes ? "" : "neuve"}" d="${trait}"/>`;
    }
    const lignes = P[id].n ? lignesNom(id) : ["?", "À trouver"], y0 = 48 - lignes.length * 8 - (annees(id) ? 8 : 0);
    h += `<g class="case ${P[id].n ? "" : "vide"} ${douteux(id) ? "incertain" : ""} ${neuve}" ${P[id].n ? `data-va="${id}" tabindex="0" role="link" aria-label="${esc(`${nom(id)}, ${parente(id)}`)}"` : ""} style="--f:${couleur(id)}"><rect x="${c.x}" y="${c.y}" width="${L}" height="${H}" rx="9"/>${lignes.map((t, i) => `<text x="${mx}" y="${c.y + y0 + i * 16}">${esc(t)}</text>`).join("")}<text class="an" x="${mx}" y="${c.y + H - 9}"${annees(id).length > 14 ? ` textLength="${L - 10}" lengthAdjust="spacingAndGlyphs"` : ""}>${esc(annees(id))}</text></g>`;
    if (aParents(id)) {
      const ouvert = ouverts.has(cle), cy = haut + sens * 19;
      h += `<g class="plier ${ouvert ? "ouvert" : ""} ${neuve}" data-plier="${cle}" tabindex="0" role="button" aria-expanded="${ouvert}" aria-label="Parents ${esc(de(nom(id)))}"><rect x="${c.x}" y="${sens < 0 ? haut - 42 : haut}" width="${L}" height="42"/><circle cx="${mx}" cy="${cy}" r="14"/><path d="M${mx - 6},${cy}h12${ouvert ? "" : `M${mx},${cy - 6}v12`}"/></g>`;
    }
  }
  $("#plan").innerHTML = fonds + fils + dores + h;
  $("#rangs").innerHTML = Array.from({ length: n }, (_, g) => `<span>${esc(rangDe(g))}</span>`).join("");
}
// Les chemins à ouvrir pour aller de la racine jusqu'à une personne
function cheminVers(id) {
  const suite = [id];
  while (enfant(suite[0])) suite.unshift(enfant(suite[0]));
  return suite.map((_, i) => suite.slice(0, i + 1).join("/"));
}
const cadrePlan = () => $("#plan-arbre").getBoundingClientRect();
const appliquerVue = () => {
  $("#plan").setAttribute("transform", `translate(${vue.x},${vue.y}) scale(${vue.k})`);
  const { height } = cadrePlan(), serre = PY * vue.k < 34;
  [...$("#rangs").children].forEach((s, g) => {
    const y = vue.y + (sens * g * PY + (sens < 0 ? H + 5 : -25)) * vue.k;
    s.hidden = serre || y < 0 || y > height - 20;
    s.style.transform = `translateY(${y}px)`;
  });
};
function allerA(but, duree = 450) {
  cancelAnimationFrame(glisse);
  if (!vue || matchMedia("(prefers-reduced-motion: reduce)").matches) { vue = but; return appliquerVue(); }
  const de0 = vue, t0 = performance.now();
  (function pas(t) {
    const u = Math.min(1, Math.max(0, (t - t0) / duree)), e = u < 0.5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2;
    vue = { k: de0.k + (but.k - de0.k) * e, x: de0.x + (but.x - de0.x) * e, y: de0.y + (but.y - de0.y) * e };
    appliquerVue();
    if (u < 1) glisse = requestAnimationFrame(pas);
  })(t0);
}
// La vue qui place une case au milieu, et à la hauteur voulue (0 en haut, 1 en bas)
const vueSur = (c, k, part) => { const r = cadrePlan(); return { k, x: r.width / 2 - (c.x + L / 2) * k, y: r.height * part - (c.y + H / 2) * k }; };
function vueEntiere() {
  const r = cadrePlan(), kh = (r.height - 12) / plan.h, k = Math.min(1.15, kh, (r.width - 12) / plan.w);
  // Trop large pour l'écran : on garde toute la hauteur, centrée sur la racine, et on glisse de côté.
  if (k < 0.3) return { ...vueSur(plan.cases[RACINE], Math.max(kh, 0.2), 0), y: sens < 0 ? r.height - 6 - H * Math.max(kh, 0.2) : 6 };
  return { k, x: (r.width - plan.w * k) / 2 - plan.x * k, y: (r.height - plan.h * k) / 2 - plan.y * k };
}
function redessiner() { const avant = plan?.cases; calculerPlan(); peindrePlan(avant); }
function plier(cle) {
  const avant = plan.cases[cle], ouvre = !ouverts.has(cle);
  if (ouvre) ouverts.add(cle); else for (const k of [...ouverts]) if (k === cle || k.startsWith(cle + "/")) ouverts.delete(k);
  redessiner();
  // La case touchée ne bouge pas sous le doigt, puis la vue glisse pour montrer ses parents.
  const c = plan.cases[cle];
  cancelAnimationFrame(glisse);
  vue = { k: vue.k, x: vue.x + (avant.x - c.x) * vue.k, y: vue.y };
  appliquerVue();
  if (ouvre) allerA(vueSur(c, Math.max(vue.k, 0.85), sens < 0 ? 0.68 : 0.32));
  $(`[data-plier="${cle}"]`)?.focus({ preventScroll: true });
}
function commanderArbre(quoi) {
  // Sur un petit écran, les boutons sont sous l'arbre : on le ramène à la vue.
  $("#plan-arbre").scrollIntoView({ block: "nearest" });
  if (quoi === "sens") sens = -sens;
  if (quoi === "debut") ouverts = new Set(DEBUT);
  if (quoi === "plus") {
    // On ouvre toutes les cases fermées de la génération fermée la plus proche.
    const fermees = Object.values(plan.cases).filter((c) => !ouverts.has(c.cle) && aParents(c.id)), g = Math.min(...fermees.map((c) => c.g));
    for (const c of fermees) if (c.g === g) ouverts.add(c.cle);
  }
  if (quoi !== "quessy") { redessiner(); return allerA(vueEntiere()); }
  const cles = cheminVers("roger");
  ouverts = new Set([...DEBUT, ...cles.slice(0, -1)]);
  redessiner();
  cancelAnimationFrame(glisse);
  vue = vueSur(plan.cases[RACINE], 0.95, sens < 0 ? 0.8 : 0.2);
  allerA(vueSur(plan.cases[cles[cles.length - 1]], 0.95, sens < 0 ? 0.3 : 0.7), 4500);
}
// Déplacement au doigt, zoom à deux doigts ou à la molette
function dessinerComplet() {
  calculerPlan(); peindrePlan(plan.cases);
  const svg = $("#plan-arbre");
  if (!vue) vue = vueEntiere();
  appliquerVue();
  const doigts = new Map(); let bouge = 0;
  svg.onpointerdown = (e) => { cancelAnimationFrame(glisse); if (!doigts.size) bouge = 0; doigts.set(e.pointerId, [e.clientX, e.clientY]); };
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
  svg.addEventListener("click", (e) => { if (bouge > 8 && e.isTrusted) e.stopPropagation(); }, true);
  svg.addEventListener("wheel", (e) => {
    e.preventDefault();
    const b = svg.getBoundingClientRect();
    zoomer(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - b.left, e.clientY - b.top);
  }, { passive: false });
}
function zoomer(f, x, y) {
  cancelAnimationFrame(glisse);
  const k = Math.min(3, Math.max(0.08, vue.k * f)); f = k / vue.k;
  vue = { k, x: x - (x - vue.x) * f, y: y - (y - vue.y) * f };
  appliquerVue();
}

// ---------- Toujours la dernière version ----------
// GitHub date toutes les pages du moment de l'envoi. Une page restée ouverte, sur une tablette par exemple, se recharge donc
// quand le site en ligne est plus récent qu'elle : au retour sur la page, ou en passant d'une personne à l'autre.
const EN_LIGNE = /\.github\.io$/.test(location.hostname) || location.hostname === "localhost";
const VERSION = new Date(document.lastModified);
let verifiee = Date.now();
async function verifierVersion(force) {
  if (!EN_LIGNE || (!force && Date.now() - verifiee < 60000)) return false;
  verifiee = Date.now();
  try {
    const r = await fetch("index.html", { method: "HEAD", cache: "no-store" }), date = r.headers.get("last-modified");
    // Les serveurs de GitHub datent parfois le même envoi à quelques secondes d'écart.
    if (!r.ok || !date || new Date(date) - VERSION < 20000) return false;
    // Une seule fois par version, pour ne jamais tourner en rond.
    if (!force && sessionStorage.getItem("version") === date) return false;
    // On ne coupe pas un quiz ou un voyage en cours.
    if (!force && /^#(quiz|voyage)/.test(location.hash)) return false;
    sessionStorage.setItem("version", date);
    location.reload();
    return true;
  } catch { return false; } // hors ligne : on garde la page
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) verifierVersion(); });
addEventListener("pageshow", (e) => { if (e.persisted) verifierVersion(); });
addEventListener("hashchange", () => verifierVersion());

// ---------- Navigation ----------
// Adresses : #accueil, #arbre, #p-roger (fiche), #f-roger (famille), #chercher, #histoires, #roger, #voyage, #carte, #quiz, #adn, #celebrites, #complet. Les anciennes marchent encore.
const ANCIENNES = { personnes: "chercher", lignees: "chercher", anecdotes: "histoires" };
let premiere = true, quitter = null;
const outils = { P, RACINE, ANECDOTES, IMAGES, main, connus, esc, sansAccent, nom, nomCourt, genre, parente, annees, medaillon, image, imageDe, ligne, enfant };
function router() {
  quitter?.(); quitter = null;
  $(".confettis")?.remove();
  let [page, id] = location.hash.replace(/^#\/?/, "").split(/[/-]/);
  page = ANCIENNES[page] || page;
  let titre = "", onglet = page;
  if (page === "chercher") { vueChercher(); titre = "Chercher"; }
  else if (page === "histoires") { vueHistoires(); titre = "Histoires"; }
  else if (page === "roger") { vueRoger(); titre = "D'où venait Roger?"; onglet = "histoires"; }
  else if (page === "voyage") { quitter = voyage(outils); titre = "Le voyage des Quessy"; onglet = "histoires"; }
  else if (page === "carte") { quitter = carteFamille(outils); titre = "La carte de la famille"; }
  else if (page === "quiz") { quitter = quiz(outils); titre = "Le quiz de la famille"; onglet = "accueil"; }
  else if (page === "celebrites") { celebrites(outils, id); titre = "Célébrités"; }
  else if (page === "adn") { ongletAdn(outils, id); titre = "Ce que dit l'ADN"; }
  else if (!page || page === "accueil") { vueAccueil(); onglet = "accueil"; }
  else if (page === "complet") { quitter = vueComplet(); titre = "Tout l'arbre"; onglet = "arbre"; }
  else {
    const qui = connus.includes(id) ? id : RACINE;
    page === "f" ? vueFamille(qui) : vuePersonne(qui); titre = nom(qui); onglet = "arbre";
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
  const c = e.target.closest?.("[data-va],[data-zoom],[data-enfants],[data-plier],[data-arbre],[data-autre],[data-hasard],[data-actualiser],.saut");
  if (!c) return;
  const d = c.dataset;
  if (d.va) { if (P[d.va].n) location.hash = `#p-${d.va}`; }
  else if ("autre" in d) { const v = c.closest(".vedette"); v.innerHTML = auHasard(); v.querySelector("button").focus({ preventScroll: true }); }
  else if ("hasard" in d) rencontrer(c);
  else if ("actualiser" in d) { c.textContent = "Un instant..."; verifierVersion(true).then((neuf) => { if (!neuf) c.textContent = "Vous avez la dernière version"; }); }
  else if (d.enfants) deplier(c);
  else if (d.plier) plier(d.plier);
  else if (d.arbre) commanderArbre(d.arbre);
  else if (d.zoom) { const r = cadrePlan(); d.zoom === "tout" ? allerA(vueEntiere()) : zoomer(+d.zoom, r.width / 2, r.height / 2); }
  else { e.preventDefault(); main.focus(); }
});
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".case,.plier")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
});
router();
// Dans l'artefact Claude, le service worker est refusé : l'arbre marche sans lui, mais pas hors ligne.
try { navigator.serviceWorker?.register("sw.js").catch(() => {}); } catch {}
