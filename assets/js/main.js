/* Du Carmo — comportamento compartilhado do site */
(function () {
  "use strict";

  /* ---------- cabeçalho: sombra ao rolar + menu mobile ---------- */
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* marca o link ativo do menu conforme a página atual */
  const currentPage = (location.pathname.split("/").pop() || "index.html");
  document.querySelectorAll(".nav a[href]").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPage || (currentPage === "" && href === "index.html")) {
      link.classList.add("is-active");
    }
  });

  /* ---------- ondas sonoras decorativas ---------- */
  document.querySelectorAll(".waveform").forEach((el) => {
    const count = parseInt(el.dataset.bars || "40", 10);
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const bar = document.createElement("span");
      bar.className = "bar";
      const height = 20 + Math.round(Math.sin(i * 0.7) * 14 + Math.random() * 26);
      bar.style.height = height + "%";
      bar.style.animationDelay = (i * 0.045).toFixed(2) + "s";
      bar.style.animationDuration = (1.3 + Math.random() * 1.1).toFixed(2) + "s";
      frag.appendChild(bar);
    }
    el.appendChild(frag);
  });

  /* ---------- revelar seções ao rolar ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- lightbox da galeria ---------- */
  const galItems = document.querySelectorAll("[data-lightbox]");
  const lightbox = document.getElementById("lightbox");
  if (galItems.length && lightbox) {
    const lbImg = lightbox.querySelector("img");
    const lbCaption = lightbox.querySelector(".lightbox-caption");
    const items = Array.from(galItems);
    let index = 0;

    function openAt(i) {
      index = (i + items.length) % items.length;
      const el = items[index];
      lbImg.src = el.getAttribute("data-full") || el.querySelector("img").src;
      lbImg.alt = el.querySelector("img").alt || "";
      lbCaption.textContent = el.getAttribute("data-caption") || "";
      lightbox.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }
    function close() {
      lightbox.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    items.forEach((el, i) => {
      el.addEventListener("click", () => openAt(i));
    });
    lightbox.querySelector(".lightbox-close").addEventListener("click", close);
    lightbox.querySelector(".lightbox-prev").addEventListener("click", () => openAt(index - 1));
    lightbox.querySelector(".lightbox-next").addEventListener("click", () => openAt(index + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") openAt(index - 1);
      if (e.key === "ArrowRight") openAt(index + 1);
    });
  }
})();
