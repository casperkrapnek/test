(function () {
  const ladies = window.DV_LADIES || {};

  function ensureLightbox() {
    let root = document.getElementById("lightbox");
    if (root) return root;

    root = document.createElement("div");
    root.id = "lightbox";
    root.className = "lightbox";
    root.hidden = true;
    root.innerHTML =
      '<div class="lightbox-backdrop" data-close></div>' +
      '<div class="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Foto-Galerie">' +
      '<button type="button" class="lightbox-close" data-close aria-label="Schließen">×</button>' +
      '<button type="button" class="lightbox-nav prev" data-prev aria-label="Vorheriges">‹</button>' +
      '<button type="button" class="lightbox-nav next" data-next aria-label="Nächstes">›</button>' +
      '<figure class="lightbox-figure">' +
      '<img class="lightbox-img" alt="" />' +
      '<figcaption class="lightbox-cap">' +
      '<span class="lightbox-name"></span>' +
      '<span class="lightbox-label"></span>' +
      '<span class="lightbox-count"></span>' +
      "</figcaption>" +
      "</figure>" +
      '<div class="lightbox-thumbs" role="tablist"></div>' +
      '<p class="lightbox-hint">Pfeiltasten / Thumbs · Esc schließt · ab Bild 3 meist nackt / Akt (18+ Stock)</p>' +
      "</div>";
    document.body.appendChild(root);

    root.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) closeLightbox();
      if (e.target.closest("[data-prev]")) step(-1);
      if (e.target.closest("[data-next]")) step(1);
    });

    document.addEventListener("keydown", function (e) {
      if (root.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });

    return root;
  }

  let state = { items: [], index: 0, name: "" };

  function render() {
    const root = ensureLightbox();
    const item = state.items[state.index];
    if (!item) return;
    const img = root.querySelector(".lightbox-img");
    img.src = item.src;
    img.alt = state.name + " – " + (item.label || "Foto");
    root.querySelector(".lightbox-name").textContent = state.name;
    root.querySelector(".lightbox-label").textContent = item.label || "";
    root.querySelector(".lightbox-count").textContent =
      state.index + 1 + " / " + state.items.length;

    const thumbs = root.querySelector(".lightbox-thumbs");
    thumbs.innerHTML = state.items
      .map(function (g, i) {
        return (
          '<button type="button" class="lightbox-thumb' +
          (i === state.index ? " is-active" : "") +
          '" data-index="' +
          i +
          '" aria-label="' +
          (g.label || "Bild " + (i + 1)) +
          '">' +
          '<img src="' +
          g.src.replace("w=1400", "w=200") +
          '" alt="" />' +
          '<span>' +
          (g.label || "") +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    thumbs.querySelectorAll("[data-index]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.index = Number(btn.getAttribute("data-index"));
        render();
      });
    });
  }

  function openLightbox(items, index, name) {
    state = { items: items || [], index: index || 0, name: name || "" };
    const root = ensureLightbox();
    root.hidden = false;
    document.body.classList.add("lightbox-open");
    render();
  }

  function closeLightbox() {
    const root = document.getElementById("lightbox");
    if (!root) return;
    root.hidden = true;
    document.body.classList.remove("lightbox-open");
  }

  function step(delta) {
    if (!state.items.length) return;
    state.index = (state.index + delta + state.items.length) % state.items.length;
    render();
  }

  window.DVLightbox = { open: openLightbox, close: closeLightbox };

  function bindZoomTriggers(scope) {
    (scope || document).querySelectorAll("[data-gallery-lady]").forEach(function (el) {
      if (el.dataset.boundGallery) return;
      el.dataset.boundGallery = "1";
      el.addEventListener("click", function (e) {
        e.preventDefault();
        const id = el.getAttribute("data-gallery-lady");
        const start = Number(el.getAttribute("data-gallery-index") || 0);
        const lady = ladies[id];
        if (!lady) return;
        openLightbox(lady.gallery, start, lady.name);
      });
    });
  }

  window.DVBindGalleries = bindZoomTriggers;

  document.addEventListener("DOMContentLoaded", function () {
    bindZoomTriggers(document);
  });
})();
