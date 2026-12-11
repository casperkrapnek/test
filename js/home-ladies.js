(function () {
  const grid = document.getElementById("ladies-grid");
  if (!grid || !window.DV_LADIES || !window.DV_LADY_ORDER) return;

  grid.innerHTML = window.DV_LADY_ORDER.map(function (id) {
    const lady = window.DV_LADIES[id];
    if (!lady) return "";
    const until = lady.until || "heute";
    return (
      '<article class="lady-card lh-lady-card">' +
      '<button type="button" class="lady-media zoomable" data-gallery-lady="' +
      lady.id +
      '" data-gallery-index="0" aria-label="' +
      lady.name +
      ' vergrößern">' +
      '<img src="' +
      lady.cover +
      '" alt="' +
      lady.name +
      '" width="900" height="1200" loading="lazy" />' +
      '<span class="lady-status ' +
      (lady.statusClass || "") +
      '">' +
      lady.status +
      "</span>" +
      '<span class="zoom-badge">Vergrößern · Galerie</span>' +
      "</button>" +
      '<div class="lady-body">' +
      "<h3>" +
      lady.name +
      "</h3>" +
      '<p class="lady-until">bis ' +
      until +
      "</p>" +
      '<p class="lady-meta">' +
      lady.age +
      " · " +
      lady.origin +
      " · " +
      lady.height +
      "</p>" +
      '<p class="lady-desc">' +
      lady.short +
      "</p>" +
      '<ul class="lady-tags">' +
      (lady.services || [])
        .slice(0, 4)
        .map(function (s) {
          return "<li>" + s + "</li>";
        })
        .join("") +
      "</ul>" +
      '<div class="lady-actions">' +
      '<a class="btn btn-gold btn-sm" href="tel:+4369919066021">Anrufen</a>' +
      '<a class="btn btn-outline btn-sm" href="profil.html?id=' +
      lady.id +
      '">Profil</a>' +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }).join("");

  if (window.DVBindGalleries) window.DVBindGalleries(grid);
})();
