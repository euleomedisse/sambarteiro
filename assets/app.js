/* Sambarteiro | interações e animações */
(function () {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- menu mobile ---------- */
  const burger = $("#burger");
  const menu = $("#menuMobile");
  function setMenu(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add("is-open"));
      document.body.classList.add("locked");
    } else {
      menu.classList.remove("is-open");
      document.body.classList.remove("locked");
      setTimeout(() => { if (!menu.classList.contains("is-open")) menu.hidden = true; }, 700);
    }
  }
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));

  /* ---------- nav + progresso de rolagem ---------- */
  const nav = $("#nav");
  const bar = $("#progressBar");
  const parallaxEls = $$("[data-parallax]");
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
    if (!reduced) {
      parallaxEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
        const speed = parseFloat(el.dataset.parallax) || 0;
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed;
        el.style.translate = "0 " + (-offset).toFixed(1) + "px";
      });
    }
    ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  /* ---------- link atual ---------- */
  const sections = $$("main section[id]");
  const navLinks = $$(".nav__links a");
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(a => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- reveals escalonados ---------- */
  const reveals = $$(".reveal");
  reveals.forEach(el => {
    const parent = el.parentElement;
    const sibs = Array.from(parent.children).filter(c => c.classList.contains("reveal"));
    const idx = sibs.indexOf(el);
    if (idx > 0) el.style.setProperty("--rd", Math.min(idx * 0.1, 0.5) + "s");
  });
  if ("IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(el => io.observe(el));
  } else {
    reveals.forEach(el => el.classList.add("is-visible"));
  }

  /* ---------- contadores ---------- */
  const counters = $$("[data-count]");
  function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const prefix = el.dataset.prefix || "";
    if (reduced) { el.textContent = prefix + target; return; }
    const dur = 1600; const start = performance.now();
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(c => cio.observe(c));
  } else counters.forEach(animateCount);

  /* ---------- marquees de stickers ---------- */
  const variants = ["laranja", "verde", "mostarda", "rosa", "vermelho"];
  const rots = [-8, 5, -3, 7, -6, 4, -9, 6];
  function fillMarquee(track, offset) {
    let html = "";
    for (let rep = 0; rep < 2; rep++) {
      for (let i = 0; i < 10; i++) {
        const v = variants[(i + offset) % variants.length];
        const r = rots[(i + offset) % rots.length];
        html += '<span class="stk stk--' + v + '" style="--r:' + r + 'deg"><svg class="brand-svg" viewBox="0 0 1817 209" aria-hidden="true" focusable="false"><use href="#lgSambarteiro"/></svg></span>';
      }
    }
    track.innerHTML = html;
  }
  fillMarquee($("#mqA"), 0);
  fillMarquee($("#mqB"), 2);

  /* ---------- contagem regressiva ---------- */
  const cd = $("#countdown");
  if (cd) {
    const target = new Date(cd.dataset.target).getTime();
    const els = { d: $("#cdD"), h: $("#cdH"), m: $("#cdM"), s: $("#cdS") };
    const pad = (n, l = 2) => String(n).padStart(l, "0");
    function setVal(el, v) {
      if (el.textContent !== v) {
        el.textContent = v;
        if (!reduced) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
      }
    }
    function updateCd() {
      const diff = target - Date.now();
      if (diff <= 0) {
        Object.values(els).forEach(el => el.textContent = "00");
        $("#cdDone").hidden = false;
        return false;
      }
      const s = Math.floor(diff / 1000);
      setVal(els.d, pad(Math.floor(s / 86400), 3));
      setVal(els.h, pad(Math.floor(s / 3600) % 24));
      setVal(els.m, pad(Math.floor(s / 60) % 60));
      setVal(els.s, pad(s % 60));
      return true;
    }
    if (updateCd()) {
      const t = setInterval(() => { if (!updateCd()) clearInterval(t); }, 1000);
    }
  }

  /* ---------- acervo ---------- */
  const data = window.ACERVO || [];
  const grid = $("#acervoGrid");
  const countEl = $("#acervoCount");
  const emptyEl = $("#acervoEmpty");
  const search = $("#acervoSearch");
  const filterBtns = $$("#acervoFilters .filter");
  const catLabels = { estudiosas: "UFBA & Estudiosas(os)", ufba: "UFBA & Estudiosas(os)", samba: "Samba & Música", artes: "Artes, Moda & Cena", literatura: "Literatura & Mídia", matriarcas: "Matriarcas & Resistência", lgbt: "Cena LGBT+ & Comércio" };
  const PAGE = 24;
  let currentFilter = "todos";
  let currentQuery = "";
  let shown = PAGE;
  let visibleIds = data.map(d => d.id);
  const moreWrap = $("#acervoMoreWrap");
  const moreBtn = $("#acervoMore");

  const norm = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  function initials(name) {
    const parts = name.replace(/^(Dona|Mãe|Tia|Makota|Mestra|Mestre)\s+/i, "").split(/\s+/).filter(Boolean);
    return ((parts[0] || "")[0] || "") + ((parts[1] || "")[0] || "");
  }
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catsOf = item => item.cats.map(c => c === "estudiosas" ? "ufba" : c);

  function catLabel(item) { return catLabels[item.cats[0]] || ""; }

  function renderCards() {
    grid.innerHTML = data.map((item, i) => {
      const searchBlob = norm([item.nome, item.curto, item.lugar, item.areas, item.bio.join(" "), item.obras.join(" "), item.impacto, item.cats.map(c => catLabels[c]).join(" "), item.mulher ? "mulheres da bahia mulher" : ""].join(" "));
      return '<button class="card" type="button" data-id="' + item.id + '" data-cats="' + catsOf(item).join(" ") + '" data-mulher="' + (item.mulher ? "1" : "0") + '" data-search="' + esc(searchBlob) + '" aria-haspopup="dialog">' +
        '<span class="card__top"><span class="card__num">' + String(i + 1).padStart(2, "0") + '</span><span class="tag tag--mostarda card__cat">' + esc(catLabel(item)) + '</span></span>' +
        '<span class="card__initials" aria-hidden="true">' + esc(initials(item.nome).toUpperCase()) + '</span>' +
        '<span class="card__body"><span class="card__name">' + esc(item.nome) + '</span><span class="card__role" style="display:block">' + esc(item.curto) + '</span>' +
        '<span class="card__more">Conhecer a história <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>' +
        '</button>';
    }).join("");
  }
  renderCards();
  const cards = $$(".card", grid);

  function inFilter(card, f) {
    if (f === "todos") return true;
    if (f === "mulheres") return card.dataset.mulher === "1";
    return card.dataset.cats.split(" ").includes(f);
  }
  function matches(card) {
    let ok = inFilter(card, currentFilter);
    if (ok && currentQuery) ok = card.dataset.search.includes(norm(currentQuery));
    return ok;
  }
  function updateFilterCounts() {
    filterBtns.forEach(b => {
      const n = cards.filter(c => inFilter(c, b.dataset.filter)).length;
      const el = $(".filter__n", b);
      if (el) el.textContent = "(" + n + ")";
    });
  }
  updateFilterCounts();

  function applyFilters(animate) {
    let n = 0; visibleIds = [];
    const matched = [];
    cards.forEach(card => {
      const ok = matches(card);
      card.classList.toggle("is-hidden", !ok);
      card.classList.remove("is-entering");
      if (ok) matched.push(card);
    });
    matched.forEach((card, i) => {
      const paged = i >= shown;
      card.classList.toggle("is-paged", paged);
      if (!paged) {
        card.style.setProperty("--delay", (Math.min(i % PAGE, 12) * 0.04) + "s");
        if (animate && !reduced) { void card.offsetWidth; card.classList.add("is-entering"); }
        visibleIds.push(card.dataset.id);
      }
      n++;
    });
    const shownN = Math.min(shown, n);
    let txt = n === 1 ? "1 personalidade encontrada" : n + " personalidades encontradas";
    if (!currentQuery && currentFilter === "todos") txt = n + " personalidades no acervo";
    if (n > shownN) txt += ", mostrando " + shownN;
    countEl.textContent = txt;
    emptyEl.hidden = n !== 0;
    if (moreWrap) {
      moreWrap.hidden = n <= shownN;
      $("#acervoMoreInfo").textContent = "Mostrando " + shownN + " de " + n;
      const rest = n - shownN;
      $("#acervoMoreLabel").textContent = rest > PAGE ? "Carregar mais " + PAGE : "Ver mais " + rest;
    }
  }
  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    shown = PAGE;
    filterBtns.forEach(b => { const on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
    if (!reduced) {
      grid.classList.add("is-switching");
      setTimeout(() => { grid.classList.remove("is-switching"); applyFilters(true); }, 220);
    } else applyFilters(false);
  }));
  let searchTimer = null;
  search.addEventListener("input", () => {
    currentQuery = search.value.trim(); shown = PAGE;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => applyFilters(true), 80);
  });
  if (moreBtn) moreBtn.addEventListener("click", () => {
    const before = shown;
    shown += PAGE;
    applyFilters(false);
    const newly = cards.filter(c => !c.classList.contains("is-hidden") && !c.classList.contains("is-paged"));
    newly.slice(before).forEach((card, i) => {
      card.style.setProperty("--delay", (i * 0.04) + "s");
      if (!reduced) { void card.offsetWidth; card.classList.add("is-entering"); }
    });
    if (newly[before]) newly[before].focus({ preventScroll: true });
  });
  applyFilters(true);

  /* abre ficha a partir do mural */
  window.abrirFichaAcervo = function (id) {
    const item = data.find(d => d.id === id);
    if (!item) return false;
    currentFilter = "todos"; currentQuery = ""; search.value = "";
    filterBtns.forEach(b => { const on = b.dataset.filter === "todos"; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
    const idx = data.indexOf(item);
    if (idx >= shown) shown = Math.ceil((idx + 1) / PAGE) * PAGE;
    applyFilters(false);
    const card = cards.find(c => c.dataset.id === id);
    openModal(id, card);
    return true;
  };

  /* tilt 3D suave */
  if (!reduced && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    cards.forEach(card => {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "rotateY(" + (x * 10).toFixed(2) + "deg) rotateX(" + (-y * 10).toFixed(2) + "deg) translateY(-6px)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }

  /* ---------- modal do acervo ---------- */
  const modal = $("#acervoModal");
  const panel = $(".modal__panel", modal);
  let lastFocus = null;
  let modalId = null;
  const tones = ["", "tone-vermelho", "tone-mostarda", "tone-preto"];

  function fillModal(item) {
    const idx = data.indexOf(item);
    $("#modalInitials").textContent = initials(item.nome).toUpperCase();
    $("#modalCat").textContent = item.cats.map(c => catLabels[c]).join(" • ") + (item.mulher ? " • Mulheres da Bahia" : "");
    $("#modalName").textContent = item.nome;
    $("#modalRole").textContent = item.curto;
    $("#modalPlace").textContent = item.lugar;
    $("#modalAreas").textContent = item.areas;
    $("#modalBio").innerHTML = item.bio.map(p => "<p>" + esc(p) + "</p>").join("");
    $("#modalWorks").innerHTML = item.obras.map(o => "<li>" + esc(o) + "</li>").join("");
    $("#modalImpact").textContent = item.impacto;
    $("#modalStudy").textContent = item.estudo;
    const hero = $("#modalHero");
    hero.classList.remove("tone-vermelho", "tone-mostarda", "tone-preto");
    const tone = tones[idx % 4];
    if (tone) hero.classList.add(tone);
    const seal = $(".modal__seal", hero);
    seal.classList.toggle("seal--rosa", tone === "tone-mostarda");
    seal.classList.toggle("seal--mostarda", tone !== "tone-mostarda");
    modalId = item.id;
    panel.scrollTop = 0;
  }
  function openModal(id, trigger) {
    const item = data.find(d => d.id === id);
    if (!item) return;
    lastFocus = trigger || document.activeElement;
    fillModal(item);
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    requestAnimationFrame(() => modal.classList.add("is-open"));
    setTimeout(() => panel.focus({ preventScroll: true }), 60);
  }
  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    setTimeout(() => { modal.hidden = true; }, 600);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  function stepModal(dir) {
    const list = visibleIds.length ? visibleIds : data.map(d => d.id);
    let i = list.indexOf(modalId);
    i = (i + dir + list.length) % list.length;
    const item = data.find(d => d.id === list[i]);
    if (!reduced) { panel.animate([{ opacity: .4, transform: "translateX(" + (dir * 20) + "px)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "ease-out" }); }
    fillModal(item);
  }
  grid.addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (card) openModal(card.dataset.id, card);
  });
  $$("[data-close]", modal).forEach(el => el.addEventListener("click", closeModal));
  $("#modalPrev").addEventListener("click", () => stepModal(-1));
  $("#modalNext").addEventListener("click", () => stepModal(1));

  /* ---------- galeria + lightbox ---------- */
  const gal = window.GALERIA || [];
  const gallery = $("#gallery");
  gallery.innerHTML = gal.map((g, i) =>
    '<button class="gitem" type="button" data-cat="' + g.cat + '" data-index="' + i + '" aria-label="Ampliar foto: ' + esc(g.cap) + '">' +
    '<picture><source srcset="assets/' + g.src + '.webp" type="image/webp"><img src="assets/' + g.src + '.jpg" alt="' + esc(g.alt) + '" loading="lazy" width="' + g.w + '" height="' + g.h + '"></picture>' +
    '<figcaption><span class="tag tag--vermelho">' + esc(g.cap) + '</span></figcaption></button>'
  ).join("");
  const gitems = $$(".gitem", gallery);
  const gfilters = $$("#galeriaFilters .filter");
  gfilters.forEach(btn => btn.addEventListener("click", () => {
    const f = btn.dataset.gfilter;
    gfilters.forEach(b => { const on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
    gitems.forEach((it, i) => {
      const ok = f === "todas" || it.dataset.cat === f;
      it.classList.toggle("is-hidden", !ok);
      if (ok && !reduced) { it.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: i * 30, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }); }
    });
  }));

  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  let lbList = [];
  let lbPos = 0;
  let lbTrigger = null;
  function visibleGallery() { return gitems.filter(it => !it.classList.contains("is-hidden")).map(it => parseInt(it.dataset.index, 10)); }
  function showLb(pos, animate) {
    lbPos = (pos + lbList.length) % lbList.length;
    const g = gal[lbList[lbPos]];
    const apply = () => {
      lbImg.src = "assets/" + g.src + ".jpg";
      lbImg.alt = g.alt;
      $("#lbCaption").textContent = g.cap;
      $("#lbCounter").textContent = (lbPos + 1) + " / " + lbList.length;
      lbImg.classList.remove("swap");
    };
    if (animate && !reduced) { lbImg.classList.add("swap"); setTimeout(apply, 180); } else apply();
  }
  function openLb(index, trigger) {
    lbList = visibleGallery();
    lbTrigger = trigger;
    lb.hidden = false;
    lb.setAttribute("aria-hidden", "false");
    document.body.classList.add("locked");
    showLb(lbList.indexOf(index), false);
    requestAnimationFrame(() => lb.classList.add("is-open"));
    $("#lbClose").focus({ preventScroll: true });
  }
  function closeLb() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.classList.remove("locked");
    setTimeout(() => { lb.hidden = true; }, 350);
    if (lbTrigger) lbTrigger.focus({ preventScroll: true });
  }
  gallery.addEventListener("click", e => {
    const it = e.target.closest(".gitem");
    if (it) openLb(parseInt(it.dataset.index, 10), it);
  });
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => showLb(lbPos - 1, true));
  $("#lbNext").addEventListener("click", () => showLb(lbPos + 1, true));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lightbox__figure")) closeLb(); });
  let touchX = null;
  lb.addEventListener("touchstart", e => { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showLb(lbPos + (dx < 0 ? 1 : -1), true);
    touchX = null;
  }, { passive: true });

  /* ---------- teclado global ---------- */
  document.addEventListener("keydown", e => {
    if (!lb.hidden) {
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") showLb(lbPos - 1, true);
      if (e.key === "ArrowRight") showLb(lbPos + 1, true);
      return;
    }
    if (!modal.hidden) {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") stepModal(-1);
      if (e.key === "ArrowRight") stepModal(1);
      if (e.key === "Tab") {
        const f = $$("button, a[href], input", panel).filter(el => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
      return;
    }
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") setMenu(false);
  });

  /* ---------- cursor suave em botões (microinteração magnética) ---------- */
  if (!reduced && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    $$(".btn").forEach(btn => {
      btn.addEventListener("pointermove", e => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.12;
        const y = (e.clientY - r.top - r.height / 2) * 0.2;
        btn.style.translate = x.toFixed(1) + "px " + y.toFixed(1) + "px";
      });
      btn.addEventListener("pointerleave", () => { btn.style.translate = ""; });
    });
  }

  /* ---------- mural de mulheres negras da Bahia ---------- */
  (function mural() {
    const colA = $("#muralA"), colB = $("#muralB"), stage = $("#muralStage");
    if (!colA || !colB) return;
    const nomes = [
      ["Maria Felipa", "maria-felipa"], ["Luiza Mahin", "luiza-mahin"], ["Tia Ciata", "tia-ciata"],
      ["Mãe Aninha", "mae-aninha"], ["Mãe Menininha do Gantois", "mae-menininha"], ["Mãe Senhora", "mae-senhora"],
      ["Mãe Stella de Oxóssi", "mae-stella"], ["Makota Valdina", "makota-valdina"], ["Zeferina", "zeferina"],
      ["Dona Edith do Prato", "dona-edith"], ["Dona Dalva Damiana de Freitas", "dona-dalva"], ["Dona Nicinha do Samba", "dona-nicinha"],
      ["Mãe Hilda Jitolu", "mae-hilda"], ["Mãe Olga do Alaketu", "mae-olga"], ["Mãe Mirinha do Portão", "mae-mirinha"],
      ["Luiza Bairros", "luiza-bairros"], ["Vilma Reis", "vilma-reis"], ["Carla Akotirene", "carla-akotirene"],
      ["Bárbara Carine", "barbara-carine"], ["Lívia Natália", "livia-natalia"], ["Vanda Machado", "vanda-machado"],
      ["Goya Lopes", "goya-lopes"], ["Margareth Menezes", "margareth-menezes"], ["Mariene de Castro", "mariene-de-castro"],
      ["Luedji Luna", "luedji-luna"], ["Larissa Luz", "larissa-luz"], ["Josyara", "josyara"], ["Majur", "majur"],
      ["Xênia França", "xenia-franca"], ["Virgínia Rodrigues", "virginia-rodrigues"], ["Nega Duda", "nega-duda"],
      ["Pri do Bar da Pri", "pri-bar-da-pri"], ["Tonha Preta", "tonha-preta"], ["Alaíde do Feijão", "alaide-do-feijao"],
      ["Dadá", "dada"], ["Cira do Acarajé", "cira-do-acaraje"], ["Rita Batista", "rita-batista"], ["Tia Má", "tia-ma"],
      ["Mel Adún", "mel-adun"], ["Nádia Taquary", "nadia-taquary"], ["Valdecir Nascimento", "valdecir-nascimento"],
      ["Mestra Janja", "mestra-janja"], ["Florentina Souza", "florentina-souza"]
    ];
    const ids = new Set(data.map(d => d.id));
    const styles = ["", "mural__name--mostarda", "mural__name--sans mural__name--rosa", "mural__name--outline", "mural__name--sans", "mural__name--rosa"];
    const ops = [0.95, 0.7, 0.85, 0.6, 0.9, 0.75];
    function item(n, i) {
      const [nome, id] = n;
      const cls = "mural__name " + styles[i % styles.length];
      const st = ' style="--o:' + ops[i % ops.length] + '"';
      if (ids.has(id)) return '<button type="button" class="' + cls + '"' + st + ' data-ficha="' + id + '">' + esc(nome) + "</button>";
      return '<span class="' + cls + '"' + st + ">" + esc(nome) + "</span>";
    }
    const half = Math.ceil(nomes.length / 2);
    const listA = nomes.slice(0, half), listB = nomes.slice(half);
    function fill(col, list, off) {
      const group = '<div class="mural__group">' + list.map((n, i) => item(n, i + off)).join("") + "</div>";
      col.innerHTML = reduced ? group : group + group.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ').replace('class="mural__group"', 'class="mural__group" aria-hidden="true"');
    }
    fill(colA, listA, 0);
    fill(colB, listB, 3);
    stage.addEventListener("click", e => {
      const btn = e.target.closest("[data-ficha]");
      if (btn && window.abrirFichaAcervo) window.abrirFichaAcervo(btn.dataset.ficha);
    });
    if (reduced) { stage.style.overflowY = "auto"; return; }

    const cols = [
      { el: colA, dir: -1, y: 0, speed: 26 },
      { el: colB, dir: 1, y: 0, speed: 22 }
    ];
    let paused = false, visible = true, last = performance.now();
    stage.addEventListener("pointerenter", () => { paused = true; });
    stage.addEventListener("pointerleave", () => { paused = false; });
    stage.addEventListener("focusin", () => { paused = true; });
    stage.addEventListener("focusout", () => { paused = false; });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(en => { visible = en[0].isIntersecting; }, { rootMargin: "100px" }).observe(stage);
    }
    cols[1].y = -1; // marcado para iniciar do fim
    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      if (visible && !paused) {
        cols.forEach(c => {
          const g = c.el.querySelector(".mural__group");
          const h = g ? g.offsetHeight : 0;
          if (!h) return;
          if (c.y === -1) c.y = -h;
          c.y += c.dir * c.speed * dt;
          if (c.dir < 0 && c.y <= -h) c.y += h;
          if (c.dir > 0 && c.y >= 0) c.y -= h;
          c.el.style.transform = "translate3d(0," + c.y.toFixed(2) + "px,0)";
        });
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ---------- marquees reativos à rolagem ---------- */
  (function marqueeScroll() {
    if (reduced) return;
    const tracks = [$("#mqA"), $("#mqB")].filter(Boolean);
    if (!tracks.length) return;
    let lastY = window.scrollY, boost = 0;
    window.addEventListener("scroll", () => {
      const dy = window.scrollY - lastY; lastY = window.scrollY;
      boost = Math.min(boost + Math.abs(dy) * 0.012, 3.2);
    }, { passive: true });
    function tick() {
      boost *= 0.94;
      tracks.forEach(t => t.getAnimations().forEach(a => { a.playbackRate = 1 + boost; }));
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------- pandeiro reagindo à rolagem ---------- */
  (function pandeiroScroll() {
    if (reduced) return;
    const bodies = $$(".pandeiro__body");
    if (!bodies.length) return;
    let lastY = window.scrollY, vel = 0, ang = 0;
    window.addEventListener("scroll", () => {
      const dy = window.scrollY - lastY; lastY = window.scrollY;
      vel += dy * 0.02;
    }, { passive: true });
    function tick() {
      vel *= 0.9;
      ang += vel * 0.08;
      const wobble = Math.max(-14, Math.min(14, ang)) + Math.sin(performance.now() / 520) * 3;
      bodies.forEach(b => { b.style.transformBox = "fill-box"; b.style.transformOrigin = "center"; b.style.transform = "rotate(" + wobble.toFixed(2) + "deg)"; });
      ang *= 0.92;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* ---------- tilt suave nas fotos da galeria ---------- */
  if (!reduced && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    $$(".gitem").forEach(g => {
      g.addEventListener("pointermove", e => {
        const r = g.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        g.style.transform = "perspective(800px) rotateY(" + (x * 6).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg)";
      });
      g.addEventListener("pointerleave", () => { g.style.transform = ""; });
    });
  }

})();
