(function () {
  const TICKET_URL = "https://www.mexcham.hk/";
  const EVENT_START = new Date("2027-02-27T12:00:00+08:00").getTime();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const closeNav = function () {
    if (!nav || !navToggle) return;
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  document.querySelectorAll("[data-ticket-link]").forEach(function (link) {
    link.setAttribute("href", TICKET_URL);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });

  const countdown = document.querySelector("[data-countdown]");
  if (countdown) {
    const daysEl = countdown.querySelector("[data-days]");
    const hoursEl = countdown.querySelector("[data-hours]");
    const minsEl = countdown.querySelector("[data-mins]");
    const tick = function () {
      const diff = Math.max(0, EVENT_START - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      daysEl.textContent = String(days);
      hoursEl.textContent = String(hours).padStart(2, "0");
      minsEl.textContent = String(mins).padStart(2, "0");
    };
    tick();
    setInterval(tick, 30000);
  }

  const strip = document.querySelector(".photo-strip");
  if (strip) {
    strip.addEventListener("click", function () {
      strip.classList.toggle("is-paused");
    });
    strip.addEventListener("keydown", function (event) {
      if (event.key === "Escape") strip.classList.add("is-paused");
      if (event.key === "Enter") strip.classList.remove("is-paused");
    });
  }

  document.querySelectorAll(".pillar-card").forEach(function (card) {
    card.setAttribute("aria-expanded", "false");
    card.addEventListener("click", function () {
      const alreadyOpen = card.classList.contains("is-open");
      document.querySelectorAll(".pillar-card").forEach(function (other) {
        const open = other === card && !alreadyOpen;
        other.classList.toggle("is-open", open);
        other.setAttribute("aria-expanded", String(open));
      });
      if (!alreadyOpen) return;
      const pillar = card.getAttribute("data-pillar");
      const programme = document.querySelector("#programme");
      if (programme) {
        programme.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        const filter = document.querySelector('.filter[data-filter="' + pillar + '"]');
        if (filter) filter.click();
      }
    });
  });

  document.querySelectorAll(".expand-card").forEach(function (card) {
    card.addEventListener("click", function () {
      const expanded = card.getAttribute("aria-expanded") === "true";
      card.setAttribute("aria-expanded", String(!expanded));
    });
  });

  const tabs = document.querySelectorAll(".tab");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (other) {
        other.setAttribute("aria-selected", String(other === tab));
      });
      document.querySelectorAll(".programme-panel").forEach(function (panel) {
        panel.hidden = panel.id !== tab.getAttribute("aria-controls");
      });
    });
  });

  const filters = document.querySelectorAll(".filter");
  filters.forEach(function (filter) {
    filter.addEventListener("click", function () {
      filters.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === filter));
      });
      const value = filter.getAttribute("data-filter");
      document.querySelectorAll(".programme-item").forEach(function (item) {
        const pillars = (item.getAttribute("data-pillars") || "").split(" ");
        item.hidden = value !== "all" && pillars.indexOf(value) === -1;
      });
    });
  });

  document.querySelectorAll(".stamp").forEach(function (stamp) {
    stamp.addEventListener("click", function () {
      document.querySelectorAll(".stamp").forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === stamp));
      });
      const panel = document.querySelector("[data-passport-panel]");
      if (panel) panel.textContent = stamp.getAttribute("data-countries");
    });
  });

  document.querySelectorAll(".zone-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".zone-btn").forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === btn));
      });
      const panel = document.querySelector("[data-zone-panel]");
      if (panel) panel.textContent = btn.getAttribute("data-zone");
    });
  });

  document.querySelectorAll(".faq-item button").forEach(function (button) {
    button.addEventListener("click", function () {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
    });
  });

  const form = document.querySelector("[data-partner-form]");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);
      const isZh = document.documentElement.lang === "zh-HK";
      const subject = isZh ? "The Latin K 2027 合作查詢" : "The Latin K 2027 partner enquiry";
      const lines = isZh
        ? [
            "The Latin K 2027 合作查詢",
            "公司或機構：" + (data.get("company") || ""),
            "聯絡人：" + (data.get("name") || ""),
            "電郵：" + (data.get("email") || ""),
            "電話：" + (data.get("phone") || ""),
            "合作類別：" + (data.get("interest") || ""),
            "攤位／加購：" + (data.get("details") || ""),
            "",
            data.get("message") || ""
          ]
        : [
            "The Latin K 2027 partner enquiry",
            "Company: " + (data.get("company") || ""),
            "Contact: " + (data.get("name") || ""),
            "Email: " + (data.get("email") || ""),
            "Phone: " + (data.get("phone") || ""),
            "Interest: " + (data.get("interest") || ""),
            "Booths / add-ons: " + (data.get("details") || ""),
            "",
            data.get("message") || ""
          ];
      const href =
        "mailto:info@mexcham.hk,connect@louderglobal.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(lines.join("\n"));
      window.location.href = href;
    });
  }

  const video = document.querySelector("video[data-hero-video]");
  const toggle = document.querySelector("[data-video-toggle]");
  if (video) {
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    if (reduceMotion) {
      video.pause();
      video.removeAttribute("autoplay");
      if (toggle) toggle.hidden = true;
    } else {
      const playAttempt = video.play();
      if (playAttempt && playAttempt.catch) playAttempt.catch(function () {});
      if (toggle) {
        toggle.addEventListener("click", function () {
          if (video.paused) {
            video.play();
            toggle.textContent = toggle.getAttribute("data-pause-label");
          } else {
            video.pause();
            toggle.textContent = toggle.getAttribute("data-play-label");
          }
        });
      }
    }
  }
})();
