/* ============================================================
   قوالب الدعوة — المحرك المشترك
   يقرأ الإعدادات من config.js ويربط كل القوالب عبر data-*
   ============================================================ */

(() => {
  "use strict";

  const cfg = window.INVITE;

  if (!cfg) {
    console.error("ملف الإعدادات templates/shared/config.js غير محمّل.");
    return;
  }

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const reduceMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;

  const EASTERN_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

  const latinDigits = (value = "") =>
    String(value).replace(/[٠-٩۰-۹]/g, (digit) => {
      const index = EASTERN_DIGITS.indexOf(digit);
      return String(index >= 0 ? index : PERSIAN_DIGITS.indexOf(digit));
    });

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));

  const fullName = () => [cfg.groom, cfg.family].filter(Boolean).join(" ");
  const occasion = () => cfg.occasionShort || "عقد القران";
  const firstEvent = Array.isArray(cfg.events) ? cfg.events[0] : null;
  const guestName = new URLSearchParams(window.location.search).get("guest");

  /* ---------- تنبيه صغير ---------- */

  let toastTimer;
  const toast = (message) => {
    let element = $(".toast");
    if (!element) {
      element = document.createElement("div");
      element.className = "toast";
      element.setAttribute("role", "status");
      element.setAttribute("aria-live", "polite");
      document.body.appendChild(element);
    }
    element.textContent = message;
    element.classList.add("is-on");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => element.classList.remove("is-on"), 2600);
  };

  /* ---------- ربط النصوص ---------- */

  function bindContent() {
    const values = {
      groom: cfg.groom,
      family: cfg.family,
      monogram: cfg.monogram,
      fullName: fullName(),
      occasion: occasion(),
      occasionShort: occasion(),
      hostLine: cfg.hostLine,
      occasionLine: cfg.occasionLine,
      dateText: cfg.dateText,
      hijriText: cfg.hijriText,
      city: cfg.city,
      dateCity: [cfg.dateText, cfg.city].filter(Boolean).join(" · "),
      year: new Date().getFullYear()
    };

    const eventValues = {
      kicker: firstEvent?.kicker,
      title: firstEvent?.title || occasion(),
      subtitle: firstEvent?.subtitle,
      dateText: firstEvent?.dateText || cfg.dateText,
      timeText: firstEvent?.timeText,
      venue: firstEvent?.venue,
      address: firstEvent?.address,
      note: firstEvent?.note
    };

    $$("[data-text]").forEach((element) => {
      const key = element.dataset.text;
      if (key in values) element.textContent = latinDigits(values[key] ?? "");
    });

    $$("[data-event]").forEach((element) => {
      const key = element.dataset.event;
      if (key in eventValues) element.textContent = latinDigits(eventValues[key] ?? "");
    });

    $$("[data-if]").forEach((element) => {
      const key = element.dataset.if;
      const value = key in values ? values[key] : eventValues[key];
      if (!String(value ?? "").trim()) element.remove();
    });

    if (guestName) {
      $$("[data-if-guest]").forEach((element) => {
        element.hidden = false;
      });
      $$("[data-guest]").forEach((element) => {
        element.textContent = `أهلاً بك يا ${guestName}`;
      });
      $$("[data-if-no-guest]").forEach((element) => element.remove());
    } else {
      $$("[data-if-guest]").forEach((element) => element.remove());
    }

    const title = `${fullName()} — ${occasion()}`;
    document.title = title;

    const setMeta = (selector, content) => {
      const meta = $(selector);
      if (meta) meta.setAttribute("content", latinDigits(content));
    };

    setMeta(
      'meta[name="description"]',
      `دعوة ${occasion()} — ${fullName()} — ${cfg.dateText} — ${cfg.city}`
    );
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="twitter:title"]', title);
    setMeta('meta[name="twitter:title"]', title);
    setMeta(
      'meta[property="og:description"]',
      [cfg.occasionLine, cfg.dateText, cfg.city].filter(Boolean).join(" — ")
    );
    setMeta(
      'meta[name="twitter:description"]',
      [cfg.occasionLine, cfg.dateText, cfg.city].filter(Boolean).join(" — ")
    );
    setMeta('meta[property="og:image:alt"]', `دعوة ${occasion()} — ${fullName()}`);

    const mapQuery =
      firstEvent?.mapsQuery ||
      [firstEvent?.venue, firstEvent?.address, cfg.city].filter(Boolean).join(" ");

    const mapHref =
      firstEvent?.mapsUrl ||
      (mapQuery ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}` : "");

    if (mapHref) {
      $$("[data-map]").forEach((link) => {
        link.href = mapHref;
      });
    }

    const notesList = $("[data-notes]");
    if (notesList) {
      if (!Array.isArray(cfg.notes) || cfg.notes.length === 0) {
        notesList.remove();
      } else {
        notesList.innerHTML = cfg.notes
          .map((note) => `<li>${escapeHTML(latinDigits(note))}</li>`)
          .join("");
      }
    }
  }

  /* ---------- العد التنازلي ---------- */

  function initCountdown() {
    const root = $("[data-countdown]");
    if (!root) return;

    const done = $("[data-countdown-done]");
    const targetDate = cfg.dateISO || firstEvent?.dateISO;
    const target = targetDate ? new Date(targetDate).getTime() : NaN;

    if (Number.isNaN(target)) {
      root.hidden = true;
      return;
    }

    const cells = {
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

      const write = (cell, number) => {
        if (cell) cell.textContent = latinDigits(String(number).padStart(2, "0"));
      };

      write(cells.days, days);
      write(cells.hours, hours);
      write(cells.minutes, minutes);
      write(cells.seconds, seconds);
    };

    timer = window.setInterval(tick, 1000);
    tick();
  }

  /* ---------- المعرض والعارض ---------- */

  function initGallery() {
    const grid = $("[data-gallery]");
    const section = $("[data-gallery-section]");

    if (!grid) return;

    if (!Array.isArray(cfg.gallery) || cfg.gallery.length === 0) {
      if (section) section.remove();
      return;
    }

    grid.innerHTML = cfg.gallery.map((source, index) => {
      const number = latinDigits(index + 1);
      return `
        <button class="g-item" type="button" data-src="${escapeHTML(source)}" aria-label="عرض الصورة ${number}">
          <img src="${escapeHTML(source)}" alt="صورة ${number} من ألبوم المناسبة" loading="lazy" decoding="async">
        </button>
      `;
    }).join("");

    const box = $("[data-lightbox]");
    const image = $("[data-lightbox-img]");
    let lastFocused = null;

    const close = () => {
      if (!box || !image) return;
      box.hidden = true;
      image.src = "";
      document.body.classList.remove("lb-open");
      if (lastFocused) lastFocused.focus();
    };

    const open = (source, trigger) => {
      if (!box || !image) return;
      lastFocused = trigger || null;
      image.src = source;
      box.hidden = false;
      document.body.classList.add("lb-open");
      $("[data-lightbox-close]")?.focus();
    };

    grid.addEventListener("click", (event) => {
      const button = event.target.closest("[data-src]");
      if (button) open(button.dataset.src, button);
    });

    if (box) {
      box.addEventListener("click", (event) => {
        if (event.target === box || event.target.closest("[data-lightbox-close]")) close();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !box.hidden) close();
      });
    }
  }

  /* ---------- ملف التقويم ---------- */

  const pad = (number) => String(number).padStart(2, "0");

  const icsDate = (date) =>
    `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;

  const escapeICS = (value = "") =>
    String(value)
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");

  function downloadICS(event) {
    if (!event) {
      toast("لا توجد مناسبة مضافة");
      return;
    }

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
      `SUMMARY:${escapeICS(latinDigits(`${event.title || occasion()} — ${name}`))}`,
      `LOCATION:${escapeICS(latinDigits([event.venue, event.address].filter(Boolean).join("، ")))}`,
      `DESCRIPTION:${escapeICS(latinDigits([event.subtitle, event.note].filter(Boolean).join(" — ")))}`,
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

  /* ---------- المشاركة ---------- */

  async function shareInvite() {
    const data = {
      title: `${fullName()} — ${occasion()}`,
      text: latinDigits(cfg.occasionLine || ""),
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      toast("تم نسخ رابط الدعوة");
    } catch {
      toast("انسخ الرابط من شريط العنوان");
    }
  }

  /* ---------- شاشة الافتتاح ---------- */

  function initIntro() {
    const intro = $("[data-intro]");
    if (!intro) return;

    const page = $("[data-page]");
    const background = [page, $(".dock")].filter(Boolean);
    const trigger = $("[data-action='open']", intro);

    document.body.classList.add("intro-active");
    background.forEach((element) => {
      element.inert = true;
    });
    trigger?.focus({ preventScroll: true });

    const open = () => {
      if (intro.classList.contains("is-leaving")) return;

      intro.classList.add("is-leaving");
      document.body.classList.remove("intro-active");
      background.forEach((element) => {
        element.inert = false;
      });
      startMusic();

      window.setTimeout(() => {
        intro.hidden = true;
        if (page) {
          page.setAttribute("tabindex", "-1");
          page.focus({ preventScroll: true });
        }
      }, reduceMotion ? 40 : 1000);
    };

    if (trigger) {
      trigger.addEventListener("click", open);
    } else {
      intro.addEventListener("click", open);
    }
  }

  /* ---------- الموسيقى ---------- */

  const audio = $("[data-audio]");

  function syncMusic(button) {
    const playing = audio && !audio.paused;
    button.classList.toggle("is-playing", Boolean(playing));
    button.setAttribute("aria-label", playing ? "إيقاف الموسيقى" : "تشغيل الموسيقى");
  }

  function initMusic() {
    const button = $("[data-action='music']");
    if (!button) return;

    if (!cfg.music || !audio) {
      button.remove();
      return;
    }

    audio.src = cfg.music;
    audio.loop = true;
    audio.volume = 0.45;
    button.hidden = false;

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
      syncMusic(button);
    });

    audio.addEventListener("play", () => syncMusic(button));
    audio.addEventListener("pause", () => syncMusic(button));
    syncMusic(button);
  }

  function startMusic() {
    if (!cfg.music || !audio) return;

    audio.volume = 0.45;
    audio.play().then(() => {
      const button = $("[data-action='music']");
      if (button) syncMusic(button);
    }).catch(() => {
      /* التشغيل التلقائي ممنوع — يبقى الزر متاحاً */
    });
  }

  /* ---------- الظهور والتمرير ---------- */

  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((item) => observer.observe(item));
  }

  function initProgress() {
    const bar = $("[data-progress]");
    if (!bar) return;

    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = height > 0 ? Math.min(window.scrollY / height, 1) : 0;
      bar.style.width = `${ratio * 100}%`;
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- الأزرار ---------- */

  function initActions() {
    $$("[data-action='share']").forEach((button) => {
      button.addEventListener("click", shareInvite);
    });

    $$("[data-action='calendar']").forEach((button) => {
      button.addEventListener("click", () => downloadICS(firstEvent));
    });
  }

  /* ---------- التشغيل ---------- */

  bindContent();
  initCountdown();
  initGallery();
  initActions();
  initMusic();
  initIntro();
  initReveal();
  initProgress();
})();
