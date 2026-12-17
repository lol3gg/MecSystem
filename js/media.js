(function () {
  const IMG = "assets/images";

  window.MEC_IMAGES = {
    produzioni: [
      "IMG_9038.png",
      "IMG_9040.png",
      "IMG_9042.png",
      "IMG_9044.png",
      "IMG_9059.png",
      "IMG_9064.png",
      "IMG_9068.png",
      "IMG_9071.png",
      "IMG_9074.png",
      "IMG_9075.png",
      "IMG_9076.png",
      "IMG_9078.png",
      "IMG_9080.png",
      "IMG_9082.png",
      "IMG_9083.png",
      "IMG_9084.png",
      "IMG_9085.png",
      "IMG_9086.png",
      "IMG_9087.png",
      "IMG_9088.png",
    ].map((file) => `${IMG}/${file}`),
    certificazioni: [
      `${IMG}/13_CERTIFIED-ISO-9001.jpg`,
      `${IMG}/Marchio-ACCREDIA-Organizzazioni-certificate_150.jpg`,
      `${IMG}/QR-CODE-ISO-.png`,
    ],
    servizi: [
      `${IMG}/slide1-min-scaled.jpg`,
      `${IMG}/AQ9A5063-min.jpg`,
      `${IMG}/particolari_cnc_1920x1280.jpg`,
      `${IMG}/AQ9A5030-min.jpg`,
    ],
  };

  window.mountProductionGallery = function (rootId) {
    const root = document.getElementById(rootId);
    if (!root || !window.MEC_IMAGES) return;
    root.innerHTML = window.MEC_IMAGES.produzioni
      .map(
        (src, i) =>
          `<figure class="gallery-item"><img src="${src}" alt="Produzione meccanica Mec System ${i + 1}" loading="lazy" decoding="async" /></figure>`
      )
      .join("");
  };

  window.mountCertGallery = function (rootId) {
    const root = document.getElementById(rootId);
    if (!root) return;
    const labels = ["Certificazione ISO 9001", "Marchio ACCREDIA", "QR Code certificato ISO"];
    root.innerHTML = window.MEC_IMAGES.certificazioni
      .map(
        (src, i) =>
          `<figure class="cert-item"><img src="${src}" alt="${labels[i] || "Certificazione"}" loading="lazy" decoding="async" /><figcaption>${labels[i] || ""}</figcaption></figure>`
      )
      .join("");
  };
})();