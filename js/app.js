/*
  REL WEBSITE SCRIPT
  Builds the header, footer and every page from js/data.js.
  Each HTML page only sets <body data-page="..."> and this file does the rest.
*/
(function () {
  "use strict";

  const R = window.REL;
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const main = document.getElementById("main");

  /* ---------- Small helpers ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const peso = (n) => "\u20B1" + Number(n).toLocaleString("en-PH");
  const findGame = (id) => R.games.find((g) => g.id === id);

  // External link attributes. An empty url becomes a "link not set" button.
  function linkAttr(url) {
    return url ? 'href="' + esc(url) + '" target="_blank" rel="noopener"' : 'href="#" data-unset="1"';
  }

  // Picture or placeholder tile.
  function pic(src, label, cls) {
    if (src) return '<img class="fill ' + (cls || "") + '" src="' + esc(src) + '" alt="' + esc(label) + '" loading="lazy">';
    return '<div class="ph ' + (cls || "") + '" role="img" aria-label="' + esc(label) + '"><img src="assets/brand/logo.png" alt=""><span>' + esc(label) + "</span></div>";
  }

  // A title with one team goes straight to its roster. More than one team goes to the team picker.
  function gameHref(g) {
    return g.teams.length === 1 ? "roster.html?g=" + g.id + "&t=" + g.teams[0].id : "game.html?g=" + g.id;
  }

  const silhouette = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="36" r="19"/><path d="M12 100c0-26 17-40 38-40s38 14 38 40z"/></svg>';

  let toastTimer;
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg;
    requestAnimationFrame(() => t.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // Any button whose link is still empty in data.js shows this message.
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-unset]");
    if (a) { e.preventDefault(); toast("This link is not set yet. Add it in js/data.js."); }
  });

  /* ---------- Header and footer ---------- */
  const navKey = { home: "", teams: "teams", game: "teams", roster: "teams", events: "events", media: "media", join: "join", about: "about", shop: "shop", product: "shop" }[page];

  function renderHeader() {
    const games = R.games.map((g) => '<li><a href="' + gameHref(g) + '">' + esc(g.name) + "</a></li>").join("");
    const cur = (k) => (navKey === k ? ' aria-current="page"' : "");
    const partners = R.partners.length
      ? '<div class="partners" aria-label="Partners">' + R.partners.map((p) => '<a ' + linkAttr(p.url) + ' aria-label="' + esc(p.name) + '"><img src="' + esc(p.logo) + '" alt="' + esc(p.name) + '"></a>').join("") + "</div>"
      : "";
    return (
      '<header class="site-header" id="top"><div class="bar">' +
      '<a class="brand" href="index.html" aria-label="Rizalian Esports League home"><img src="assets/brand/logo.png" alt="Rizalian Esports League"></a>' +
      '<nav class="nav" id="nav" aria-label="Main"><ul>' +
      '<li class="has-menu"><a class="nav-link" href="teams.html"' + cur("teams") + ">Teams</a>" +
      '<button class="caret" type="button" aria-label="Show esports titles" aria-expanded="false"></button>' +
      '<ul class="menu">' + games + "</ul></li>" +
      '<li><a class="nav-link" href="events.html"' + cur("events") + ">Events</a></li>" +
      '<li><a class="nav-link" href="media.html"' + cur("media") + ">Media</a></li>" +
      '<li><a class="nav-link" href="join.html"' + cur("join") + ">Join Us</a></li>" +
      '<li><a class="nav-link" href="about.html"' + cur("about") + ">About</a></li>" +
      "</ul></nav>" +
      '<div class="actions"><a class="shop-btn" href="shop.html"' + cur("shop") + '>Shop</a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div>' +
      "</div>" + partners + "</header>"
    );
  }

  const socialIcons = {
    Facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.4-1.7 1.8-1.7h1.6V3.9c-.3 0-1.3-.2-2.4-.2-2.5 0-4.1 1.5-4.1 4.2v2.6H7.6v3.3h2.8V22z"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.1a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 2h3.1c.2 1.9 1.6 3.4 3.4 3.6v3.2c-1.3 0-2.5-.4-3.5-1.1v6.3c0 3.2-2.5 5.7-5.7 5.7S4.1 17.2 4.1 14s2.5-5.7 5.7-5.7c.3 0 .6 0 .9.1v3.3a2.5 2.5 0 1 0 1.8 2.4z"/></svg>',
    YouTube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>'
  };

  function renderFooter() {
    const L = R.links;
    const socials = L.socials.map((s) => '<a ' + linkAttr(s.url) + ' aria-label="' + esc(s.name) + '">' + (socialIcons[s.name] || esc(s.name.charAt(0))) + "</a>").join("");
    return (
      '<footer class="site-footer">' +
      '<div class="foot-links"><a ' + linkAttr(L.faq) + ">FAQ</a><a " + linkAttr(L.shipping) + ">Shipping</a><a " + linkAttr(L.contact) + ">Contact Us</a></div>" +
      '<div class="socials">' + socials + "</div>" +
      '<img class="foot-logo" src="assets/brand/logo.png" alt="Rizalian Esports League">' +
      '<p class="copy">Rizalian Esports League</p></footer>'
    );
  }

  function mountLayout() {
    document.body.insertAdjacentHTML("afterbegin", '<a class="skip" href="#main">Skip to content</a>');
    main.insertAdjacentHTML("beforebegin", renderHeader());
    main.insertAdjacentHTML("afterend", renderFooter());

    const header = document.querySelector(".site-header");
    const menuBtn = header.querySelector(".menu-btn");
    const hasMenu = header.querySelector(".has-menu");
    const caret = header.querySelector(".caret");

    menuBtn.addEventListener("click", () => {
      const open = header.classList.toggle("nav-open");
      menuBtn.setAttribute("aria-expanded", open);
    });
    caret.addEventListener("click", () => {
      const open = hasMenu.classList.toggle("open");
      caret.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", (e) => {
      if (!hasMenu.contains(e.target)) { hasMenu.classList.remove("open"); caret.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { hasMenu.classList.remove("open"); caret.setAttribute("aria-expanded", "false"); }
    });
  }

  /* ---------- Reusable cards ---------- */
  const gameCard = (g) =>
    '<a class="game-card notched" href="' + gameHref(g) + '">' +
    (g.logo ? '<img src="' + esc(g.logo) + '" alt="' + esc(g.name) + ' logo">' : '<span class="name">' + esc(g.name) + "</span>") +
    '<span class="meta">' + g.teams.length + (g.teams.length === 1 ? " team" : " teams") + "</span></a>";

  const teamCard = (g, t) =>
    '<a class="team-card notched" href="roster.html?g=' + g.id + "&t=" + t.id + '">' +
    '<img src="' + esc(t.logo || "assets/brand/logo.png") + '" alt="">' +
    '<span class="name">' + esc(t.name) + "</span></a>";

  const playerCard = (p) =>
    '<li class="player"><div class="photo">' + (p.photo ? '<img class="fill" src="' + esc(p.photo) + '" alt="' + esc(p.ign) + '">' : silhouette) + "</div>" +
    '<div class="ign">' + esc(p.ign) + '</div><div class="full">' + esc(p.name) + "</div>" +
    '<div class="role ' + (String(p.role).toLowerCase() === "officer" ? "officer" : "") + '">' + esc(p.role) + "</div></li>";

  const eventCard = (e) =>
    '<article class="event-card"><div class="thumb">' + pic(e.image, e.title) + "</div>" +
    '<div class="info"><h3>' + esc(e.title) + '</h3><p class="date">' + esc(e.date) + "</p></div></article>";

  const itemCard = (p) =>
    '<a class="item" href="product.html?id=' + esc(p.id) + '"><div class="photo">' + pic(p.images[0], p.name) + "</div>" +
    '<div class="name">' + esc(p.name) + '</div><div class="price">' + peso(p.price) + "</div></a>";

  const featureBlock = (f, label, cta) => {
    const inner =
      pic(f.image, label) +
      '<div class="cap"><h2>' + esc(f.title || f.caption) + "</h2>" +
      (f.date ? '<p class="date">' + esc(f.date) + "</p>" : "") +
      (f.text ? "<p>" + esc(f.text) + "</p>" : "") +
      (cta ? '<span class="btn">' + cta + "</span>" : "") + "</div>";
    return cta
      ? '<a class="feature notched" ' + linkAttr(f.url) + ">" + inner + "</a>"
      : '<div class="feature notched">' + inner + "</div>";
  };

  /* ---------- Lightbox for media pictures ---------- */
  function initLightbox(items) {
    const dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Picture viewer");
    document.body.appendChild(dlg);
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    main.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-media]");
      if (!tile) return;
      const m = items[Number(tile.dataset.media)];
      dlg.innerHTML = pic(m.image, m.caption) + '<div class="lb-bar"><span>' + esc(m.caption) + '</span><button class="lb-close" type="button">Close</button></div>';
      dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
      dlg.showModal();
    });
  }

  /* ---------- Home slideshow ---------- */
  function initSlideshow(root) {
    const slides = [...root.querySelectorAll(".slide")];
    const dots = [...root.querySelectorAll(".ss-dots button")];
    let i = 0, timer;
    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle("on", k === i); s.toggleAttribute("inert", k !== i); s.setAttribute("aria-hidden", k !== i); });
      dots.forEach((d, k) => d.setAttribute("aria-current", k === i));
    }
    function play() {
      stop();
      if (slides.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      timer = setInterval(() => go(i + 1), 6000);
    }
    function stop() { clearInterval(timer); }
    root.querySelector(".ss-prev").addEventListener("click", () => { go(i - 1); play(); });
    root.querySelector(".ss-next").addEventListener("click", () => { go(i + 1); play(); });
    dots.forEach((d, k) => d.addEventListener("click", () => { go(k); play(); }));
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", play);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", play);
    go(0); play();
  }

  /* ---------- Pages ---------- */
  function renderHome() {
    document.title = "Rizalian Esports League";
    const slides = R.features.map((f) => {
      const body = pic(f.image, f.title) + '<div class="slide-cap"><h2>' + esc(f.title) + "</h2><p>" + esc(f.text) + "</p></div>";
      return '<div class="slide">' + (f.url ? '<a class="slide-link" ' + linkAttr(f.url) + ">" + body + "</a>" : body) + "</div>";
    }).join("");
    const dots = R.features.map((f, k) => '<button type="button" aria-label="Show feature ' + (k + 1) + '"></button>').join("");

    const ev = R.events;
    const evCards = [ev.featured].concat(ev.past.slice(0, 2)).map(eventCard).join("");
    const mediaTiles = R.media.items.slice(0, 6).map((m, k) => '<a class="tile" href="media.html" aria-label="' + esc(m.caption) + '">' + pic(m.image, m.caption) + "</a>").join("");

    main.innerHTML =
      '<section class="wrap home-hero" aria-label="Featured"><div class="slideshow notched">' + slides +
      '<button class="ss-btn ss-prev" type="button" aria-label="Previous feature"></button>' +
      '<button class="ss-btn ss-next" type="button" aria-label="Next feature"></button>' +
      '<div class="ss-dots">' + dots + "</div></div></section>" +

      '<section class="section wrap"><div class="section-head"><h2>Events</h2><a class="more" href="events.html">View all events</a></div>' +
      '<div class="grid cols-3">' + evCards + "</div></section>" +

      '<section class="section wrap"><div class="section-head"><h2>Media</h2><a class="more" href="media.html">View all media</a></div>' +
      '<div class="grid cols-3">' + mediaTiles + "</div></section>" +

      '<div data-bg-block><section class="section wrap"><div class="section-head"><h2>Teams</h2><a class="more" href="teams.html">View all teams</a></div>' +
      '<div class="grid cols-2">' + R.games.map(gameCard).join("") + "</div></section></div>";

    initSlideshow(main.querySelector(".slideshow"));
  }

  function renderTeams() {
    document.title = "Teams | Rizalian Esports League";
    main.innerHTML =
      '<div class="wrap"><h1 class="page-title">Our Teams</h1>' +
      '<div class="grid cols-2" style="padding-bottom:5rem">' + R.games.map(gameCard).join("") + "</div></div>";
  }

  function renderGame() {
    const g = findGame(params.get("g"));
    if (!g) { main.innerHTML = '<div class="wrap"><p class="empty">That esports title was not found. <a class="more" href="teams.html">Back to all teams</a></p></div>'; return; }
    if (g.teams.length === 1) { location.replace(gameHref(g)); return; }
    document.title = g.name + " | Rizalian Esports League";
    main.innerHTML =
      '<div class="wrap"><a class="back" href="teams.html">All teams</a>' +
      '<h1 class="page-title">' + (g.logo ? '<img src="' + esc(g.logo) + '" alt="' + esc(g.name) + '">' : esc(g.name)) + "</h1>" +
      '<div class="team-row">' + g.teams.map((t) => teamCard(g, t)).join("") + "</div></div>";
  }

  function renderRoster() {
    const g = findGame(params.get("g"));
    if (!g) { main.innerHTML = '<div class="wrap"><p class="empty">That roster was not found. <a class="more" href="teams.html">Back to all teams</a></p></div>'; return; }
    const t = g.teams.find((x) => x.id === params.get("t")) || g.teams[0];
    document.title = t.name + " | Rizalian Esports League";
    const multi = g.teams.length > 1;
    main.innerHTML =
      '<div class="wrap"><a class="back" href="' + (multi ? "game.html?g=" + g.id : "teams.html") + '">' + (multi ? esc(g.name) : "All teams") + "</a>" +
      '<h1 class="page-title">' + (g.logo ? '<img src="' + esc(g.logo) + '" alt="' + esc(g.name) + '">' : esc(g.name)) + "</h1>" +
      (multi ? '<p class="page-sub">' + esc(t.name) + "</p>" : "") +
      '<ul class="grid cols-auto roster">' + (t.roster.length ? t.roster.map(playerCard).join("") : "") + "</ul>" +
      (t.roster.length ? "" : '<p class="empty">The roster for this team has not been posted yet.</p>') + "</div>";
  }

  function renderEvents() {
    document.title = "Events | Rizalian Esports League";
    const ev = R.events;
    main.innerHTML =
      '<div class="wrap"><h1 class="page-title">Events</h1>' +
      featureBlock(ev.featured, ev.featured.title, "Open event page") +
      '<h2 class="sub-head">Previous events</h2>' +
      (ev.past.length ? '<div class="grid cols-3" style="padding-bottom:5rem">' + ev.past.map(eventCard).join("") + "</div>" : '<p class="empty">No previous events yet.</p>') +
      "</div>";
  }

  function renderMedia() {
    document.title = "Media | Rizalian Esports League";
    const m = R.media;
    const all = m.items;
    main.innerHTML =
      '<div class="wrap"><h1 class="page-title">Media</h1>' +
      featureBlock(m.featured, m.featured.caption, "") +
      '<h2 class="sub-head">All pictures</h2>' +
      (all.length ? '<div class="grid cols-auto" style="padding-bottom:5rem">' + all.map((x, k) => '<button class="tile" type="button" data-media="' + k + '" aria-label="View picture: ' + esc(x.caption) + '">' + pic(x.image, x.caption) + "</button>").join("") + "</div>" : '<p class="empty">No pictures yet.</p>') +
      "</div>";
    initLightbox(all);
  }

  function renderJoin() {
    document.title = "Join Us | Rizalian Esports League";
    const card = (label, url) => '<a class="join-card notched" ' + linkAttr(url) + '><div class="photo">' + silhouette + '</div><div class="label">' + label + "</div></a>";
    main.innerHTML =
      '<div class="wrap"><h1 class="page-title">Applying as</h1><div class="join-row">' +
      card("Player", R.links.joinPlayer) + card("Officer", R.links.joinOfficer) + "</div></div>";
  }

  function renderAbout() {
    document.title = "About | Rizalian Esports League";
    const a = R.about;
    main.innerHTML =
      '<div class="wrap"><h1 class="page-title">About Us</h1><div class="grid cols-2 about-grid">' +
      '<section class="about-card notched"><h2>Mission</h2><p>' + esc(a.mission) + "</p></section>" +
      '<section class="about-card notched"><h2>Vision</h2><p>' + esc(a.vision) + "</p></section>" +
      '<section class="about-card about-goal notched"><h2>Goal</h2><p>' + esc(a.goal) + "</p></section></div></div>";
  }

  function renderShop() {
    document.title = "Shop | Rizalian Esports League";
    main.innerHTML =
      '<div class="wrap"><h1 class="page-title">Shop</h1>' +
      (R.products.length ? '<div class="grid shop-grid" style="padding-bottom:5rem">' + R.products.map(itemCard).join("") + "</div>" : '<p class="empty">No products yet.</p>') + "</div>";
  }

  function renderProduct() {
    const p = R.products.find((x) => x.id === params.get("id"));
    if (!p) { main.innerHTML = '<div class="wrap"><p class="empty">That product was not found. <a class="more" href="shop.html">Back to the shop</a></p></div>'; return; }
    document.title = p.name + " | Rizalian Esports League";
    const imgs = p.images.length ? p.images : [""];
    let idx = 0, size = "";

    main.innerHTML =
      '<div class="wrap"><a class="back" href="shop.html">Shop</a><div class="product" style="margin-top:1.5rem">' +
      '<div><div class="carousel">' +
      '<button class="arrow prev" type="button" aria-label="Previous image"></button>' +
      '<div class="stage" aria-live="polite"></div>' +
      '<button class="arrow next" type="button" aria-label="Next image"></button>' +
      '<p class="count"></p></div></div>' +
      '<div class="info-col"><h1>' + esc(p.name) + '</h1><p class="price">' + peso(p.price) + "</p>" +
      '<p class="desc">' + esc(p.description) + "</p>" +
      (p.features.length ? "<h3>Features</h3><ul class=\"features\">" + p.features.map((f) => "<li>" + esc(f) + "</li>").join("") + "</ul>" : "") +
      (p.sizes.length ? '<h3>Sizes</h3><div class="sizes" role="group" aria-label="Sizes">' + p.sizes.map((s) => '<button type="button" aria-pressed="false">' + esc(s) + "</button>").join("") + '</div><p class="size-msg" role="alert"></p>' : "") +
      '<div class="buy"><a class="btn add" ' + linkAttr(p.form) + ">Add to Cart</a></div></div></div></div>";

    const stage = main.querySelector(".stage");
    const prev = main.querySelector(".arrow.prev");
    const next = main.querySelector(".arrow.next");
    const count = main.querySelector(".count");

    // The left arrow is hidden on the first image and the right arrow on the last one.
    function show() {
      stage.innerHTML = pic(imgs[idx], p.name + " image " + (idx + 1));
      prev.classList.toggle("off", idx === 0);
      next.classList.toggle("off", idx === imgs.length - 1);
      prev.disabled = idx === 0;
      next.disabled = idx === imgs.length - 1;
      count.textContent = imgs.length > 1 ? "Image " + (idx + 1) + " of " + imgs.length : "";
    }
    prev.addEventListener("click", () => { if (idx > 0) { idx--; show(); } });
    next.addEventListener("click", () => { if (idx < imgs.length - 1) { idx++; show(); } });
    show();

    const sizeBtns = [...main.querySelectorAll(".sizes button")];
    const msg = main.querySelector(".size-msg");
    sizeBtns.forEach((b) => b.addEventListener("click", () => {
      size = b.textContent;
      sizeBtns.forEach((x) => x.setAttribute("aria-pressed", x === b));
      msg.textContent = "";
    }));

    // Add to Cart opens the Google Form for this product. A size must be picked first when the item has sizes.
    main.querySelector(".add").addEventListener("click", (e) => {
      if (p.sizes.length && !size) { e.preventDefault(); e.stopImmediatePropagation(); msg.textContent = "Pick a size first."; }
    }, true);
  }

  /* ---------- Start ---------- */
  mountLayout();
  const pages = { home: renderHome, teams: renderTeams, game: renderGame, roster: renderRoster, events: renderEvents, media: renderMedia, join: renderJoin, about: renderAbout, shop: renderShop, product: renderProduct };
  (pages[page] || renderHome)();
})();
