(function () {
  const NAV = [
    { href: "index.html", key: "home", label: "Home" },
    { href: "chi-siamo.html", key: "chi-siamo", label: "Chi siamo" },
    { href: "servizi.html", key: "servizi", label: "Servizi" },
    { href: "lavorazioni.html", key: "lavorazioni", label: "Lavorazioni" },
    { href: "produzioni.html", key: "produzioni", label: "Produzioni" },
    { href: "certificazioni.html", key: "certificazioni", label: "Certificazioni" },
    { href: "contatti.html", key: "contatti", label: "Contatti" },
  ];

  function navLinks(active, mobile) {
    return NAV.map((item) => {
      const cls = item.key === active ? "active" : "";
      return `<a href="${item.href}" class="${cls}">${item.label}</a>`;
    }).join("");
  }

  window.initMecLayout = function (activePage) {
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    if (!header || !footer) return;

    header.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="index.html" aria-label="Mec. System home">
            <img src="assets/logo.png" alt="Mec. System — Lavorazioni meccaniche" width="220" height="58" decoding="async" />
          </a>
          <nav class="nav-desktop" aria-label="Menu principale">
            ${navLinks(activePage)}
          </nav>
          <a class="header-cta header-cta-desktop" href="tel:+390722317961">0722 317961</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-mobile">Menu</button>
        </div>
        <nav id="nav-mobile" class="nav-mobile" aria-label="Menu mobile">
          ${navLinks(activePage)}
          <a href="tel:+390722317961">Chiamaci: 0722 317961</a>
        </nav>
      </header>`;

    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <div>
            <a href="index.html" class="footer-logo" aria-label="Home">
              <img src="assets/logo.png" alt="Mec. System" width="220" height="64" decoding="async" />
            </a>
            <p>
              Mec. System s.r.l. — lavorazioni meccaniche di precisione a conto terzi:
              tornitura CNC, fresatura, montaggio e magazzino. Urbania (PU), Marche.
            </p>
          </div>
          <div class="footer-nav">
            <strong>Navigazione</strong>
            ${NAV.map((i) => `<a href="${i.href}">${i.label}</a>`).join("")}
          </div>
          <div class="footer-nav">
            <strong>Contatti</strong>
            <a href="tel:+390722317961">0722 317961</a>
            <a href="mailto:info@mecsystemsrl.it">info@mecsystemsrl.it</a>
            <span style="color:var(--text-muted);font-size:0.9rem">
              Z.I. San Giovanni, Loc. San Giorgio 41/A<br />61049 Urbania (PU)
            </span>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} Mec. System s.r.l. — P.IVA 02137210411</span>
          <span>
            <a href="https://www.mecsystemsrl.it/privacy-policy/" target="_blank" rel="noopener">Privacy</a>
            ·
            <a href="https://www.mecsystemsrl.it/cookie-policy/" target="_blank" rel="noopener">Cookie</a>
            · Società soggetta a direzione e coordinamento di M + S S.r.l.
          </span>
        </div>
      </footer>`;

    const toggle = header.querySelector(".menu-toggle");
    const mobile = header.querySelector("#nav-mobile");
    toggle?.addEventListener("click", () => {
      const open = mobile.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  };
})();