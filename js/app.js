(() => {
  "use strict";

  /* ---------- Settings (edit these) ---------- */
  const CONFIG = {
    whatsapp: "989146492046",       // digits only, international format
    instagram: "esma_polyglot",
    calendar: ""                    // optional: Google Calendar / Calendly link
  };

  const C = window.CONTENT, I18N = window.I18N;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Language ---------- */
  let lang = "tr";
  const t = k => (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;
  // Content meanings exist in tr + en only; French UI shows English meanings.
  const L = o => (o ? (lang === "tr" ? o.tr : o.en) || o.en || o.tr || "" : "");

  /* ---------- Shops ---------- */
  // sign = position of the blank gold board in the photo (% of the image)
  // door = where the camera pushes in (% of the image)
  const SHOPS = [
    { id: "disquaire", emoji: "🎵", front: "img/front-disquaire.webp", inside: "img/in-disquaire.webp", sign: "DISQUAIRE", box: [33.6, 15.5, 33, 6.4], door: [50, 58], zoom: 3.4 },
    { id: "cinema", emoji: "🎬", front: "img/front-cinema.webp", inside: "img/in-cinema.webp", sign: "CINÉMA", box: [40.3, 16.7, 19.4, 5.8], door: [50, 66], zoom: 3.6 },
    { id: "librairie", clip: "video/librairie.mp4", emoji: "📚", front: "img/front-librairie.webp", inside: "img/in-librairie.webp", sign: "LIBRAIRIE", box: [33, 19.4, 34, 7.6], door: [50, 64], zoom: 3.4 },
    { id: "cafe", clip: "video/cafe.mp4", emoji: "☕", front: "img/front-cafe.webp", inside: "img/in-cafe.webp", sign: "CAFÉ", box: [20.3, 23.3, 59.4, 5.6], door: [50, 66], zoom: 3.2 },
    { id: "institut", clip: "video/institut.mp4", emoji: "🏛️", front: "img/front-institut.webp", inside: "img/in-institut.webp", sign: "INSTITUT ESMA", box: [34, 22, 32, 5.5], door: [50, 72], zoom: 3.6 }
  ];
  const shopById = id => SHOPS.find(s => s.id === id);

  /* ---------- Static text ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    $$("#shops .shop").forEach(el => {
      const id = el.dataset.shop;
      $(".shop__tag", el).textContent = t(`shop.${id}.tag`);
      $("h3", el).textContent = t(`shop.${id}.name`);
      $(".shop__desc", el).textContent = t(`shop.${id}.desc`);
      $(".shop__enter span", el).textContent = t("enter");
      $("button.shop__frame", el).setAttribute("aria-label", `${t(`shop.${id}.name`)}: ${t("enter")}`);
    });
    $("#footer-ig").href = `https://instagram.com/${CONFIG.instagram}`;
  }

  function renderShops() {
    $("#shops").innerHTML = SHOPS.map((s, i) => `
      <article class="shop" data-shop="${s.id}">
        <button class="shop__frame" type="button" data-open="${s.id}">
          <img src="${s.front}" alt="" loading="${i < 1 ? "eager" : "lazy"}" decoding="async">
          <span class="shop__sign" style="left:${s.box[0]}%;top:${s.box[1]}%;width:${s.box[2]}%;height:${s.box[3]}%">${s.sign}</span>
          <span class="shop__enter">${s.emoji} <span></span> →</span>
        </button>
        <div class="shop__info">
          <div><p class="shop__tag"></p><h3></h3></div>
          <p class="shop__desc"></p>
        </div>
      </article>`).join("");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }), { threshold: .15 });
      $$(".shop").forEach(el => io.observe(el));
    } else $$(".shop").forEach(el => el.classList.add("is-in"));
  }

  /* ---------- Hero: scrolling walks down the street ---------- */
  const hero = $("#hero"), heroImg = $("#hero-img"), heroCopy = $("#hero-copy"), heroScroll = $("#hero-scroll");
  const floats = $$(".float"), header = $("#header");
  let ticking = false;
  const vid = $("#hero-vid"); let hasVid = false, vidTarget = 0, vidCur = 0, introP = 0;
  if (vid) {
    addEventListener("touchstart", () => { if (!hasVid) vid.load(); vid.play().then(() => vid.pause()).catch(() => {}); }, { once: true, passive: true });
    vid.addEventListener("loadeddata", () => { hasVid = true; hero.classList.add("has-vid"); vid.pause(); });
    (function loop() {
      if (hasVid && vid.duration) {
        if (introP < .18 && scrollY < 5) introP += .0012;
        const goal = Math.max(vidTarget, introP);
        vidCur += (goal - vidCur) * .12;
        const t = vidCur * (vid.duration - .05);
        if (Math.abs(vid.currentTime - t) > .02 && !vid.seeking) vid.currentTime = t;
      }
      requestAnimationFrame(loop);
    })();
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = scrollY, range = hero.offsetHeight - innerHeight;
      const p = clamp(y / range);
      header.classList.toggle("is-solid", y > 40);
      if (y > hero.offsetHeight + 50) return;
      vidTarget = p;
      if (!hasVid) heroImg.style.transform = `scale(${1 + p * .85})`;
      heroCopy.style.opacity = clamp(1 - p * 2.4);
      heroCopy.style.transform = `translateY(${p * -90}px) scale(${1 + p * .15})`;
      heroScroll.style.opacity = clamp(1 - p * 8);
      floats.forEach(f => {
        const sp = +f.dataset.speed, r = +f.dataset.rot;
        f.style.transform = `translate3d(0, ${sp * p}px, 0) rotate(${r * p * 3}deg) scale(${1 + p * .7})`;
      });
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  /* ---------- Speech ---------- */
  function say(text) {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/«|»/g, ""));
    u.lang = "fr-FR"; u.rate = .85;
    const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("fr"));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  }
  const canSpeak = () => "speechSynthesis" in window;

  /* ---------- Study component: flashcards + quiz ---------- */
  const allWords = () => [
    ...C.songs.flatMap(s => [...s.words, ...s.phrases]),
    ...C.films.flatMap(f => f.words),
    ...C.cafe.flatMap(c => c.words)
  ];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const knownKey = k => `rdp-known:${k}`;
  const loadKnown = k => { try { return new Set(JSON.parse(localStorage.getItem(knownKey(k)) || "[]")); } catch (_) { return new Set(); } };
  const saveKnown = (k, s) => { try { localStorage.setItem(knownKey(k), JSON.stringify([...s])); } catch (_) {} };

  function cardsView(host, items, key) {
    let order = items.map((_, i) => i), pos = 0, flipped = false;
    const known = loadKnown(key);
    function draw() {
      const it = items[order[pos]];
      const note = L(it.note);
      host.innerHTML = `
        <div class="deck__count"><span>${pos + 1} / ${items.length}</span><span>${known.size}/${items.length} ${esc(t("card.progress"))}</span></div>
        <div class="bar"><i style="width:${(known.size / items.length) * 100}%"></i></div>
        <div class="card ${flipped ? "is-flipped" : ""}" id="card" role="button" tabindex="0" aria-label="${esc(t("card.flip"))}">
          <div class="card__in">
            <div class="card__face card__front"><small>🇫🇷</small><b>${esc(it.fr)}</b><small>${esc(t("card.flip"))}</small></div>
            <div class="card__face card__back"><small>${lang === "tr" ? "🇹🇷" : "🇬🇧"}</small><b>${esc(L(it))}</b>${note ? `<span>${esc(note)}</span>` : ""}</div>
          </div>
        </div>
        <div class="deck__btns">
          ${canSpeak() ? `<button class="btn btn--ghost btn--sm" id="d-say" type="button">🔊 ${esc(t("listen"))}</button>` : ""}
          <button class="btn btn--ghost btn--sm" id="d-again" type="button">${esc(t("card.again"))}</button>
          <button class="btn btn--gold btn--sm" id="d-known" type="button">✓ ${esc(t("card.known"))}</button>
          <button class="btn btn--ghost btn--sm" id="d-shuffle" type="button">⇄ ${esc(t("card.shuffle"))}</button>
        </div>`;
      const card = $("#card", host);
      const flip = () => { flipped = !flipped; card.classList.toggle("is-flipped", flipped); };
      card.addEventListener("click", flip);
      card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      const next = () => { pos = (pos + 1) % items.length; flipped = false; draw(); };
      $("#d-again", host).onclick = next;
      $("#d-known", host).onclick = () => { known.add(order[pos]); saveKnown(key, known); next(); };
      $("#d-shuffle", host).onclick = () => { order = shuffle(order); pos = 0; flipped = false; draw(); };
      const s = $("#d-say", host); if (s) s.onclick = () => say(it.fr);
    }
    draw();
  }

  function quizView(host, items, onCta) {
    const pool = allWords();
    const questions = shuffle(items).slice(0, Math.min(6, items.length));
    let i = 0, score = 0;
    function ask() {
      if (i >= questions.length) return end();
      const it = questions[i], right = L(it);
      const isSentence = x => /[.?!]/.test(x.fr) || x.fr.trim().split(/\s+/).length > 3;
      const uniq = (p, k, a) => a.findIndex(x => L(x) === L(p)) === k;
      const ok = p => L(p) && L(p) !== right;
      const same = shuffle(items.filter(ok));                                   // same set first
      const similar = shuffle(pool.filter(p => ok(p) && isSentence(p) === isSentence(it))); // then same kind
      const wrong = [...same, ...similar].filter(uniq).slice(0, 3);
      const opts = shuffle([right, ...wrong.map(L)]);
      host.innerHTML = `
        <p class="quiz__lab">${esc(t("quiz.q"))} · ${i + 1}/${questions.length}</p>
        <p class="quiz__q">${esc(it.fr)}</p>
        <div class="opts">${opts.map(o => `<button class="opt" type="button" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>
        <div class="quiz__foot"><span>${canSpeak() ? `<button class="say" id="q-say" type="button" aria-label="${esc(t("listen"))}">🔊</button>` : ""}</span><span>${score} ✓</span></div>
        <div id="q-next"></div>`;
      const s = $("#q-say", host); if (s) s.onclick = () => say(it.fr);
      $$(".opt", host).forEach(b => b.onclick = () => {
        const ok = b.dataset.v === right;
        if (ok) score++;
        $$(".opt", host).forEach(o => { o.disabled = true; if (o.dataset.v === right) o.classList.add("is-ok"); });
        if (!ok) b.classList.add("is-bad");
        $("#q-next", host).innerHTML = `<button class="btn btn--gold btn--sm" id="q-go" type="button" style="margin-top:1rem;width:100%">${esc(t("quiz.next"))} →</button>`;
        $("#q-go", host).onclick = () => { i++; ask(); };
        $("#q-go", host).focus();
      });
    }
    function end() {
      const r = score / questions.length;
      host.innerHTML = `
        <div class="score">
          <p class="quiz__lab">${esc(t("quiz.score"))}</p>
          <b>${score}/${questions.length}</b>
          <p>${esc(t(r >= .8 ? "quiz.great" : r >= .5 ? "quiz.ok" : "quiz.low"))}</p>
          <button class="btn btn--gold" id="q-retry" type="button">${esc(t("quiz.retry"))}</button>
        </div>
        <div class="box"><p>${esc(t("quiz.cta"))}</p><button class="btn btn--ghost btn--sm" id="q-cta" type="button" style="margin-top:.8rem">${esc(t("nav.book"))} →</button></div>`;
      $("#q-retry", host).onclick = () => quizView(host, items, onCta);
      $("#q-cta", host).onclick = onCta;
    }
    ask();
  }

  // Tabs wrapper used by songs, films and the café
  function tabbed(host, tabs) {
    host.innerHTML = `<div class="tabs" role="tablist">${tabs.map((tb, i) => `<button type="button" role="tab" data-i="${i}" aria-selected="${i === 0}">${esc(tb.label)}</button>`).join("")}</div><div id="tab-body"></div>`;
    const body = $("#tab-body", host);
    const show = i => { $$("[role=tab]", host).forEach((b, k) => b.setAttribute("aria-selected", String(k === i))); body.innerHTML = ""; tabs[i].render(body); };
    $$("[role=tab]", host).forEach(b => b.onclick = () => show(+b.dataset.i));
    show(0);
  }

  const goBook = () => openShop("institut", true);

  /* ---------- Shop views ---------- */
  let redraw = () => {};
  const body = () => $("#panel-body");
  const head = (id, extra = "") => `<div class="p-head"><p class="eyebrow">${esc(shopById(id).emoji)} ${esc(t(`shop.${id}.tag`))}</p><h2 id="panel-title">${esc(t(`shop.${id}.name`))}</h2>${extra}</div>`;
  const levelChips = (levels, cur) => `<div class="chips" role="group" aria-label="${esc(t("level"))}"><button class="chip" type="button" data-lvl="" aria-pressed="${cur === ""}">${esc(t("all"))}</button>${levels.map(l => `<button class="chip" type="button" data-lvl="${l}" aria-pressed="${cur === l}">${l}</button>`).join("")}</div>`;

  /* ---------- Music + cinema catalogue ---------- */
  const PLATS = [
    ["Spotify", q => `https://open.spotify.com/search/${q}`],
    ["YouTube Music", q => `https://music.youtube.com/search?q=${q}`],
    ["Apple Music", q => `https://music.apple.com/tr/search?term=${q}`],
    ["SoundCloud", q => `https://soundcloud.com/search?q=${q}`],
    ["Deezer", q => `https://www.deezer.com/search/${q}`]
  ];
  const platLinks = q => `<div class="plats">${PLATS.map(([n, f]) => `<a target="_blank" rel="noopener" href="${f(encodeURIComponent(q))}">${n}</a>`).join("")}</div>`;
  const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const slug = s => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const taughtKey = (a, ti) => slug(a + " " + ti);
  const TAUGHT = new Map(C.songs.map(s => [taughtKey(s.artist, s.title), s]));
  const SONGS = (() => {
    const list = (window.SONGS || []).map(s => ({ ...s, id: taughtKey(s.artist, s.title) }));
    C.songs.forEach(s => { if (!list.some(x => x.id === taughtKey(s.artist, s.title))) list.unshift({ artist: s.artist, title: s.title, level: s.level, genre: "Pop", yt: s.yt, id: taughtKey(s.artist, s.title) }); });
    list.forEach(s => { const tt = TAUGHT.get(s.id); if (tt) { s.lesson = tt; s.yt = tt.yt; } });
    return list.sort((a, b) => (b.lesson ? 1 : 0) - (a.lesson ? 1 : 0));
  })();
  const GENRES = [...new Set(SONGS.map(s => s.genre))];
  const M = { q: "", genre: "", lvl: "", mode: "songs", shown: 40 };
  const chipRow = (key, vals, cur, labelAll = t("all")) => `<div class="chips" data-key="${key}"><button class="chip" type="button" data-v="" aria-pressed="${cur === ""}">${esc(labelAll)}</button>${vals.map(v => `<button class="chip" type="button" data-v="${esc(v)}" aria-pressed="${cur === v}">${esc(v)}</button>`).join("")}</div>`;
  const ytEmbed = (src, title) => `<div class="video"><iframe src="${src}" title="${esc(title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
  const waAsk = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

  function viewDisquaire(selected = null, artist = null) {
    redraw = () => viewDisquaire(selected, artist);
    const el = body(); el.scrollTop = 0;
    if (selected) return songPage(el, SONGS.find(s => s.id === selected), artist);
    if (artist) return artistPage(el, artist);
    const q = norm(M.q);
    const match = s => (!M.genre || s.genre === M.genre) && (!M.lvl || s.level === M.lvl) && (!q || norm(s.title + " " + s.artist).includes(q));
    const list = SONGS.filter(match);
    const artists = [...new Set(list.map(s => s.artist))].sort((a, b) => a.localeCompare(b, "fr"));
    el.innerHTML = head("disquaire", `<p>${esc(t("mus.lead").replace("{n}", SONGS.length).replace("{a}", new Set(SONGS.map(s => s.artist)).size))}</p>`) +
      `<input class="search" id="m-q" type="search" placeholder="${esc(t("mus.search"))}" value="${esc(M.q)}" autocomplete="off">
      ${chipRow("genre", GENRES, M.genre)}${chipRow("lvl", ["A1", "A2", "B1", "B2"], M.lvl, t("level") + ": " + t("all"))}
      <div class="seg"><button type="button" data-mode="songs" aria-pressed="${M.mode === "songs"}">♫ ${esc(t("mus.songs"))} (${list.length})</button><button type="button" data-mode="artists" aria-pressed="${M.mode === "artists"}">📁 ${esc(t("mus.artists"))} (${artists.length})</button></div>
      <div id="m-res"></div><p class="fine">${esc(t("play.note"))}</p>`;
    const res = $("#m-res", el);
    if (M.mode === "artists") {
      res.innerHTML = `<div class="folders">${artists.map(a => `<button type="button" class="folder" data-artist="${esc(a)}"><span class="folder__ic">📁</span><b>${esc(a)}</b><small>${SONGS.filter(s => s.artist === a).length} ${esc(t("mus.songs").toLowerCase())}</small></button>`).join("")}</div>`;
    } else {
      res.innerHTML = `<div class="list">${list.slice(0, M.shown).map(songRow).join("")}</div>` +
        (list.length > M.shown ? `<button class="btn btn--ghost btn--sm" id="m-more" type="button" style="width:100%;margin-top:.8rem">${esc(t("mus.more"))} (${list.length - M.shown})</button>` : "") +
        (!list.length ? `<p class="fine">${esc(t("mus.none"))}</p>` : "");
    }
    const qi = $("#m-q", el);
    qi.oninput = () => { M.q = qi.value; M.shown = 40; const pos = qi.selectionStart; viewDisquaire(); const n = $("#m-q"); n.focus(); n.setSelectionRange(pos, pos); };
    $$(".chips", el).forEach(row => $$(".chip", row).forEach(b => b.onclick = () => { M[row.dataset.key] = b.dataset.v; M.shown = 40; viewDisquaire(); }));
    $$("[data-mode]", el).forEach(b => b.onclick = () => { M.mode = b.dataset.mode; viewDisquaire(); });
    $$("[data-song]", el).forEach(b => b.onclick = () => viewDisquaire(b.dataset.song));
    $$("[data-artist]", el).forEach(b => b.onclick = () => viewDisquaire(null, b.dataset.artist));
    const more = $("#m-more", el); if (more) more.onclick = () => { M.shown += 60; const y = el.scrollTop; viewDisquaire(); body().scrollTop = y; };
  }
  const songRow = s => `<button class="item" type="button" data-song="${s.id}"><span class="item__disc"></span><span><span class="item__t">${esc(s.title)}${s.lesson ? ` <span class="star">★ ${esc(t("mus.lesson"))}</span>` : ""}</span><span class="item__s" style="display:block">${esc(s.artist)} · ${esc(s.genre)}</span></span><span class="lvl">${s.level}</span></button>`;

  function artistPage(el, a) {
    const list = SONGS.filter(s => s.artist === a);
    el.innerHTML = `<button class="back" type="button" id="bk">${esc(t("back"))}</button>
      <div class="p-head"><p class="eyebrow">📁 ${esc(t("mus.artist"))}</p><h2 id="panel-title">${esc(a)}</h2></div>
      <p class="fine" style="margin:.2rem 0 .5rem">${esc(t("mus.allApps"))}</p>${platLinks(a)}
      <div class="list" style="margin-top:1rem">${list.map(songRow).join("")}</div>`;
    $("#bk", el).onclick = () => viewDisquaire();
    $$("[data-song]", el).forEach(b => b.onclick = () => viewDisquaire(b.dataset.song, a));
  }

  function songPage(el, s, fromArtist) {
    const q = `${s.artist} ${s.title}`;
    const video = s.yt ? ytEmbed(`https://www.youtube-nocookie.com/embed/${s.yt}?rel=0&modestbranding=1`, s.title)
      : `<a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}">▶ YouTube</a>`;
    el.innerHTML = `<button class="back" type="button" id="bk">${esc(t("back"))}</button>
      <div class="p-head"><p class="eyebrow"><a href="#" id="to-artist" style="color:inherit">📁 ${esc(s.artist)}</a> · ${esc(s.genre)} · <span class="lvl">${s.level}</span></p><h2 id="panel-title">${esc(s.title)}</h2></div>
      ${video}
      <p class="fine" style="margin:.6rem 0 .4rem">${esc(t("mus.listenOn"))}</p>${platLinks(q)}
      ${s.lesson ? `<div class="why"><b>${esc(t("why"))}</b>${esc(L(s.lesson.why))}</div><div id="tabs"></div>`
        : `<div class="box" style="margin-top:1.2rem"><p>${esc(t("mus.noLesson"))}</p><a class="btn btn--gold btn--sm" style="margin-top:.8rem" target="_blank" rel="noopener" href="${waAsk(t("mus.askWa").replace("{s}", q))}">${esc(t("mus.askBtn"))}</a></div>`}`;
    $("#bk", el).onclick = () => viewDisquaire(null, fromArtist);
    $("#to-artist", el).onclick = e => { e.preventDefault(); viewDisquaire(null, s.artist); };
    if (s.lesson) {
      const ls = s.lesson, all = [...ls.phrases, ...ls.words];
      tabbed($("#tabs", el), [
        { label: t("tab.lines"), render: h => { h.innerHTML = ls.phrases.map((p, i) => `<div class="line"><div class="line__fr"><span>${esc(p.fr)}</span>${canSpeak() ? `<button class="say" type="button" data-i="${i}" aria-label="${esc(t("listen"))}">🔊</button>` : ""}</div><p class="line__tr">${esc(L(p))}</p>${p.note ? `<p class="line__note">${esc(L(p.note))}</p>` : ""}</div>`).join(""); $$(".say", h).forEach(b => b.onclick = () => say(ls.phrases[+b.dataset.i].fr)); } },
        { label: t("tab.cards"), render: h => cardsView(h, all, `song:${ls.id}`) },
        { label: t("tab.quiz"), render: h => quizView(h, all, goBook) }
      ]);
    }
  }

  const CI = { tab: "series", lang: "fr", lvl: "", genre: "" };
  function viewCinema(selected = null, kind = null) {
    redraw = () => viewCinema(selected, kind);
    const el = body(); el.scrollTop = 0;
    if (selected && kind === "series") return seriesPage(el, window.SERIES.find(x => x.id === selected));
    if (selected) return filmPage(el, C.films.find(x => x.id === selected));
    const tabs = [["series", "🎞️ " + t("cin.series")], ["films", "🎬 " + t("cin.films")], ["free", "🆓 " + t("cin.free")]];
    let inner = "";
    if (CI.tab === "series") {
      const G = ["sitcom", "anim", "scifi", "learn"];
      const list = window.SERIES.filter(x => x.lang === CI.lang && (!CI.lvl || x.level === CI.lvl) && (!CI.genre || x.genre === CI.genre));
      inner = `<div class="seg"><button type="button" data-clang="fr" aria-pressed="${CI.lang === "fr"}">🇫🇷 Français</button><button type="button" data-clang="en" aria-pressed="${CI.lang === "en"}">🇬🇧 English</button></div>
        ${chipRow("lvl", ["A1", "A2", "B1", "B2"], CI.lvl, t("level") + ": " + t("all"))}
        <div class="chips" data-key="genre"><button class="chip" type="button" data-v="" aria-pressed="${CI.genre === ""}">${esc(t("all"))}</button>${G.map(g => `<button class="chip" type="button" data-v="${g}" aria-pressed="${CI.genre === g}">${esc(t("g." + g))}</button>`).join("")}</div>
        <div class="list">${list.map(x => `<button class="item" type="button" data-series="${x.id}"><span class="item__icon">📺</span><span><span class="item__t">${esc(x.title)}${x.official ? ` <span class="star">✓ ${esc(t("cin.official"))}</span>` : ""}</span><span class="item__s" style="display:block">${esc(t("g." + x.genre))} · ${esc(x.eps)}</span></span><span class="lvl">${x.level}</span></button>`).join("") || `<p class="fine">${esc(t("mus.none"))}</p>`}</div>`;
    } else if (CI.tab === "films") {
      inner = chipRow("lvl", ["A1", "A2", "B1", "B2"], CI.lvl, t("level") + ": " + t("all")) +
        `<div class="list">${C.films.filter(f => !CI.lvl || f.level === CI.lvl).map(f => `<button class="item" type="button" data-film="${f.id}"><span class="item__icon">🎬</span><span><span class="item__t">${esc(f.title)}</span><span class="item__s" style="display:block">${esc(L(f.kind))}</span></span><span class="lvl">${f.level}</span></button>`).join("")}</div><p class="fine">${esc(t("cin.filmsNote"))}</p>`;
    } else {
      inner = `<div class="folders">${window.PLATFORMS.map(p => `<a class="folder" target="_blank" rel="noopener" href="${p.url}"><b>${esc(p.name)} ↗</b><small>${esc(L(p.d))}</small></a>`).join("")}</div>`;
    }
    el.innerHTML = head("cinema", `<p>${esc(t("cin.lead"))}</p>`) +
      `<div class="seg seg--tabs">${tabs.map(([k, l]) => `<button type="button" data-ctab="${k}" aria-pressed="${CI.tab === k}">${esc(l)}</button>`).join("")}</div>${inner}`;
    $$("[data-ctab]", el).forEach(b => b.onclick = () => { CI.tab = b.dataset.ctab; CI.lvl = ""; viewCinema(); });
    $$("[data-clang]", el).forEach(b => b.onclick = () => { CI.lang = b.dataset.clang; viewCinema(); });
    $$(".chips", el).forEach(row => $$(".chip", row).forEach(b => b.onclick = () => { CI[row.dataset.key] = b.dataset.v; viewCinema(); }));
    $$("[data-series]", el).forEach(b => b.onclick = () => viewCinema(b.dataset.series, "series"));
    $$("[data-film]", el).forEach(b => b.onclick = () => viewCinema(b.dataset.film, "film"));
  }

  function seriesPage(el, x) {
    let ep = 1;
    const src = () => `https://www.youtube-nocookie.com/embed/videoseries?list=${x.list}&index=${ep - 1}&rel=0&modestbranding=1`;
    el.innerHTML = `<button class="back" type="button" id="bk">${esc(t("back"))}</button>
      <div class="p-head"><p class="eyebrow">📺 ${esc(t("g." + x.genre))} · <span class="lvl">${x.level}</span></p><h2 id="panel-title">${esc(x.title)}</h2></div>
      <div id="s-vid">${ytEmbed(src(), x.title)}</div>
      <div class="eps"><button class="btn btn--ghost btn--sm" type="button" id="ep-prev">‹</button><span>${esc(t("cin.ep"))} <b id="ep-n">1</b></span><button class="btn btn--ghost btn--sm" type="button" id="ep-next">›</button>
      <a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="https://www.youtube.com/playlist?list=${x.list}">☰ ${esc(t("cin.allEps"))}</a></div>
      <p class="fine">${esc(t("cin.epHelp"))}</p>
      <div class="why"><b>${esc(t("why"))}</b>${esc(L(x.d))}</div>
      <div class="box" style="margin-top:1rem"><p>${esc(t("cin.cta"))}</p><button class="btn btn--gold btn--sm" id="s-cta" type="button" style="margin-top:.8rem">${esc(t("nav.book"))} →</button></div>`;
    const go = d => { ep = Math.max(1, ep + d); $("#ep-n", el).textContent = ep; $("#s-vid iframe", el).src = src(); };
    $("#ep-prev", el).onclick = () => go(-1);
    $("#ep-next", el).onclick = () => go(1);
    $("#bk", el).onclick = () => viewCinema();
    $("#s-cta", el).onclick = goBook;
  }

  function filmPage(el, f) {
    el.innerHTML = `<button class="back" type="button" id="bk">${esc(t("back"))}</button>
      <div class="p-head"><p class="eyebrow">${esc(L(f.kind))} · <span class="lvl">${f.level}</span></p><h2 id="panel-title">${esc(f.title)}</h2></div>
      <p class="fine" style="margin-bottom:.4rem">${esc(t("cin.trailer"))}</p>
      ${ytEmbed(`https://www.youtube-nocookie.com/embed/${f.yt}?rel=0&modestbranding=1`, f.title)}
      <div class="links"><a class="btn btn--gold btn--sm" target="_blank" rel="noopener" href="${f.netflix}">▶ ${esc(t("play.netflix"))}</a><a class="btn btn--ghost btn--sm" target="_blank" rel="noopener" href="https://www.tv5mondeplus.com/">TV5MONDEplus ↗</a></div>
      <div class="why"><b>${esc(t("why"))}</b>${esc(L(f.why))}</div><div id="tabs"></div>`;
    $("#bk", el).onclick = () => viewCinema();
    tabbed($("#tabs", el), [
      { label: t("tab.cards"), render: h => cardsView(h, f.words, `film:${f.id}`) },
      { label: t("tab.quiz"), render: h => quizView(h, f.words, goBook) }
    ]);
  }

  function viewLibrairie() {
    redraw = viewLibrairie;
    const el = body(); el.scrollTop = 0;
    el.innerHTML = head("librairie", `<p>${esc(t("lib.lead"))}</p>`) +
      `<div class="books">${C.books.map(b => `<a class="book" style="--c:${b.color}" href="${b.file}" download><small>DELF</small><b>${b.level}</b><span>⬇ ${esc(t("lib.dl"))}</span></a>`).join("")}</div>
      <div class="box"><h3 style="font-size:1.6rem">${esc(t("lib.kwT"))}</h3><p style="margin-top:.4rem;color:rgba(246,239,224,.75)">${esc(t("lib.kwP"))}</p>
      <div class="kw">${C.keywords.map(k => `<span>${k[0]}<small>${esc(L(k[1]))}</small></span>`).join("")}</div>
      <a class="btn btn--gold btn--sm" target="_blank" rel="noopener" href="https://ig.me/m/${CONFIG.instagram}">${esc(t("lib.kwBtn"))}</a></div>`;
  }

  function viewCafe(selected = null) {
    redraw = () => viewCafe(selected);
    const el = body(); el.scrollTop = 0;
    if (selected === null) {
      el.innerHTML = head("cafe", `<p>${esc(t("cafe.pick"))}</p>`) +
        `<div class="list">${C.cafe.map(c => `<button class="item" type="button" data-c="${c.id}"><span class="item__icon">${c.icon}</span><span><span class="item__t">${esc(L(c.name))}</span><span class="item__s" style="display:block">${c.words.length} ${lang === "tr" ? "ifade" : lang === "fr" ? "phrases" : "phrases"}</span></span></button>`).join("")}</div>`;
      $$("[data-c]", el).forEach(b => b.onclick = () => viewCafe(b.dataset.c));
      return;
    }
    const c = C.cafe.find(x => x.id === selected);
    el.innerHTML = `<button class="back" type="button" id="bk">${esc(t("back"))}</button>
      <div class="p-head"><p class="eyebrow">${c.icon} ${esc(t("shop.cafe.tag"))}</p><h2 id="panel-title">${esc(L(c.name))}</h2></div><div id="tabs"></div>`;
    $("#bk", el).onclick = () => viewCafe(null);
    tabbed($("#tabs", el), [
      { label: t("tab.cards"), render: h => cardsView(h, c.words, `cafe:${c.id}`) },
      { label: t("tab.quiz"), render: h => quizView(h, c.words, goBook) }
    ]);
  }

  function viewInstitut() {
    redraw = viewInstitut;
    const el = body(); el.scrollTop = 0;
    const lv = [["A1", 550], ["A2", 600], ["B1", 650], ["B2", 700], ["C1", 750]];
    el.innerHTML = head("institut") +
      `<div class="about"><img src="img/esma.webp" alt="Esma" width="800" height="800" style="border-radius:18px;object-fit:cover"><div><h3 style="font-size:1.7rem">${esc(t("ins.title"))}</h3><p style="margin-top:.4rem;color:rgba(246,239,224,.8);font-size:.95rem">${esc(t("ins.p"))}</p></div></div>
      <p class="fine" style="margin:0 0 1rem">${esc(t("ins.facts"))}</p>
      <h3 style="font-size:1.6rem;margin-top:1.2rem">${esc(t("ins.priceT"))}</h3>
      <div class="price"><div><b>${esc(t("ins.trial"))}</b><span>${esc(t("ins.trialSub"))}</span></div><strong>${esc(t("ins.free"))}</strong></div>
      <div class="price" style="display:block"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:1rem"><div><b>${esc(t("ins.private"))}</b><span>${esc(t("ins.privateSub"))}</span></div><strong>550<small> TL</small></strong></div>
        <div class="lv">${lv.map(l => `<i><em>${l[0]}</em>${l[1]}</i>`).join("")}</div></div>
      <div class="price"><div><b>${esc(t("ins.group"))}</b><span>${esc(t("ins.groupSub"))}</span></div><strong>350<small> TL</small></strong></div>
      <p class="fine">${esc(t("ins.note"))}</p>
      <h3 style="font-size:1.6rem;margin-top:1.6rem">${esc(t("ins.formT"))}</h3>
      <form class="form" id="bf" novalidate>
        <div class="field field--full"><label for="f-name">${esc(t("f.name"))}</label><input id="f-name" type="text" autocomplete="given-name"></div>
        <div class="field field--full"><span class="lab">${esc(t("f.lang"))}</span><div class="seg"><label><input type="radio" name="lang" value="${esc(t("f.fr"))}" checked><span>🇫🇷 ${esc(t("f.fr"))}</span></label><label><input type="radio" name="lang" value="${esc(t("f.en"))}"><span>🇬🇧 ${esc(t("f.en"))}</span></label></div></div>
        <div class="field"><label for="f-goal">${esc(t("f.goal"))}</label><select id="f-goal">${[1, 2, 3, 4, 5].map(n => `<option>${esc(t("f.g" + n))}</option>`).join("")}</select></div>
        <div class="field"><label for="f-level">${esc(t("f.level"))}</label><select id="f-level"><option>${esc(t("f.l0"))}</option><option>A1</option><option>A2</option><option>B1</option><option>B2+</option><option>${esc(t("f.l5"))}</option></select></div>
        <div class="field"><label for="f-type">${esc(t("f.type"))}</label><select id="f-type"><option>${esc(t("f.t1"))}</option><option>${esc(t("f.t2"))}</option><option>${esc(t("f.t3"))}</option></select></div>
        <div class="field"><label for="f-time">${esc(t("f.time"))}</label><input id="f-time" type="text" placeholder="${esc(t("f.timePh"))}"></div>
        <button class="btn btn--wa" type="submit" id="f-send">${esc(t("f.submit"))}</button>
        <p class="form__err" id="f-err" role="alert" hidden>${esc(t("f.err"))}</p>
        <p class="form__hint">${esc(t("f.hint"))}</p>
      </form>
      ${CONFIG.calendar ? `<a class="btn btn--ghost btn--sm" style="margin-top:1rem" target="_blank" rel="noopener" href="${CONFIG.calendar}">📅 Calendar</a>` : ""}
      <div class="faq" style="margin-top:1.8rem"><h3 style="font-size:1.6rem;margin-bottom:.4rem">${esc(t("faq.title"))}</h3>${[1, 2, 3, 4, 5, 6, 7, 8].map(n => `<details><summary>${esc(t("faq.q" + n))}</summary><p>${esc(t("faq.a" + n))}</p></details>`).join("")}</div>`;
    $("#bf", el).addEventListener("submit", e => {
      e.preventDefault();
      const name = $("#f-name", el).value.trim();
      if (!name) { $("#f-err", el).hidden = false; $("#f-name", el).focus(); return; }
      $("#f-err", el).hidden = true;
      const lines = [t("msg.hello"), `${t("msg.name")}: ${name}`, `${t("msg.lang")}: ${$("input[name=lang]:checked", el).value}`,
        `${t("msg.goal")}: ${$("#f-goal", el).value}`, `${t("msg.level")}: ${$("#f-level", el).value}`, `${t("msg.type")}: ${$("#f-type", el).value}`];
      const time = $("#f-time", el).value.trim(); if (time) lines.push(`${t("msg.time")}: ${time}`);
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    });
  }

  const VIEWS = { disquaire: viewDisquaire, cinema: viewCinema, librairie: viewLibrairie, cafe: viewCafe, institut: viewInstitut };

  /* ---------- Walk in / out ---------- */
  const walk = $("#walk"), wFront = $("#walk-front"), wIn = $("#walk-in"), panel = $("#panel");
  let current = null, timers = [], lastFocus = null;
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };

  function openShop(id, fromInside = false) {
    const s = shopById(id); if (!s) return;
    clearTimers();
    lastFocus = document.activeElement;
    if (fromInside && current) {
      // Already indoors: just swap rooms with a short fade
      current = id;
      wIn.style.backgroundImage = `url(${s.inside})`;
      VIEWS[id]();
      history.replaceState(null, "", `#entrer-${id}`);
      panel.focus({ preventScroll: true });
      return;
    }
    current = id;
    wFront.style.backgroundImage = `url(${s.front})`;
    wFront.style.transformOrigin = `${s.door[0]}% ${s.door[1]}%`;
    wFront.style.setProperty("--zoom", s.zoom);
    wIn.style.backgroundImage = `url(${s.inside})`;
    VIEWS[id]();
    walk.hidden = false; walk.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-walking");
    walk.classList.remove("is-go", "is-in");
    void walk.offsetWidth;
    history.replaceState(null, "", `#entrer-${id}`);
    const wv = $("#walk-vid");
    wv.onended = null; wv.pause();
    if (s.clip && !reduced) {
      walk.classList.add("has-clip");
      wv.src = s.clip; wv.currentTime = 0;
      wv.play().catch(() => {});
      later(() => walk.classList.add("is-in"), 500);
    } else {
      walk.classList.remove("has-clip");
      requestAnimationFrame(() => walk.classList.add("is-go"));
      later(() => walk.classList.add("is-in"), reduced ? 30 : 950);
    }
    later(() => panel.focus({ preventScroll: true }), reduced ? 80 : 1500);
  }

  function closeShop() {
    if (!current) return;
    clearTimers();
    walk.classList.remove("is-in");
    later(() => { walk.classList.remove("has-clip"); $("#walk-vid").pause(); }, 1400);
    later(() => walk.classList.remove("is-go"), reduced ? 10 : 350);
    later(() => {
      walk.hidden = true; walk.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-walking");
      current = null;
      history.replaceState(null, "", location.pathname + location.search);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }, reduced ? 30 : 1500);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }

  document.addEventListener("click", e => {
    const o = e.target.closest("[data-open]");
    if (o) { e.preventDefault(); openShop(o.dataset.open, !!current); }
  });
  $("#walk-exit").addEventListener("click", closeShop);
  addEventListener("keydown", e => {
    if (e.key === "Escape" && current) closeShop();
    if (e.key === "Tab" && current && !walk.hidden) {
      const f = $$("button:not([disabled]), a[href], input, select, summary, [tabindex='0']", walk).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Language buttons ---------- */
  function setLang(l) {
    if (!I18N[l]) l = "tr";
    lang = l;
    try { localStorage.setItem("rdp-lang", l); } catch (_) {}
    applyStatic();
    if (current) redraw();
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------- Start ---------- */
  renderShops();
  let saved = null; try { saved = localStorage.getItem("rdp-lang"); } catch (_) {}
  const q = new URLSearchParams(location.search).get("lang");
  setLang(q || saved || "tr");
  onScroll();
  const ready = () => document.body.classList.add("is-ready");
  if (heroImg.complete) ready(); else heroImg.addEventListener("load", ready);
  setTimeout(ready, 2500);
  const m = location.hash.match(/^#entrer-(\w+)/);
  if (m && VIEWS[m[1]]) setTimeout(() => openShop(m[1]), 400);
})();
