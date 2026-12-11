(function () {
  const root = document.getElementById("profile-root");
  if (!root || !window.DV_LADIES) return;

  const params = new URLSearchParams(window.location.search);
  const id = (params.get("id") || "sofia").toLowerCase();
  const lady = window.DV_LADIES[id];
  const order = window.DV_LADY_ORDER || Object.keys(window.DV_LADIES);

  if (!lady) {
    root.innerHTML =
      '<div class="section"><p>Profil nicht gefunden.</p><a class="btn btn-gold" href="index.html#ladies">Zurück zu den Ladies</a></div>';
    return;
  }

  document.title = lady.name + " · Profil · Dolce Vita";

  const idx = order.indexOf(id);
  const prev = order[(idx - 1 + order.length) % order.length];
  const next = order[(idx + 1) % order.length];

  root.innerHTML =
    '<section class="profile-hero">' +
    '<a class="profile-back" href="index.html#ladies">← Alle Ladies</a>' +
    '<div class="profile-layout">' +
    '<div class="profile-gallery-col">' +
    '<button type="button" class="profile-cover zoomable" data-gallery-lady="' +
    lady.id +
    '" data-gallery-index="0" aria-label="' +
    lady.name +
    ' vergrößern – freizügige Galerie">' +
    '<img src="' +
    lady.cover +
    '" alt="' +
    lady.name +
    ' Cover" />' +
    '<span class="zoom-badge">🔍 Vergrößern · freizügiger</span>' +
    '<span class="lady-status ' +
    (lady.statusClass || "") +
    '">' +
    lady.status +
    "</span>" +
    "</button>" +
    '<div class="profile-thumbs">' +
    lady.gallery
      .map(function (g, i) {
        return (
          '<button type="button" class="profile-thumb zoomable" data-gallery-lady="' +
          lady.id +
          '" data-gallery-index="' +
          i +
          '">' +
          '<img src="' +
          g.src.replace("w=1400", "w=400") +
          '" alt="" />' +
          "<span>" +
          g.label +
          "</span>" +
          "</button>"
        );
      })
      .join("") +
    "</div>" +
    '<p class="profile-gallery-note">Klick auf ein Bild = Vollbild. Ab Bild 2/3 werden die Motive bewusst freizügiger / nackter (Demo-Stock).</p>' +
    "</div>" +
    '<div class="profile-info">' +
    "<p class=\"eyebrow\">Lady Profil</p>" +
    "<h1>" +
    lady.name +
    "</h1>" +
    '<p class="profile-tagline">' +
    lady.tagline +
    "</p>" +
    (lady.until
      ? '<p class="lady-until" style="margin-bottom:1rem">Verfügbar bis ' + lady.until + "</p>"
      : "") +
    '<ul class="profile-stats">' +
    "<li><strong>Alter</strong>" +
    lady.age +
    "</li>" +
    "<li><strong>Herkunft</strong>" +
    lady.origin +
    "</li>" +
    "<li><strong>Größe</strong>" +
    lady.height +
    "</li>" +
    "<li><strong>Figur</strong>" +
    lady.bust +
    "</li>" +
    "<li><strong>Sprachen</strong>" +
    lady.languages +
    "</li>" +
    "</ul>" +
    "<h2>Über " +
    lady.name +
    "</h2>" +
    "<p>" +
    lady.about +
    "</p>" +
    "<h2>Leistungen</h2>" +
    '<ul class="lady-tags profile-services">' +
    lady.services
      .map(function (s) {
        return "<li>" + s + "</li>";
      })
      .join("") +
    "</ul>" +
    "<h2>Verfügbarkeit</h2>" +
    "<p>" +
    lady.availability +
    "</p>" +
    "<h2>Orientierungspreise</h2>" +
    '<ul class="price-list profile-prices">' +
    lady.prices
      .map(function (p) {
        return "<li><span>" + p.label + "</span><strong>" + p.value + "</strong></li>";
      })
      .join("") +
    "</ul>" +
    '<div class="profile-cta">' +
    '<a class="btn btn-gold" href="tel:+4369919066021">' +
    lady.name +
    " anrufen</a>" +
    '<a class="btn btn-outline" href="https://wa.me/4369919066021?text=' +
    encodeURIComponent("Hallo, ich interessiere mich für " + lady.name) +
    '" target="_blank" rel="noopener">WhatsApp</a>' +
    "</div>" +
    "</div>" +
    "</div>" +
    '<nav class="profile-pager">' +
    '<a href="profil.html?id=' +
    prev +
    '">← ' +
    window.DV_LADIES[prev].name +
    "</a>" +
    '<a href="profil.html?id=' +
    next +
    '">' +
    window.DV_LADIES[next].name +
    " →</a>" +
    "</nav>" +
    "</section>";

  if (window.DVBindGalleries) window.DVBindGalleries(root);
})();
