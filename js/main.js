document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (typeof initMecLayout === "function") initMecLayout(page);

  if (typeof mountProductionGallery === "function") {
    mountProductionGallery("production-gallery");
  }
  if (typeof mountCertGallery === "function") {
    mountCertGallery("cert-gallery");
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const form = document.querySelector(".contact-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const nome = data.get("nome") || "";
    const email = data.get("email") || "";
    const telefono = data.get("telefono") || "";
    const tipo = data.get("tipo") || "";
    const messaggio = data.get("messaggio") || "";
    const body = [
      `Nome/Azienda: ${nome}`,
      `Email: ${email}`,
      `Telefono: ${telefono}`,
      `Tipo: ${tipo}`,
      "",
      messaggio,
    ].join("\n");
    window.location.href = `mailto:info@mecsystemsrl.it?subject=${encodeURIComponent(
      "Richiesta dal sito — " + tipo
    )}&body=${encodeURIComponent(body)}`;
  });
});