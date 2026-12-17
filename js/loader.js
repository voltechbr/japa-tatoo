/* JapaTattoo — tela de carregamento.
   A barra acompanha etapas reais: logo, página, fontes, imagem da abertura e carga completa. */
(() => {
  const root = document.documentElement;
  const loader = document.getElementById("jtLoader");
  if (!loader) return;
  root.classList.add("is-loading");

  const bar = loader.querySelector(".jt-loader__bar");
  const fill = bar.querySelector("i");
  const MIN = 1200;   // só para a logo não piscar em conexões rápidas (ms)
  const MAX = 7000;   // conexão lenta: libera o site mesmo assim
  let target = 0.08, shown = 0, last = 0, elapsed = 0;

  const reach = v => { target = Math.max(target, v); };
  const whenImage = (img, v) => img.complete ? reach(v) : img.addEventListener("load", () => reach(v), { once: true });

  whenImage(loader.querySelector(".jt-loader__logo"), 0.25);
  const poster = new Image();
  poster.src = matchMedia("(max-width:900px) and (orientation:portrait)").matches
    ? "assets/video/poster-mobile-hd.jpg" : "assets/video/poster-hd.jpg";
  whenImage(poster, 0.7);

  document.addEventListener("DOMContentLoaded", () => {
    reach(0.55);
    if (document.fonts) document.fonts.ready.then(() => reach(0.85));
  });
  addEventListener("load", () => reach(1));

  const tick = now => {
    const dt = last ? Math.min(now - last, 100) : 16;   // sem saltos se o navegador engasgar
    last = now;
    elapsed += dt;
    const goal = Math.min(elapsed > MAX ? 1 : target, elapsed / MIN);
    // aproxima do ponto atual; enquanto espera, continua avançando bem devagar
    shown = Math.min(1, shown + Math.max((goal - shown) * dt / 130, goal < 1 && shown < 0.92 ? dt / 60000 : 0));
    if (goal === 1 && shown > 0.995) shown = 1;
    fill.style.transform = "scaleX(" + shown.toFixed(4) + ")";
    bar.setAttribute("aria-valuenow", String(Math.round(shown * 100)));
    if (shown < 1) return requestAnimationFrame(tick);
    setTimeout(() => {
      loader.classList.add("is-done");
      root.classList.remove("is-loading");
      setTimeout(() => loader.remove(), 800);
    }, 180);
  };
  requestAnimationFrame(tick);
})();
