(function () {
  const ageGate = document.getElementById("age-gate");
  const site = document.getElementById("site");
  const enterBtn = document.getElementById("age-enter");
  const header = document.getElementById("header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const year = document.getElementById("year");
  const form = document.getElementById("reserve-form");

  if (year) year.textContent = String(new Date().getFullYear());

  function unlockSite() {
    sessionStorage.setItem("dv-age-ok", "1");
    ageGate.classList.add("is-hidden");
    site.classList.remove("is-locked");
    site.removeAttribute("aria-hidden");
    setTimeout(function () {
      ageGate.style.display = "none";
    }, 500);
  }

  if (sessionStorage.getItem("dv-age-ok") === "1") {
    ageGate.style.display = "none";
    site.classList.remove("is-locked");
    site.removeAttribute("aria-hidden");
  }

  enterBtn?.addEventListener("click", unlockSite);

  window.addEventListener(
    "scroll",
    function () {
      header?.classList.toggle("is-scrolled", window.scrollY > 20);
    },
    { passive: true }
  );

  navToggle?.addEventListener("click", function () {
    const open = mobileNav.hasAttribute("hidden");
    if (open) mobileNav.removeAttribute("hidden");
    else mobileNav.setAttribute("hidden", "");
  });

  mobileNav?.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mobileNav.setAttribute("hidden", "");
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  form?.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get("name") || "Gast";
    const occasion = data.get("occasion") || "";
    alert(
      "Danke, " +
        name +
        "!\n\nDemo-Anfrage für „" +
        occasion +
        "“ erfasst.\nIn der Live-Version: Weiterleitung an WhatsApp / Telefon / E-Mail."
    );
    form.reset();
  });
})();
