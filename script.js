(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const nav = document.getElementById("nav");
  const navToggle = document.querySelector(".nav-toggle");

  /* ===== Мобильное меню ===== */
  const setMenu = (open) => {
    if (!header || !navToggle) return;
    header.classList.toggle("menu-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  };

  if (navToggle) {
    navToggle.addEventListener("click", () => {
      setMenu(!header.classList.contains("menu-open"));
    });
  }

  if (nav) {
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
  }

  document.addEventListener("click", (event) => {
    if (!header || !header.classList.contains("menu-open")) return;
    if (!header.contains(event.target)) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenu(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) setMenu(false);
  });

  /* ===== Тень у шапки при прокрутке ===== */
  if (header) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  /* ===== Год в подвале ===== */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ===== Плавное появление блоков ===== */
  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealEls.length && "IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    revealEls.forEach((el, index) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(index % 4, 3) * 60}ms`;
      observer.observe(el);
    });
  }

  /* ===== Уведомление о начале загрузки Setup.exe ===== */
  const toast = document.getElementById("download-toast");
  let toastTimer = null;

  if (toast) {
    document.querySelectorAll('a[download][href$="Setup.exe"]').forEach((link) => {
      link.addEventListener("click", () => {
        toast.hidden = false;
        requestAnimationFrame(() => toast.classList.add("is-visible"));

        window.clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
          toast.classList.remove("is-visible");
          window.setTimeout(() => {
            toast.hidden = true;
          }, 260);
        }, 5200);
      });
    });
  }
})();
