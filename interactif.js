// Le voyage, la carte et le quiz. app.js fournit les fiches et les petites fonctions communes (« o »).
import { LOIN, PRES } from "./carte.js";

const calme = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const melanger = (l) => l.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
const unDe = (l) => l[Math.floor(Math.random() * l.length)];

export function confettis() {
  if (calme()) return;
  const b = document.createElement("div");
  b.className = "confettis";
  b.innerHTML = Array.from({ length: 60 }, (_, i) => `<i style="left:${Math.random() * 100}%;--c:var(--t${i % 5});--d:${(Math.random() * 0.8).toFixed(2)}s;--r:${Math.round(Math.random() * 900 - 450)}deg;--x:${Math.round(Math.random() * 160 - 80)}px"></i>`).join("");
  document.body.append(b);
  setTimeout(() => b.remove(), 4200);
}

// ---------- Le voyage : une histoire qu'on fait défiler du doigt ----------
const CHAPITRES = [
  ["L'Acadie", "Roger, un Irlandais, se marie à Port-Royal en 1668. La famille vit en Acadie pendant près d'un siècle.", "acadie", [["roger", "kinsale"], ["jean2", "portroyal"], ["jean3", "aboiteau"]]],
  ["Batiscan, après la déportation", "Chassés d'Acadie, les Quessy recommencent leur vie au bord du Saint-Laurent.", "deportation", [["josephq", "quebec"], ["joachim", "batiscan"]]],
  ["Saint-Narcisse", "La famille quitte les vieilles terres de Batiscan pour une paroisse toute neuve, un peu plus loin du fleuve.", "narcisse", [["lubin", "genevieve"], ["gedeon", "habitant"], ["po", "centrale"]]],
  ["Un détour par le Connecticut", "Vers 1896, les parents de Walter sont à Waterbury, aux États-Unis. Ils reviennent ensuite à Saint-Narcisse.", "manufacture", [["walter", "manufacture"]]],
  ["De Shawinigan-Sud à aujourd'hui", "Robert, le fils de Benoit, s'y marie en 1965. La suite de l'histoire est la vôtre.", "shawinigan", [["benoit", "belgo"], ["robert", "briqueterie"], ["nathalie", "stmaurice"], ["marc", "chutes"]]],
];
export function voyage(o) {
  const { P, ANECDOTES, esc } = o;
  const pages = CHAPITRES.flatMap(([titre, texte, cle, gens], n) => [
    { i: o.image(cle), corps: `<p class="numero">Chapitre ${n + 1}</p><h2>${esc(titre)}</h2><p>${esc(texte)}</p>` },
    ...gens.map(([id, cle]) => {
      const a = ANECDOTES.find((x) => x[0] === id && x[1] === "doc")?.[2] || P[id].f?.[0] || "";
      return { i: o.image(cle) || o.imageDe(id), corps: `${o.medaillon(id)}<h2>${esc(o.nomCourt(id))}</h2><p class="numero">${esc([o.annees(id), id === o.RACINE ? "" : o.parente(id)].filter(Boolean).join(" · "))}</p><p>${esc(a)}</p><a class="fiche" href="#p-${id}">Ouvrir sa fiche</a>` };
    }),
  ]);
  o.main.innerHTML = `<section class="recit" aria-label="Le voyage des Quessy"><h1 class="cache">Le voyage des Quessy</h1>
    <div class="etapes" aria-hidden="true">${pages.map(() => "<i></i>").join("")}</div>
    <a class="fermer" href="#accueil" aria-label="Fermer le voyage">×</a>
    <div class="pages" tabindex="0">${pages.map(({ i, corps }) => `<article class="page">${i ? `<img src="${esc(i.src)}" alt="${esc(i.alt)}">` : ""}<div class="texte">${corps}${i ? `<small>Image : ${esc(i.legende)} <a href="${esc(i.credit[1])}" target="_blank" rel="noopener noreferrer">${esc(i.credit[0])}</a></small>` : ""}</div></article>`).join("")}</div>
    <div class="avance"><button data-pas="-1" aria-label="Page précédente">‹</button><button data-pas="1">Suivant ›</button></div></section>`;
  const boite = o.main.querySelector(".pages"), traits = [...o.main.querySelectorAll(".etapes i")], arts = [...boite.children];
  const [recul, suite] = o.main.querySelectorAll("[data-pas]");
  let ici = -1;
  const montrer = () => {
    const n = Math.round(boite.scrollLeft / boite.clientWidth);
    if (n === ici) return;
    ici = n;
    arts.forEach((a, i) => { a.classList.toggle("active", i === n); a.inert = i !== n; });
    traits.forEach((t, i) => t.classList.toggle("fait", i <= n));
    recul.disabled = !n;
    suite.textContent = n === arts.length - 1 ? "Recommencer" : "Suivant ›";
    if (n === arts.length - 1) confettis();
  };
  const aller = (n) => boite.scrollTo({ left: n * boite.clientWidth, behavior: calme() || n === 0 ? "instant" : "smooth" });
  boite.addEventListener("scroll", montrer, { passive: true });
  recul.onclick = () => aller(Math.max(0, ici - 1));
  suite.onclick = () => aller((ici + 1) % arts.length);
  const touches = (e) => { if (e.key === "ArrowRight") { e.preventDefault(); aller(Math.min(arts.length - 1, ici + 1)); } else if (e.key === "ArrowLeft") { e.preventDefault(); aller(Math.max(0, ici - 1)); } else if (e.key === "Escape") location.hash = "#accueil"; };
  addEventListener("keydown", touches);
  montrer();
  return () => removeEventListener("keydown", touches);
}

// ---------- La carte ----------
const point = (lon, lat) => [(lon + 80) * 20, (1.317 - Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))) * (3600 / Math.PI)];
// [nom, longitude, latitude, mots qui le désignent dans les fiches]
const LIEUX = [
  ["Saint-Narcisse", -72.47, 46.57], ["Sainte-Geneviève-de-Batiscan", -72.34, 46.53], ["Batiscan", -72.25, 46.5], ["Les Éboulements", -70.32, 47.48],
  ["Québec", -71.21, 46.81], ["Shawinigan", -72.75, 46.56, ["Shawinigan", "Almaville"]], ["Notre-Dame-du-Mont-Carmel", -72.63, 46.48], ["Cap-de-la-Madeleine", -72.5, 46.37],
  ["Port-Royal", -65.52, 44.74], ["Waterbury", -73.04, 41.55], ["Saint-Hilarion", -70.4, 47.57], ["Saint-Stanislas", -72.4, 46.62], ["Neuville", -71.58, 46.7],
  ["Baie-Saint-Paul", -70.5, 47.44], ["L'Ange-Gardien", -71.1, 46.92], ["Château-Richer", -71.02, 46.97], ["Lowell", -71.32, 42.63], ["Saint-Prosper", -72.28, 46.62],
  ["Sainte-Anne-de-la-Pérade", -72.2, 46.58], ["L'Islet", -70.35, 47.13], ["Sainte-Agnès", -70.27, 47.67], ["Champlain", -72.35, 46.44], ["Saint-Jean-Port-Joli", -70.27, 47.21],
  ["La Pocatière", -70.03, 47.37], ["La Malbaie", -70.15, 47.65], ["Isle-aux-Coudres", -70.38, 47.4], ["La Rochelle", -1.15, 46.16], ["Mortagne-au-Perche", 0.55, 48.52, ["Mortagne"]],
  ["Verneuil-sur-Avre", 0.93, 48.74], ["Cap-de-Sable", -65.6, 43.5], ["Trois-Rivières", -72.55, 46.35], ["Beaubassin", -64.27, 45.85], ["Deschambault", -71.93, 46.65],
  ["Woonsocket", -71.51, 42], ["Charlesbourg", -71.27, 46.86], ["Cap-Saint-Ignace", -70.46, 47.04], ["Cholet", -0.88, 47.06], ["Paris", 2.35, 48.86, ["Paris", "Bagneux"]], ["Calais", 1.86, 50.95],
];
const TRAJET = [
  ["Quelque part en Irlande", "Vers 1648", -8.2, 52.6, 420, "Roger naît en Irlande. Aucun document ne dit dans quel village.", "kinsale", "roger"],
  ["Port-Royal", "1668", -65.52, 44.74, 130, "Il arrive probablement par la Nouvelle-Angleterre, puis se marie à Port-Royal, en Acadie.", "portroyal", "roger"],
  ["Beaubassin", "Vers 1684", -64.27, 45.85, 90, "La famille élève des vaches près des grands marais. C'est ici qu'a lieu l'histoire du sorcier.", "tantramar", "mfpoirier"],
  ["Batiscan", "Après 1755", -72.25, 46.5, 60, "Après la déportation, Joseph s'établit au bord du Saint-Laurent. Son père Jean y meurt en 1789.", "batiscan", "josephq"],
  ["Saint-Narcisse", "Années 1800", -72.47, 46.57, 24, "Lubin, Gédéon et Pierre-Onésime y passent leur vie. Walter y élève 19 enfants.", "narcisse", "gedeon"],
  ["Waterbury, Connecticut", "1896", -73.04, 41.55, 90, "Walter naît aux États-Unis. Ses parents y sont probablement partis travailler.", "manufacture", "walter"],
  ["Shawinigan-Sud", "1965", -72.75, 46.55, 30, "Robert Quessy et Nicole Jean s'y marient. Ce sont les grands-parents de Marc-Antoine.", "shawinigan", "robert"],
];
const FLEUVE = [[-73.55, 45.5], [-73.11, 46.05], [-72.85, 46.2], [-72.54, 46.33], [-72.25, 46.48], [-71.93, 46.63], [-71.58, 46.68], [-71.2, 46.81], [-71, 46.9]];
const MAURICE = [[-72.54, 46.34], [-72.65, 46.45], [-72.75, 46.55], [-72.68, 46.62], [-72.77, 46.75], [-72.85, 47.0]];
const trait = (l) => "M" + l.map(([a, b]) => point(a, b).map((n) => n.toFixed(2)).join(" ")).join("L");

export function carteFamille(o) {
  const { P, connus, esc } = o;
  // Qui est né, s'est marié ou est mort à chaque endroit
  const gens = LIEUX.map(([n, , , mots = [n]]) => connus.filter((id) => [P[id].b, P[id].m, P[id].d].some((t) => { const l = t?.split(", ").slice(1).join(", "); return l && mots.some((m) => l.startsWith(m)); })));
  o.main.innerHTML = `<section class="atlas"><h1 class="cache">La carte de la famille</h1>
    <svg id="atlas" role="group" aria-label="Carte des lieux de la famille"><g><path class="terre" d="${LOIN}"/><path class="terre" d="${PRES}"/><path class="eau" d="${trait(FLEUVE)}"/><path class="eau fine" d="${trait(MAURICE)}"/>
      <path class="route" pathLength="1"/><g class="lieux">${LIEUX.map(([n, a, b], i) => gens[i].length ? `<g class="lieu" data-lieu="${i}" tabindex="0" role="button" aria-label="${esc(n)}, ${gens[i].length} personnes" data-x="${point(a, b)[0]}" data-y="${point(a, b)[1]}"><circle class="zone" r="22"/><circle class="rond" r="${(6 + Math.sqrt(gens[i].length) * 1.6).toFixed(1)}"/><text y="-${(12 + Math.sqrt(gens[i].length) * 1.6).toFixed(0)}">${esc(n)}</text></g>` : "").join("")}
      <g class="lieu pion"><circle class="onde" r="16"/><circle class="coeur" r="9"/></g></g></g></svg>
    <div class="zoom"><button data-z="1.6" aria-label="Agrandir">+</button><button data-z="0.62" aria-label="Réduire">−</button></div>
    <div class="fiche-lieu" aria-live="polite"></div></section>`;
  const svg = o.main.querySelector("#atlas"), g = svg.firstElementChild, panneau = o.main.querySelector(".fiche-lieu"), route = svg.querySelector(".route"), pion = svg.querySelector(".pion");
  const marques = [...svg.querySelectorAll(".lieu")];
  let v = { x: 0, y: 0, k: 1 }, anime = 0, etape = -1;
  const taille = () => svg.getBoundingClientRect();
  // Sur un téléphone, le panneau couvre le bas : on centre les lieux dans la partie visible.
  const milieu = () => (innerWidth < 760 ? 0.27 : 0.5);
  function poser() {
    g.setAttribute("transform", `translate(${v.x} ${v.y}) scale(${v.k})`);
    // Les points gardent leur taille ; les noms qui se marcheraient dessus restent cachés jusqu'au zoom.
    const places = [];
    svg.style.setProperty("--rond", Math.min(1, Math.max(0.6, v.k / 14)));
    for (const m of [...marques].sort((a, b) => (gens[b.dataset.lieu]?.length || 0) - (gens[a.dataset.lieu]?.length || 0))) {
      if (!m.dataset.x) continue;
      m.setAttribute("transform", `translate(${m.dataset.x} ${m.dataset.y}) scale(${1 / v.k})`);
      if (m === pion) continue;
      const x = m.dataset.x * v.k + v.x, y = m.dataset.y * v.k + v.y, l = m.querySelector("text").textContent.length * 4.2;
      const libre = !places.some(([a, b, w]) => Math.abs(a - x) < l + w && Math.abs(b - y) < 22);
      m.classList.toggle("muet", !libre);
      if (libre) places.push([x, y, l]);
    }
  }
  const cadrer = (lon, lat, largeur) => { const r = taille(), [x, y] = point(lon, lat), k = r.width / (largeur * Math.max(1, r.width / 700)); return { k, x: r.width / 2 - x * k, y: r.height * milieu() - y * k }; };
  function voler(but, ms = 1500) {
    cancelAnimationFrame(anime);
    if (calme()) { v = but; return poser(); }
    // On recule d'abord un peu quand le trajet est long, comme dans un avion.
    const r = taille(), de = { ...v }, centre = (q) => [(r.width / 2 - q.x) / q.k, (r.height * milieu() - q.y) / q.k], a = centre(de), b = centre(but), t0 = performance.now();
    const loin = Math.hypot(a[0] - b[0], a[1] - b[1]), kMin = Math.min(de.k, but.k, r.width / (loin * 1.6 + 1));
    const pas = (t) => {
      if (!svg.isConnected) return;
      const p = Math.min(1, (t - t0) / ms), e = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      const base = Math.log(de.k) * (1 - e) + Math.log(but.k) * e, k = Math.exp(base + (Math.log(kMin) - Math.min(Math.log(de.k), Math.log(but.k))) * Math.sin(Math.PI * e));
      const x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e;
      v = { k, x: r.width / 2 - x * k, y: r.height * milieu() - y * k };
      poser();
      if (p < 1) anime = requestAnimationFrame(pas);
    };
    anime = requestAnimationFrame(pas);
  }
  const vignette = (cle) => { const i = o.image(cle); return i ? `<img src="${esc(i.src)}" alt="${esc(i.alt)}">` : ""; };
  function accueil() {
    etape = -1; route.removeAttribute("d"); svg.classList.remove("suivi"); pion.style.display = "none";
    panneau.innerHTML = `<h2>Où vivait la famille?</h2><p>Touchez un point pour voir qui y a vécu un grand moment de sa vie.</p><button class="gros" data-etape="0">Suivre les Quessy, d'Irlande à Shawinigan</button>`;
    voler(cadrer(-71.6, 46.95, 75), 900);
  }
  function suivre(n) {
    etape = n;
    const [nom, date, a, b, large, texte, cle, id] = TRAJET[n], pts = TRAJET.slice(0, n + 1).map((t) => point(t[2], t[3]));
    // Une courbe entre chaque arrêt ; seule la dernière se dessine à l'écran.
    route.setAttribute("d", pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [p, q] = pts[i - 1]; return `Q${(p + x) / 2} ${(q + y) / 2 - Math.hypot(x - p, y - q) * 0.18} ${x} ${y}`; }).join(""));
    route.classList.remove("trace"); void route.getBoundingClientRect(); route.classList.add("trace");
    pion.style.display = ""; [pion.dataset.x, pion.dataset.y] = pts[n]; svg.classList.add("suivi");
    panneau.innerHTML = `${vignette(cle)}<p class="numero">${esc(date)} · étape ${n + 1} de ${TRAJET.length}</p><h2>${esc(nom)}</h2><p>${esc(texte)}</p><a class="de" href="#p-${id}">${o.medaillon(id)}<span><b>${esc(o.nomCourt(id))}</b>${esc(o.parente(id))}</span></a>
      <div class="deux-boutons"><button data-etape="${n - 1}">${n ? "‹ Avant" : "Fermer"}</button><button class="gros" data-etape="${n + 1 < TRAJET.length ? n + 1 : -1}">${n + 1 < TRAJET.length ? "Continuer ›" : "Terminer"}</button></div>`;
    panneau.scrollTop = 0;
    voler(cadrer(a, b, large), n ? 2200 : 1600);
    if (n === TRAJET.length - 1) setTimeout(() => svg.isConnected && etape === n && confettis(), 2200);
  }
  function lieu(i) {
    const [n, a, b] = LIEUX[i], l = gens[i], im = o.IMAGES.find((x) => x.lieux.some((y) => n.startsWith(y)));
    svg.classList.remove("suivi"); route.removeAttribute("d"); pion.style.display = "none"; etape = -1;
    marques.forEach((m) => m.classList.toggle("choisi", m.dataset.lieu === String(i)));
    panneau.innerHTML = `${im ? vignette(im.id) : ""}<h2>${esc(n)}</h2><p>${l.length === 1 ? "Une personne de la famille y est née, s'y est mariée ou y est morte." : `${l.length} personnes de la famille y sont nées, s'y sont mariées ou y sont mortes.`}</p>${l.slice(0, 40).map(o.ligne).join("")}${l.length > 40 ? `<p class="pale">Et ${l.length - 40} autres. Cherchez « ${esc(n)} » pour les voir toutes.</p>` : ""}<button data-etape="-1">Retour à la carte</button>`;
    panneau.scrollTop = 0;
    const c = cadrer(a, b, Math.min(26, taille().width / v.k)); voler(c, 800);
  }
  const zoomer = (f, x, y) => { cancelAnimationFrame(anime); const k = Math.min(120, Math.max(0.35, v.k * f)); f = k / v.k; v = { k, x: x - (x - v.x) * f, y: y - (y - v.y) * f }; poser(); };
  const doigts = new Map(); let bouge = 0;
  svg.onpointerdown = (e) => { if (!doigts.size) bouge = 0; cancelAnimationFrame(anime); doigts.set(e.pointerId, [e.clientX, e.clientY]); };
  svg.onpointermove = (e) => {
    const av = doigts.get(e.pointerId), ap = [e.clientX, e.clientY];
    if (!av) return;
    if (doigts.size === 1) {
      v.x += ap[0] - av[0]; v.y += ap[1] - av[1]; bouge += Math.abs(ap[0] - av[0]) + Math.abs(ap[1] - av[1]); poser();
      if (bouge > 8 && !svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
    } else if (doigts.size === 2) {
      const autre = [...doigts].find(([i]) => i !== e.pointerId)[1], d = (p) => Math.hypot(p[0] - autre[0], p[1] - autre[1]) || 1, r = taille();
      bouge = 99; zoomer(d(ap) / d(av), (ap[0] + autre[0]) / 2 - r.left, (ap[1] + autre[1]) / 2 - r.top);
    }
    doigts.set(e.pointerId, ap);
  };
  svg.onpointerup = svg.onpointercancel = svg.onpointerleave = (e) => doigts.delete(e.pointerId);
  svg.addEventListener("wheel", (e) => { e.preventDefault(); const r = taille(); zoomer(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  svg.addEventListener("click", (e) => { const m = e.target.closest("[data-lieu]"); if (m && bouge <= 8) lieu(+m.dataset.lieu); });
  svg.addEventListener("keydown", (e) => { const m = e.target.closest("[data-lieu]"); if (m && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); lieu(+m.dataset.lieu); } });
  o.main.querySelector(".zoom").addEventListener("click", (e) => { const r = taille(); if (e.target.dataset.z) zoomer(+e.target.dataset.z, r.width / 2, r.height * milieu()); });
  panneau.addEventListener("click", (e) => { const n = e.target.closest("[data-etape]")?.dataset.etape; if (n === undefined) return; marques.forEach((m) => m.classList.remove("choisi")); +n < 0 ? accueil() : suivre(+n); });
  v = cadrer(-45, 50, 1500); poser(); accueil();
  return () => cancelAnimationFrame(anime);
}

// ---------- Le quiz ----------
const LONGUEUR = 7;
let partie = null;
export function quiz(o) {
  const { P, ANECDOTES, IMAGES, connus, esc, sansAccent } = o;
  const femme = (id) => o.genre(id, true, false, null);
  const propose = (bon, autres) => melanger([bon, ...melanger([...new Set(autres)].filter((x) => x !== bon)).slice(0, 3)]);
  const annee = (id) => +(P[id].y?.[0] || P[id].b?.match(/\d{4}/)?.[0] || 0);
  const lieuNaissance = (id) => LIEUX.find(([n, , , mots = [n]]) => { const l = P[id].b?.split(", ").slice(1).join(", "); return l && mots.some((m) => l.startsWith(m)); })?.[0];
  const sur = connus.filter((id) => !P[id].cert);
  const GENRES = {
    // Une histoire où la personne n'est pas nommée
    qui() {
      const [id, , texte, source] = unDe(ANECDOTES.filter(([id, d, t]) => d === "doc" && P[id] && !nomCite(id, t)));
      const autres = sansNomDouble(id, ANECDOTES.map((a) => a[0]).filter((x) => P[x] && femme(x) === femme(id)));
      return { titre: "De qui parle cette histoire?", texte, choix: propose(id, autres), bon: id, dit: (x) => o.nomCourt(x), suite: id, source };
    },
    ou() {
      const id = unDe(sur.filter((x) => lieuNaissance(x) && ANECDOTES.some((a) => a[0] === x)));
      const bon = lieuNaissance(id);
      return { titre: `Où est ${o.genre(id, "née", "né", "né")} ${o.nomCourt(id)}?`, texte: o.annees(id), choix: propose(bon, LIEUX.slice(0, 30).map((l) => l[0])), bon, dit: (x) => x, suite: id, mot: `C'est écrit dans sa fiche : ${P[id].b}.` };
    },
    image() {
      const photos = IMAGES.filter((i) => i.devine), i = unDe(photos);
      return { titre: "Quel est cet endroit?", image: i, choix: propose(i.devine, photos.map((x) => x.devine)), bon: i.devine, dit: (x) => x, mot: i.legende };
    },
    premier() {
      const l = melanger(sur.filter((id) => annee(id) && ANECDOTES.some((a) => a[0] === id)));
      const choix = [];
      for (const id of l) if (choix.length < 3 && choix.every((x) => Math.abs(annee(x) - annee(id)) > 14 && o.nomCourt(x) !== o.nomCourt(id))) choix.push(id);
      const bon = choix.reduce((a, b) => (annee(a) < annee(b) ? a : b));
      return { titre: "Qui est né en premier?", choix, bon, dit: (x) => o.nomCourt(x), suite: bon, mot: choix.sort((a, b) => annee(a) - annee(b)).map((x) => `${o.nomCourt(x)}, ${annee(x)}`).join(" ; ") + "." };
    },
    lien() {
      const proches = connus.filter((id) => id !== o.RACINE && / de Marc-Antoine$/.test(o.parente(id)));
      const id = unDe(proches), bon = o.parente(id);
      return { titre: `Qui est ${o.nomCourt(id)}?`, choix: propose(bon, proches.map(o.parente)), bon, dit: (x) => x, suite: id, mot: "" };
    },
  };
  function nomCite(id, t) { const mots = sansAccent(t).split(/[^a-z]+/); return sansAccent(o.nom(id)).split(/[^a-z]+/).some((m) => m.length > 3 && mots.includes(m)); }
  function sansNomDouble(id, l) { const vus = new Set([o.nomCourt(id)]); return melanger([...new Set(l)]).filter((x) => !vus.has(o.nomCourt(x)) && vus.add(o.nomCourt(x))); }
  function nouvelle() {
    const sortes = melanger(["qui", "qui", "image", "image", "ou", "premier", "lien"]), vues = new Set(), questions = [];
    for (const s of sortes) { let q, n = 0; do q = GENRES[s](); while (vues.has(q.bon) && n++ < 20); vues.add(q.bon); questions.push(q); }
    partie = { questions, n: 0, points: 0, choisi: null };
  }
  function dessiner() {
    const { questions, n, points, choisi } = partie;
    if (n >= questions.length) return bilan();
    const q = questions[n], fini = choisi !== null;
    o.main.innerHTML = `<section class="quiz"><h1 class="cache">Le quiz de la famille</h1>
      <div class="avancement"><span>Question ${n + 1} de ${LONGUEUR}</span><span>${points} ${points > 1 ? "points" : "point"}</span></div><div class="barre"><i style="width:${((n + (fini ? 1 : 0)) / LONGUEUR) * 100}%"></i></div>
      ${q.image ? `<img class="photo" src="${esc(q.image.src)}" alt="Photo à deviner">` : ""}<h2>${esc(q.titre)}</h2>${q.texte ? `<p class="indice">${esc(q.texte)}</p>` : ""}
      <div class="choix">${q.choix.map((c, i) => `<button data-choix="${i}" class="${fini ? (c === q.bon ? "bon" : c === choisi ? "mauvais" : "eteint") : ""}" ${fini ? "disabled" : ""}>${esc(q.dit(c))}</button>`).join("")}</div>
      <div aria-live="polite">${fini ? `<div class="verdict"><b>${choisi === q.bon ? unDe(["Bravo!", "Exact!", "Bien vu!"]) : `Bonne réponse : ${esc(q.dit(q.bon))}`}</b>${q.mot ? `<p>${esc(q.mot)}</p>` : ""}${q.suite ? `<a class="de" href="#p-${q.suite}">${o.medaillon(q.suite)}<span><b>${esc(o.nomCourt(q.suite))}</b>${esc(o.parente(q.suite))}</span></a>` : ""}<button class="gros" data-suivante>${n + 1 < LONGUEUR ? "Question suivante" : "Voir mon résultat"}</button></div>` : ""}</div></section>`;
    if (fini) o.main.querySelector(".verdict").scrollIntoView({ block: "nearest", behavior: calme() ? "instant" : "smooth" });
  }
  function bilan() {
    const p = partie.points;
    let record = 0;
    try { record = +localStorage.getItem("record-quiz") || 0; localStorage.setItem("record-quiz", Math.max(record, p)); } catch { /* stockage refusé */ }
    o.main.innerHTML = `<section class="quiz bilan"><h1>${p} sur ${LONGUEUR}</h1><p>${p === LONGUEUR ? "Parfait! Vous connaissez la famille sur le bout des doigts." : p > 3 ? "Beau résultat! La famille n'a presque plus de secrets pour vous." : "Un bon début. Lisez quelques histoires et réessayez!"}</p>${record ? `<p class="pale">Votre record : ${Math.max(record, p)}</p>` : ""}<button class="gros" data-rejouer>Rejouer</button><a class="bouton" href="#histoires">Lire des histoires</a></section>`;
    if (p > 3) confettis();
    partie = null;
  }
  o.main.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.choix !== undefined) { const q = partie.questions[partie.n]; partie.choisi = q.choix[b.dataset.choix]; if (partie.choisi === q.bon) partie.points++; dessiner(); }
    else if ("suivante" in b.dataset) { partie.n++; partie.choisi = null; dessiner(); scrollTo(0, 0); }
    else if ("rejouer" in b.dataset) { nouvelle(); dessiner(); scrollTo(0, 0); }
  };
  if (!partie) nouvelle();
  dessiner();
  return () => { o.main.onclick = null; };
}
