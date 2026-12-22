# PROJECT — دعوة عقد القران

**Last updated:** 2026-12-22  
**Status:** ✅ Build complete and tested — single white/gold invitation (alternate templates removed by request).  
**Type:** Personal Arabic (RTL) invitation website for **عقد القران** — not a party, not a wedding reception, and not a fateha celebration.

---

## 1. What this is

A single-page, interactive Arabic invitation for the groom's **عقد القران** (marriage contract).

The groom's name is the focus of the invitation. The site is white and gold, mobile-first, and completely static: no build step, no backend, no database, no RSVP, and no comments section.

### Final scope

| Item | Decision |
|---|---|
| Event | **عقد القران** only |
| Sender | The groom |
| Guest experience | Open invitation → countdown → event details → map |
| Colors | White + gold |
| Language | Arabic RTL |
| Stack | HTML + CSS + vanilla JavaScript |
| Build tools | None |
| RSVP | **Removed by request** |
| Comments / تبريكات | **Removed by request** |
| Backend | None |
| Data collection | None |
| Hosting | Any static host |

---

## 2. Current files

```
E:\New folder\wedding-invitation\
├── .nojekyll              ✅ disables Jekyll processing on GitHub Pages
├── index.html            ✅ final structure
├── css\
│   ├── fonts.css         ✅ self-hosted Arabic @font-face
│   └── style.css         ✅ white/gold theme, responsive, tested
├── js\
│   ├── config.js         ✅ single source of truth
│   └── app.js            ✅ rendering + interactions, tested
├── assets\
│   ├── fonts\            ✅ Amiri, Aref Ruqaa, Tajawal (Arabic subsets)
│   ├── music-libyan.mp3  ✅ original Libyan-style 80 s loop (1.3 MB)
│   ├── og-image.jpg      ✅ 1200×630 link preview
│   └── README.txt        ✅ optional music / images notes
├── README.md             ✅ usage and deployment guide
└── PROJECT.md            ✅ this file
```

The four alternate templates and the chooser (`templates/`) were removed by request; the white/gold main invitation is the only design. Temporary test files (`_preview.html`, `_test.html`, `_debug.html`, `_qa/`) were used during verification and removed.

---

## 3. Final configuration (`js/config.js`)

`js/config.js` is the single source of content for the invitation.

| Field | Current value | Meaning |
|---|---|---|
| `groom` | `"خليفة"` | First name, shown large |
| `family` | `"علي العجمي"` | Rest of the name / family |
| `monogram` | `"خ"` | Letter on seal and footer |
| `occasionShort` | `"عقد القران"` | Event label |
| `hostLine` | `"يتشرف"` | Invitation opener |
| `occasionLine` | `"بدعوتكم لحضور عقد القران"` | Invitation sentence |
| `dateISO` | `"2026-12-28T14:00:00"` | Countdown target, local time |
| `dateText` | `"الاثنين 28 ديسمبر 2026"` | Display date |
| `hijriText` | `""` | Optional Hijri date |
| `city` | `"الزاوية - عوزه"` | City |
| `music` | `"assets/music-libyan.mp3"` | Original Libyan-style 80 s loop (set `""` to disable) |
| `events` | One `aqd-quran` event | Time, venue, address, map |
| `notes` | 1 note (`حضوركم يشرّفنا`) | Note under the event card |
| `gallery` | `[]` | Optional images |

### Event object

```js
{
  id: "aqd-quran",
  kicker: "بإذن الله",
  title: "عقد القران",
  subtitle: "كتب الكتاب وقراءة الفاتحة",
  dateText: "الاثنين 28 ديسمبر 2026",
  timeText: "بعد صلاة الظهر",
  dateISO: "2026-12-28T14:00:00",
  venue: "صالة الماسة",
  address: "الزاوية - عوزه",
  note: "بحضور الأهل والأقارب",
  mapsUrl: "https://maps.app.goo.gl/5jehwXruMtb8YbEq6",
  mapsQuery: "صالة الماسة الزاوية ليبيا",
  icon: "rings",
  accent: "gold"
}
```

- `mapsUrl` is the exact Google Maps place link and wins over `mapsQuery`.
- `mapsQuery` is the fallback search text when `mapsUrl` is empty.

---

## 4. Design system

### Palette

| Token | Hex | Use |
|---|---|---|
| `--white` | `#ffffff` | Cards |
| `--ivory` | `#fffdf8` | Page background |
| `--champagne` | `#f8f0e0` | Alternating sections, intro doors |
| `--gold` | `#c2a24a` | Borders, ornaments |
| `--gold-light` | `#e8d5a2` | Soft highlights |
| `--gold-dark` | `#826022` | Headings, primary gold text (AA on ivory & champagne) |
| `--gold-deep` | `#6f541e` | Hover, toast, focus ring, selection |
| `--ink` | `#2f2a22` | Body text |
| `--muted` | `#726450` | Secondary text (AA on white, ivory & champagne) |

### Typography

- **Amiri 700** — the groom's name, family name, section titles, Quranic text
- **Aref Ruqaa** — seal monogram and footer seal (calligraphic accents)
- **Tajawal** — body, buttons, UI

### Visual language

- Eight-point Andalusian star pattern at low opacity
- Arched hero with a double gold border
- Gold seal as the intro's open button
- Fine gold dividers
- Soft radial ivory glow behind the intro text
- Subtle particles and scroll reveals
- Full reduced-motion fallback

> Note: the four alternate templates (Aurum, Noir, Rawdah, Blush) and the chooser page that previously lived under `templates/` were removed by request. The white/gold main invitation is the only design.

---

## 5. Features

### Intro
- Two champagne doors with a gold star pattern
- Groom's first name in Amiri 700
- Family name in Amiri
- `عقد القران` + date
- Gold seal; pressing it opens the invitation
- Particles and a pulsing seal ring

### Hero
- Bismillah and the mawadda ayah
- Guest welcome when `?guest=` is present
- `يتشرف` + groom's name + family + `بدعوتكم لحضور عقد القران`
- Date, optional Hijri date, city
- CTA scrolling to event details

### Countdown
- Days / hours / minutes / seconds
- Uses `dateISO` in the guest's local time
- Replaced by a dua after the date passes

### Event details
- One card for عقد القران
- Date, time, venue, address, note
- Google Maps link
- Calendar download (`.ics`) removed by request

### Guest personalization
```
?guest=أم خالد
```
Shows «أهلاً وسهلاً بـأم خالد» in the hero. No form and no data storage.

### Music and gallery
- Background music: original Libyan-style instrumental loop (`assets/music-libyan.mp3`, 80 s, 1.3 MB, 128 kbps stereo), self-hosted with no copyright attribution required
  - Maqam Bayati on D (with half-flat second degree), 72 BPM, 24 bars, A–B–A′ form with a quiet intro and a picking-up final bar that loops into the start
  - Ensemble: oud (rhythmic riff + fills), qanun (runs and octave doubling), ney (lead melody with grace notes and vibrato), bass, soft drone, daf (frame drum), darbuka (fills on phrase endings), light handclaps and shaker in the second half
  - Mixed with circular convolution reverb so the reverb tails wrap around the loop point seamlessly; warm balance with a gentle 2.6 dB high shelf
- Starts only when the guest presses the seal; fades in over 1.8 s to 36% volume; loops seamlessly
- Floating play/pause button; the guest's mute choice is remembered in `localStorage`
- Photo gallery with a lightbox (optional, empty by default)

### Typography and numerals
- Amiri, Aref Ruqaa and Tajawal self-hosted in `assets/fonts/` — no Google Fonts, no external requests
- `css/fonts.css` declares the faces with `font-display: swap`; the three critical files are preloaded
- Every rendered number uses Western Arabic numerals (`0-9`): countdown, footer year, dates, Hijri date, time, notes, gallery labels
- Eastern Arabic-Indic digits (`٠-٩`) typed in `config.js` are converted at render time, so dates/times never render half-Eastern

### Link preview
- `og:image`, `twitter:image` (absolute URLs on `https://khalifaajami.github.io/aqd-quran/`), `og:url`, and static `og:title` / `og:description` in `index.html`
- `assets/og-image.jpg` — 1200×630, same white/gold language as the page
- JS refreshes the description/title meta tags with `config.js` values, but scrapers read the static ones

### Removed by request
- Attendance confirmation / RSVP form
- WhatsApp RSVP links
- Comments / تبريكات wall
- Companion counts
- `localStorage` blessings data
- «أضف للتقويم» button and the `.ics` generator
- Share / copy-invitation floating button
- Two event notes: «الدعوة شخصية ومخصصة لحامليها فقط» and «نرجو الحضور في الموعد المحدد»
- Footer line «صُنعت بمحبة»
- Four alternate templates (Aurum, Noir, Rawdah, Blush), their previews and chooser page (`templates/`)

No traces of these features remain in the HTML, JavaScript, or CSS.

---

## 6. Interaction test results

Tested in headless Microsoft Edge with the real page and scripts.

| Test | Result |
|---|---|
| `node --check js/config.js` | ✅ passed |
| `node --check js/app.js` | ✅ passed |
| JavaScript runtime errors | ✅ none |
| Page title | `خليفة علي العجمي — عقد القران` |
| Intro name | `خليفة` |
| Intro font | Amiri, 700 |
| Hero name | `خليفة` |
| Hero family | `علي العجمي` |
| Hero line | `بدعوتكم لحضور عقد القران` |
| Event card | `عقد القران` / `كتب الكتاب وقراءة الفاتحة` |
| Countdown values | `23` days, `02` hours, `28` minutes, `54` seconds at test time |
| Map link | ✅ direct place link `maps.app.goo.gl/5jehwXruMtb8YbEq6` |
| Calendar button («أضف للتقويم») | ❌ removed by request |
| Event notes | ✅ only «حضوركم يشرّفنا» |
| Guest link | `?guest=أم خالد` → welcome visible |
| RSVP section present | ❌ no (correct) |
| Comments section present | ❌ no (correct) |
| Intro opens and hides | ✅ yes |
| Body scroll unlocked after intro | ✅ yes |
| External requests (fonts/CDN) | ✅ none — all local |
| Countdown numerals | ✅ Western `215 / 13 / …` |
| Footer year | ✅ `2026` |
| Eastern digits in rendered text | ✅ none, even with `٠-٩` in `config.js` |
| `og:image` | ✅ `assets/og-image.jpg`, 56 KB, 1200×630 |
| Print before scrolling | ✅ `.reveal` forced visible, scroll lock released |
| Intro keyboard focus | ✅ lands on `#openBtn`; `main` and floating buttons inert |
| Music playback | ✅ `assets/music-libyan.mp3` 80.0 s, loop, fades in to 0.36 after opening, no errors |
| Music mute memory | ✅ pause button shows «تشغيل الموسيقى»; muted state persists and skips autoplay |
| Lighthouse a11y / best-practices / SEO | ✅ 100 / 100 / 100 |

### Screenshots checked
- Intro desktop: 1440×1000
- Intro mobile: 390×844 and 320×568 (plus landscape 568×320 and 667×375)
- Full page desktop: 1440×3000
- Full page mobile: 390×2800

The full page was reviewed for hierarchy, spacing, RTL layout, countdown order, buttons, footer, and mobile wrapping.

---

## 7. Decisions log

1. **Static HTML/CSS/JS** — fastest to build, free to host, no dependency, full animation control.
2. **Single `config.js`** — all content in one place.
3. **Arabic-first RTL** — built RTL from the start.
4. **White and gold** — chosen by the user; the earlier green/burgundy direction was discarded.
5. **Scope corrected to عقد القران** — not a party, wedding reception, or fateha celebration. No `حفل` wording.
6. **RSVP removed** — the invitation does not ask the guest to confirm.
7. **Comments removed** — no تبريكات wall, no localStorage.
8. **Amiri for the name** — Aref Ruqaa rendered the name as an overly compact calligraphic mark; Amiri 700 keeps it clear while Aref Ruqaa remains for the seal monogram.
9. **No backend** — no data is collected, stored, or sent.
10. **Noindex** — the invitation is not indexed by search engines.
11. **Self-hosted fonts** — removes the render-blocking Google Fonts request and works on a weak or filtered connection; Arabic subsets only, 267 KB total.
12. **Western Arabic numerals (0-9) everywhere** — the readable form for Libyan guests; applied at render time so `config.js` can keep Eastern digits without leaking into the page.
13. **A real `og:image`** — a WhatsApp link is the first impression; the preview now carries the name and date instead of plain text.
14. **Accessible intro** — initial focus on the seal, `inert` on the page behind it, and print rules that reveal content captured before scrolling.
15. **One design only** — the four alternate templates (Aurum, Noir, Rawdah, Blush) and the chooser page were removed by request; the white/gold main invitation is the single public design.
16. **Accessibility audited after the intro opens** — `inert` hides the page from the accessibility tree while the intro is up, so Lighthouse was re-run after opening it; low-contrast gold text was darkened until the audit scored 100.
17. **Soft, optional music** — an original, self-generated calm loop avoids copyright issues and external requests; it only starts after the seal is pressed, fades in gently at 36% volume, and respects a remembered mute choice. The track was later replaced with a Libyan-style arrangement (maqam Bayati, oud, qanun, ney, daf, darbuka, handclaps) to match the local character of the occasion.

---

## 8. Current content

| Field | Current value |
|---|---|
| Groom's first name | خليفة |
| Family name | علي العجمي |
| Date | الاثنين 28 ديسمبر 2026 |
| Time | بعد صلاة الظهر |
| Venue | صالة الماسة |
| Address | الزاوية - عوزه |
| Map link | https://maps.app.goo.gl/5jehwXruMtb8YbEq6 |
| City | الزاوية - عوزه |
| Hijri date | empty |
| Music | `assets/music-libyan.mp3` (80 s Libyan-style loop, 1.3 MB) |
| Photos | empty |

---

## 9. Deployment

### Netlify Drop (alternative)
1. Open [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag the project folder.
3. Copy the generated link.

### GitHub Pages (current deployment)
- Repository: `KhalifaAjami/aqd-quran` (public), branch `main`, folder `/`, `.nojekyll` present.
- Live URL: **https://khalifaajami.github.io/aqd-quran/**
- `og:url`, `og:image`, and `twitter:image` in `index.html` point to that absolute URL.
- Update later with `git add -A && git commit -m "update" && git push`; Pages refreshes within a minute or two.

### Vercel (alternative)
1. Push to GitHub.
2. Import at [vercel.com](https://vercel.com); no build settings.

### Before sending
- Test on a real phone over mobile data.
- Keep the link private (`noindex, nofollow` is already set); note the repository is public on GitHub.
- Send the link to yourself on WhatsApp to confirm the preview image (the first scrape can be cached for a while).
- Compress optional images to WebP.
- Optionally rename the folder from `wedding-invitation` to `aqd-quran`; the name is legacy only.

---

## 10. Open questions

1. Should the address line show a more detailed street/neighbourhood than `الزاوية - عوزه`? (The map link already opens the exact hall pin.)
2. Does the groom invite personally, or does his father/family issue the invitation? Current copy is personal: **يتشرف خليفة علي العجمي بدعوتكم لحضور عقد القران**.
3. Should the Hijri date be displayed?
4. Should any photos be added?
5. Preferred spelling: the site uses the standard **عقد القران**. If the family prefers **عقد قرأن**, update `occasionShort`, `occasionLine`, the event title, title/meta tags, and README.

---

## 11. Key element contract

If the page is edited later, these IDs are used by `app.js`:

**Intro:** `intro`, `openBtn`, `introName`, `introFamily`, `introOccasion`, `introDate`, `sealMonogram`, `particles`  
**Hero:** `guestWelcome`, `heroHost`, `heroName`, `heroFamily`, `heroOccasion`, `heroMeta`  
**Countdown:** `countdown`, `countdownDone`  
**Event:** `eventsGrid`, `notes`  
**Gallery:** `gallerySection`, `galleryGrid`, `lightbox`, `lightboxImg`, `lightboxClose`  
**Footer:** `footerMonogram`, `footerNames`, `footerDate`, `year`  
**Global:** `progress`, `musicBtn`, `audio`, `toast`

Removed IDs that must not be reintroduced unless the features return: `rsvp*`, `attend*`, `blessing*`.

---

## 12. Change history

| Stage | Change |
|---|---|
| 1 | Researched Arabic/Libyan invitation platforms and Libyan designers. |
| 2 | Chose static HTML/CSS/JS; built first version as a wedding invitation. |
| 3 | User requested **white and gold** instead of green/burgundy. |
| 4 | Scope reduced to the groom's **فاتحة** only. |
| 5 | User corrected the event: it is **عقد القران**, not a party. |
| 6 | User requested removing guest confirmation and the comments section. |
| 7 | Rebuilt as a pure white/gold عقد القران invitation; tested desktop/mobile and interactions. |
| 8 | Review pass: print-safe reveals, self-hosted Arabic fonts, `og:image` + preview meta, intro focus/inert, removed dead `--delay`. |
| 9 | Switched every rendered number to Western Arabic numerals (0-9), with automatic conversion of Eastern digits in `config.js`; regenerated the preview image with the Latin date. |
| 10 | Updated content to the real details: خليفة علي العجمي, Monday 28 December 2026 at 2:00 PM; regenerated `og-image.jpg` and refreshed the docs. |
| 11 | Added four premium template variants (Aurum, Noir, Rawdah, Blush), a chooser page with previews, shared template engine/config, mobile and Lighthouse verification, and updated documentation. |
| 12 | Confirmed the venue as **صالة الماسة، الزاوية** with the exact Google Maps place link (`mapsUrl` support added to the main site and templates); updated configs, HTML fallbacks, docs, and previews. |
| 13 | Removed the fixed time; `timeText` now reads **بعد صلاة الظهر** across the main site and all four templates. `dateISO` (14:00) is kept only as the countdown target. |
| 14 | Removed «أضف للتقويم» buttons and the `.ics` generator from the main site and all four templates; kept only the note «حضوركم يشرّفنا»; changed the address to **الزاوية - عوزه**; fixed the Aurum ticker to `ZAWIYA`; regenerated previews. |
| 15 | Removed the share / copy-invitation floating button from the main site and all four templates, along with its share/toast logic and CSS; updated docs. |
| 16 | Unified the location everywhere (hero, intro meta, meta descriptions, chooser footer, docs) to **الزاوية - عوزه**; regenerated `og-image.jpg` and previews. |
| 17 | Removed «صُنعت بمحبة» from the footer in the main site, all four templates, and the chooser, with its CSS. |
| 18 | Design-review pass on the main invitation: fixed intro seal collapse on short/landscape screens, added a styled no-JS fallback, raised text contrast to WCAG AA (`--muted #726450`, `--gold-dark #826022`, darker seal), removed the hint opacity pulse, fixed the countdown finished-state heading, made focus rings visible (`--gold-deep`, no outline on `main`), kept the hero CTA reachable at 320px, tied the intro hint to `#openBtn` and trapped Tab in the intro, RTL progress fill, safer guest welcome & escaped map URL, lightbox alt/inert, print rules, unified meta descriptions, and regenerated `og-image.jpg` with larger details. |
| 19 | Removed the four alternate templates, previews and chooser page (`templates/`) by request; kept the white/gold main invitation as the only design and cleaned the docs. |
| 20 | Added an original calm 64 s instrumental loop (`assets/music.mp3`, 128 kbps stereo, 1.0 MB) with gentle fade-in at 36% volume, play/pause button state (`aria-pressed`), and remembered mute preference; updated docs. |
| 21 | Deployed to GitHub Pages at **https://khalifaajami.github.io/aqd-quran/** (repo `KhalifaAjami/aqd-quran`, branch `main`, `.nojekyll`); made `og:image`/`twitter:image` absolute and added `og:url`; updated docs. |
| 22 | Replaced the background loop with an original Libyan-style piece (`assets/music.mp3`, 80 s, 1.3 MB, 128 kbps stereo): maqam Bayati on D at 72 BPM, oud, qanun, ney, bass, drone, daf, darbuka, handclaps and shaker, circular reverb for a seamless loop. Same file path and player behaviour; docs updated. |
| 23 | Renamed the track to `assets/music-libyan.mp3` and updated `js/config.js` so cached copies of the old `assets/music.mp3` are never served; docs updated. |

---

## 13. One-line summary

A finished, tested, white-and-gold Arabic RTL invitation for the groom's **عقد القران** — with a seal-opening intro, countdown, event details, map, guest personalization, self-hosted Arabic fonts, Western numerals (0-9), a WhatsApp preview image, an original Libyan-style music loop, and **no RSVP or comments**.
