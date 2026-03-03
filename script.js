(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.warn("SITE_CONFIG no encontrado. Revisa assets/config.js");
    return;
  }

  const text = encodeURIComponent(cfg.whatsapp.message);
  const waLink = https://wa.me/${cfg.whatsapp.number}?text=${text};

  document.querySelectorAll('a[data-wa="1"]').forEach((a) => {
    a.href = waLink;
    a.target = "_blank";
    a.rel = "noopener";
  });

  document.querySelectorAll("[data-brand='name']").forEach((el) => {
    el.textContent = cfg.brand.name;
  });
  document.querySelectorAll("[data-brand='mark']").forEach((el) => {
    el.textContent = cfg.brand.shortMark;
  });

  document.querySelectorAll("[data-location='coverage']").forEach((el) => {
    el.textContent = cfg.location.coverage;
  });

  document.title = cfg.seo.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", cfg.seo.description);

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const btn = document.getElementById("menuBtn");
  const menu = document.getElementById("mobileMenu");
  if (btn && menu) {
    btn.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      menu.setAttribute("aria-hidden", open ? "false" : "true");
    });

    menu.querySelectorAll("a[href^='#']").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        btn.setAttribute("aria-expanded", "false");
        menu.setAttribute("aria-hidden", "true");
      });
    });
  }

  document.querySelectorAll(".faq__q").forEach((q) => {
    q.addEventListener("click", () => {
      const isOpen = q.classList.toggle("is-open");
      const icon = q.querySelector(".faq__icon");
      if (icon) icon.textContent = isOpen ? "–" : "+";
    });
  });

  const form = document.getElementById("leadForm");
  const status = document.getElementById("formStatus");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      status.textContent =
        "Listo. Si quieres respuesta inmediata, usa el botón de WhatsApp.";
      form.reset();
    });
  }
})();
