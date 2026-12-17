/* JapaTattoo — ETAPA 21 · Movimento e interatividade
   Camada nova, só acrescenta. Não mexe na hero (#hero) nem no simulador.
   - UM loop de scroll (rAF) para: barra de progresso, menu ativo, manifesto e paralaxes leves.
   - IntersectionObserver para revelações; animações contínuas só rodam com o item na tela.
   - prefers-reduced-motion: não faz nada (o site fica como antes).
   - Se algo falhar, remove html.m21 e todo o conteúdo volta a aparecer. */
(() => {
  "use strict";
  const root = document.documentElement;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const raf = requestAnimationFrame;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lite = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2;

  root.classList.add("m21");
  if (fine) root.classList.add("m21-fine");
  if (lite) root.classList.add("m21-lite");
  const safe = fn => { try { fn(); } catch (err) { console.warn("[etapa21]", err); root.classList.remove("m21"); } };

  /* ======================================================
     1 · REVELAÇÃO GENÉRICA
     ====================================================== */
  const rvIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    rvIO.unobserve(el);
    el.classList.add("in21");
    // depois da transição devolve o elemento ao CSS original (preserva hovers próprios)
    const t = (parseFloat(el.style.getPropertyValue("--rd")) || 0) + 1.7;
    setTimeout(() => {
      el.classList.remove("r21");
      ["--rd", "--ry", "--rx", "--rs"].forEach(p => el.style.removeProperty(p));
    }, t * 1000);
  }), { threshold: .15, rootMargin: "0px 0px -6% 0px" });

  function rv(list, o = {}) {
    list.forEach((el, i) => {
      if (!el || el.dataset.r21) return;
      el.dataset.r21 = "1";
      el.classList.add("r21");
      const d = (o.base || 0) + i * (o.step == null ? .1 : o.step);
      if (d) el.style.setProperty("--rd", d.toFixed(2) + "s");
      if (o.y != null) el.style.setProperty("--ry", o.y + "px");
      if (o.x) el.style.setProperty("--rx", o.x + "px");
      if (o.s) el.style.setProperty("--rs", o.s);
      rvIO.observe(el);
    });
  }

  /* ======================================================
     2 · TÍTULOS: linha por linha, saindo de uma máscara
     ====================================================== */
  const tIO = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("ln-in");
    tIO.unobserve(e.target);
  }), { threshold: .25, rootMargin: "0px 0px -8% 0px" });

  function lines(h) {
    if (!h || h.classList.contains("has-ln")) return;
    const groups = [[]];
    [...h.childNodes].forEach(n => (n.nodeType === 1 && n.tagName === "BR") ? groups.push([]) : groups[groups.length - 1].push(n));
    const frag = document.createDocumentFragment();
    let k = 0;
    groups.forEach(g => {
      if (!g.some(n => n.textContent.trim())) return;
      const ln = document.createElement("span"), inn = document.createElement("span");
      ln.className = "ln"; inn.className = "ln__i";
      ln.style.setProperty("--i", k++);
      g.forEach(n => inn.appendChild(n));
      ln.appendChild(inn);
      frag.appendChild(ln);
    });
    while (h.firstChild) h.removeChild(h.firstChild);
    h.appendChild(frag);
    h.classList.add("has-ln");
    // desliga as entradas em bloco das etapas 04/09 neste título (a das linhas assume)
    h.removeAttribute("data-enter");
    h.style.removeProperty("--ed");
    h.classList.remove("mo-rv", "mo-head", "mo-soft");
    tIO.observe(h);
  }

  /* ======================================================
     3 · MANIFESTO: palavras acendem conforme a rolagem
     ====================================================== */
  const mCard = $(".manifesto__card");
  const words = [];
  let lit = -1;
  function splitWords() {
    const h = $(".manifesto h2");
    if (!h) return;
    [...h.childNodes].forEach(n => {
      if (n.nodeType !== 3) return;
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(tok => {
        if (!tok) return;
        if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(tok)); return; }
        const s = document.createElement("span");
        s.className = "mw"; s.textContent = tok;
        words.push(s); frag.appendChild(s);
      });
      h.replaceChild(frag, n);
    });
  }
  function setWords(p) {
    const n = Math.round(p * words.length);
    if (n === lit) return;
    lit = n;
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  }

  /* ======================================================
     4 · MOUSE: a foto desliza de leve dentro da moldura
     ====================================================== */
  function pan(host, target) {
    if (!fine || !host || !target) return;
    let lx = 0, ly = 0, tx = 0, ty = 0, cx = 0, cy = 0, run = false, moved = false;
    const loop = () => {
      if (moved) {
        const r = host.getBoundingClientRect();
        tx = clamp((lx - r.left) / r.width * 2 - 1, -1, 1);
        ty = clamp((ly - r.top) / r.height * 2 - 1, -1, 1);
        moved = false;
      }
      cx += (tx - cx) * .1; cy += (ty - cy) * .1;
      const done = Math.abs(tx - cx) < .003 && Math.abs(ty - cy) < .003;
      if (done) { cx = tx; cy = ty; }
      target.style.setProperty("--mx", cx.toFixed(3));
      target.style.setProperty("--my", cy.toFixed(3));
      if (done) run = false; else raf(loop);
    };
    const kick = () => { if (!run) { run = true; raf(loop); } };
    host.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      lx = e.clientX; ly = e.clientY; moved = true; kick();
    }, { passive: true });
    host.addEventListener("pointerleave", () => { moved = false; tx = 0; ty = 0; kick(); });
  }

  /* ======================================================
     5 · GALERIA
     ====================================================== */
  function initGallery() {
    const gal = $("#gal");
    if (!gal) return;
    const gxs = $$(".gx", gal);

    // movimento de repouso só com a peça na tela
    // (só a faixa central da tela: no máximo 1–2 peças animando por vez)
    const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("gx-live", e.isIntersecting)),
      { rootMargin: "-20% 0px -20% 0px" });
    gxs.forEach((g, i) => {
      g.style.setProperty("--dr", (17 + (i * 3.3) % 8).toFixed(1) + "s");
      g.style.setProperty("--dl", "-" + ((i * 5.7) % 14).toFixed(1) + "s");
      if (i % 2) g.classList.add("gx-b");
      live.observe(g);
      const fr = $(".gx__frame", g);
      pan(fr, fr);
    });

    // sem hover (celular/tablet): a peça no centro da tela recebe o destaque
    if (!fine) {
      const focus = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle("is-focus", e.isIntersecting)),
        { rootMargin: "-45% 0px -45% 0px" });
      gxs.forEach(g => focus.observe(g));
    }

    rv($$(".gal__intro .gal__chap", gal), { x: -24, y: 0 });
    rv($$(".gal__end > *", gal), { step: .14 });
  }

  /* ======================================================
     6 · LOOP ÚNICO DE SCROLL
     ====================================================== */
  const bar = document.createElement("div");
  bar.className = "sp"; bar.setAttribute("aria-hidden", "true"); bar.innerHTML = "<i></i>";
  document.body.appendChild(bar);
  const barI = bar.firstChild;

  const spySecs = ["sobre", "portfolio", "artista", "simulador", "protocolo", "agendar"]
    .map(id => document.getElementById(id)).filter(Boolean);
  // o botão "Orçamento" tem o href trocado pelo WhatsApp (sections.js): mapeia pela classe
  const navLinks = $$(".nav__links a").map(a => ({ a, id: a.classList.contains("nav__cta") ? "agendar" : (a.getAttribute("href") || "").slice(1) }));
  let activeId = null;

  const sobre = $("#sobre"), guide = $(".guide");
  const watch = new Map();
  const wIO = new IntersectionObserver(es => { es.forEach(e => watch.set(e.target, e.isIntersecting)); onScroll(); }, { rootMargin: "120px 0px" });
  [mCard, sobre, guide].forEach(el => { if (el) { watch.set(el, false); wIO.observe(el); } });

  let vh = innerHeight, maxY = 1, ticking = false;
  const measure = () => { vh = innerHeight; maxY = Math.max(1, root.scrollHeight - innerHeight); };

  function frame() {
    ticking = false;
    const y = scrollY;

    // leituras
    const line = vh * .45;
    let act = null;
    for (const s of spySecs) {
      const r = s.getBoundingClientRect();
      if (r.height > 0 && r.top <= line && r.bottom > line) { act = s.id; break; }
    }
    const mr = mCard && watch.get(mCard) ? mCard.getBoundingClientRect() : null;
    const sr = sobre && watch.get(sobre) ? sobre.getBoundingClientRect() : null;
    const gr = guide && watch.get(guide) ? guide.getBoundingClientRect() : null;

    // escritas
    barI.style.transform = "scaleX(" + clamp(y / maxY, 0, 1).toFixed(4) + ")";
    if (act !== activeId) {
      activeId = act;
      navLinks.forEach(({ a, id }) => {
        const on = id === act;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    }
    if (mr) setWords(clamp((vh * .9 - mr.top) / (vh * .5), 0, 1));
    if (sr) sobre.style.setProperty("--sm", clamp(((sr.top + sr.height / 2) / vh - .5) * 2, -1.5, 1.5).toFixed(3));
    if (gr) guide.style.setProperty("--gp", clamp(((gr.top + gr.height / 2) / vh - .5) * 2, -1.2, 1.2).toFixed(3));
  }
  const onScroll = () => { if (!ticking) { ticking = true; raf(frame); } };

  // enquanto a página rola, as animações contínuas ficam em pausa (retomam sozinhas ao parar)
  let scrolling = false, stT;
  const flagScroll = () => {
    if (!scrolling) { scrolling = true; root.classList.add("m21-scroll"); }
    clearTimeout(stT);
    stT = setTimeout(() => { scrolling = false; root.classList.remove("m21-scroll"); }, 160);
  };

  /* ======================================================
     7 · DIVISÓRIAS DE SEÇÃO
     ====================================================== */
  function initSeams() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in21"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -12% 0px" });
    $$(".sobre,.portfolio,.art,.sim,.protocolo,.agendar").forEach(sec => {
      if (getComputedStyle(sec).position === "static") sec.style.position = "relative";
      const s = document.createElement("i");
      s.className = "seam"; s.setAttribute("aria-hidden", "true");
      sec.insertBefore(s, sec.firstChild);
      io.observe(s);
    });
  }

  /* ======================================================
     INICIALIZAÇÃO
     ====================================================== */
  safe(() => {
    // títulos
    ["#sobre .sobre__text h2", "#portfolio .sec-head h2", "#artista .art__title", "#simulador .sim-head h2",
     "#agendar .agendar__intro h2", "#protocolo .protocolo__title"].forEach(sel => lines($(sel)));

    // manifesto
    splitWords();
    rv($$(".manifesto__label,.manifesto__sign"), { y: 14 });
    rv([mCard], { y: 40, s: .965 });
    rv($$(".manifesto__card p"), { y: 20, base: .25 });

    // demais seções
    rv($$(".protocolo__sub"), { y: 18, base: .15 });
    rv($$(".contact__city,.measure"), { y: 18 });
    rv($$(".form > *"), { y: 20, step: .08 });
  });
  safe(initGallery);
  safe(initSeams);
  safe(() => {
    pan($(".art__fig"), $(".art__arch"));
    pan($(".sobre__photo"), $(".sobre__photo"));
  });

  safe(() => {
    measure();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("scroll", flagScroll, { passive: true });
    let rt;
    const re = () => { clearTimeout(rt); rt = setTimeout(() => { measure(); onScroll(); }, 120); };
    addEventListener("resize", re);
    addEventListener("load", re);
    if ("ResizeObserver" in window) new ResizeObserver(re).observe(document.body);
    onScroll();
  });
})();
