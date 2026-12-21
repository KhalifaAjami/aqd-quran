/* ============================================================
   دعوة عقد القران — التفاعلات
   ============================================================ */

(() => {
  "use strict";

  const cfg = window.INVITE;

  if (!cfg) {
    console.error("ملف الإعدادات js/config.js غير محمّل.");
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));

  /* الأرقام العربية الغربية (0-9) في كل النصوص الظاهرة */
  const EASTERN_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

  const latinDigits = (value = "") =>
    String(value).replace(/[٠-٩۰-۹]/g, (digit) => {
      const index = EASTERN_DIGITS.indexOf(digit);
      return String(index >= 0 ? index : PERSIAN_DIGITS.indexOf(digit));
    });

  const setText = (selector, value) => {
    const element = $(selector);
    if (element) element.textContent = value ? latinDigits(value) : "";
  };

  const fullName = () => [cfg.groom, cfg.family].filter(Boolean).join(" ");
  const occasion = () => cfg.occasionShort || "عقد القران";

  /* ---------- الأيقونات ---------- */

  const ICONS = {
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z"/><circle cx="12" cy="12" r="2"/></svg>`,
    rings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M12 4l2 3h-4z"/></svg>`,
    music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="5" width="3" height="14" rx="1"/><rect x="14" y="5" width="3" height="14" rx="1"/></svg>`
  };

  const icon = (name) => ICONS[name] || ICONS.star;

  /* ---------- اسم الضيف من الرابط ---------- */

  function getGuestName() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("guest") || params.get("g") || "";
    return raw.replace(/[<>]/g, "").trim().slice(0, 60);
  }

  let guestName = "";

  /* ---------- النصوص الأساسية ---------- */

  function renderIdentity() {
    const name = fullName();

    document.title = `${name} — ${occasion()}`;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        latinDigits(`دعوة ${occasion()} — ${name} — ${cfg.dateText} — ${cfg.city}`)
      );
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", `${occasion()} — ${name}`);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute(
        "content",
        latinDigits([cfg.occasionLine, cfg.dateText, cfg.city].filter(Boolean).join(" — "))
      );
    }

    setText("#introName", cfg.groom);
    setText("#introOccasion", occasion());
    setText("#introDate", cfg.dateText);
    setText("#sealMonogram", cfg.monogram || cfg.groom.charAt(0));

    setText("#heroName", cfg.groom);
    setText("#heroHost", cfg.hostLine);
    setText("#heroOccasion", cfg.occasionLine);

    [["#introFamily", cfg.family], ["#heroFamily", cfg.family]].forEach(([selector, value]) => {
      const element = $(selector);
      if (!element) return;
      element.textContent = value || "";
      element.hidden = !value;
    });

    const meta = [
      cfg.dateText ? `<span>${icon("calendar")}${escapeHTML(latinDigits(cfg.dateText))}</span>` : "",
      cfg.hijriText ? `<span>${icon("star")}${escapeHTML(latinDigits(cfg.hijriText))}</span>` : "",
      cfg.city ? `<span>${icon("pin")}${escapeHTML(latinDigits(cfg.city))}</span>` : ""
    ].filter(Boolean);

    const heroMeta = $("#heroMeta");
    if (heroMeta) heroMeta.innerHTML = meta.join("");

    setText("#footerMonogram", cfg.monogram || cfg.groom.charAt(0));
    setText("#footerNames", name);
    setText("#footerDate", cfg.dateText);
    setText("#year", latinDigits(new Date().getFullYear()));

    if (guestName) {
      const welcome = $("#guestWelcome");
      if (welcome) {
        welcome.textContent = `أهلاً بك يا ${guestName}`;
        welcome.hidden = false;
      }
    }
  }

  /* ---------- العد التنازلي ---------- */

  function initCountdown() {
    const root = $("#countdown");
    const done = $("#countdownDone");
    if (!root) return;

    const targetDate = cfg.dateISO || (Array.isArray(cfg.events) && cfg.events[0]?.dateISO);
    const target = targetDate ? new Date(targetDate).getTime() : NaN;

    if (Number.isNaN(target)) {
      root.hidden = true;
      return;
    }

    const numbers = {
      days: $('[data-count="days"]', root),
      hours: $('[data-count="hours"]', root),
      minutes: $('[data-count="minutes"]', root),
      seconds: $('[data-count="seconds"]', root)
    };

    let timer;

    const tick = () => {
      const difference = target - Date.now();

      if (difference <= 0) {
        root.hidden = true;
        if (done) done.hidden = false;
        window.clearInterval(timer);
        return;
      }

      const days = Math.floor(difference / 86400000);
      const hours = Math.floor((difference % 86400000) / 3600000);
      const minutes = Math.floor((difference % 3600000) / 60000);
      const seconds = Math.floor((difference % 60000) / 1000);

      numbers.days.textContent = latinDigits(String(days).padStart(2, "0"));
      numbers.hours.textContent = latinDigits(String(hours).padStart(2, "0"));
      numbers.minutes.textContent = latinDigits(String(minutes).padStart(2, "0"));
      numbers.seconds.textContent = latinDigits(String(seconds).padStart(2, "0"));
    };

    timer = window.setInterval(tick, 1000);
    tick();
  }

  /* ---------- تفاصيل المناسبة ---------- */

  function mapURL(event) {
    if (event.mapsUrl) return event.mapsUrl;
    const query = event.mapsQuery || [event.venue, event.address, cfg.city].filter(Boolean).join(" ");
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function renderEvents() {
    const grid = $("#eventsGrid");
    if (!grid) return;

    const events = Array.isArray(cfg.events) ? cfg.events : [];

    if (!events.length) {
      const section = $("#events");
      if (section) section.hidden = true;
      return;
    }

    grid.innerHTML = events.map((event, index) => {
      const accent = event.accent || "gold";
      const display = (value = "") => escapeHTML(latinDigits(value));
      const metaRows = [
        event.dateText
          ? `<li>${icon("calendar")}<span>${display(event.dateText)}</span></li>`
          : "",
        event.timeText
          ? `<li>${icon("clock")}<span>${display(event.timeText)}</span></li>`
          : "",
        event.venue || event.address
          ? `<li>${icon("pin")}<span>${display(event.venue)}${event.address ? `<br><small>${display(event.address)}</small>` : ""}</span></li>`
          : ""
      ].filter(Boolean).join("");

      return `
        <article class="event-card event-card--${escapeHTML(accent)} reveal">
          ${event.kicker ? `<span class="event-card__badge">${display(event.kicker)}</span>` : ""}
          <div class="event-card__icon">${icon(event.icon || "star")}</div>
          <h3>${display(event.title || occasion())}</h3>
          ${event.subtitle ? `<p class="event-card__sub">${display(event.subtitle)}</p>` : ""}
          <div class="divider divider--small" aria-hidden="true"></div>
          <ul class="event-card__meta">${metaRows}</ul>
          ${event.note ? `<p class="event-card__note">${display(event.note)}</p>` : ""}
          <div class="event-card__actions">
            <a class="btn" href="${mapURL(event)}" target="_blank" rel="noopener">${icon("pin")} الموقع</a>
            <button class="btn" type="button" data-ics="${escapeHTML(event.id || index)}">${icon("calendar")} أضف للتقويم</button>
          </div>
        </article>
      `;
    }).join("");

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-ics]");
      if (!button) return;
      const selected = events.find((item, index) => (item.id || String(index)) === button.dataset.ics);
      if (selected) downloadICS(selected);
    });
  }

  function renderNotes() {
    const list = $("#notes");
    if (!list) return;

    if (!Array.isArray(cfg.notes) || cfg.notes.length === 0) {
      list.hidden = true;
      return;
    }

    list.innerHTML = cfg.notes.map((note) => `<li>${escapeHTML(latinDigits(note))}</li>`).join("");
  }

  /* ---------- ملف التقويم ---------- */

  function pad(number) {
    return String(number).padStart(2, "0");
  }

  function icsDate(date) {
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;
  }

  function escapeICS(value = "") {
    return String(value)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  function downloadICS(event) {
    const start = new Date(event.dateISO);
    if (Number.isNaN(start.getTime())) {
      toast("تاريخ المناسبة غير صالح");
      return;
    }

    const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
    const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const name = fullName();

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Aqd Quran Invitation//AR",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${event.id || "aqd-quran"}-${start.getTime()}@aqd-quran-invitation`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${icsDate(start)}`,
      `DTEND:${icsDate(end)}`,
      `SUMMARY:${escapeICS(`${event.title || occasion()} — ${name}`)}`,
      `LOCATION:${escapeICS([event.venue, event.address].filter(Boolean).join("، "))}`,
      `DESCRIPTION:${escapeICS([event.subtitle, event.note].filter(Boolean).join(" — "))}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ];

    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${event.id || "aqd-quran"}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast("تم تجهيز ملف التقويم");
  }

  /* ---------- المعرض ---------- */

  function renderGallery() {
    const section = $("#gallerySection");
    const grid = $("#galleryGrid");
    if (!section || !grid) return;
    if (!Array.isArray(cfg.gallery) || cfg.gallery.length === 0) return;

    section.hidden = false;
    grid.innerHTML = cfg.gallery.map((source, index) => {
      const number = latinDigits(index + 1);
      return `
      <button class="gallery__item" type="button" data-src="${escapeHTML(source)}" aria-label="عرض الصورة ${number}">
        <img src="${escapeHTML(source)}" alt="صورة ${number} من ألبوم المناسبة" loading="lazy" decoding="async">
      </button>
    `;
    }).join("");

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-src]");
      if (button) openLightbox(button.dataset.src, button);
    });
  }

  let lastFocused = null;

  function openLightbox(source, trigger) {
    const box = $("#lightbox");
    const image = $("#lightboxImg");
    if (!box || !image) return;
    lastFocused = trigger || null;
    image.src = source;
    box.hidden = false;
    document.body.classList.add("lightbox-open");
    $("#lightboxClose")?.focus();
  }

  function closeLightbox() {
    const box = $("#lightbox");
    const image = $("#lightboxImg");
    if (!box || !image) return;
    box.hidden = true;
    image.src = "";
    document.body.classList.remove("lightbox-open");
    if (lastFocused) lastFocused.focus();
  }

  function initLightbox() {
    const box = $("#lightbox");
    if (!box) return;

    box.addEventListener("click", (event) => {
      if (event.target === box || event.target.closest("#lightboxClose")) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !box.hidden) closeLightbox();
    });
  }

  /* ---------- شاشة الافتتاح ---------- */

  function initIntro() {
    const intro = $("#intro");
    const button = $("#openBtn");
    if (!intro || !button) return;

    const background = $$("main, #shareBtn, #musicBtn");

    window.scrollTo(0, 0);
    document.body.classList.add("intro-active");
    background.forEach((element) => {
      element.inert = true;
    });
    button.focus({ preventScroll: true });

    const open = () => {
      if (intro.classList.contains("is-open")) return;

      intro.classList.add("is-open");
      document.body.classList.remove("intro-active");
      background.forEach((element) => {
        element.inert = false;
      });
      startMusic();

      window.setTimeout(() => {
        intro.hidden = true;
        const main = $("#main");
        if (main) {
          main.setAttribute("tabindex", "-1");
          main.focus({ preventScroll: true });
        }
      }, reduceMotion ? 80 : 1500);
    };

    button.addEventListener("click", open);
  }

  /* ---------- الموسيقى ---------- */

  const audio = $("#audio");

  function initMusic() {
    if (!cfg.music || !audio) return;

    const button = $("#musicBtn");
    if (!button) return;

    audio.src = cfg.music;
    audio.volume = 0.5;
    button.hidden = false;

    const sync = () => {
      const playing = !audio.paused;
      button.classList.toggle("is-playing", playing);
      button.setAttribute("aria-label", playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى");
      button.innerHTML = icon(playing ? "pause" : "music");
    };

    button.addEventListener("click", async () => {
      if (audio.paused) {
        try {
          await audio.play();
        } catch {
          toast("تعذّر تشغيل الموسيقى");
        }
      } else {
        audio.pause();
      }
      sync();
    });

    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    sync();
  }

  function startMusic() {
    if (!cfg.music || !audio) return;

    audio.volume = 0.5;
    audio.play().then(() => {
      const button = $("#musicBtn");
      if (button) {
        button.classList.add("is-playing");
        button.innerHTML = icon("pause");
        button.setAttribute("aria-label", "إيقاف الموسيقى");
      }
    }).catch(() => {
      /* بعض المتصفحات تمنع التشغيل التلقائي — يبقى الزر متاحاً */
    });
  }

  /* ---------- المشاركة ---------- */

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* جرّب الطريقة القديمة */
    }

    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const copied = document.execCommand("copy");
      area.remove();
      return copied;
    } catch {
      return false;
    }
  }

  function initShare() {
    const button = $("#shareBtn");
    if (!button) return;

    button.addEventListener("click", async () => {
      const data = {
        title: `${occasion()} — ${fullName()}`,
        text: "دعوتكم لمشاركتنا عقد القران 🤍",
        url: window.location.href.split("?")[0]
      };

      if (navigator.share) {
        try {
          await navigator.share(data);
          return;
        } catch (error) {
          if (error.name === "AbortError") return;
        }
      }

      const copied = await copyText(data.url);
      toast(copied ? "تم نسخ رابط الدعوة" : "انسخ الرابط من شريط العنوان");
    });
  }

  /* ---------- شريط التقدم ---------- */

  function initProgress() {
    const bar = $("#progress");
    if (!bar) return;

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const percent = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
      bar.style.width = `${percent}%`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* ---------- الجزيئات ---------- */

  function initParticles() {
    const wrapper = $("#particles");
    if (!wrapper || reduceMotion) return;

    const count = 18;

    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement("span");
      const size = 2 + Math.random() * 4;

      particle.className = "particle";
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.bottom = `${-10 + Math.random() * 40}%`;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.animationDelay = `-${Math.random() * 18}s`;
      particle.style.animationDuration = `${9 + Math.random() * 9}s`;

      wrapper.append(particle);
    }
  }

  /* ---------- الظهور عند التمرير ---------- */

  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

    items.forEach((item) => observer.observe(item));
  }

  /* ---------- التوست ---------- */

  let toastTimer;

  function toast(message) {
    const element = $("#toast");
    if (!element) return;

    element.textContent = message;
    element.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => element.classList.remove("is-visible"), 3200);
  }

  /* ---------- التشغيل ---------- */

  function init() {
    guestName = getGuestName();

    renderIdentity();
    renderEvents();
    renderNotes();
    renderGallery();
    initCountdown();
    initIntro();
    initMusic();
    initShare();
    initProgress();
    initLightbox();
    initParticles();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
