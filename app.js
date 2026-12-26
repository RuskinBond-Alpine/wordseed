/* Wordseed. Data lives in words.js. This file: 1 data, 2 saved words and word of the day, 3 pages and search, 4 the 3D map. */
(() => {
"use strict";
const $ = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const plain = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ---------- 1. data: words hang on a tree of older forms ---------- */
const nodes = new Map(), words = [], problems = [];
let group;
for (const line of WORD_DATA.split("\n")) {
  const t = line.trim();
  if (!t) continue;
  if (t.startsWith("## ")) { group = t.slice(3); if (!GROUPS[group]) problems.push("unknown group " + group); continue; }
  const [text, cent, meaning, path, story = ""] = t.split("|");
  if (!path) { problems.push("bad line: " + t); continue; }
  if (!meaning) problems.push("no meaning for " + text);
  let prev = null;
  for (const step of path.split(">")) {
    const [, lang, form, gloss = ""] = step.match(/^([a-z]+):([^=]+)=?(.*)$/) || [];
    if (!LANGS[lang]) { problems.push("bad step: " + step + " in " + text); continue; }
    const id = lang + ":" + form;
    let n = nodes.get(id);
    if (!n) nodes.set(id, n = { id, lang, form, gloss, parent: null, kids: [], group });
    if (gloss && !n.gloss) n.gloss = gloss;
    if (prev && !n.parent) { n.parent = prev; prev.kids.push(n); }
    else if (prev && n.parent !== prev) problems.push(`${text}: ${id} has two parents, ${n.parent.id} and ${prev.id}`);
    prev = n;
  }
  const w = { word: true, text, cent: +cent, meaning, story, group, parent: prev, kids: [], i: words.length };
  prev.kids.push(w); words.push(w);
}
const chain = n => { const c = []; for (; n; n = n.parent) c.unshift(n); return c; };
const leaves = n => n.word ? [n] : n.kids.flatMap(leaves);
for (const w of words) {
  w.path = chain(w); w.root = w.path[0];
  w.hay = w.path.map(n => n.word ? n.text : `${n.form} ${n.gloss} ${LANGS[n.lang][0]}`).map(plain);
}
const byText = new Map(words.map(w => [plain(w.text), w]));
if (byText.size !== words.length) problems.push("duplicate word");
if (problems.length) console.warn("words.js:", problems);
window.wordseed = { words, nodes, problems };

/* ---------- 2. saved words and word of the day ---------- */
// The iPhone app adds window.wordseedNative (see app/native.js). On the web it is missing, and everything still works.
const native = window.wordseedNative, SITE = "https://ruskinbond-alpine.github.io/wordseed/", KEEP = "wordseed";
let kept = { saved: [], daily: false, time: "09:00" };
const readKept = json => { try { const k = JSON.parse(json); if (k && Array.isArray(k.saved)) kept = { ...kept, ...k }; } catch { } };
try { readKept(localStorage.getItem(KEEP)); } catch { } // storage can be blocked, and then words are saved until the page closes
function keep() {
  const json = JSON.stringify(kept);
  try { localStorage.setItem(KEEP, json); } catch { }
  if (native) native.save(json);
}
const isSaved = w => kept.saved.includes(w.text);
const savedWords = () => kept.saved.map(t => byText.get(plain(t))).filter(Boolean); // newest first

const tales = words.filter(w => w.story && w.path.length > 2);
const daily = tales.filter(w => !["slave", "assassin", "orchid", "manure"].includes(w.text)); // fine on the map, wrong as a cheerful daily greeting
const gcd = (a, b) => b ? gcd(b, a % b) : a;
let stride = Math.floor(daily.length * .618); while (gcd(stride, daily.length) > 1) stride++;
// Steps through every word once before any repeats, and changes at the reader's own midnight.
const wordOf = d => daily[Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) * stride % daily.length];
function remind() { // the next 30 mornings; each time the app opens, the list is topped up
  if (!native) return Promise.resolve(true);
  const [h, m] = kept.time.split(":").map(Number), now = new Date(), list = [];
  if (kept.daily) for (let i = 0; i < 31 && list.length < 30; i++) {
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, h, m), w = wordOf(at);
    if (at > now) list.push({ at, title: `Word of the day: ${w.text}`, body: w.meaning, word: w.text });
  }
  return native.schedule(list);
}

/* ---------- 3. pages and search ---------- */
const panel = $("#panel"), color = g => GROUPS[g][1];
const href = w => "#word/" + encodeURIComponent(w.text);
const page = w => SOURCE_PAGES[w.text] || w.text;
const webster = w => `https://www.merriam-webster.com/dictionary/${encodeURIComponent(page(w))}`;
const source = w => `https://en.wiktionary.org/wiki/${encodeURIComponent(page(w).replace(/ /g, "_"))}#English`;
const out = (url, name) => `<a href="${url}" target="_blank" rel="noopener">${name}<span class="sr"> (opens in a new tab)</span></a>`;
const ord = n => n + (n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th");
const when = w => w.cent ? `In English since about the ${ord(w.cent)} century` : "In English since before 1100";
const chip = w => `<li><a href="${href(w)}" style="--c:${color(w.group)}"><i class="dot"></i>${esc(w.text)}</a></li>`;
const bar = back => `<div class="bar">${back}<button class="link" data-close>Close</button></div>`;
let map = null, current = null;

const canShare = !!(native || navigator.share || navigator.clipboard);

function wordPage(w) {
  const kin = leaves(w.root).filter(x => x !== w);
  const steps = w.path.map(n => n.word
    ? `<li><span class="lang">English</span><span class="form">${esc(n.text)}</span></li>`
    : `<li><span class="lang">${LANGS[n.lang][0]}</span><span class="form" ${n.lang === "en" ? "" : 'translate="no"'}>${esc(n.form)}</span>${n.gloss ? `<span class="gloss">${esc(n.gloss)}</span>` : ""}</li>`).join("");
  panel.innerHTML = bar(`<a class="link" style="text-decoration:none;--c:${color(w.group)}" href="#from/${w.group}"><i class="dot"></i>${GROUPS[w.group][0]}</a>`) +
    `<h2>${esc(w.text)}</h2>${w.meaning ? `<p class="meaning">${esc(w.meaning)}</p>` : ""}<p class="lede">${when(w)}</p>` +
    (w.story ? `<p class="story">${esc(w.story)}</p>` : "") +
    `<div class="acts">${"speechSynthesis" in window ? `<button class="btn soft" data-say>Hear it</button>` : ""}${map ? `<button class="btn soft" data-replay>Replay</button>` : ""}<button class="btn soft" data-save aria-pressed="${isSaved(w)}">${isSaved(w) ? "Saved" : "Save"}</button>${canShare ? `<button class="btn soft" data-share>Share</button>` : ""}</div>` +
    `<ol class="path" style="--c:${color(w.group)}">${steps}</ol>` +
    (kin.length ? `<h3>Grew from the same root</h3><ul class="chips">${kin.map(chip).join("")}</ul>` : "") +
    (w.path.some(n => n.form && n.form.startsWith("*")) ? `<p class="note">A star (*) marks a form nobody wrote down. Linguists worked it out by comparing later languages.</p>` : "") +
    `<p class="note">Check “${esc(w.text)}” on ${out(webster(w), "Merriam-Webster")} or ${out(source(w), "Wiktionary")}.<br>Dates here are approximate, and sources can differ.</p>`;
}
function groupPage(g) {
  const list = words.filter(w => w.group === g).sort((a, b) => a.text.localeCompare(b.text));
  panel.innerHTML = bar(`<span></span>`) + `<h2 class="area">${GROUPS[g][0]}</h2><p class="lede">${GROUPS[g][2]}</p><h3>${list.length} words</h3><ul class="chips">${list.map(chip).join("")}</ul>`;
}
function savedPage() {
  const list = savedWords();
  panel.innerHTML = bar(`<span></span>`) + `<h2 class="area">Saved words</h2>` + (list.length
    ? `<p class="lede">Lit up on the dandelion, and kept only on this device.</p><h3>${list.length} ${list.length === 1 ? "word" : "words"}</h3><ul class="chips">${list.map(chip).join("")}</ul>`
    : `<p class="lede">Nothing saved yet. Open a word and choose Save, and it will wait for you here.</p>`);
}
function aboutPage() {
  panel.innerHTML = bar(`<span></span>`) + `<h2 class="area">About Wordseed</h2>
    <p class="lede">A map of ${words.length.toLocaleString("en")} English words and the older languages they grew from.</p>` +
    (native ? `<h3>Daily word</h3><label class="row"><span>Send me the word of the day</span><input type="checkbox" role="switch" id="daily" ${kept.daily ? "checked" : ""}></label>
    <label class="row"><span>At</span><input type="time" id="time" required value="${esc(kept.time)}"></label><p class="note" id="dailynote" role="status"></p>` : "") +
    `<h3>Privacy</h3><p>Wordseed has no accounts, ads or tracking. The words you save stay on this device.</p><p><a href="privacy.html">Read the privacy policy</a></p>
    <h3>How accurate is it?</h3><p>Word histories are often debated. Dates are approximate, and sources can differ. Each word links to Merriam-Webster and Wiktionary so you can check further.</p>
    <p>Spotted a mistake? ${out("https://github.com/RuskinBond-Alpine/wordseed/issues", "Report it on GitHub")}.</p>
    <p class="note"><a href="licences.html">Open-source licences</a></p>`;
  if (native && kept.daily) native.allowed(false).then(ok => { const note = $("#dailynote"); if (!ok && note) note.textContent = OFF; });
}
const OFF = "Notifications are off for Wordseed. You can turn them on in the Settings app, under Notifications.";
const PAGES = { saved: savedPage, about: aboutPage };
function route() {
  const [, kind, raw] = location.hash.match(/^#(word|from)\/(.+)$/) || [];
  let key = ""; try { key = raw ? decodeURIComponent(raw) : ""; } catch { }
  const w = kind === "word" && byText.get(plain(key)), g = kind === "from" && GROUPS[key] && key;
  const p = PAGES[location.hash.slice(1)] && location.hash.slice(1);
  current = w ? { word: w } : g ? { group: g } : p ? { page: p, words: p === "saved" ? savedWords() : [] } : null;
  const was = panel.hidden; panel.hidden = !current;
  if (current && (was || shift >= stops()[2])) {
    if (phone.matches) { panel.classList.add("held"); rest(stops()[2]); panel.getBoundingClientRect(); panel.classList.remove("held"); } // start below the screen, then rise
    rest(phone.matches ? stops()[1] : 0);
  }
  document.body.classList.toggle("busy", !!current);
  if (w) wordPage(w); else if (g) groupPage(g); else if (p) PAGES[p]();
  document.title = (w ? `${w.text}: ` : g ? `${GROUPS[g][0]}: ` : p === "saved" ? "Saved words: " : "Wordseed: ") + "where English words come from";
  if (current) { panel.scrollTop = 0; if (!panel.contains(document.activeElement) && document.activeElement !== q) panel.focus({ preventScroll: true }); }
  map && map.show(current);
}
const home = () => { history.pushState(null, "", location.pathname + location.search); route(); };
panel.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) home();
  if (e.target.closest("[data-replay]")) map.replay();
  if (e.target.closest("[data-say]")) {
    const u = new SpeechSynthesisUtterance(current.word.text); u.lang = "en-GB"; u.rate = .85;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  const b = e.target.closest("[data-save],[data-share]"), w = current && current.word;
  if (!b || !w) return;
  if ("save" in b.dataset) {
    kept.saved = isSaved(w) ? kept.saved.filter(t => t !== w.text) : [w.text, ...kept.saved]; keep();
    b.textContent = isSaved(w) ? "Saved" : "Save"; b.setAttribute("aria-pressed", isSaved(w));
  } else {
    const it = { title: w.text, text: `${w.text}: ${w.meaning}`, url: SITE + href(w) };
    if (native) native.share(it);
    else if (navigator.share) navigator.share(it).catch(() => { }); // closing the share sheet counts as an error
    else navigator.clipboard.writeText(it.url).then(() => "Link copied", () => "Could not copy").then(t => { b.textContent = t; setTimeout(() => b.textContent = "Share", 1800); });
  }
});
panel.addEventListener("change", async e => {
  if (e.target.id !== "daily" && e.target.id !== "time") return;
  const box = $("#daily"), time = $("#time"), note = $("#dailynote"); note.textContent = "";
  if (!time.value) time.value = kept.time;
  if (box.checked && !kept.daily && !await native.allowed(true)) {
    box.checked = false; note.textContent = OFF; return;
  }
  kept.daily = box.checked; kept.time = time.value; keep();
  if (!await remind()) note.textContent = "The daily word could not be set. Please try again.";
});
$(".brand").addEventListener("click", e => { e.preventDefault(); home(); });
$("#surprise").addEventListener("click", () => {
  const pool = tales.filter(w => !(current && current.word === w));
  map && map.gust();
  location.hash = href(pool[Math.random() * pool.length | 0]);
});

const q = $("#q"), list = $("#results");
let hits = [], sel = -1;
function search() {
  const s = plain(q.value.trim());
  hits = !s ? [] : words.map(w => {
    const t = plain(w.text);
    let r = t === s ? 0 : t.startsWith(s) ? 1 : t.includes(s) ? 3 : 9, via = null;
    if (r > 2 && s.length > 1) w.path.forEach((n, i) => { if (!n.word && w.hay[i].split(/[\s*]+/).some(p => p.startsWith(s)) && r > 2) { r = 2; via = n; } });
    return { w, r, via };
  }).filter(h => h.r < 9).sort((a, b) => a.r - b.r || a.w.text.length - b.w.text.length).slice(0, 8);
  sel = hits.length ? 0 : -1;
  list.innerHTML = hits.map((h, i) => `<li role="option" id="r${i}" aria-selected="${i === sel}"><b>${esc(h.w.text)}</b><span>${h.via ? `${LANGS[h.via.lang][0]} ${esc(h.via.form)}${h.via.gloss ? `, ${esc(h.via.gloss)}` : ""}` : GROUPS[h.w.group][0]}</span></li>`).join("")
    || (s ? `<li class="none">“${esc(q.value.trim())}” is not on the map yet.</li>` : "");
  mark(); open(!!s);
}
const open = on => { list.hidden = !on; q.setAttribute("aria-expanded", on); if (!on) q.removeAttribute("aria-activedescendant"); };
function mark() { [...list.children].forEach((li, i) => { if (hits.length) { li.setAttribute("aria-selected", i === sel); if (i === sel) li.scrollIntoView({ block: "nearest" }); } }); sel >= 0 ? q.setAttribute("aria-activedescendant", "r" + sel) : q.removeAttribute("aria-activedescendant"); }
function pick(i) { if (!hits[i]) return; const w = hits[i].w; q.value = ""; open(false); q.blur(); location.hash = href(w); }
q.addEventListener("input", search);
q.addEventListener("focus", () => q.value && search());
q.addEventListener("blur", () => open(false));
q.addEventListener("keydown", e => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (hits.length) { sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length; mark(); } }
  else if (e.key === "Enter") pick(sel);
  else if (e.key === "Escape") { e.stopPropagation(); q.value ? (q.value = "", open(false)) : q.blur(); }
});
list.addEventListener("mousedown", e => { e.preventDefault(); const li = e.target.closest("[role=option]"); if (li) pick([...list.children].indexOf(li)); });
addEventListener("keydown", e => {
  if (e.key === "/" && document.activeElement !== q) { e.preventDefault(); q.focus(); }
  if (e.key === "Escape" && current) home();
});
$("#count").textContent = words.length;
function greet() { const w = wordOf(new Date()), a = $("#today"); a.textContent = w.text; a.href = href(w); }
greet(); document.addEventListener("visibilitychange", () => { if (!document.hidden) { greet(); remind(); } });
if (native) {
  native.onOpen(text => { const w = byText.get(plain(text)); if (w) location.hash = href(w); });
  native.load().then(json => { if (json) readKept(json); else if (json === null) keep(); if (current) route(); remind(); });
}
addEventListener("hashchange", route); addEventListener("popstate", route);

/* On a phone the panel is a sheet: drag its top edge up to read, down to put it away. */
const phone = matchMedia("(max-width:760px)");
let grab = null, shift = 0, dragged = -1e5;
const stops = () => { const h = panel.offsetHeight; return [0, h - innerHeight * .5, h]; };
const rest = y => { shift = y; panel.style.transform = phone.matches ? `translateY(${y}px)` : ""; panel.style.setProperty("--below", phone.matches ? `${Math.min(Math.max(0, y), innerHeight * .4)}px` : "0px"); };
panel.addEventListener("pointerdown", e => {
  if (!phone.matches || e.button || !e.target.closest(".bar")) return;
  shift = new DOMMatrix(getComputedStyle(panel).transform).m42; // it may still be moving: catch it where it is
  grab = { id: e.pointerId, y0: e.clientY, from: shift, y: e.clientY, t: e.timeStamp, v: 0, on: false };
  if (!e.target.closest("a,button")) panel.setPointerCapture(e.pointerId);
});
panel.addEventListener("pointermove", e => {
  if (!grab || e.pointerId !== grab.id) return;
  if (!grab.on) { if (Math.abs(e.clientY - grab.y0) < 6) return; grab.on = true; grab.y0 = e.clientY; panel.setPointerCapture(e.pointerId); panel.classList.add("held"); }
  const dt = e.timeStamp - grab.t; if (dt > 0) { grab.v = .6 * grab.v + .4 * (e.clientY - grab.y) / dt; grab.y = e.clientY; grab.t = e.timeStamp; }
  shift = grab.from + e.clientY - grab.y0; if (shift < 0) shift *= .2;
  panel.style.transform = `translateY(${shift}px)`;
});
const letGo = e => {
  if (!grab || e.pointerId !== grab.id) return;
  const { on } = grab, v = e.timeStamp - grab.t > 90 ? 0 : grab.v; grab = null; panel.classList.remove("held");
  if (!on) return;
  const s = stops(), aim = shift + v * 180, to = s.reduce((a, b) => Math.abs(b - aim) < Math.abs(a - aim) ? b : a);
  rest(to); if (to === s[2]) setTimeout(() => { if (shift === to && !grab) home(); }, calm ? 0 : 260);
  dragged = performance.now();
};
panel.addEventListener("click", e => { if (performance.now() - dragged < 60) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
panel.addEventListener("pointerup", letGo); panel.addEventListener("pointercancel", letGo);
phone.addEventListener("change", () => rest(phone.matches && !panel.hidden ? stops()[1] : 0));

route();

/* ---------- 4. the map ---------- */
Promise.all([import("three"), import("three/addons/controls/OrbitControls.js")])
  .then(([T, { OrbitControls }]) => { map = buildMap(T, OrbitControls); wordseed.map = map; route(); })
  .catch(err => { console.error(err); $("#fail").insertAdjacentHTML("beforeend", `<ul class="chips">${Object.keys(GROUPS).map(k => `<li><a href="#from/${k}" style="--c:${color(k)}"><i class="dot"></i>${GROUPS[k][0]}</a></li>`).join("")}</ul>`); $("#fail").hidden = false; });

function buildMap(T, OrbitControls) {
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const canvas = $("#scene");
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(38, 1, .1, 30);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enableDamping: true, dampingFactor: .07, enablePan: false, minDistance: 1.55, maxDistance: 7, rotateSpeed: .6, zoomSpeed: .7, autoRotate: !calm, autoRotateSpeed: .35 });

  // Each group gets a patch of the sphere sized by its word count. Patches push apart until they stop overlapping.
  const keys = Object.keys(GROUPS), patches = {};
  keys.forEach((k, i) => {
    const list = words.filter(w => w.group === k), y = 1 - 2 * (i + .5) / keys.length, a = i * 2.39996, r = Math.sqrt(1 - y * y);
    patches[k] = { list, dir: V(r * Math.cos(a), y, r * Math.sin(a)), ang: Math.acos(1 - 2 * .74 * list.length / words.length) };
  });
  const ps = Object.values(patches);
  for (let n = 0; n < 900; n++) for (const a of ps) for (const b of ps) {
    if (a === b) continue;
    const gap = a.ang + b.ang + .03 - a.dir.angleTo(b.dir);
    if (gap > 0) { const push = a.dir.clone().sub(b.dir).setLength(gap * .12); a.dir.add(push).normalize(); b.dir.sub(push).normalize(); }
  }
  const frame = d => { const u = V(0, 1, 0).cross(d); if (u.lengthSq() < .01) u.set(1, 0, 0).cross(d); u.normalize(); return [u, d.clone().cross(u)]; };
  for (const p of ps) {
    const [u, v] = frame(p.dir);
    [...p.list].sort((a, b) => a.root === b.root ? 0 : (a.root.id < b.root.id ? -1 : 1)).forEach((w, i) => {
      const t = p.ang * Math.sqrt((i + .5) / p.list.length), a = i * 2.39996;
      w.pos = p.dir.clone().multiplyScalar(Math.cos(t)).addScaledVector(u, Math.sin(t) * Math.cos(a)).addScaledVector(v, Math.sin(t) * Math.sin(a)).multiplyScalar(.97 + .06 * ((i * 7) % 5) / 4);
    });
  }
  { // Then every seed pushes on every other, until the head is evenly covered and no gaps show between the groups.
    const N = words.length, p = new Float64Array(N * 3), f = new Float64Array(N * 3), s = Math.sqrt(14.5 / N);
    words.forEach((w, i) => { w.far = w.pos.length(); w.pos.normalize().toArray(p, i * 3); });
    for (let n = 0; n < 24; n++) {
      f.fill(0);
      for (let i = 0; i < N * 3; i += 3) for (let j = i + 3; j < N * 3; j += 3) {
        const x = p[i] - p[j], y = p[i + 1] - p[j + 1], z = p[i + 2] - p[j + 2], d = x * x + y * y + z * z + 1e-6, k = 1 / (d * Math.sqrt(d));
        f[i] += x * k; f[i + 1] += y * k; f[i + 2] += z * k; f[j] -= x * k; f[j + 1] -= y * k; f[j + 2] -= z * k;
      }
      for (let i = 0; i < N * 3; i += 3) {
        const out = f[i] * p[i] + f[i + 1] * p[i + 1] + f[i + 2] * p[i + 2]; // only slide along the surface
        const m = [0, 1, 2].map(c => (f[i + c] - out * p[i + c]) * .12 * s * s * s), k = Math.min(1, .3 * s / (Math.hypot(...m) + 1e-9));
        const q = m.map((v, c) => p[i + c] + v * k), l = Math.hypot(...q); for (let c = 0; c < 3; c++) p[i + c] = q[c] / l;
      }
    }
    words.forEach((w, i) => { w.pos.fromArray(p, i * 3).multiplyScalar(w.far); });
    for (const g of ps) {
      g.dir.set(0, 0, 0); g.list.forEach(w => g.dir.add(w.pos)); g.dir.normalize();
      const a = g.list.map(w => w.pos.angleTo(g.dir)).sort((x, y) => x - y); g.ang = a[Math.floor(a.length * .95)];
    }
  }
  const place = (n, min) => {
    if (n.word) return;
    const d = V(0, 0, 0); leaves(n).forEach(w => d.add(w.pos));
    if (d.lengthSq() < 1e-4) d.set(0, 1, 0);
    const r = Math.min(.92, Math.max(min + .06, LANGS[n.lang][1]));
    n.pos = d.setLength(r); n.kids.forEach(k => place(k, r));
  };
  const roots = [...nodes.values()].filter(n => !n.parent); roots.forEach(n => place(n, 0));
  const all = [...nodes.values(), ...words];
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const tint = n => n.lang === "ine" ? rgb("#e9e2c2") : rgb(color(n.group)).map(x => Math.pow(x, 1.7));
  const curve = (a, b) => new T.QuadraticBezierCurve3(a.pos, b.pos.clone().setLength(a.pos.length() + (b.pos.length() - a.pos.length()) * .45), b.pos);

  // Shared look. Everything on the head opens, sways and bends by the same rules, so the parts never come apart.
  const uni = { uDim: { value: 0 }, uPx: { value: 1 }, uTime: { value: 0 }, uOpen: { value: calm ? 1 : 0 }, uSpin: { value: 0 }, uGust: { value: 9 }, uGustDir: { value: V(1, 0, 0) } };
  const RISE = .27; // how far a chosen seed floats off the head
  const head = `uniform float uDim, uTime, uPx, uOpen, uSpin, uGust; uniform vec3 uGustDir; varying vec4 vC;
    float opened(vec3 p){ return smoothstep(0., 1., uOpen * 1.7 - .7 * (.5 - .5 * normalize(p + 1e-5).y)); }
    vec3 live(vec3 p){
      float k = smoothstep(.25, 1., length(p));
      p *= mix(.16, 1., opened(p));
      p += k * .011 * vec3(sin(uTime * .9 + p.y * 5.), .4 * sin(uTime * .7 + p.x * 4.), cos(uTime * .8 + p.x * 5.));
      p += k * uSpin * cross(vec3(0., 1., 0.), p);
      float g = dot(p, uGustDir) - uGust; return p + k * .13 * exp(-g * g * 6.) * uGustDir;
    }
    float fade(vec3 p){ float f = dot(normalize(p + 1e-5), normalize(cameraPosition)) * length(p); return mix(.12, 1., smoothstep(-.5, .55, f)); }
    // A low sun behind the upper left of the head: down turned towards it catches the light.
    float sun(vec3 p){ return pow(max(dot(normalize(mat3(viewMatrix) * p + 1e-5), vec3(-.52, .62, -.2)), 0.), 2.); }
    vec4 shade(vec3 p, vec3 c, float a, float lit){
      float s = sun(p); c = mix(c, vec3(.96, .95, .89), mix(.68, .25, uDim * min(lit, 1.))); // white down at rest, its language colour when chosen
      return vec4(mix(c, vec3(1., .93, .74), s * .3), a * fade(p) * (1. + .7 * s) * mix(1., mix(.07, 1.3, lit), uDim)); }`;
  // "Screen" blending adds light without ever burning out, and does not care about drawing order.
  const glow = { transparent: true, depthWrite: false, blending: T.CustomBlending, blendEquation: T.AddEquation, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcColorFactor };
  const material = (body, frag, opts = glow, own = {}) => new T.ShaderMaterial({ uniforms: { ...uni, ...own }, ...opts, vertexShader: head + body, fragmentShader: "varying vec4 vC;" + frag });
  const attribute = (g, attrs, Kind = T.Float32BufferAttribute) => { for (const [k, [a, n]] of Object.entries(attrs)) g.setAttribute(k, new Kind(Kind === T.Float32BufferAttribute ? a : new Float32Array(a), n)); return g; };
  const put = (o, order) => { o.frustumCulled = false; o.renderOrder = order; scene.add(o); return o; };
  const owners = []; // [attribute, node per vertex], so that "lit" can be updated
  const own = (g, list) => owners.push([g.attributes.lit, list]);

  { // the meadow, far out of focus
    const g = attribute(new T.BufferGeometry(), { position: [[-1, -1, 0, 3, -1, 0, -1, 3, 0], 3] });
    uni.uYaw = { value: 0 }; uni.uRatio = { value: 1 };
    put(new T.Mesh(g, new T.ShaderMaterial({ uniforms: uni, depthTest: false, depthWrite: false,
      vertexShader: "varying vec2 q; void main(){ q = position.xy * .5 + .5; gl_Position = vec4(position.xy, 1., 1.); }",
      fragmentShader: `varying vec2 q; uniform float uYaw, uRatio;
        float h(float n){ return fract(sin(n * 91.7) * 4375.5); }
        void main(){
          vec3 c = mix(vec3(.050, .125, .112), vec3(.180, .345, .275), smoothstep(-.05, 1.05, q.y + .06 * sin(q.x * 4. + uYaw)));
          vec2 s = (q - vec2(.36, .74)) * vec2(uRatio, 1.);
          c += vec3(.60, .50, .24) * exp(-dot(s, s) * 5.5) * mix(.34, .56, smoothstep(.6, 1.2, uRatio));
          for (float i = 0.; i < 13.; i++) {
            float r = .035 + .075 * h(i + 3.), x = fract(h(i) + uYaw * (.05 + .07 * h(i + 9.))) * 1.3 - .15, y = .04 + .8 * h(i + 5.);
            float d = length((q - vec2(x, y)) * vec2(uRatio, 1.));
            c += mix(vec3(.45, .62, .30), vec3(.95, .82, .45), h(i + 7.)) * (.035 + .05 * h(i + 2.)) * smoothstep(r, r * .78, d) * (.7 + .3 * smoothstep(r * .5, r * .9, d));
          }
          gl_FragColor = vec4(c + (h(dot(gl_FragCoord.xy, vec2(.013, .717))) - .5) / 200., 1.);
        }` })), -10);
  }
  let stalk; // stays upright on screen while the head turns on it
  { // the stalk and the little cushion the seeds sit on
    const bend = new T.CatmullRomCurve3([V(0, -.05, 0), V(.01, -.7, 0), V(.05, -1.6, .03), V(.2, -3, .1), V(.5, -5, .2)]);
    const solid = new T.ShaderMaterial({ uniforms: uni,
      vertexShader: "varying vec3 n, w; void main(){ n = normalize(normalMatrix * normal); w = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
      fragmentShader: `varying vec3 n, w; uniform float uDim; void main(){
        float l = .5 + .5 * dot(n, normalize(vec3(-.6, .7, .3))), e = pow(1. - abs(n.z), 2.);
        vec3 c = mix(mix(vec3(.10, .20, .12), vec3(.50, .58, .32), l), vec3(.66, .56, .38), smoothstep(-.12, .05, w.y) * .6) + vec3(.55, .48, .24) * e * l;
        vec2 k = vec2(atan(w.z, w.x) * 7., w.y * 60.); k.x += .5 * mod(floor(k.y), 2.); c *= 1. - .3 * step(-.12, w.y) * smoothstep(.4, .15, length(fract(k) - .5));
        gl_FragColor = vec4(c * mix(1., .55, uDim), 1.); }` });
    stalk = put(new T.Mesh(new T.TubeGeometry(bend, 40, .034, 12), solid), 0); put(new T.Mesh(new T.SphereGeometry(.105, 32, 20).scale(1, .82, 1), solid), 0);
  }
  { // stems
    const pos = [], who = [], col = [], al = [], seg = 12;
    for (const b of all) if (b.parent) {
      const pts = curve(b.parent, b).getPoints(seg), ca = tint(b.parent), cb = tint(b);
      for (let i = 0; i < seg; i++) for (const j of [i, i + 1]) { pos.push(...pts[j]); who.push(b); al.push(.2); col.push(...mix(ca, cb, j / seg)); }
    }
    // Before the oldest form we know there is only a faint thread down to the cushion.
    for (const n of roots) for (const [r, a] of [[.1, .05], [n.pos.length(), .2]]) { pos.push(...n.pos.clone().setLength(r)); who.push(n); al.push(a); col.push(...tint(n)); }
    const g = attribute(new T.BufferGeometry(), { position: [pos, 3], tint: [col, 3], alpha: [al, 1], lit: [who.map(() => 0), 1] }); own(g, who);
    put(new T.LineSegments(g, material("attribute vec3 tint; attribute float alpha, lit; void main(){ vec3 p = live(position); vC = shade(p, tint, alpha, lit); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }", "void main(){ gl_FragColor = vec4(vC.rgb * min(vC.a, 1.), 1.); }")), 1);
  }

  // The down: one shallow parasol, drawn once per word.
  const size = .08 * Math.min(1.25, Math.sqrt(1334 / words.length));
  const hub = `attribute vec3 iPos, iDir; attribute float iLift;
    vec3 float_(){ return live(iPos) + iDir * (iLift * ${RISE.toFixed(3)} + iLift * .014 * sin(uTime * 1.4)) + iLift * .012 * vec3(sin(uTime * .8), 0., cos(uTime * .7)); }
    vec3 turn(vec3 v){ vec3 d = normalize(iDir + iLift * .16 * vec3(sin(uTime * .9), 0., cos(uTime * 1.1))), u = normalize(cross(vec3(.13, .97, .2), d)); return u * v.x + d * v.y + cross(d, u) * v.z; }`;
  const downMap = (() => { // hairs with fine barbs, brightest at the rim
    const S = 256, c = document.createElement("canvas"); c.width = c.height = S; const x = c.getContext("2d");
    x.fillStyle = "#000"; x.fillRect(0, 0, S, S); x.translate(S / 2, S / 2); x.strokeStyle = "#fff"; x.lineCap = "round";
    for (let i = 0, n = 68; i < n; i++) {
      const a = i / n * Math.PI * 2 + Math.sin(i * 7.3) * .03, L = S * (.44 + .045 * (i * .618 % 1)), cx = Math.cos(a), cy = Math.sin(a);
      x.globalAlpha = .62; x.lineWidth = 1.5; x.beginPath(); x.moveTo(cx * 5, cy * 5); x.lineTo(cx * L, cy * L); x.stroke();
      x.globalAlpha = .4; x.lineWidth = 1.1;
      for (let k = 3; k < 11; k++) for (const s of [-1, 1]) { const r = L * k / 11, b = a + s * .55, l = 8; x.beginPath(); x.moveTo(cx * r, cy * r); x.lineTo(cx * r + Math.cos(b) * l, cy * r + Math.sin(b) * l); x.stroke(); }
    }
    // Thin in the middle and thick towards the rim, so each puff keeps its own soft edge where they overlap.
    x.globalAlpha = 1; x.globalCompositeOperation = "multiply"; const soft = x.createRadialGradient(0, 0, 0, 0, 0, S / 2);
    for (const [at, v] of [[0, 255], [.12, 170], [.5, 140], [.78, 235], [.92, 255], [1, 120]]) soft.addColorStop(at, `rgb(${v},${v},${v})`);
    x.fillStyle = soft; x.fillRect(-S / 2, -S / 2, S, S);
    const t = new T.CanvasTexture(c); t.anisotropy = 4; return t;
  })();
  const liftOf = new T.InstancedBufferAttribute(new Float32Array(words.length), 1); liftOf.setUsage(T.DynamicDrawUsage);
  {
    const rings = [0, .4, .75, 1], sides = 14, pos = [], idx = [];
    rings.forEach(r => { for (let i = 0; i < sides; i++) { const a = i / sides * Math.PI * 2; pos.push(Math.cos(a) * r, .1 + .42 * Math.pow(r, 1.5), Math.sin(a) * r); } });
    for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < sides; i++) { const a = j * sides + i, b = j * sides + (i + 1) % sides; idx.push(a, b, a + sides, b, b + sides, a + sides); }
    const g = attribute(new T.InstancedBufferGeometry(), { position: [pos, 3] }); g.setIndex(idx); g.instanceCount = words.length;
    attribute(g, { iPos: [words.flatMap(w => [...w.pos]), 3], iDir: [words.flatMap(w => [...w.pos.clone().normalize()]), 3], tint: [words.flatMap(tint), 3], lit: [words.map(() => 0), 1] }, T.InstancedBufferAttribute);
    g.setAttribute("iLift", liftOf); own(g, words);
    put(new T.Mesh(g, material(hub + `attribute vec3 tint; attribute float lit; varying vec2 q; varying float r, up;
      void main(){ float o = opened(iPos), s = ${size.toFixed(4)} * (1. + .95 * iLift) * mix(.35, 1., o); vec3 v = position; r = length(v.xz); q = v.xz * .5 + .5; up = iLift;
        v.xz *= mix(.12, 1., o); v.y *= mix(2.4, 1., o);
        vec3 p = float_() + turn(v * s); vC = shade(p, tint, 1., max(lit, iLift));
        float ball = .5 + .5 * dot(normalize(mat3(viewMatrix) * p), vec3(-.45, .68, .58)); // lit like a round ball, no two puffs quite alike
        vC.a *= mix(mix(.45, 1.25, ball * ball) * (.7 + .55 * fract(sin(dot(iPos, vec3(41.3, 17.7, 29.1))) * 4375.5)), 1., iLift); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
      `uniform sampler2D map; varying vec2 q; varying float r, up;
      void main(){ float t = texture2D(map, q).r; vec3 c = mix(vC.rgb, vec3(1., .985, .93), smoothstep(.25, 1., r) * mix(.3, .62, up)); gl_FragColor = vec4(c * min(1., t * vC.a * mix(1.75, 1.6, up)), 1.); }`,
      { ...glow, side: T.DoubleSide }, { map: { value: downMap } })), 3);
  }
  { // a bead for every form and word
    const pos = [], col = [], al = [], sz = [];
    for (const n of all) { pos.push(...n.pos); col.push(...tint(n)); al.push(n.word ? .5 : .55); sz.push(n.word ? 3 : 2.6 + Math.min(6, 1.1 * Math.sqrt(leaves(n).length))); }
    const g = attribute(new T.BufferGeometry(), { position: [pos, 3], tint: [col, 3], alpha: [al, 1], size: [sz, 1], lit: [all.map(() => 0), 1] }); own(g, all);
    put(new T.Points(g, material("attribute vec3 tint; attribute float alpha, lit, size; void main(){ vec3 p = live(position); vC = shade(p, tint, alpha, lit); vec4 m = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = size * uPx * min(1.9, 3. / -m.z); }",
      "void main(){ float r = length(gl_PointCoord - .5); gl_FragColor = vec4(vC.rgb * min(vC.a, 1.) * smoothstep(.5, .36, r), 1.); }")), 2);
  }

  // Seeds in the air. Each has a spring, so it can be called back or sent off again at any moment.
  const MAX = 8, air = new Map();
  const cargo = (() => { // the thin beak and the brown seed that hang below a floating parasol
    const g = new T.InstancedBufferGeometry(), prof = [[0, .0016], [-.17, .002], [-.176, .006], [-.19, .0095], [-.21, .0085], [-.232, .001]], sides = 8, pos = [], idx = [];
    prof.forEach(([y, r]) => { for (let i = 0; i < sides; i++) { const a = i / sides * Math.PI * 2; pos.push(Math.cos(a) * r, y, Math.sin(a) * r); } });
    for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < sides; i++) { const a = j * sides + i, b = j * sides + (i + 1) % sides; idx.push(a, b, a + sides, b, b + sides, a + sides); }
    attribute(g, { position: [pos, 3] }); g.setIndex(idx); g.instanceCount = 0;
    attribute(g, { iPos: [Array(MAX * 3).fill(0), 3], iDir: [Array(MAX * 3).fill(0), 3], iLift: [Array(MAX).fill(0), 1] }, T.InstancedBufferAttribute);
    put(new T.Mesh(g, material(hub + "void main(){ vec3 p = float_() + turn(position * vec3(1.4, 1., 1.4) * iLift); vC = vec4(mix(vec3(.93, .90, .74), vec3(.50, .34, .17), step(position.y, -.171)) * (.75 + .5 * step(0., position.x)), 1.); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }", "void main(){ gl_FragColor = vC; }", { side: T.DoubleSide, depthTest: false })), 6);
    return g;
  })();
  function fly_(now, dt) {
    const up = focus && focus.word;
    if (up && !air.has(up)) air.set(up, { x: 0, v: 0 });
    if (!air.size) return;
    let i = 0;
    for (const [w, s] of air) {
      const to = w === up && now > trailStart + LAND ? 1 : 0;
      if (calm) { s.x = to; s.v = 0; } else { s.v += ((to - s.x) * (to ? 34 : 70) - s.v * (to ? 7.5 : 15)) * dt; s.x += s.v * dt; }
      if (!to && w !== up && s.x < .004) { s.x = 0; air.delete(w); }
      const x = Math.max(0, s.x); liftOf.array[w.i] = x; w.item.pos.copy(w.pos).setLength(w.pos.length() + x * RISE);
      if (i < MAX && x) { cargo.attributes.iPos.setXYZ(i, ...w.pos); cargo.attributes.iDir.setXYZ(i, ...w.pos.clone().normalize()); cargo.attributes.iLift.setX(i++, x); }
    }
    cargo.instanceCount = i; liftOf.needsUpdate = true; for (const k of ["iPos", "iDir", "iLift"]) cargo.attributes[k].needsUpdate = true;
  }

  // The light that runs from the oldest form out to the chosen word. The seed lets go as it arrives.
  const RUN = 1300, LAND = RUN * .86;
  let trail = null, trailStart = 0;
  const line = (order, frag, opts) => { const c = { c: { value: V(0, 0, 0) } }, m = material("void main(){ vec3 p = live(position); vC = vec4(1.); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }", "uniform vec3 c; void main(){ gl_FragColor = vec4(" + frag + ", 1.); }", opts, c); m.depthTest = false; return { m, c: c.c.value, order }; };
  const wires = [[line(4, "c * .34", glow), .017], [line(5, "c", {}), .0062]];
  function setTrail(w) {
    if (trail) { for (const m of trail.parts) { scene.remove(m); m.geometry.dispose(); } trail = null; }
    if (!w) return;
    const path = new T.CurvePath();
    for (let i = 1; i < w.path.length; i++) path.add(curve(w.path[i - 1], w.path[i]));
    trail = { parts: wires.map(([l, r]) => { l.c.set(...mix(rgb(color(w.group)), rgb("#fff3c4"), .5)); return put(new T.Mesh(new T.TubeGeometry(path, 160, r, 8), l.m), l.order); }) };
    const len = path.getCurveLengths(), total = len[len.length - 1]; trail.at = [0, ...len.map(l => l / total)];
    trailStart = performance.now() + (calm ? -1e5 : 250);
  }

  // Labels are real HTML, so they stay sharp.
  const box = $("#labels"), mk = (cls, html, go) => {
    const e = document.createElement(go ? "button" : "div"); e.className = "lb " + cls; e.innerHTML = html;
    if (go) { e.tabIndex = cls === "group" ? 0 : -1; e.onclick = go; e.addEventListener("wheel", ev => { ev.preventDefault(); canvas.dispatchEvent(new WheelEvent("wheel", ev)); }, { passive: false }); }
    box.append(e); return e;
  };
  const items = [];
  for (const k of keys) { const el = mk("group", GROUPS[k][0], () => location.hash = "from/" + k); el.style.setProperty("--c", color(k)); items.push({ el, group: k, pos: patches[k].dir.clone().multiplyScalar(1.06) }); }
  for (const w of words) { const el = mk("word", esc(w.text), () => location.hash = href(w)); el.style.setProperty("--c", color(w.group)); items.push(w.item = { el, word: w, pos: w.pos.clone(), drop: 20 }); }
  let steps = [];
  const measure = () => { for (const it of items) { it.w = it.el.offsetWidth; it.h = it.el.offsetHeight; } };
  measure(); document.fonts.ready.then(measure);

  // Camera moves
  let W = 1, H = 1, headH = 72, off = { x: 0, y: 0 }, offTo = { x: 0, y: 0 }, fly = null, focus = null, hover = null, dimTo = 0;
  const narrow = () => innerWidth <= 760;
  const fit = r => { const w = W - 2 * Math.abs(offTo.x), h = H - 2 * Math.abs(offTo.y); return r / Math.sin(Math.atan(Math.tan(19 * Math.PI / 180) * Math.min(h, w) / H)); };
  function flyTo(dir, dist) {
    const to = dir.clone().normalize(), from = camera.position.clone().normalize();
    fly = { from, to, axis: from.clone().cross(to).lengthSq() < 1e-6 ? V(0, 1, 0) : from.clone().cross(to).normalize(), ang: from.angleTo(to), d0: camera.position.length(), d1: T.MathUtils.clamp(dist, 1.6, 7), t: calm ? 1 : 0 };
  }
  // OrbitControls cannot look straight down a pole, so keep the camera away from them.
  const level = d => { d.normalize(); d.y = T.MathUtils.clamp(d.y, -.9, .9); return d.normalize(); };
  function show(cur) {
    focus = cur; if (cur && uni.uOpen.value < .05) uni.uOpen.value = 1; // a link straight to a word skips the opening
    offTo = !cur ? { x: 0, y: 0 } : narrow() ? { x: 0, y: H * .25 - 30 } : { x: 200, y: 0 };
    const chosen = cur && (cur.word ? leaves(cur.word.root) : cur.words), family = chosen && new Set(chosen.flatMap(w => w.path)); // a group has no list of its own
    const lit = cur && !(chosen && !chosen.length);
    for (const [attr, own] of owners) { for (let i = 0; i < own.length; i++) attr.array[i] = !cur ? 0 : family ? +family.has(own[i]) : +(own[i].group === cur.group); attr.needsUpdate = true; }
    dimTo = lit ? 1 : 0; controls.autoRotate = !cur && !calm && !touched;
    steps.forEach(s => s.el.remove()); steps = [];
    setTrail(cur && cur.word);
    if (cur && cur.word) {
      const w = cur.word;
      steps = w.path.map((n, i) => ({ pos: n.word ? n.item.pos : n.pos, i, el: mk("step" + (n.word ? " final" : ""), n.word ? esc(n.text) : `${esc(n.form)}<small>${LANGS[n.lang][0]}</small>`) }));
      steps.forEach(s => { s.w = s.el.offsetWidth; s.h = s.el.offsetHeight; });
      const d = w.pos.clone().normalize(); // look from the side, so that the path is seen lengthways
      const a = level(d.clone().applyAxisAngle(V(0, 1, 0), .68)), b = level(d.clone().applyAxisAngle(V(0, 1, 0), -.68)), c = camera.position.clone().normalize();
      flyTo(a.dot(c) > b.dot(c) ? a : b, fit(narrow() ? 1.6 : 1.36));
    } else if (cur && cur.page) flyTo(camera.position, fit(narrow() ? 1.6 : 1.36));
    else if (cur) flyTo(level(patches[cur.group].dir.clone()), 1 + fit(Math.max(.34, Math.sin(patches[cur.group].ang) * 1.15)));
    else flyTo(camera.position, fit(1.2));
  }
  let touched = false;
  controls.addEventListener("start", () => { touched = true; controls.autoRotate = false; fly = null; });

  function resize() {
    W = innerWidth; H = innerHeight; headH = $("header").offsetHeight; const dpr = Math.min(devicePixelRatio, 2) * scale; uni.uRatio.value = W / H;
    renderer.setPixelRatio(dpr); renderer.setSize(W, H, false); camera.aspect = W / H; uni.uPx.value = dpr * Math.min(1, H / 700);
    camera.updateProjectionMatrix();
  }
  addEventListener("resize", () => { resize(); show(focus); });
  let scale = 1; resize(); camera.position.copy(V(.35, .3, 1).setLength(fit(1.2)));

  // Pointer: the nearest seed within reach wins, so nobody has to hit a 9 pixel dot.
  const p3 = V(0, 0, 0);
  const project = pos => { p3.copy(pos).project(camera); return [(p3.x + 1) * W / 2, (1 - p3.y) * H / 2]; };
  const facing = pos => pos.dot(camera.position) / camera.position.length() / pos.length();
  function near(x, y, reach) {
    let best = null, bd = reach;
    for (const w of words) if (facing(w.pos) > .15) { const [a, b] = project(w.item.pos), d = Math.hypot(a - x, b - y); if (d < bd) { bd = d; best = w; } }
    return best;
  }
  let down = null;
  canvas.addEventListener("pointerdown", e => down = [e.clientX, e.clientY]);
  canvas.addEventListener("pointermove", e => { if (e.pointerType === "mouse" && !e.buttons) { hover = near(e.clientX, e.clientY, 20); canvas.classList.toggle("hot", !!hover); dirty = 0; } });
  canvas.addEventListener("pointerleave", () => hover = null);
  canvas.addEventListener("pointerup", e => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const w = near(e.clientX, e.clientY, e.pointerType === "mouse" ? 20 : 30); if (w) location.hash = href(w);
  });

  // Choose which labels fit without touching each other. Most important first.
  let dirty = 0;
  function choose(now) {
    const dist = camera.position.length(), taken = [], cw = focus && focus.word, right = focus && !narrow() ? W - 410 : W, bottom = focus && narrow() ? H * .5 : H, top = headH - (narrow() ? 0 : 8);
    const bh = $("#hint").getBoundingClientRect(); if (!focus) taken.push([bh.left, bh.top, bh.right, bh.bottom]);
    const grown = trail ? T.MathUtils.clamp((now - trailStart) / RUN, 0, 1) : 0;
    // The word itself first, then the oldest form, then whatever still fits. The panel always lists every step.
    const order = steps.length ? [steps[steps.length - 1], ...steps.slice(0, -1)] : [];
    for (const s of order) {
      const [x, y] = project(s.pos), flip = x + 12 + s.w > right; const last = s.i && s.i === steps.length - 1; s.dx = last ? -s.w / 2 : flip ? -s.w - 12 : 12; s.dy = last ? narrow() ? 26 : 38 : -s.h / 2; const y0 = s.dy;
      if (last) s.dx = T.MathUtils.clamp(x + s.dx, 6, right - s.w - 6) - x; // the chosen word stays readable at the edge of a phone
      let l = x + s.dx, t = y + s.dy; const hit = () => taken.some(b => l < b[2] && l + s.w > b[0] && t < b[3] && t + s.h > b[1]);
      for (let k = 0; k < 6 && hit(); k++) { const o = (k % 2 ? 1 : -1) * Math.ceil((k + 1) / 2) * 14; s.dy = y0 + o; t = y + s.dy; }
      const fits = !hit(); s.on = fits && grown * grown * (3 - 2 * grown) >= trail.at[s.i] - .02; if (fits) taken.push([l, t, l + s.w, t + s.h]);
    }
    const rank = it => it.word && it.word === hover ? -1 : it.group ? 0 : 1;
    const close = dist < 3.1; document.body.classList.toggle('near', close);
    const cand = [];
    for (const it of items) {
      it.want = false; const f = facing(it.pos);
      if (it.word === cw && cw) continue;
      const ok = it.word && it.word === hover ? true
        : it.group ? !focus && f > .3 && uni.uOpen.value > .72
        : cw ? it.word.root === cw.root : focus ? (focus.words ? focus.words.includes(it.word) : it.word.group === focus.group) && f > .3 : close && f > .55;
      if (ok) { it.p = project(it.pos); it.key = rank(it) * 1e5 + (it.word ? Math.hypot(it.p[0] - right / 2, it.p[1] - H / 2) - (it.on ? 60 : 0) : -patches[it.group].list.length - (it.on ? 15 : 0)); cand.push(it); }
    }
    cand.sort((a, b) => a.key - b.key);
    for (const it of cand) {
      const [x, y] = it.p, l = x - it.w / 2, t = y - it.h / 2 + (it.drop || 0), b = [l, t, l + it.w, t + it.h];
      if (l < 4 || b[2] > right - 4 || t < top || b[3] > bottom - 4) continue;
      if (taken.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) continue;
      taken.push(b); it.want = true;
    }
    for (const it of items) if (it.on !== it.want) { it.on = it.want; it.el.classList.toggle("on", it.on); }
    for (const it of items) if (it.word) it.el.classList.toggle("hover", it.word === hover);
    for (const s of steps) s.el.classList.toggle("on", !!s.on);
  }

  // Opening, breeze, and the down trailing behind when the head is spun.
  let yaw = null, turned = 0, bendV = 0, gustAt = -1e5;
  function weather(now, dt) {
    const y = controls.getAzimuthalAngle(); let d = yaw === null ? 0 : y - yaw; yaw = y;
    if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
    turned += d; uni.uYaw.value = turned;
    if (calm) return;
    const to = T.MathUtils.clamp(d / Math.max(dt, .004) * .045, -.13, .13);
    bendV += ((to - uni.uSpin.value) * 70 - bendV * 9) * dt; uni.uSpin.value += bendV * dt;
    uni.uGust.value = now - gustAt < 1500 ? -1.7 + (now - gustAt) / 1500 * 3.8 : 9;
  }
  // If the device cannot keep up, draw fewer pixels rather than fewer frames.
  let slow = 0;
  function pace(ms) {
    if (document.hidden || ms > 400) return;
    slow = ms > 46 ? slow + 1 : Math.max(0, slow - 2);
    if (slow > 40 && scale > .55) { slow = 0; scale *= .75; resize(); }
  }

  let last = performance.now();
  function tick(now) {
    requestAnimationFrame(tick);
    pace(now - last); if (!calm) uni.uOpen.value = Math.min(1, uni.uOpen.value + Math.min(.25, Math.max(0, now - last) / 1000) / (focus ? .5 : 1.9)); const dt = Math.min(.05, Math.max(0, now - last) / 1000); last = now;
    if (fly) {
      fly.t = Math.min(1, fly.t + dt / 1.5); const e = 1 - Math.pow(1 - fly.t, 3);
      camera.position.copy(fly.from).applyAxisAngle(fly.axis, fly.ang * e).multiplyScalar(fly.d0 + (fly.d1 - fly.d0) * e);
      if (fly.t >= 1) fly = null;
    }
    const k = calm ? 1 : 1 - Math.exp(-dt * 5);
    off.x += (offTo.x - off.x) * k; off.y += (offTo.y - off.y) * k; uni.uDim.value += (dimTo - uni.uDim.value) * k;
    camera.setViewOffset(W, H, off.x, off.y, W, H);
    if (!calm) uni.uTime.value += dt;
    controls.update(); camera.updateMatrixWorld();
    if (trail) { const p = T.MathUtils.clamp((now - trailStart) / RUN, 0, 1), e = p * p * (3 - 2 * p); for (const m of trail.parts) m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * e / 48) * 48); }
    fly_(now, dt); weather(now, dt);
    if (now - dirty > 110) { dirty = now; choose(now); }
    for (const it of items) if (it.on) { const [x, y] = project(it.pos); it.el.style.transform = `translate(${(x - it.w / 2).toFixed(1)}px,${(y - it.h / 2 + (it.drop || 0)).toFixed(1)}px)`; }
    for (const s of steps) { const [x, y] = project(s.pos); s.el.style.transform = `translate(${(x + (s.dx || 12)).toFixed(1)}px,${(y + (s.dy || 0)).toFixed(1)}px)`; }
    stalk.quaternion.copy(camera.quaternion); renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);
  return { show, gust() { if (calm) return; gustAt = performance.now(); uni.uGustDir.value.set(1, .15, 0).applyQuaternion(camera.quaternion).normalize(); }, replay() { trailStart = performance.now() + (calm ? -1e5 : 450); }, camera, patches };
}
})();
