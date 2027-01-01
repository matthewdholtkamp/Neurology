// The document, links, order sets and matrices are usable without fetching search data.
(() => {
  "use strict";
  const byId = id => document.getElementById(id);
  const html = document.documentElement;
  const base = new URL(html.dataset.root, location.href);
  const field = byId("q");
  const searchbox = byId("searchbox");
  const sticky = byId("sticky");
  const home = byId("view");
  const clear = byId("reset");
  const results = byId("results");
  const hits = byId("hits");
  const matches = byId("matches");
  const night = byId("night");
  const mode = () => html.dataset.mode === "dark";

  night.setAttribute("aria-pressed", mode());
  night.addEventListener("click", () => {
    html.dataset.mode = mode() ? "light" : "dark";
    night.setAttribute("aria-pressed", mode());
    try { localStorage.setItem("scutbook.mode", html.dataset.mode); } catch {}
  });

  function showPanel(dialog) {
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  for (const trigger of document.querySelectorAll("[data-panel]")) {
    trigger.addEventListener("click", () => showPanel(byId(trigger.dataset.panel)));
  }
  for (const dialog of document.querySelectorAll("dialog")) {
    dialog.addEventListener("click", event => {
      if (event.target.closest("a, .close")) dialog.close();
      if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }
    });
  }

  // Figure links still open the original image without JavaScript.
  const viewer = byId("figure-view");
  if (viewer && viewer.showModal) {
    const pan = viewer.querySelector(".figure-pan");
    const picture = pan.querySelector("img");
    let scale = 1;
    let aspect;
    function zoom(next) {
      scale = Math.min(6, Math.max(1, next));
      const width = Math.min(pan.clientWidth, pan.clientHeight * aspect) * scale;
      picture.style.width = width + "px";
      picture.style.height = width / aspect + "px";
      pan.scrollTo((width - pan.clientWidth) / 2, (width / aspect - pan.clientHeight) / 2);
      viewer.querySelector('[data-zoom="out"]').disabled = scale === 1;
      viewer.querySelector('[data-zoom="in"]').disabled = scale === 6;
    }
    new ResizeObserver(() => {
      if (viewer.open) zoom(scale);
    }).observe(pan);
    for (const link of document.querySelectorAll("a.expand-image")) {
      link.addEventListener("click", e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        const image = document.querySelector('a.expand-image[href="' + link.getAttribute("href") + '"] img');
        if (!image) return;
        e.preventDefault();
        aspect = Number(image.getAttribute("width")) / Number(image.getAttribute("height"));
        picture.alt = image.alt;
        picture.src = link.href;
        showPanel(viewer);
        zoom(1);
      });
    }
    for (const button of viewer.querySelectorAll("[data-zoom]")) {
      button.addEventListener("click", () => {
        const dir = button.dataset.zoom;
        zoom(dir === "fit" ? 1 : scale + (dir === "in" ? 1 : -1));
      });
    }
  }

  // Restore the open chapters when the browser rebuilds a page on Back.
  if (home) {
    const chapters = Array.from(document.querySelectorAll(".chapter"));
    const state = history.state?.openChapters;
    if (Array.isArray(state)) {
      for (const i of state) if (chapters[i]) chapters[i].open = true;
    }
    for (const chapter of chapters) {
      chapter.addEventListener("toggle", () => {
        const openChapters = chapters.flatMap((item, i) => item.open ? [i] : []);
        history.replaceState({...history.state, openChapters}, "");
      });
    }
  }

  // Preserve the browser's history and keyboard focus. Always reveal old home anchors.
  function reveal() {
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = byId(id);
    if (home && target) {
      resetSearch();
      const about = target.closest("details");
      if (about) about.open = true;
      if (target.matches(".browse,#home") && !history.state?.openChapters) window.scrollTo(0, 0);
      else if (about) target.scrollIntoView();
    }
    for (const link of document.querySelectorAll(".pin a,aside a")) {
      if (link.hash === location.hash) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }
  if (sticky) {
    function sizeBar() { html.style.setProperty("--bar-height", sticky.offsetHeight + "px"); }
    sizeBar();
    new ResizeObserver(sizeBar).observe(sticky);
  }
  window.addEventListener("hashchange", reveal);

  const normalize = s => s.normalize("NFD").toLowerCase()
    .replace(/[\u0300-\u036f’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const plain = s => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
  const shortcuts = [], full = [];
  let started = false, pending = 0, failed = 0, timer;

  // Search locally. Normal use of the homepage needs neither index.
  async function load(file, collect) {
    pending++;
    try {
      const res = await fetch(new URL("search/" + file, base));
      if (!res.ok) throw new Error("Index unavailable");
      collect(await res.json());
    } catch { failed++; }
    finally {
      pending--;
      if (field.value) runSearch();
    }
  }
  function start() {
    if (started) return;
    started = true;
    load("shortcuts.json", rows => {
      for (const row of rows) {
        row.terms = [row.label, ...(row.aliases || [])].map(normalize);
        shortcuts.push(row);
      }
    });
    load("search_index.json", data => {
      const labels = new Map();
      for (const doc of data.docs) {
        const path = doc.location.split("#")[0];
        if (!path) continue;
        const label = plain(doc.title);
        if (doc.location === path) labels.set(path, label);
        full.push({label, note: labels.get(path), href: doc.location,
          body: normalize(label + " " + plain(doc.text))});
      }
    });
  }
  function addResult(row) {
    const url = new URL(row.href, base);
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;
    const link = document.createElement("a");
    link.className = "row";
    link.href = url.href;
    const label = document.createElement("span");
    label.textContent = row.label;
    if (row.note && row.note !== row.label) {
      const note = document.createElement("small");
      note.textContent = row.note;
      label.append(note);
    }
    link.append(label);
    hits.append(link);
  }
  // A search for POTS must not match “spots”, or PRES “prescribe”.
  const abbreviations = new Set(("pots pres nph inph iih sih rcvs gca tga icp csf lp " +
    "tbi eeg iic rls rbd gpd lpd lrda nihss sah tia ich mg als ms gbs et").split(" "));
  let requiresChoice = false;
  function runSearch() {
    clearTimeout(timer);
    const term = normalize(field.value).replace(/\b([lg]pd)s\b/g, "$1");
    const words = term.split(" ");
    requiresChoice = false;
    const exactWords = words.filter(w => abbreviations.has(w));
    const allowed = phrase => !exactWords.length ||
      exactWords.every(w => (" " + phrase + " ").includes(" " + w + " ") ||
        ((w === "lpd" || w === "gpd") && (" " + phrase + " ").includes(" " + w + "s ")));
    if (home) home.hidden = !!term;
    results.hidden = !term;
    clear.hidden = !term;
    document.querySelector(".sbox kbd").hidden = !!term;
    hits.replaceChildren();
    if (!term) return;
    start();
    const scores = [];
    for (const row of shortcuts) {
      let score = 0;
      for (const phrase of row.terms) {
        if (!allowed(phrase)) continue;
        const rank = phrase === term ? 100 : phrase.startsWith(term) ? 75 :
          phrase.includes(term) ? 50 : words.every(w => phrase.includes(w)) ? 25 : 0;
        score = Math.max(rank, score);
      }
      if (row.intent) {
        // Promote exact clinical language only. Never infer urgency from a substring.
        if (score !== 100) continue;
        score += 200;
        requiresChoice ||= !!row.choose;
      }
      if (score) scores.push({row, score:score + (row.aliases ? 8 : row.topic ? 3 : 0)});
    }
    scores.sort((a,b) => b.score - a.score);
    // Broad diagnoses should not be swamped by incidental mentions in other chapters.
    const exactHub = ({__proto__:null, headache:"headache/", headaches:"headache/", migraine:"headache/migraine/",
      dementia:"dementia/", epilepsy:"seizure/", stroke:"stroke/", seizure:"seizure/"})[term];
    const seen = new Set();
    function add(row) {
      if (seen.has(row.href) || seen.size >= 40) return;
      seen.add(row.href);
      addResult(row);
    }
    const directed = scores.some(match => match.row.intent);
    if (directed) {
      for (const match of scores) if (match.row.intent) add(match.row);
      requiresChoice ||= seen.size > 1;
    } else {
      for (const match of scores) {
        if (!exactHub || match.row.href.startsWith(exactHub)) add(match.row);
      }
    }
    if (!directed && term.length >= 3 && seen.size < 40) {
      const candidates = [];
      for (const row of full) {
        if (shortcuts.length && exactHub && !row.href.startsWith(exactHub)) continue;
        if (!allowed(row.body) || !words.every(w => row.body.includes(w))) continue;
        const rank = (row.href.startsWith("the-long-answer/") ? 4 : 0)
          + (/^#?(references|sources|source notes)/i.test(row.label) ? 8 : 0)
          + (normalize(row.label).includes(term) ? 0 : row.body.includes(term) ? 1 : 2);
        candidates.push({row,rank});
      }
      if (!scores.length) requiresChoice = true;
      for (const match of candidates.sort((a,b) => a.rank - b.rank)) {
        add(match.row);
        if (seen.size >= 40) break;
      }
    }
    matches.textContent = seen.size ? (directed && seen.size > 1 ? "Choose the situation" : "Matches") : pending ? "Searching…" :
      failed ? "Search unavailable" : "No matches";
    if (failed || (!seen.size && !pending)) {
      const message = document.createElement("p");
      message.className = "none";
      message.textContent = failed ? "Some results are unavailable. Browse topics or reload to retry." :
        "Try another name or browse all topics.";
      hits.append(message);
    }
  }

  function resetSearch() { field.value = ""; runSearch(); }
  function focusSearch() {
    if (searchbox && !searchbox.open) showPanel(searchbox);
    else if (home) window.scrollTo(0, 0);
    field.focus();
    field.select();
  }
  byId("find")?.addEventListener("click", focusSearch);
  clear.addEventListener("click", () => { resetSearch(); field.focus(); });
  field.addEventListener("focus", start);
  field.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(runSearch, 45);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "/" && event.target !== field && !event.ctrlKey && !event.metaKey &&
        !event.altKey && !document.querySelector("dialog[open]")) {
      event.preventDefault();
      focusSearch();
    }
    if (event.key === "Escape" && home && field.value) {
      resetSearch();
      field.focus();
    }
    if (event.target === field && ["Enter", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      runSearch();
      const first = hits.querySelector("a");
      if (!first || pending === 2) return;
      // An ambiguous drug lookup needs an explicit choice of clinical context.
      if (event.key === "Enter" && !pending && !failed && !requiresChoice &&
          !["keppra","levetiracetam","propranolol"].includes(normalize(field.value))) first.click();
      else first.focus();
    }
    if (hits.contains(event.target) && ["ArrowUp", "ArrowDown"].includes(event.key)) {
      event.preventDefault();
      const next = event.key === "ArrowUp" ? event.target.previousElementSibling : event.target.nextElementSibling;
      if (next?.matches("a")) next.focus();
      else if (event.key === "ArrowUp") field.focus();
    }
  });
  // A repeated link to the current index fragment does not fire hashchange.
  document.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (home && link && link.pathname === location.pathname && link.hash && !event.metaKey) {
      resetSearch();
      if (link.hash === location.hash) requestAnimationFrame(reveal);
    }
  });
  window.addEventListener("pageshow", () => { if (field.value) runSearch(); });
  reveal();
})();
