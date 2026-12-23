import { P, RACINE, DEPART, FAMILLES, LIGNEES, ROGER } from "./donnees.js";
import { ANECDOTES, DEGRES } from "./anecdotes.js";

const $ = (s) => document.querySelector(s);
const main = $("#contenu");
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]).replace(/« /g, "«\u00a0").replace(/ ([»:;])/g, "\u00a0$1");
const sansAccent = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

// ---------- Liens calculés à partir de « par » ----------
const enfant = {}, role = {}, profondeur = { [RACINE]: 0 };
(function parcourir(id) {
  (P[id].par || []).forEach((x, i) => {
    if (!x) return;
    enfant[x] = id; role[x] = i ? "Mère" : "Père"; profondeur[x] = profondeur[id] + 1;
    parcourir(x);
  });
})(RACINE);
const connus = Object.keys(P).filter((id) => P[id].n);

const nom = (id) => P[id].n || "À trouver";
const prenom = (id) => (P[id].n || "?").split(" ")[0];
const couleur = (id) => FAMILLES[P[id].c][1];
const de = (n) => (/^[aeiouyhâàéèêëîïôœùûü]/i.test(n) ? "d'" : "de ") + n;
const lienDe = (id) => (enfant[id] ? `${role[id]} ${de(nom(enfant[id]))}` : "");
function annees(id) {
  const p = P[id];
  if (p.y) return `${p.y[0]} – ${p.ya || ""}${p.y[1]}`;
  const an = p.b?.match(/\d{4}/)?.[0];
  return an ? `${/probabl|vers/.test(p.b) ? "vers " : ""}${an}` : "";
}
const initiales = (id) => (P[id].n ? P[id].n.split(/[\s-]+/).filter((w) => /^\p{Lu}/u.test(w)).slice(0, 2).map((w) => w[0]).join("") : "?");
// Le maillon le plus fragile entre cette personne et Marc-Antoine.
function maillon(id) {
  let pire = null;
  for (let k = id; k; k = enfant[k]) {
    if (P[k].cert === "hypothese") return k;
    if (P[k].cert === "probable") pire = k;
  }
  return pire;
}

// ---------- État ----------
let centre = DEPART, mode = "eventail", filtre = "", recherche = "", vue = null;

const lienPersonne = (id, sous) => id
  ? `<a class="lienp" href="#p-${id}" style="--f:${couleur(id)}"><span class="rond ${P[id].n ? "" : "vide"}" aria-hidden="true">${esc(initiales(id))}</span><span><b>${esc(nom(id))}</b><small>${esc(sous)}</small></span></a>`
  : `<div class="lienp"><span class="rond vide" aria-hidden="true">?</span><span><b>À trouver</b><small>${esc(sous)}</small></span></div>`;

// ---------- Vue : arbre ----------
function vueArbre() {
  const p = P[centre], an = annees(centre), e = enfant[centre];
  main.innerHTML = `<section class="bande" aria-label="Arbre">
    <div class="modes"><button data-mode="eventail" aria-pressed="${mode === "eventail"}">Éventail</button><button data-mode="complet" aria-pressed="${mode === "complet"}">Arbre complet</button></div>
    ${mode === "eventail" ? `<svg id="eventail" role="group" aria-label="Ancêtres ${esc(de(nom(centre)))}"></svg>`
      : `<div class="complet"><svg id="carte" role="group" aria-label="Arbre complet"><g id="plan"></g></svg><div class="zoom"><button data-zoom="1.4" aria-label="Agrandir">+</button><button data-zoom="0.71" aria-label="Réduire">−</button><button data-zoom="tout">Tout voir</button></div></div>`}
    <div class="legende"><span><i></i>lien probable ou hypothèse</span>${mode === "eventail" ? '<span><i class="pt"></i>la lignée continue</span>' : ""}</div>
  </section>
  <section class="resume" aria-live="polite">
    <h1>${esc(nom(centre))}</h1>
    <p class="pale">${esc([lienDe(centre), an].filter(Boolean).join(" · "))}</p>
    <div class="actions"><a class="bouton plein" href="#p-${centre}">Lire sa fiche</a>${e ? `<a class="bouton" href="#arbre-${e}">Redescendre à ${esc(prenom(e))}</a>` : ""}</div>
    ${p.par ? "" : `<p class="pale" style="margin-top:14px">Les recherches s'arrêtent ici sur cette branche.</p>`}
  </section>`;
  mode === "eventail" ? dessinerEventail() : dessinerComplet();
}

function dessinerEventail() {
  const svg = $("#eventail"), large = innerWidth >= 760;
  const N = large ? 4 : 3, R = 178, r0 = large ? 38 : 46, w = (R - r0) / N, cx = 180, cy = 182;
  svg.setAttribute("viewBox", "0 0 360 184");
  const pt = (r, a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)].map((v) => v.toFixed(2)).join();
  let gen = [centre], h = "";
  for (let i = 1; i <= N; i++) {
    gen = gen.flatMap((k) => (k ? [0, 1].map((j) => P[k].par?.[j] || null) : [null, null]));
    const n = 2 ** i, ri = r0 + (i - 1) * w, ro = ri + w;
    gen.forEach((k, j) => {
      const a0 = Math.PI * (1 - j / n), a1 = Math.PI * (1 - (j + 1) / n), am = (a0 + a1) / 2, deg = (am * 180) / Math.PI;
      const d = `M${pt(ro, a0)}A${ro},${ro} 0 0 1 ${pt(ro, a1)}L${pt(ri, a1)}A${ri},${ri} 0 0 0 ${pt(ri, a0)}Z`;
      if (!k) { h += `<path class="trou" d="${d}"/>`; return; }
      const radial = i === 4, mots = nom(k).replace(/ \(.*\)/, "").replace(/ dit .*/, "").split(" ");
      const l1 = P[k].n ? mots[0] : "?", l2 = P[k].n ? mots.slice(1).join(" ") : "";
      const place = radial ? w - 11 : ((ri + ro) / 2) * (Math.PI / n) - 7;
      const taille = (t, max) => Math.min(max, place / (Math.max(t.length, 1) * 0.5)).toFixed(1);
      const [x, y] = pt((ri + ro) / 2, am).split(",");
      const rot = radial ? (deg > 90 ? 180 - deg : -deg) : 90 - deg;
      const texte = radial
        ? `<text font-size="${taille(l1, 7.5)}" y="-1">${esc(l1)}</text><text class="an" font-size="${taille(l2, 7)}" y="7">${esc(l2)}</text>`
        : `<text font-size="${taille(l1, 12)}" y="${l2 ? -5 : 4}">${esc(l1)}</text><text font-size="${taille(l2, 11)}" y="7">${esc(l2)}</text><text class="an" font-size="${large ? 6.5 : 8.5}" y="${large ? 15 : 17}">${esc(P[k].y ? P[k].y.join("–") : "")}</text>`;
      const suite = i === N && P[k].par?.some(Boolean) ? `<circle class="suite" r="${large ? 1.1 : 1.8}" cx="${pt(ro - (large ? 2.5 : 4), am).split(",")[0]}" cy="${pt(ro - (large ? 2.5 : 4), am).split(",")[1]}"/>` : "";
      h += `<g class="part ${P[k].n ? "" : "vide"} ${maillon(k) ? "incertain" : ""}" data-va="${k}" tabindex="0" role="link" aria-label="${esc(nom(k) + ", " + lienDe(k))}" style="--f:${couleur(k)}"><path d="${d}"/><g transform="translate(${x},${y}) rotate(${rot.toFixed(1)})">${texte}</g>${suite}</g>`;
    });
  }
  const pc = prenom(centre);
  h += `<g class="part centre" data-fiche="${centre}" tabindex="0" role="link" aria-label="${esc(nom(centre))}, lire sa fiche" style="--f:${couleur(centre)}"><path d="M${cx - r0},${cy}A${r0},${r0} 0 0 1 ${cx + r0},${cy}Z"/><text x="${cx}" y="${cy - 12}" font-size="${Math.min(14, (r0 * 1.6) / (pc.length * 0.5)).toFixed(1)}">${esc(pc)}</text></g>`;
  svg.innerHTML = h;
}

// Arbre complet : déplacement au doigt, zoom à deux doigts ou à la molette
const L = 176, H = 40, PX = 212, PY = 48;
let plan = null;
function calculerPlan() {
  const pos = {}; let rang = 0;
  (function placer(id) {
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
    h += `<g class="case ${P[id].n ? "" : "vide"} ${maillon(id) ? "incertain" : ""}" data-va="${id}" tabindex="0" role="link" aria-label="${esc(n + ", " + lienDe(id))}" style="--f:${couleur(id)}" transform="translate(${pos[id].x},${pos[id].y})"><rect width="${L}" height="${H}" rx="6"/><text x="10" y="17">${esc(n.length > 26 ? n.slice(0, 25) + "…" : n)}</text><text class="an" x="10" y="32">${esc(annees(id))}</text></g>`;
  }
  plan = { pos, h, w: Math.max(...Object.values(pos).map((p) => p.x)) + L, ht: rang * PY };
}
function dessinerComplet() {
  if (!plan) calculerPlan();
  $("#plan").innerHTML = plan.h;
  $(`#plan [data-va="${centre}"]`).classList.add("ici");
  const svg = $("#carte"), r = svg.getBoundingClientRect();
  if (!vue) {
    const p = plan.pos[centre];
    const k = r.width < 700 ? 0.62 : 0.9;
    vue = { k, x: 16 - Math.max(0, p.x - 40) * k, y: r.height / 2 - (p.y + H / 2) * k };
  }
  appliquerVue();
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

const anecdote = ([, degre, texte, source]) => `<p>${esc(texte)}</p><p class="preuve"><b class="${degre}">${DEGRES[degre]}</b>${source ? ` <a href="${esc(source[1])}" target="_blank" rel="noopener noreferrer">${esc(source[0])}</a>` : ""}</p>`;

// ---------- Vue : fiche ----------
function vueFiche(id) {
  const p = P[id], g = profondeur[id], m = maillon(id), e = enfant[id];
  centre = id; vue = null;
  const dates = [["Naissance", p.b], ["Mariage", p.m], ["Décès", p.d || (p.y && !p.d ? String(p.y[1]) : "")], ["Métier", p.j]];
  if (!p.b && p.y) dates[0][1] = String(p.y[0]);
  let avis = "";
  if (m) {
    const mot = P[m].cert === "hypothese" ? "une hypothèse" : "probable";
    avis = m === id
      ? `Son lien avec ${esc(nom(e))} est ${mot}${mot === "probable" ? ", pas confirmé" : ", pas une preuve"}.`
      : `Plus près de nous sur cette branche, le lien entre <a href="#p-${m}">${esc(nom(m))}</a> et ${esc(nom(enfant[m]))} est ${mot}. Tant qu'il n'est pas confirmé, cette lignée ne l'est pas non plus.`;
  }
  const conj = e && P[e].par.find((x) => x && x !== id && P[x].n);
  main.innerHTML = `<article class="cadre fiche" style="--f:${couleur(id)}">
    <div class="pale">${esc(lienDe(id))}${g ? `<br>${g} génération${g > 1 ? "s" : ""} avant ${esc(prenom(RACINE))}` : ""}</div>
    <h1>${esc(nom(id))}</h1>
    ${p.t ? `<div class="etiquettes">${p.t.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
    ${avis ? `<p class="avis">${avis}</p>` : ""}
    ${p.n ? "" : `<p>On ne connaît pas encore cette personne.</p>`}
    <dl class="dates">${dates.filter((d) => d[1]).map(([t, v]) => `<div><dt>${t}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    ${ANECDOTES.some((a) => a[0] === id) ? `<h2>Anecdotes</h2><ul class="anecdotes">${ANECDOTES.filter((a) => a[0] === id).map((a) => `<li>${anecdote(a)}</li>`).join("")}</ul>${p.f ? "<h2>Sa vie</h2>" : ""}` : ""}
    ${p.f ? `<ul class="faits">${p.f.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
    <a class="bouton plein" href="#arbre-${id}">Voir dans l'arbre</a>
    ${p.par ? `<h2>Ses parents</h2><div class="famille">${p.par.map((x, i) => lienPersonne(x, [i ? "Mère" : "Père", x && annees(x)].filter(Boolean).join(" · "))).join("")}</div>` : ""}
    ${e ? `<h2>Sa famille</h2><div class="famille">${conj ? lienPersonne(conj, (e === RACINE ? "Autre parent" : "En couple") + (annees(conj) ? " · " + annees(conj) : "")) : ""}${lienPersonne(e, "Enfant" + (annees(e) ? " · " + annees(e) : ""))}</div>` : ""}
    ${p.s ? `<h2>Sources</h2><ul class="sources">${p.s.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join("")}</ul>` : ""}
    ${id === "roger" ? `<div class="actions"><a class="bouton" href="#roger">D'où venait Roger?</a></div>` : ""}
  </article>`;
}

// ---------- Vue : personnes ----------
function vuePersonnes() {
  main.innerHTML = `<div class="cadre"><h1>Personnes</h1>
    <input class="cherche" type="search" placeholder="Un nom, un lieu, une année" aria-label="Chercher un nom, un lieu ou une année" value="${esc(recherche)}">
    <div class="filtres"><button data-filtre="" aria-pressed="${!filtre}">Toutes</button>${Object.entries(FAMILLES).map(([k, [n]]) => `<button data-filtre="${k}" aria-pressed="${filtre === k}">Côté ${esc(n)}</button>`).join("")}</div>
    <p class="pale" id="compte" role="status" style="margin:0"></p><div class="liste"></div></div>`;
  $(".cherche").addEventListener("input", (e) => { recherche = e.target.value; lister(); });
  lister();
}
function lister() {
  const mots = sansAccent(recherche).split(/\s+/).filter(Boolean);
  const ids = connus.filter((id) => {
    const p = P[id];
    if (filtre && p.c !== filtre) return false;
    const foin = sansAccent([p.n, p.b, p.m, p.d, p.j, p.y?.join(" "), ...(p.t || []), ...(p.f || []), ...ANECDOTES.filter((a) => a[0] === id).map((a) => a[2])].join(" "));
    return mots.every((m) => foin.includes(m));
  }).sort((a, b) => profondeur[a] - profondeur[b]);
  // Ceux dont le nom correspond passent avant ceux dont seule la fiche correspond.
  const parNom = (id) => (mots.every((m) => sansAccent(P[id].n).includes(m)) ? 0 : 1);
  ids.sort((a, b) => parNom(a) - parNom(b));
  $("#compte").textContent = ids.length ? `${ids.length} personne${ids.length > 1 ? "s" : ""}` : "Personne ne correspond. Essayez un autre mot.";
  $(".liste").innerHTML = ids.map((id) => lienPersonne(id, [annees(id), lienDe(id)].filter(Boolean).join(" · "))).join("");
}

// ---------- Vue : anecdotes ----------
function vueAnecdotes() {
  const ids = [...new Set(ANECDOTES.map((a) => a[0]))];
  main.innerHTML = `<div class="cadre"><h1>Anecdotes</h1>
    <p class="pale">${ANECDOTES.length} histoires sur ${ids.length} personnes. « ${DEGRES.contexte} » veut dire que l'événement est réel, mais que la source ne nomme pas la personne.</p>
    ${ids.map((id) => `<section class="qui">${lienPersonne(id, [annees(id), lienDe(id)].filter(Boolean).join(" · "))}<ul class="anecdotes">${ANECDOTES.filter((a) => a[0] === id).map((a) => `<li>${anecdote(a)}</li>`).join("")}</ul></section>`).join("")}</div>`;
}

// ---------- Vues : lignées et Roger ----------
function vueLignees() {
  main.innerHTML = `<div class="cadre"><h1>Lignées</h1><p class="pale">${LIGNEES.length} branches, chacune de son ancêtre le plus lointain jusqu'à nous.</p>
    ${LIGNEES.map((l) => `<section class="lignee" style="--f:${FAMILLES[l.c][1]}"><h2>${esc(l.n)}</h2><div class="pale">${esc(l.o)} · ${l.ids.length} générations</div>
      <ol>${l.ids.map((id) => `<li><a href="#p-${id}">${esc(nom(id))}<span>${esc(annees(id))}</span></a></li>`).join("")}</ol></section>`).join("")}</div>`;
}
function vueRoger() {
  main.innerHTML = `<div class="cadre"><h1>D'où venait Roger?</h1><p>${esc(ROGER.intro)}</p>
    <ul class="preuves">${ROGER.points.map(([d, t, x]) => `<li><div class="degre">${esc(d)}</div><h2>${esc(t)}</h2><p>${esc(x)}</p></li>`).join("")}</ul>
    <a class="bouton plein" href="#p-roger">Lire sa fiche</a>
    <h2>Sources</h2><ul class="sources">${ROGER.s.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join("")}</ul></div>`;
}

// ---------- Navigation ----------
let premiere = true;
function router() {
  // Adresses : #personnes, #p-roger, #arbre-benoit. L'ancienne forme #/p/roger marche encore.
  const [page = "arbre", id] = location.hash.replace(/^#\/?/, "").split(/[/-]/);
  const connu = Object.hasOwn(P, id ?? "");
  let titre = "";
  if (page === "p" && connu) { vueFiche(id); titre = nom(id); }
  else if (page === "personnes") { vuePersonnes(); titre = "Personnes"; }
  else if (page === "anecdotes") { vueAnecdotes(); titre = "Anecdotes"; }
  else if (page === "lignees") { vueLignees(); titre = "Lignées"; }
  else if (page === "roger") { vueRoger(); titre = "D'où venait Roger?"; }
  else { if (connu && id !== centre) { centre = id; if (mode !== "complet") vue = null; } vueArbre(); }
  document.title = (titre ? titre + " · " : "") + "L'arbre des Quessy";
  const actif = page === "p" ? "" : ["personnes", "anecdotes", "lignees", "roger"].includes(page) ? page : "arbre";
  document.querySelectorAll("[data-onglet]").forEach((a) => a.dataset.onglet === actif ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  scrollTo(0, 0);
  if (!premiere) main.focus({ preventScroll: true });
  premiere = false;
}
addEventListener("hashchange", router);
document.addEventListener("click", (e) => {
  const c = e.target.closest?.("[data-va],[data-fiche],[data-mode],[data-zoom],[data-filtre],.saut");
  if (!c) return;
  const d = c.dataset;
  if (c.matches(".saut")) { e.preventDefault(); main.focus(); }
  else if (d.va) { if (d.va === centre) location.hash = `#p-${d.va}`; else location.hash = `#arbre-${d.va}`; }
  else if (d.fiche) location.hash = `#p-${d.fiche}`;
  else if (d.mode) { mode = d.mode; vue = null; vueArbre(); $(`[data-mode=${mode}]`).focus(); }
  else if (d.zoom) { const r = $("#carte").getBoundingClientRect(); d.zoom === "tout" ? toutVoir() : zoomer(+d.zoom, r.width / 2, r.height / 2); }
  else { filtre = d.filtre; document.querySelectorAll("[data-filtre]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.filtre === filtre)); lister(); }
});
document.addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.matches?.(".part,.case")) { e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", { bubbles: true })); }
});
let large = innerWidth >= 760;
addEventListener("resize", () => { if ((innerWidth >= 760) !== large) { large = !large; if ($("#eventail")) dessinerEventail(); } });
router();
// Dans l'artefact Claude, le service worker est refusé : l'arbre marche sans lui, mais pas hors ligne.
try { navigator.serviceWorker?.register("sw.js").catch(() => {}); } catch {}
