/**
 * MARRAKECH PHOTOGRAPHY — Core Multilingual App, Navigation, Hydration & Page Renderers
 * Works seamlessly with pre-rendered static SEO HTML pages (/en/, /fr/, /ar/...)
 * AND preserves legacy #/... hash URLs and the full-screen 3-plane Wall homepage.
 */
(function () {
  const cfg = window.SITE_CONFIG;
  const data = window.SITE_DATA;
  const content = window.SITE_CONTENT;
  const journal = window.SITE_JOURNAL;
  const i18n = window.SITE_I18N;
  const WA = window.MPWhatsApp;
  const Track = window.MPAnalytics;

  const body = document.body;
  const ROOT = body.dataset.root || "";
  const PAGE_ROUTE = body.dataset.route || "/";
  const PAGE_LANG = body.dataset.lang || "en";

  const SUPPORTED_LANGS = cfg.i18n.seoLanguages || ["en", "fr", "ar", "es", "de", "it", "pt", "zh"];

  // Resolve active UI language directly from the dedicated SEO page URL tree (/en/, /fr/, /ar/, /es/, /de/, /it/, /pt/, /zh/)
  function resolveActiveLang() {
    if (PAGE_LANG && SUPPORTED_LANGS.includes(PAGE_LANG)) {
      return PAGE_LANG;
    }
    return cfg.i18n.defaultLang || "en";
  }

  let activeLang = resolveActiveLang();
  let pack = i18n.getPack(activeLang);
  let contentLang = i18n.getContentLang(activeLang);

  function locSeries(s) {
    return i18n.localizeSeries ? i18n.localizeSeries(s, activeLang) : Object.assign({}, s, { categoryLabel: s.category });
  }

  function locCategory(cat) {
    return i18n.localizeCategory ? i18n.localizeCategory(cat, activeLang) : cat;
  }

  function airbnbHref(kind) {
    const item = kind === "experiences" ? cfg.integrations.airbnbExperiences : cfg.integrations.airbnbServices;
    if (item && item.url) return item.url;
    const section = kind === "experiences" ? "experiences" : "services";
    return `https://www.airbnb.com/s/Marrakech--Morocco/${section}?query=${encodeURIComponent(item ? item.title : "Marrakech photography")}`;
  }

  // Global asset and clean SEO URL helpers shared with wall.js & viewer.js
  window.MP_ASSET = function (path) {
    if (!path) return "";
    if (/^(https?:|data:|\/)/.test(path)) return path;
    return ROOT + path;
  };

  window.MP_THUMB = function (path) {
    if (!path) return "";
    if (/^(https?:|data:|\/)/.test(path)) return path;
    if (path.startsWith("photos/") && !path.startsWith("photos/about/") && /\.(jpe?g|png)$/i.test(path)) {
      return ROOT + "photos-thumb/" + path.slice(7).replace(/\.(jpe?g|png)$/i, ".webp");
    }
    return ROOT + path;
  };

  window.MP_URL = function (route, targetLang, queryStr) {
    const langCode = targetLang || activeLang;
    const seoTree = SUPPORTED_LANGS.includes(langCode) ? langCode : "en";
    const clean = (route || "/").replace(/^\/+|\/+$/g, "");
    const suffix = clean ? `${seoTree}/${clean}/` : `${seoTree}/`;
    return ROOT + suffix + (queryStr ? `?${queryStr}` : "");
  };

  function asset(p) {
    return window.MP_ASSET(p);
  }

  function thumb(p) {
    return window.MP_THUMB(p);
  }

  function url(route, queryStr, langOverride) {
    return window.MP_URL(route, langOverride, queryStr);
  }

  function applyDirection() {
    document.documentElement.lang = pack.htmlLang || activeLang;
    document.documentElement.dataset.lang = activeLang;
    document.documentElement.dir = pack.dir || "ltr";
  }

  // Handle legacy hash URLs on root index.html (e.g. /#/work -> /en/work/)
  function handleLegacyHash() {
    const h = location.hash;
    if (!h || h === "#" || h === "#/") return false;
    const cleaned = h.replace(/^#/, "");
    const [rawPath, q] = cleaned.split("?");
    const p = rawPath.replace(/\/+$/, "");
    const map = {
      "/work": "/work",
      "/services": "/services",
      "/locations": "/locations",
      "/about": "/about",
      "/journal": "/journal",
      "/book": "/book-a-shoot",
      "/book-a-shoot": "/book-a-shoot",
      "/privacy": "/privacy-policy",
      "/privacy-policy": "/privacy-policy",
      "/terms": "/terms"
    };
    if (map[p]) {
      location.replace(url(map[p], q));
      return true;
    }
    if (p.startsWith("/work/")) {
      location.replace(url(p, q));
      return true;
    }
    return false;
  }

  /* ------------------------------------------------------------------
     SHARED EDITORIAL SECTIONS (Footer, Google Business, Airbnb, Breadcrumbs)
     ------------------------------------------------------------------ */
  function renderBreadcrumbs(items) {
    return `
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        ${items
          .map((item, idx) =>
            idx < items.length - 1
              ? `<a href="${item.href}">${item.label}</a><span aria-hidden="true">/</span>`
              : `<span aria-current="page">${item.label}</span>`
          )
          .join("")}
      </nav>`;
  }

  function renderGoogleSection() {
    const gUrl = cfg.integrations.googleBusinessUrl;
    const mapsUrl = cfg.integrations.googleMapsUrl;
    const revUrl = cfg.integrations.googleReviewUrl || gUrl;
    return `
      <section class="editorial-band" id="google-business">
        <div class="editorial-eyebrow">${pack.home.googleEyebrow}</div>
        <div class="editorial-two-col">
          <div>
            <h2 class="editorial-h2">${pack.home.googleTitle}</h2>
            <p class="editorial-sub">${pack.home.googleLead}</p>
          </div>
          <div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start;">
            <p class="editorial-row-desc">${cfg.brand.name} — ${cfg.brand.serviceArea}</p>
            <div class="cta-strip" style="margin-top:4px;">
              ${gUrl ? `<a href="${gUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-dark" data-track="google_business_click" data-track-label="View Profile">${pack.home.googleViewProfile} &#8599;</a>` : ""}
              ${gUrl ? `<a href="${gUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="google_business_click" data-track-label="Read Reviews">${pack.home.googleReadReviews} &#8599;</a>` : ""}
              ${revUrl ? `<a href="${revUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="google_business_click" data-track-label="Leave Review">${pack.home.googleLeaveReview} &#8599;</a>` : ""}
              ${mapsUrl ? `<a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="google_business_click" data-track-label="Directions">${pack.home.googleDirections} &#8599;</a>` : ""}
            </div>
          </div>
        </div>
      </section>`;
  }

  function renderAirbnbSection() {
    const svc = cfg.integrations.airbnbServices;
    const exp = cfg.integrations.airbnbExperiences;
    const svcUrl = airbnbHref("services");
    const expUrl = airbnbHref("experiences");
    const airbnbIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c-1.7 0-3.1 1.1-4.1 2.9L3.3 13.7c-1.2 2.2-1 4.8.6 6.4 1.2 1.2 2.8 1.7 4.4 1.5 1.4-.2 2.6-.9 3.7-2 1.1 1.1 2.3 1.8 3.7 2 1.6.2 3.2-.3 4.4-1.5 1.6-1.6 1.8-4.2.6-6.4L16.1 5.1c-1-1.8-2.4-2.9-4.1-2.9zm0 14.3c-1.3-1.4-2.1-2.7-2.1-3.9 0-1.1.9-2 2.1-2s2.1.9 2.1 2c0 1.2-.8 2.5-2.1 3.9z"/></svg>`;

    return `
      <section class="editorial-band" id="experiences">
        <div class="airbnb-spotlight">
          <div class="airbnb-spotlight-head">
            <div>
              <div class="airbnb-brand-badge">${airbnbIcon}<span>${pack.home.airbnbEyebrow}</span></div>
              <h2 class="editorial-h2">${pack.home.airbnbTitle}</h2>
              <p class="editorial-sub">${pack.home.airbnbLead}</p>
            </div>
          </div>
          <div class="airbnb-grid">
            <article class="airbnb-card">
              <div class="airbnb-card-media">
                <img src="${thumb("photos/portraits/red-fez-portraits/01.jpg")}" alt="${svc.title}" loading="lazy" />
                <span class="airbnb-card-pill">${pack.home.airbnbServicesLabel}</span>
              </div>
              <div class="airbnb-card-body">
                <h3 class="airbnb-card-title">${svc.title}</h3>
                <p class="airbnb-card-desc">${pack.home.airbnbServicesDesc}</p>
                <div class="airbnb-card-actions">
                  <a href="${svcUrl}" target="_blank" rel="noopener noreferrer" class="airbnb-btn" data-track="airbnb_services_click">${airbnbIcon}<span>${pack.home.airbnbServicesCta}</span><span aria-hidden="true">&#8599;</span></a>
                  <a href="${WA.quickUrl(pack, `Airbnb Services: ${svc.title}`)}" target="_blank" rel="noopener noreferrer" class="airbnb-btn-secondary" data-track="whatsapp_click" data-track-label="Airbnb Services WA">${pack.home.airbnbServicesFallbackCta} &#8599;</a>
                </div>
              </div>
            </article>

            <article class="airbnb-card">
              <div class="airbnb-card-media">
                <img src="${thumb("photos/portraits/golden-hour-terrace/02.jpg")}" alt="${exp.title}" loading="lazy" />
                <span class="airbnb-card-pill">${pack.home.airbnbExpLabel}</span>
              </div>
              <div class="airbnb-card-body">
                <h3 class="airbnb-card-title">${exp.title}</h3>
                <p class="airbnb-card-desc">${pack.home.airbnbExpDesc}</p>
                <div class="airbnb-card-actions">
                  <a href="${expUrl}" target="_blank" rel="noopener noreferrer" class="airbnb-btn" data-track="airbnb_experiences_click">${airbnbIcon}<span>${pack.home.airbnbExpCta}</span><span aria-hidden="true">&#8599;</span></a>
                  <a href="${WA.quickUrl(pack, `Airbnb Experiences: ${exp.title}`)}" target="_blank" rel="noopener noreferrer" class="airbnb-btn-secondary" data-track="whatsapp_click" data-track-label="Airbnb Experiences WA">${pack.home.airbnbServicesFallbackCta} &#8599;</a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>`;
  }

  function renderWhatsappCtaBand(contextNote) {
    const waHref = WA.quickUrl(pack, contextNote);
    return `
      <section class="editorial-band">
        <div class="editorial-two-col" style="align-items:end;">
          <div>
            <h2 class="editorial-h2">${pack.home.ctaTitle}</h2>
            <p class="editorial-sub">${pack.home.ctaLead}</p>
          </div>
          <div class="cta-strip" style="justify-content:flex-start;margin-top:0;">
            <a href="${url("/book-a-shoot")}" class="pill-btn pill-btn-dark">${pack.common.requestQuote}</a>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="whatsapp_click" data-track-label="CTA Band">${pack.common.chatOnWhatsapp} &#8599;</a>
          </div>
        </div>
      </section>`;
  }

  function renderFooter() {
    const gUrl = cfg.integrations.googleBusinessUrl;
    const svc = cfg.integrations.airbnbServices;
    const exp = cfg.integrations.airbnbExperiences;

    return `
      <footer class="site-footer">
        <div class="footer-grid">
          <div>
            <div class="footer-heading">${pack.footer.navHeading}</div>
            <ul class="footer-links">
              <li><a href="${url("/")}">${pack.nav.wall}</a></li>
              <li><a href="${url("/work")}">${pack.nav.work}</a></li>
              <li><a href="${url("/services")}">${pack.nav.services}</a></li>
              <li><a href="${url("/locations")}">${pack.nav.locations}</a></li>
              <li><a href="${url("/about")}">${pack.nav.about}</a></li>
              <li><a href="${url("/journal")}">${pack.nav.journal}</a></li>
              <li><a href="${url("/book-a-shoot")}">${pack.nav.book}</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-heading">${pack.footer.servicesHeading}</div>
            <ul class="footer-links">
              ${content.SERVICES.slice(0, 7)
                .map((s) => `<li><a href="${url(`/services/${s.slug}`)}">${s[contentLang].name}</a></li>`)
                .join("")}
            </ul>
          </div>

          <div>
            <div class="footer-heading">${pack.footer.locationsHeading}</div>
            <ul class="footer-links">
              ${content.LOCATIONS.map((loc) => `<li><a href="${url(`/locations/${loc.slug}`)}">${loc[contentLang].name}</a></li>`).join("")}
            </ul>
          </div>

          <div>
            <div class="footer-heading">${pack.footer.contactHeading}</div>
            <ul class="footer-links">
              <li><a href="${WA.quickUrl(pack)}" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click" data-track-label="Footer WhatsApp">WhatsApp: ${cfg.contact.whatsappDisplay} &#8599;</a></li>
              <li><a href="mailto:${cfg.contact.email}">${cfg.contact.email}</a></li>
              <li><a href="${cfg.contact.instagramUrl}" target="_blank" rel="noopener noreferrer" data-track="instagram_click">Instagram (${cfg.contact.instagramHandle}) &#8599;</a></li>
              ${gUrl ? `<li><a href="${gUrl}" target="_blank" rel="noopener noreferrer" data-track="google_business_click">Google Business Profile &#8599;</a></li>` : ""}
              <li style="padding-top:4px;"><a href="${airbnbHref("services")}" target="_blank" rel="noopener noreferrer" class="footer-airbnb-link" data-track="airbnb_services_click">Airbnb: ${svc.title} &#8599;</a></li>
              <li><a href="${airbnbHref("experiences")}" target="_blank" rel="noopener noreferrer" class="footer-airbnb-link" data-track="airbnb_experiences_click">Airbnb: ${exp.title} &#8599;</a></li>
              <li style="color:var(--ink-muted);padding-top:4px;">${pack.common.serviceArea}</li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>${data.studio.copyright} — ${cfg.brand.serviceArea}</span>
          <div class="footer-legal">
            <a href="${url("/privacy-policy")}" class="text-link">${pack.footer.privacy}</a>
            <a href="${url("/terms")}" class="text-link">${pack.footer.terms}</a>
            <a href="${ROOT}admin.html" class="text-link">${pack.footer.admin}</a>
          </div>
        </div>
      </footer>`;
  }

  /* ------------------------------------------------------------------
     CHROME, LANGUAGE SELECTOR, FLOATING WHATSAPP & GLOBAL MENU
     ------------------------------------------------------------------ */
  function hydrateChromeAndMenu() {
    applyDirection();

    const brandPill = document.getElementById("brand-pill");
    const backPill = document.getElementById("back-pill");
    const menuTrigger = document.getElementById("menu-trigger");
    const menuOverlay = document.getElementById("menu-overlay");
    const menuLinks = document.getElementById("menu-links");
    const menuPriceList = document.getElementById("menu-price-list");
    const menuContacts = document.getElementById("menu-contacts");
    const menuCopyright = document.getElementById("menu-copyright");
    const menuPrivacyLink = document.getElementById("menu-privacy-link");
    const menuTermsLink = document.getElementById("menu-terms-link");
    const menuProcessLink = document.getElementById("menu-process-link");
    const menuPriceLabel = document.getElementById("menu-price-label");
    const menuStudioLabel = document.getElementById("menu-studio-label");
    const chromeWa = document.getElementById("chrome-wa-pill");
    const floatingWa = document.getElementById("floating-wa");
    const langBtn = document.getElementById("lang-btn");
    const langDropdown = document.getElementById("lang-dropdown");
    const langSwitcher = document.getElementById("lang-switcher");

    if (brandPill) {
      brandPill.href = url("/");
      brandPill.textContent = cfg.brand.name;
    }

    if (backPill) {
      backPill.innerHTML = `<span aria-hidden="true">${pack.dir === "rtl" ? "&rarr;" : "&larr;"}</span> ${pack.nav.back}`;
      backPill.onclick = () => {
        if (window.history.length > 1 && document.referrer.includes(location.host)) {
          window.history.back();
        } else {
          location.href = url("/work");
        }
      };
    }

    const quickWaUrl = WA.quickUrl(pack);
    if (chromeWa) {
      chromeWa.href = url("/book-a-shoot");
      chromeWa.innerHTML = `<span class="wa-dot" aria-hidden="true"></span><span>${pack.nav.whatsapp}</span>`;
    }
    if (floatingWa) {
      floatingWa.href = quickWaUrl;
      floatingWa.innerHTML = `<span class="wa-dot" aria-hidden="true"></span><span>${pack.common.chatOnWhatsapp}</span>`;
    }

    // Language selector (EN / FR / AR + ES / DE / IT / PT / ZH)
    if (langBtn && langDropdown && langSwitcher) {
      const currentMeta = cfg.i18n.languages.find((l) => l.code === activeLang) || cfg.i18n.languages[0];
      langBtn.innerHTML = `<span>${currentMeta.label}</span><span aria-hidden="true">&#9662;</span>`;
      langDropdown.innerHTML = cfg.i18n.languages
        .map(
          (l) => `
          <button type="button" class="lang-option ${l.code === activeLang ? "is-active" : ""}" data-lang-choice="${l.code}">
            <span>${l.name}</span>
            <small>${l.label}</small>
          </button>`
        )
        .join("");

      langBtn.onclick = (e) => {
        e.stopPropagation();
        const open = !langSwitcher.classList.contains("is-open");
        langSwitcher.classList.toggle("is-open", open);
        langBtn.setAttribute("aria-expanded", open ? "true" : "false");
      };

      document.addEventListener("click", (e) => {
        if (!langSwitcher.contains(e.target)) {
          langSwitcher.classList.remove("is-open");
          langBtn.setAttribute("aria-expanded", "false");
        }
      });

      langDropdown.querySelectorAll("[data-lang-choice]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = btn.dataset.langChoice;
          try {
            localStorage.setItem("mp_lang", chosen);
          } catch (_) {}
          location.href = url(PAGE_ROUTE, "", chosen);
        });
      });
    }

    // Menu links (exact Catchlight bold typographic menu expanded with Locations & Journal)
    if (menuLinks) {
      menuLinks.innerHTML = `
        <li><a href="${url("/")}" class="menu-link">${pack.nav.wall}</a></li>
        <li><a href="${url("/work")}" class="menu-link">${pack.nav.work}<sup class="menu-count">${data.series.length}</sup></a></li>
        <li><a href="${url("/services")}" class="menu-link">${pack.nav.services}</a></li>
        <li><a href="${url("/locations")}" class="menu-link">${pack.nav.locations}</a></li>
        <li><a href="${url("/about")}" class="menu-link">${pack.nav.about}</a></li>
        <li><a href="${url("/journal")}" class="menu-link">${pack.nav.journal}</a></li>
        <li><a href="${url("/book-a-shoot")}" class="menu-link">${pack.nav.book}</a></li>
      `;
    }

    if (menuPriceLabel) menuPriceLabel.textContent = pack.common.quotationModel;
    if (menuStudioLabel) menuStudioLabel.textContent = pack.common.studio;
    if (menuCopyright) menuCopyright.textContent = data.studio.copyright;
    if (menuPrivacyLink) {
      menuPrivacyLink.href = url("/privacy-policy");
      menuPrivacyLink.textContent = pack.nav.privacy;
    }
    if (menuTermsLink) {
      menuTermsLink.href = url("/terms");
      menuTermsLink.textContent = pack.nav.terms;
    }
    if (menuProcessLink) {
      menuProcessLink.href = url("/services");
      menuProcessLink.textContent = pack.nav.pricesProcess;
    }

    if (menuPriceList) {
      menuPriceList.innerHTML = content.SERVICES.slice(0, 7)
        .map(
          (s) => `
          <a href="${url(`/services/${s.slug}`)}" class="menu-price-row">
            <span class="menu-price-name">${s[contentLang].name}</span>
            <span class="menu-price-val">${pack.common.customQuotation}</span>
          </a>`
        )
        .join("");
    }

    if (menuContacts) {
      menuContacts.innerHTML = `
        <a href="${quickWaUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-track="whatsapp_click" data-track-label="Menu WhatsApp">WhatsApp: ${cfg.contact.whatsappDisplay}</a>
        <a href="mailto:${cfg.contact.email}" class="text-link">${cfg.contact.email}</a>
        <p class="menu-location-note">${cfg.brand.serviceArea}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <a href="${airbnbHref("services")}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-airbnb" data-track="airbnb_services_click">Airbnb &#8599;</a>
          <a href="${cfg.contact.instagramUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="instagram_click">Instagram &#8599;</a>
          ${cfg.integrations.googleBusinessUrl ? `<a href="${cfg.integrations.googleBusinessUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="google_business_click">Google &#8599;</a>` : ""}
        </div>
      `;
    }

    // Menu open/close bindings (bind once)
    if (menuTrigger && !menuTrigger.dataset.bound) {
      menuTrigger.dataset.bound = "1";
      const setMenuOpen = (open) => {
        body.classList.toggle("menu-open", open);
        body.classList.toggle("no-scroll", open);
        menuTrigger.setAttribute("aria-expanded", open ? "true" : "false");
        menuTrigger.setAttribute("aria-label", open ? pack.nav.menuClose : pack.nav.menuOpen);
        menuOverlay.setAttribute("aria-hidden", open ? "false" : "true");
      };
      menuTrigger.addEventListener("click", () => setMenuOpen(!body.classList.contains("menu-open")));
      menuOverlay.addEventListener("click", (e) => {
        if (e.target.closest("a")) setMenuOpen(false);
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && body.classList.contains("menu-open")) setMenuOpen(false);
      });
    }
  }

  /* ------------------------------------------------------------------
     HOMEPAGE — PRESERVED 3-PLANE WALL + EXTENDED EDITORIAL SECTIONS
     ------------------------------------------------------------------ */
  function renderHome(appEl) {
    body.classList.add("page-home");
    body.classList.remove("page-sub", "show-back");
    appEl.innerHTML = "";

    // 1. Mount the exact preserved endless 3-plane Wall
    window.Wall.mount(appEl);

    // 2. Bottom-right Wall Action Dock: Highlighted Airbnb pill + Explore Studio pill (zero overlap with wordmark)
    const dock = document.createElement("div");
    dock.className = "wall-bottom-dock";
    dock.id = "wall-bottom-dock";

    const airbnbWallBtn = document.createElement("button");
    airbnbWallBtn.type = "button";
    airbnbWallBtn.className = "wall-airbnb-pill";
    airbnbWallBtn.id = "wall-airbnb-pill";
    airbnbWallBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2c-1.7 0-3.1 1.1-4.1 2.9L3.3 13.7c-1.2 2.2-1 4.8.6 6.4 1.2 1.2 2.8 1.7 4.4 1.5 1.4-.2 2.6-.9 3.7-2 1.1 1.1 2.3 1.8 3.7 2 1.6.2 3.2-.3 4.4-1.5 1.6-1.6 1.8-4.2.6-6.4L16.1 5.1c-1-1.8-2.4-2.9-4.1-2.9zm0 14.3c-1.3-1.4-2.1-2.7-2.1-3.9 0-1.1.9-2 2.1-2s2.1.9 2.1 2c0 1.2-.8 2.5-2.1 3.9z"/></svg><span>${pack.nav.airbnbPill || "Airbnb"}</span>`;
    dock.appendChild(airbnbWallBtn);

    const exploreBtn = document.createElement("button");
    exploreBtn.type = "button";
    exploreBtn.className = "wall-explore-pill";
    exploreBtn.id = "wall-explore-pill";
    exploreBtn.innerHTML = `<span>${pack.nav.exploreStudio}</span><span aria-hidden="true">&darr;</span>`;
    dock.appendChild(exploreBtn);

    appEl.appendChild(dock);

    // 3. Extended editorial homepage sheet (Selected Work, Services, About, Locations, Google, Airbnb, Journal, WhatsApp CTA, Footer)
    const sheet = document.createElement("div");
    sheet.className = "home-editorial-sheet";
    sheet.id = "home-editorial-sheet";
    sheet.setAttribute("aria-hidden", "true");

    const selectedSeries = data.series.slice(0, 6);
    const featuredJournal = journal.slice(0, 3);

    let sheetHydrated = false;
    const ensureSheetRendered = () => {
      if (sheetHydrated) return;
      sheetHydrated = true;
      sheet.innerHTML = `
      <div class="sub-container" style="padding-top:96px;">
        <div style="display:flex;justify-content:flex-end;margin-bottom:18px;">
          <button type="button" class="pill-btn" id="close-explore-sheet">&uarr; ${pack.nav.backToWall}</button>
        </div>

        <!-- Selected Work -->
        <section class="editorial-band" style="border-top:none;padding-top:8px;">
          <div class="editorial-band-head">
            <div>
              <div class="editorial-eyebrow">${pack.nav.work} (${data.series.length})</div>
              <h2 class="editorial-h2">${pack.home.selectedWorkTitle}</h2>
              <p class="editorial-sub">${pack.home.selectedWorkLead}</p>
            </div>
            <a href="${url("/work")}" class="pill-btn">${pack.common.viewAllWork}</a>
          </div>
          <div class="work-grid">
            ${selectedSeries
              .map((raw) => {
                const s = locSeries(raw);
                return `
              <a href="${url(`/work/${s.slug}`)}" class="work-card ${s.aspect === "landscape" ? "is-landscape" : "is-portrait"}">
                <div class="work-card-img-wrap">
                  <img src="${thumb(s.frames[0])}" alt="${s.title} — ${s.location}" loading="lazy" />
                </div>
                <div class="work-card-caption">
                  <span class="work-card-name">${s.title}</span>
                  <span class="work-card-sub">${s.categoryLabel}, ${s.year}</span>
                </div>
              </a>`;
              })
              .join("")}
          </div>
        </section>

        ${renderAirbnbSection()}

        <!-- Photography Services -->
        <section class="editorial-band">
          <div class="editorial-band-head">
            <div>
              <div class="editorial-eyebrow">${pack.nav.services}</div>
              <h2 class="editorial-h2">${pack.home.servicesTitle}</h2>
              <p class="editorial-sub">${pack.home.servicesLead}</p>
            </div>
            <a href="${url("/services")}" class="pill-btn">${pack.common.viewAllServices}</a>
          </div>
          <div class="editorial-list-table">
            ${content.SERVICES.map((s) => {
              const loc = s[contentLang];
              return `
                <div class="editorial-list-row">
                  <a href="${url(`/services/${s.slug}`)}" class="editorial-row-title">${loc.name}</a>
                  <p class="editorial-row-desc">${loc.shortDesc}</p>
                  <a href="${url("/book-a-shoot", `service=${encodeURIComponent(s.bookingLabel[contentLang] || loc.name)}`)}" class="pill-btn">${pack.common.requestQuoteShort}</a>
                </div>`;
            }).join("")}
          </div>
        </section>

        <!-- About Oussama -->
        <section class="editorial-band">
          <div class="about-layout">
            <div class="about-photo-wrap">
              <img src="${asset(data.studio.aboutPhoto)}" alt="${cfg.brand.photographer} — ${cfg.brand.name}" loading="lazy" />
            </div>
            <div class="about-content">
              <div class="editorial-eyebrow">${pack.home.aboutEyebrow}</div>
              <h2 class="editorial-h2">${pack.home.aboutTitle}</h2>
              <p class="about-lead">${pack.about.intro[0]} ${pack.about.intro[1]}</p>
              <p class="about-p">${pack.about.intro[2]}</p>
              <div class="cta-strip">
                <a href="${url("/about")}" class="pill-btn pill-btn-dark">${pack.home.aboutCta}</a>
                <a href="${WA.quickUrl(pack)}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="whatsapp_click" data-track-label="Home About">${pack.common.chatOnWhatsapp} &#8599;</a>
              </div>
            </div>
          </div>
        </section>

        <!-- Photography Locations -->
        <section class="editorial-band">
          <div class="editorial-band-head">
            <div>
              <div class="editorial-eyebrow">${pack.nav.locations}</div>
              <h2 class="editorial-h2">${pack.home.locationsTitle}</h2>
              <p class="editorial-sub">${pack.home.locationsLead}</p>
            </div>
            <a href="${url("/locations")}" class="pill-btn">${pack.common.viewAllLocations}</a>
          </div>
          <div class="editorial-three-col">
            ${content.LOCATIONS.slice(0, 6)
              .map((loc) => {
                const t = loc[contentLang];
                return `
                <a href="${url(`/locations/${loc.slug}`)}" class="media-tile">
                  <div class="media-tile-img">
                    <img src="${thumb(loc.hero)}" alt="${t.name} — ${cfg.brand.name}" loading="lazy" />
                  </div>
                  <h3 class="editorial-h3">${t.name}</h3>
                  <p class="media-tile-desc">${t.shortDesc}</p>
                </a>`;
              })
              .join("")}
          </div>
        </section>

        ${renderGoogleSection()}

        <!-- Featured Journal -->
        <section class="editorial-band">
          <div class="editorial-band-head">
            <div>
              <div class="editorial-eyebrow">${pack.nav.journal}</div>
              <h2 class="editorial-h2">${pack.home.journalTitle}</h2>
              <p class="editorial-sub">${pack.home.journalLead}</p>
            </div>
            <a href="${url("/journal")}" class="pill-btn">${pack.common.readJournal}</a>
          </div>
          <div class="editorial-three-col">
            ${featuredJournal
              .map((art) => {
                const t = art[contentLang];
                return `
                <a href="${url(`/journal/${art.slug}`)}" class="media-tile">
                  <div class="media-tile-img">
                    <img src="${thumb(art.hero)}" alt="${t.title}" loading="lazy" />
                  </div>
                  <div class="media-tile-meta"><span>${art.category}</span><span>&middot;</span><span>${art.readTime} ${pack.common.minRead}</span></div>
                  <h3 class="editorial-h3">${t.title}</h3>
                  <p class="media-tile-desc">${t.excerpt}</p>
                </a>`;
              })
              .join("")}
          </div>
        </section>

        ${renderAirbnbSection()}
        ${renderWhatsappCtaBand()}
        ${renderFooter()}
      </div>
    `;
      sheet.querySelector("#close-explore-sheet").addEventListener("click", () => setExplore(false));
    };
    appEl.appendChild(sheet);

    const setExplore = (open, scrollTargetId) => {
      if (open) ensureSheetRendered();
      body.classList.toggle("explore-open", open);
      sheet.setAttribute("aria-hidden", open ? "false" : "true");
      if (open) {
        if (scrollTargetId) {
          const el = sheet.querySelector(`#${scrollTargetId}`);
          if (el) {
            setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
            return;
          }
        }
        sheet.scrollTop = 0;
      }
    };

    exploreBtn.addEventListener("click", () => setExplore(true));
    airbnbWallBtn.addEventListener("click", () => setExplore(true, "experiences"));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && body.classList.contains("explore-open")) setExplore(false);
    });
    if (location.hash === "#explore") setExplore(true);
    if (location.hash === "#experiences") setExplore(true, "experiences");
  }

  /* ------------------------------------------------------------------
     WORK PAGE (Grid + Cursor-following Index — 14 Original Projects Preserved)
     ------------------------------------------------------------------ */
  let workState = { category: "All", view: "grid" };

  function renderWork(appEl) {
    const indexPreview = document.getElementById("index-preview");
    const indexPreviewImg = document.getElementById("index-preview-img");
    const hidePreview = () => indexPreview && indexPreview.classList.remove("is-visible");

    const counts = { All: data.series.length };
    data.series.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });

    const filtered =
      workState.category === "All"
        ? data.series
        : data.series.filter((s) => s.category === workState.category);

    const pillsHtml = data.categories
      .filter((c) => counts[c])
      .map(
        (c) => `
        <button type="button" class="filter-pill ${workState.category === c ? "is-active" : ""}" data-cat="${c}">
          ${locCategory(c)}<sup>${counts[c]}</sup>
        </button>`
      )
      .join("");

    const bodyHtml =
      workState.view === "grid"
        ? `<div class="work-grid">
            ${filtered
              .map((raw) => {
                const s = locSeries(raw);
                return `
              <a href="${url(`/work/${s.slug}`)}" class="work-card ${s.aspect === "landscape" ? "is-landscape" : "is-portrait"}">
                <div class="work-card-img-wrap">
                  <img src="${thumb(s.frames[0])}" alt="${s.title} — ${s.location}" loading="lazy" />
                </div>
                <div class="work-card-caption">
                  <span class="work-card-name">${s.title}</span>
                  <span class="work-card-sub">${s.categoryLabel}, ${s.year}</span>
                </div>
              </a>`;
              })
              .join("")}
          </div>`
        : `<div class="work-index" id="work-index">
            ${filtered
              .map((raw) => {
                const s = locSeries(raw);
                return `
              <a href="${url(`/work/${s.slug}`)}" class="index-row" data-cover="${thumb(s.frames[0])}" data-aspect="${s.aspect}">
                <span class="index-title">${s.title}</span>
                <span class="index-cell index-cat">${s.categoryLabel}</span>
                <span class="index-cell index-client">${s.client}</span>
                <span class="index-cell index-year">${s.year}</span>
              </a>`;
              })
              .join("")}
          </div>`;

    appEl.innerHTML = `
      <section class="sub-container">
        ${renderBreadcrumbs([{ label: pack.nav.wall, href: url("/") }, { label: pack.nav.work }])}
        <h1 class="display-title">${pack.work.title}</h1>
        <div class="work-toolbar">
          <div class="filter-pills" role="group" aria-label="Filter work by category">${pillsHtml}</div>
          <div class="view-toggle" role="group" aria-label="Switch layout">
            <button type="button" class="toggle-pill ${workState.view === "grid" ? "is-active" : ""}" data-view="grid">${pack.work.grid}</button>
            <button type="button" class="toggle-pill ${workState.view === "index" ? "is-active" : ""}" data-view="index">${pack.work.index}</button>
          </div>
        </div>
        ${bodyHtml}
        ${renderAirbnbSection()}
        ${renderWhatsappCtaBand()}
        ${renderFooter()}
      </section>
    `;

    appEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        workState.category = btn.dataset.cat;
        hidePreview();
        renderWork(appEl);
      });
    });

    appEl.querySelectorAll(".toggle-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        workState.view = btn.dataset.view;
        hidePreview();
        renderWork(appEl);
      });
    });

    const indexEl = document.getElementById("work-index");
    if (indexEl && indexPreview && indexPreviewImg) {
      const positionPreview = (e) => {
        const w = indexPreview.offsetWidth || 240;
        const h = indexPreview.offsetHeight || 300;
        let px = e.clientX + 24;
        let py = e.clientY - h * 0.45;
        if (px + w > window.innerWidth - 16) px = e.clientX - w - 24;
        py = Math.max(16, Math.min(window.innerHeight - h - 16, py));
        indexPreview.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1)`;
      };

      indexEl.querySelectorAll(".index-row").forEach((row) => {
        row.addEventListener("mouseenter", (e) => {
          indexPreviewImg.src = row.dataset.cover;
          indexPreview.style.aspectRatio = row.dataset.aspect === "landscape" ? "3 / 2" : "4 / 5";
          indexPreview.style.width = row.dataset.aspect === "landscape" ? "290px" : "235px";
          positionPreview(e);
          indexPreview.classList.add("is-visible");
        });
        row.addEventListener("mousemove", positionPreview);
        row.addEventListener("mouseleave", hidePreview);
      });
    }
  }

  /* ------------------------------------------------------------------
     SERIES DETAIL PAGE (All 14 Original Projects)
     ------------------------------------------------------------------ */
  function renderSeries(appEl, slug) {
    const idx = data.series.findIndex((s) => s.slug === slug);
    if (idx < 0) return render404(appEl);
    const series = locSeries(data.series[idx]);
    const nextSeries = locSeries(data.series[(idx + 1) % data.series.length]);
    if (Track) Track.event("portfolio_view", { series_slug: series.slug });

    appEl.innerHTML = `
      <article class="sub-container">
        ${renderBreadcrumbs([
          { label: pack.nav.wall, href: url("/") },
          { label: pack.nav.work, href: url("/work") },
          { label: series.title }
        ])}
        <header class="series-header">
          <h1 class="display-title series-title">${series.title}</h1>
          <div class="series-details">
            <dl class="series-meta-grid">
              <dt class="series-meta-key">${pack.work.type}</dt><dd class="series-meta-val" style="margin:0">${series.categoryLabel}</dd>
              <dt class="series-meta-key">${pack.work.client}</dt><dd class="series-meta-val" style="margin:0">${series.client}</dd>
              <dt class="series-meta-key">${pack.work.year}</dt><dd class="series-meta-val" style="margin:0">${series.year}</dd>
              <dt class="series-meta-key">${pack.work.location}</dt><dd class="series-meta-val" style="margin:0">${series.location}</dd>
            </dl>
            <p class="series-note">${series.note}</p>
            <div class="cta-strip">
              <a href="${url("/book-a-shoot", `service=${encodeURIComponent(series.category)}`)}" class="pill-btn pill-btn-dark">${pack.work.bookSimilar}</a>
              <a href="${WA.quickUrl(pack, `Reference series: ${series.title} (${series.location})`)}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="whatsapp_click" data-track-label="Series ${series.slug}">${pack.common.chatOnWhatsapp} &#8599;</a>
            </div>
          </div>
        </header>

        <div class="series-frames">
          ${series.frames
            .map(
              (src, fIdx) => `
            <button type="button" class="series-frame-btn" data-frame="${fIdx}" aria-label="Open frame ${fIdx + 1} full screen">
              <img src="${asset(src)}" alt="${series.title} — ${series.location} frame ${fIdx + 1}" loading="${fIdx === 0 ? "eager" : "lazy"}" />
            </button>`
            )
            .join("")}
        </div>

        <footer class="series-footer">
          <div>
            <div class="series-next-label">${pack.common.nextSeries}</div>
            <a href="${url(`/work/${nextSeries.slug}`)}" class="series-next-link">${nextSeries.title} ${pack.dir === "rtl" ? "&larr;" : "&rarr;"}</a>
          </div>
          <a href="${url("/book-a-shoot", `service=${encodeURIComponent(series.category)}`)}" class="pill-btn">${pack.common.requestQuote}</a>
        </footer>
        ${renderFooter()}
      </article>
    `;

    appEl.querySelectorAll(".series-frame-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.Viewer.open(idx, Number(btn.dataset.frame), btn.getBoundingClientRect());
      });
    });
  }

  /* ------------------------------------------------------------------
     SERVICES INDEX & DEDICATED SERVICE SEO LANDING PAGES (9 Services)
     ------------------------------------------------------------------ */
  function bindFaqAccordions(scope) {
    scope.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const opening = !item.classList.contains("is-open");
        item.classList.toggle("is-open", opening);
        btn.setAttribute("aria-expanded", opening ? "true" : "false");
      });
    });
  }

  function renderServicesIndex(appEl) {
    appEl.innerHTML = `
      <section class="sub-container">
        ${renderBreadcrumbs([{ label: pack.nav.wall, href: url("/") }, { label: pack.nav.services }])}
        <h1 class="display-title">${pack.servicesPage.title}</h1>
        <p class="lead-copy">${pack.servicesPage.lead}</p>

        <div class="editorial-list-table" style="margin-top:56px;">
          ${content.SERVICES.map((s) => {
            const loc = s[contentLang];
            return `
              <div class="editorial-list-row">
                <div>
                  <a href="${url(`/services/${s.slug}`)}" class="editorial-row-title">${loc.name}</a>
                  <div style="font-size:12.5px;color:var(--ink-muted);margin-top:6px;">${pack.common.customQuotation}</div>
                </div>
                <p class="editorial-row-desc">${loc.shortDesc}</p>
                <div style="display:flex;flex-wrap:wrap;gap:8px;">
                  <a href="${url(`/services/${s.slug}`)}" class="pill-btn">${pack.common.readArticle}</a>
                  <a href="${url("/book-a-shoot", `service=${encodeURIComponent(s.bookingLabel[contentLang] || loc.name)}`)}" class="pill-btn pill-btn-dark" style="height:40px;font-size:13.5px;padding:0 18px;">${pack.common.requestQuoteShort}</a>
                </div>
              </div>`;
          }).join("")}
        </div>

        <section class="process-section">
          <h2 class="section-heading">${pack.servicesPage.howTitle}</h2>
          <div class="process-grid">
            ${pack.servicesPage.steps
              .map(
                (st) => `
              <div class="process-card">
                <div class="process-num-row"><span class="process-num">${st.number}</span><span class="process-rule" aria-hidden="true"></span></div>
                <h3 class="process-title">${st.title}</h3>
                <p class="process-body">${st.body}</p>
              </div>`
              )
              .join("")}
          </div>
        </section>

        <section class="faq-section">
          <h2 class="section-heading">${pack.servicesPage.faqTitle}</h2>
          <div class="faq-list">
            ${pack.servicesPage.faqs
              .map(
                (f, i) => `
              <div class="faq-item ${i === 0 ? "is-open" : ""}">
                <button type="button" class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}">
                  <span>${f.q}</span><span class="faq-plus" aria-hidden="true">+</span>
                </button>
                <div class="faq-a">${f.a}</div>
              </div>`
              )
              .join("")}
          </div>
        </section>

        ${renderAirbnbSection()}
        ${renderWhatsappCtaBand()}
        ${renderFooter()}
      </section>
    `;
    bindFaqAccordions(appEl);
  }

  function renderServiceDetail(appEl, slug) {
    const svc = content.SERVICES.find((s) => s.slug === slug);
    if (!svc) return render404(appEl);
    const t = svc[contentLang];
    if (Track) Track.event("service_view", { service_slug: slug });

    const relSeries = svc.relatedSeries.map((sl) => data.series.find((x) => x.slug === sl)).filter(Boolean).map(locSeries);
    const relLocs = svc.suitableLocations.map((sl) => content.LOCATIONS.find((x) => x.slug === sl)).filter(Boolean);
    const bookingName = svc.bookingLabel[contentLang] || t.name;

    appEl.innerHTML = `
      <article class="sub-container">
        ${renderBreadcrumbs([
          { label: pack.nav.wall, href: url("/") },
          { label: pack.nav.services, href: url("/services") },
          { label: t.name }
        ])}
        <h1 class="display-title">${t.name}</h1>
        <p class="lead-copy" style="max-width:660px;">${t.lead}</p>
        <div class="cta-strip">
          <a href="${url("/book-a-shoot", `service=${encodeURIComponent(bookingName)}`)}" class="pill-btn pill-btn-dark">${pack.common.requestQuote}</a>
          <a href="${WA.quickUrl(pack, `${pack.booking.waLabels.service}: ${bookingName}`)}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="whatsapp_click" data-track-label="Service ${slug}">${pack.common.chatOnWhatsapp} &#8599;</a>
        </div>

        <div class="detail-hero">
          <img src="${asset(svc.hero)}" alt="${t.name} in Marrakech, Morocco" />
        </div>

        <section class="editorial-band" style="border-top:none;padding-top:0;">
          <div class="editorial-two-col">
            <div>
              <h2 class="editorial-h2">${pack.servicesPage.includedTitle}</h2>
              <p class="editorial-sub">${pack.common.customQuotationNote}</p>
            </div>
            <ul class="editorial-bullets">
              ${t.included.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </div>
        </section>

        ${
          relSeries.length
            ? `<section class="editorial-band">
                <h2 class="section-heading">${pack.servicesPage.portfolioTitle}</h2>
                <div class="work-grid">
                  ${relSeries
                    .map(
                      (s) => `
                    <a href="${url(`/work/${s.slug}`)}" class="work-card ${s.aspect === "landscape" ? "is-landscape" : "is-portrait"}">
                      <div class="work-card-img-wrap"><img src="${thumb(s.frames[0])}" alt="${s.title}" loading="lazy" /></div>
                      <div class="work-card-caption"><span class="work-card-name">${s.title}</span><span class="work-card-sub">${s.location}</span></div>
                    </a>`
                    )
                    .join("")}
                </div>
              </section>`
            : ""
        }

        <section class="editorial-band">
          <h2 class="section-heading">${pack.servicesPage.locationsTitle}</h2>
          <div class="editorial-three-col">
            ${relLocs
              .map(
                (loc) => `
              <a href="${url(`/locations/${loc.slug}`)}" class="media-tile">
                <div class="media-tile-img"><img src="${thumb(loc.hero)}" alt="${loc[contentLang].name}" loading="lazy" /></div>
                <h3 class="editorial-h3">${loc[contentLang].name}</h3>
                <p class="media-tile-desc">${loc[contentLang].shortDesc}</p>
              </a>`
              )
              .join("")}
          </div>
        </section>

        <section class="editorial-band">
          <h2 class="section-heading">${pack.servicesPage.faqTitle}</h2>
          <div class="faq-list">
            ${t.faqs
              .map(
                (f, i) => `
              <div class="faq-item ${i === 0 ? "is-open" : ""}">
                <button type="button" class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}">
                  <span>${f.q}</span><span class="faq-plus" aria-hidden="true">+</span>
                </button>
                <div class="faq-a">${f.a}</div>
              </div>`
              )
              .join("")}
          </div>
        </section>

        ${renderWhatsappCtaBand(`${pack.booking.waLabels.service}: ${bookingName}`)}
        ${renderFooter()}
      </article>
    `;
    bindFaqAccordions(appEl);
  }

  /* ------------------------------------------------------------------
     LOCATIONS INDEX & 7 LOCAL SEO LANDING PAGES
     ------------------------------------------------------------------ */
  function renderLocationsIndex(appEl) {
    appEl.innerHTML = `
      <section class="sub-container">
        ${renderBreadcrumbs([{ label: pack.nav.wall, href: url("/") }, { label: pack.nav.locations }])}
        <h1 class="display-title">${pack.locationsPage.title}</h1>
        <p class="lead-copy">${pack.locationsPage.lead}</p>

        <div class="editorial-three-col" style="margin-top:56px;">
          ${content.LOCATIONS.map((loc) => {
            const t = loc[contentLang];
            return `
              <a href="${url(`/locations/${loc.slug}`)}" class="media-tile">
                <div class="media-tile-img is-tall">
                  <img src="${thumb(loc.hero)}" alt="${t.name} photography in Morocco" loading="lazy" />
                </div>
                <h2 class="editorial-h3">${t.name}</h2>
                <p class="media-tile-desc">${t.shortDesc}</p>
              </a>`;
          }).join("")}
        </div>

        ${renderAirbnbSection()}
        ${renderWhatsappCtaBand()}
        ${renderFooter()}
      </section>
    `;
  }

  function renderLocationDetail(appEl, slug) {
    const loc = content.LOCATIONS.find((l) => l.slug === slug);
    if (!loc) return render404(appEl);
    const t = loc[contentLang];
    if (Track) Track.event("location_view", { location_slug: slug });

    const relSvcs = loc.relatedServices.map((sl) => content.SERVICES.find((x) => x.slug === sl)).filter(Boolean);
    const relSeries = loc.relatedSeries.map((sl) => data.series.find((x) => x.slug === sl)).filter(Boolean).map(locSeries);
    const locBooking = loc.bookingLabel[contentLang] || t.name;

    appEl.innerHTML = `
      <article class="sub-container">
        ${renderBreadcrumbs([
          { label: pack.nav.wall, href: url("/") },
          { label: pack.nav.locations, href: url("/locations") },
          { label: t.name }
        ])}
        <h1 class="display-title">${t.name}</h1>
        <p class="lead-copy" style="max-width:680px;">${t.description}</p>
        <div class="cta-strip">
          <a href="${url("/book-a-shoot", `location=${encodeURIComponent(locBooking)}`)}" class="pill-btn pill-btn-dark">${pack.common.requestQuote}</a>
          <a href="${WA.quickUrl(pack, `${pack.booking.waLabels.location}: ${locBooking}`)}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="whatsapp_click" data-track-label="Location ${slug}">${pack.common.chatOnWhatsapp} &#8599;</a>
        </div>

        <div class="detail-hero">
          <img src="${asset(loc.hero)}" alt="${t.name} — ${cfg.brand.name}" />
        </div>

        <section class="editorial-band" style="border-top:none;padding-top:0;">
          <div class="editorial-two-col">
            <div>
              <h2 class="editorial-h3" style="margin-bottom:18px;">${pack.locationsPage.opportunitiesTitle}</h2>
              <ul class="editorial-bullets">${t.opportunities.map((o) => `<li>${o}</li>`).join("")}</ul>
            </div>
            <div>
              <h2 class="editorial-h3" style="margin-bottom:18px;">${pack.locationsPage.visitorInfoTitle}</h2>
              <ul class="editorial-bullets">${t.visitorInfo.map((v) => `<li>${v}</li>`).join("")}</ul>
            </div>
          </div>
        </section>

        <section class="editorial-band">
          <h2 class="section-heading">${pack.locationsPage.relatedServicesTitle}</h2>
          <div class="editorial-list-table">
            ${relSvcs
              .map(
                (s) => `
              <div class="editorial-list-row">
                <a href="${url(`/services/${s.slug}`)}" class="editorial-row-title">${s[contentLang].name}</a>
                <p class="editorial-row-desc">${s[contentLang].shortDesc}</p>
                <a href="${url("/book-a-shoot", `service=${encodeURIComponent(s.bookingLabel[contentLang] || s[contentLang].name)}&location=${encodeURIComponent(locBooking)}`)}" class="pill-btn">${pack.common.requestQuoteShort}</a>
              </div>`
              )
              .join("")}
          </div>
        </section>

        ${
          relSeries.length
            ? `<section class="editorial-band">
                <h2 class="section-heading">${pack.locationsPage.portfolioTitle}</h2>
                <div class="work-grid">
                  ${relSeries
                    .map(
                      (s) => `
                    <a href="${url(`/work/${s.slug}`)}" class="work-card ${s.aspect === "landscape" ? "is-landscape" : "is-portrait"}">
                      <div class="work-card-img-wrap"><img src="${thumb(s.frames[0])}" alt="${s.title}" loading="lazy" /></div>
                      <div class="work-card-caption"><span class="work-card-name">${s.title}</span><span class="work-card-sub">${s.categoryLabel}, ${s.year}</span></div>
                    </a>`
                    )
                    .join("")}
                </div>
              </section>`
            : ""
        }

        ${
          t.faqs && t.faqs.length
            ? `<section class="editorial-band">
                <h2 class="section-heading">${pack.locationsPage.faqTitle}</h2>
                <div class="faq-list">
                  ${t.faqs
                    .map(
                      (f, i) => `
                    <div class="faq-item ${i === 0 ? "is-open" : ""}">
                      <button type="button" class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}">
                        <span>${f.q}</span><span class="faq-plus" aria-hidden="true">+</span>
                      </button>
                      <div class="faq-a">${f.a}</div>
                    </div>`
                    )
                    .join("")}
                </div>
              </section>`
            : ""
        }

        ${renderWhatsappCtaBand(`${pack.booking.waLabels.location}: ${locBooking}`)}
        ${renderFooter()}
      </article>
    `;
    bindFaqAccordions(appEl);
  }

  /* ------------------------------------------------------------------
     ABOUT ME PAGE — OUSSAMA ("BEHIND THE CAMERA")
     ------------------------------------------------------------------ */
  function renderAbout(appEl) {
    const a = pack.about;
    appEl.innerHTML = `
      <article class="sub-container">
        ${renderBreadcrumbs([{ label: pack.nav.wall, href: url("/") }, { label: pack.nav.about }])}
        <div class="about-layout">
          <div class="about-photo-wrap">
            <img src="${asset(data.studio.aboutPhoto)}" alt="${cfg.brand.photographer} — ${cfg.brand.name}" />
          </div>
          <div class="about-content">
            <div class="editorial-eyebrow">${a.eyebrow}</div>
            <h1 class="display-title">${a.title}</h1>
            <p class="about-lead">${a.intro[0]}</p>
            ${a.intro.slice(1).map((p) => `<p class="about-p">${p}</p>`).join("")}

            <div class="cta-strip" style="margin-top:34px;">
              <a href="${url("/book-a-shoot")}" class="pill-btn pill-btn-dark">${pack.common.requestQuote}</a>
              <a href="${WA.quickUrl(pack)}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="whatsapp_click" data-track-label="About Top">${pack.common.chatOnWhatsapp} &#8599;</a>
            </div>
          </div>
        </div>

        <!-- Philosophy & Behind the scenes imagery -->
        <section class="editorial-band">
          <div class="editorial-two-col">
            <div>
              <h2 class="editorial-h2">${a.philosophyTitle}</h2>
              <p class="editorial-sub">${a.philosophyText}</p>
            </div>
            <div class="editorial-two-col" style="gap:20px;">
              <div class="media-tile-img is-tall"><img src="${thumb("photos/personal-brand/vintage-library-notes/01.jpg")}" alt="Marrakech evening salon light" loading="lazy" /></div>
              <div class="media-tile-img is-tall"><img src="${thumb("photos/portraits/moorish-arch-duo/01.jpg")}" alt="Marrakech Medina arch light" loading="lazy" /></div>
            </div>
          </div>
        </section>

        <!-- Creative Approach -->
        <section class="editorial-band">
          <h2 class="section-heading">${a.approachTitle}</h2>
          <div class="editorial-three-col">
            ${a.approachItems
              .map(
                (item, i) => `
              <div>
                <div class="process-num-row"><span class="process-num">${i + 1}</span><span class="process-rule" aria-hidden="true"></span></div>
                <h3 class="process-title">${item.title}</h3>
                <p class="process-body">${item.body}</p>
              </div>`
              )
              .join("")}
          </div>
        </section>

        <!-- How shoots are organized + What clients can expect -->
        <section class="editorial-band">
          <div class="editorial-two-col">
            <div>
              <h2 class="editorial-h2">${a.expectTitle}</h2>
              <p class="editorial-sub">${pack.common.customQuotationNote}</p>
            </div>
            <ul class="editorial-bullets">
              ${a.expectItems.map((it) => `<li>${it}</li>`).join("")}
            </ul>
          </div>
        </section>

        ${renderGoogleSection()}
        ${renderAirbnbSection()}
        ${renderAirbnbSection()}
        ${renderWhatsappCtaBand()}
        ${renderFooter()}
      </article>
    `;
  }

  /* ------------------------------------------------------------------
     JOURNAL INDEX & 10 DEDICATED SEO ARTICLES
     ------------------------------------------------------------------ */
  let journalCat = "All";

  function renderJournalIndex(appEl) {
    const cats = ["All", ...new Set(journal.map((j) => j.category))];
    const list = journalCat === "All" ? journal : journal.filter((j) => j.category === journalCat);

    appEl.innerHTML = `
      <section class="sub-container">
        ${renderBreadcrumbs([{ label: pack.nav.wall, href: url("/") }, { label: pack.nav.journal }])}
        <h1 class="display-title">${pack.journalPage.title}</h1>
        <p class="lead-copy">${pack.journalPage.lead}</p>

        <div class="work-toolbar">
          <div class="filter-pills">
            ${cats
              .map(
                (c) => `
              <button type="button" class="filter-pill ${journalCat === c ? "is-active" : ""}" data-jcat="${c}">
                ${c === "All" ? pack.journalPage.allCategories : c}
              </button>`
              )
              .join("")}
          </div>
        </div>

        <div class="editorial-three-col">
          ${list
            .map((art) => {
              const t = art[contentLang];
              return `
              <a href="${url(`/journal/${art.slug}`)}" class="media-tile">
                <div class="media-tile-img">
                  <img src="${asset(art.hero)}" alt="${t.title}" loading="lazy" />
                </div>
                <div class="media-tile-meta"><span>${art.category}</span><span>&middot;</span><span>${art.readTime} ${pack.common.minRead}</span></div>
                <h2 class="editorial-h3">${t.title}</h2>
                <p class="media-tile-desc">${t.excerpt}</p>
              </a>`;
            })
            .join("")}
        </div>

        ${renderAirbnbSection()}
        ${renderWhatsappCtaBand()}
        ${renderFooter()}
      </section>
    `;

    appEl.querySelectorAll("[data-jcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        journalCat = btn.dataset.jcat;
        renderJournalIndex(appEl);
      });
    });
  }

  function renderJournalArticle(appEl, slug) {
    const art = journal.find((j) => j.slug === slug);
    if (!art) return render404(appEl);
    const t = art[contentLang];
    if (Track) Track.event("journal_view", { article_slug: slug });

    const relSvcs = art.relatedServices.map((sl) => content.SERVICES.find((x) => x.slug === sl)).filter(Boolean);
    const relLocs = art.relatedLocations.map((sl) => content.LOCATIONS.find((x) => x.slug === sl)).filter(Boolean);
    const more = journal.filter((j) => j.slug !== slug).slice(0, 3);

    appEl.innerHTML = `
      <article class="sub-container">
        ${renderBreadcrumbs([
          { label: pack.nav.wall, href: url("/") },
          { label: pack.nav.journal, href: url("/journal") },
          { label: t.title }
        ])}
        <div class="editorial-eyebrow">${art.category} &middot; ${art.readTime} ${pack.common.minRead}</div>
        <h1 class="display-title" style="font-size:clamp(42px,6.8vw,96px);">${t.title}</h1>
        <p class="lead-copy" style="max-width:680px;">${t.excerpt}</p>

        <div class="detail-hero">
          <img src="${asset(art.hero)}" alt="${t.title}" />
        </div>

        <div class="article-body">
          ${t.sections.map((s) => `<h2>${s.h}</h2><p>${s.p}</p>`).join("")}
        </div>

        <section class="editorial-band">
          <div class="editorial-two-col">
            <div>
              <div class="editorial-eyebrow">${pack.journalPage.relatedServices}</div>
              <div class="cta-strip" style="margin-top:8px;">
                ${relSvcs.map((s) => `<a href="${url(`/services/${s.slug}`)}" class="pill-btn">${s[contentLang].name}</a>`).join("")}
              </div>
            </div>
            <div>
              <div class="editorial-eyebrow">${pack.journalPage.relatedLocations}</div>
              <div class="cta-strip" style="margin-top:8px;">
                ${relLocs.map((l) => `<a href="${url(`/locations/${l.slug}`)}" class="pill-btn">${l[contentLang].name}</a>`).join("")}
              </div>
            </div>
          </div>
        </section>

        ${renderWhatsappCtaBand(`Guide: ${t.title}`)}

        <section class="editorial-band">
          <h2 class="section-heading">${pack.journalPage.moreArticles}</h2>
          <div class="editorial-three-col">
            ${more
              .map(
                (m) => `
              <a href="${url(`/journal/${m.slug}`)}" class="media-tile">
                <div class="media-tile-img"><img src="${thumb(m.hero)}" alt="${m[contentLang].title}" loading="lazy" /></div>
                <h3 class="editorial-h3">${m[contentLang].title}</h3>
                <p class="media-tile-desc">${m[contentLang].excerpt}</p>
              </a>`
              )
              .join("")}
          </div>
        </section>

        ${renderFooter()}
      </article>
    `;
  }

  /* ------------------------------------------------------------------
     BOOK A SHOOT — INTERACTIVE WHATSAPP CUSTOM QUOTATION SYSTEM
     ------------------------------------------------------------------ */
  function renderBook(appEl) {
    const floatWa = document.getElementById("floating-wa");
    if (floatWa) floatWa.style.display = "none";
    const b = pack.booking;
    const params = new URLSearchParams(location.search || "");
    const preService = params.get("service") || "";
    const preLocation = params.get("location") || "";

    const matchOption = (options, needle) => {
      if (!needle) return "";
      const low = needle.toLowerCase();
      return options.find((o) => o.toLowerCase().includes(low) || low.includes(o.toLowerCase())) || "";
    };

    const initService = matchOption(b.serviceOptions, preService) || b.serviceOptions[0];
    const initLocation = matchOption(b.locationOptions, preLocation) || b.locationOptions[0];
    const initDuration = b.durations[1] || b.durations[0];
    const sec = b.sections || { choose: "Choose your shoot", details: "Date & your details", send: "Review & send" };
    const tapHint = b.tapHint || "Click to select";
    const copyLabel = b.copyBtn || "Copy text";
    const copiedLabel = b.copiedBtn || "Copied ✓";

    const waSvg = `<svg class="btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`;
    const mailSvg = `<svg class="btn-icon" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>`;

    appEl.innerHTML = `
      <section class="sub-container">
        ${renderBreadcrumbs([{ label: pack.nav.wall, href: url("/") }, { label: pack.nav.book }])}
        <div class="book-layout">
          <div class="book-intro">
            <h1 class="display-title book-title">${b.title.replace("\n", "<br />")}</h1>
            <p class="lead-copy">${b.lead}</p>

            <div class="book-editorial-preview">
              <img src="${thumb("photos/couples/candlelit-couples/01.jpg")}" alt="Marrakech Photography session" loading="eager" />
            </div>

            <ol class="book-steps">
              ${b.steps.map((s, i) => `<li><span class="book-step-num">${i + 1}</span><span>${s}</span></li>`).join("")}
            </ol>

            <div class="book-direct-card">
              <div class="book-direct-label">${b.directLabel}</div>
              <div class="book-direct-actions">
                <a href="${WA.quickUrl(pack)}" target="_blank" rel="noopener noreferrer" class="book-direct-btn is-primary" data-track="whatsapp_click" data-track-label="Book Sidebar">
                  <span class="wa-dot" aria-hidden="true"></span>
                  <span>WhatsApp · ${cfg.contact.whatsappDisplay}</span>
                  <span class="btn-arrow" aria-hidden="true">&#8599;</span>
                </a>
                <a href="mailto:${cfg.contact.email}" class="book-direct-btn">
                  ${mailSvg}
                  <span>${cfg.contact.email}</span>
                </a>
              </div>
              <div class="book-direct-sub">
                <a href="${airbnbHref("services")}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-airbnb" data-track="airbnb_services_click">Airbnb Services &#8599;</a>
                <a href="${airbnbHref("experiences")}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-airbnb" data-track="airbnb_experiences_click">Airbnb Experiences &#8599;</a>
                <a href="${cfg.contact.instagramUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="instagram_click">Instagram &#8599;</a>
                ${cfg.integrations.googleBusinessUrl ? `<a href="${cfg.integrations.googleBusinessUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn" data-track="google_business_click">Google Business &#8599;</a>` : ""}
              </div>
              <div class="book-direct-loc">${pack.common.serviceArea}</div>
            </div>
          </div>

          <div class="book-form-col">
            <form class="book-sheet" id="wa-quote-form" novalidate>
              <input type="hidden" id="q-service" name="service" value="${initService}" />
              <input type="hidden" id="q-location" name="location" value="${initLocation}" />
              <input type="hidden" id="q-duration" name="duration" value="${initDuration}" />

              <!-- SECTION 01: CLICKABLE OPTIONS -->
              <div class="book-section">
                <div class="book-section-head">
                  <span class="book-section-badge">01</span>
                  <h2 class="book-section-title">${sec.choose}</h2>
                  <span class="book-tap-pill">${tapHint}</span>
                </div>

                <div class="field-group">
                  <div class="field-label-row">
                    <span class="field-label">${b.fields.service} <span class="field-req">*</span></span>
                  </div>
                  <div class="choice-grid" data-choice-target="q-service" role="radiogroup" aria-label="${b.fields.service}">
                    ${b.serviceOptions.map((o) => `
                      <button type="button" class="choice-chip ${o === initService ? "is-selected" : ""}" data-value="${o.replace(/"/g, "&quot;")}" role="radio" aria-checked="${o === initService ? "true" : "false"}">
                        <span class="choice-check" aria-hidden="true">&#10003;</span>
                        <span>${o}</span>
                      </button>
                    `).join("")}
                  </div>
                </div>

                <div class="field-group">
                  <div class="field-label-row">
                    <span class="field-label">${b.fields.location} <span class="field-req">*</span></span>
                  </div>
                  <div class="choice-grid" data-choice-target="q-location" role="radiogroup" aria-label="${b.fields.location}">
                    ${b.locationOptions.map((o) => `
                      <button type="button" class="choice-chip ${o === initLocation ? "is-selected" : ""}" data-value="${o.replace(/"/g, "&quot;")}" role="radio" aria-checked="${o === initLocation ? "true" : "false"}">
                        <span class="choice-check" aria-hidden="true">&#10003;</span>
                        <span>${o}</span>
                      </button>
                    `).join("")}
                  </div>
                </div>

                <div class="field-group">
                  <div class="field-label-row">
                    <span class="field-label">${b.fields.duration}</span>
                  </div>
                  <div class="choice-grid is-compact" data-choice-target="q-duration" role="radiogroup" aria-label="${b.fields.duration}">
                    ${b.durations.map((d) => `
                      <button type="button" class="choice-chip ${d === initDuration ? "is-selected" : ""}" data-value="${d.replace(/"/g, "&quot;")}" role="radio" aria-checked="${d === initDuration ? "true" : "false"}">
                        <span class="choice-check" aria-hidden="true">&#10003;</span>
                        <span>${d}</span>
                      </button>
                    `).join("")}
                  </div>
                </div>
              </div>

              <!-- SECTION 02: CLEAR BOXED INPUTS -->
              <div class="book-section">
                <div class="book-section-head">
                  <span class="book-section-badge">02</span>
                  <h2 class="book-section-title">${sec.details}</h2>
                </div>

                <div class="form-two-col">
                  <div class="field-group">
                    <label class="field-label" for="q-date">${b.fields.date}</label>
                    <input class="field-input" id="q-date" name="date" type="date" />
                  </div>

                  <div class="field-group">
                    <label class="field-label" for="q-participants">${b.fields.participants}</label>
                    <input class="field-input" id="q-participants" name="participants" type="text" inputmode="numeric" placeholder="${b.placeholders.participants}" />
                  </div>
                </div>

                <div class="form-two-col">
                  <div class="field-group">
                    <label class="field-label" for="q-name">${b.fields.name}</label>
                    <input class="field-input" id="q-name" name="name" type="text" placeholder="${b.placeholders.name}" autocomplete="name" />
                  </div>

                  <div class="field-group">
                    <label class="field-label" for="q-country">${b.fields.country}</label>
                    <input class="field-input" id="q-country" name="country" type="text" placeholder="${b.placeholders.country}" autocomplete="country-name" />
                  </div>
                </div>

                <div class="field-group">
                  <label class="field-label" for="q-req">${b.fields.requirements}</label>
                  <input class="field-input" id="q-req" name="requirements" type="text" placeholder="${b.placeholders.requirements}" />
                </div>

                <div class="field-group">
                  <label class="field-label" for="q-message">${b.fields.message}</label>
                  <textarea class="field-textarea" id="q-message" name="message" placeholder="${b.placeholders.message}"></textarea>
                </div>
              </div>

              <!-- SECTION 03: LIVE PREVIEW & CLEAR ACTION BUTTONS -->
              <div class="book-section is-last">
                <div class="book-section-head">
                  <span class="book-section-badge">03</span>
                  <h2 class="book-section-title">${sec.send}</h2>
                </div>

                <div class="wa-preview-card">
                  <div class="wa-preview-header">
                    <span class="wa-preview-title">
                      <span class="wa-dot" aria-hidden="true"></span>
                      <span>${b.previewLabel}</span>
                    </span>
                    <button type="button" class="wa-copy-btn" id="wa-copy-btn">${copyLabel}</button>
                  </div>
                  <div class="wa-preview-box" id="wa-preview-box"></div>
                </div>

                <div class="form-error" id="wa-form-error">${b.validationMsg}</div>

                <div class="book-submit-row">
                  <a href="#" target="_blank" rel="noopener noreferrer" class="book-wa-cta" id="wa-open-btn">
                    <span class="book-wa-badge" aria-hidden="true">${waSvg}</span>
                    <span class="book-wa-text">${b.submitWhatsapp}</span>
                    <span class="btn-arrow" aria-hidden="true">&#8599;</span>
                  </a>
                  <a href="#" class="book-email-cta" id="email-fallback-btn">
                    ${mailSvg}
                    <span>${b.submitEmail}</span>
                  </a>
                </div>
                <p class="book-privacy-note">${b.privacyHint}</p>
              </div>
            </form>
          </div>
        </div>
        ${renderFooter()}
      </section>
    `;

    const form = document.getElementById("wa-quote-form");
    const previewBox = document.getElementById("wa-preview-box");
    const waBtn = document.getElementById("wa-open-btn");
    const emailBtn = document.getElementById("email-fallback-btn");
    const copyBtn = document.getElementById("wa-copy-btn");
    const errEl = document.getElementById("wa-form-error");
    let started = false;

    const readFields = () => ({
      service: document.getElementById("q-service").value.trim(),
      location: document.getElementById("q-location").value.trim(),
      date: document.getElementById("q-date").value.trim(),
      participants: document.getElementById("q-participants").value.trim(),
      duration: document.getElementById("q-duration").value.trim(),
      name: document.getElementById("q-name").value.trim(),
      country: document.getElementById("q-country").value.trim(),
      requirements: document.getElementById("q-req").value.trim(),
      message: document.getElementById("q-message").value.trim()
    });

    const syncPreview = () => {
      const f = readFields();
      const msg = WA.buildMessage(f, pack);
      previewBox.textContent = msg;
      waBtn.href = WA.buildUrl(msg);
      const subj = encodeURIComponent(`Marrakech Photography Inquiry — ${f.service || "Photoshoot"}`);
      emailBtn.href = `mailto:${cfg.contact.email}?subject=${subj}&body=${encodeURIComponent(msg)}`;
    };

    // Wire tactile choice chips
    form.querySelectorAll(".choice-grid").forEach((group) => {
      const targetId = group.dataset.choiceTarget;
      const hiddenInput = document.getElementById(targetId);
      group.addEventListener("click", (e) => {
        const chip = e.target.closest(".choice-chip");
        if (!chip) return;
        group.querySelectorAll(".choice-chip").forEach((btn) => {
          const active = btn === chip;
          btn.classList.toggle("is-selected", active);
          btn.setAttribute("aria-checked", active ? "true" : "false");
        });
        hiddenInput.value = chip.dataset.value || "";
        if (!started && Track) {
          started = true;
          Track.event("inquiry_start", { page: "book-a-shoot" });
        }
        errEl.classList.remove("is-visible");
        syncPreview();
      });
    });

    // Copy message button
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const txt = previewBox.textContent || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).catch(() => {});
        }
        copyBtn.textContent = copiedLabel;
        copyBtn.classList.add("is-copied");
        setTimeout(() => {
          copyBtn.textContent = copyLabel;
          copyBtn.classList.remove("is-copied");
        }, 1800);
      });
    }

    form.addEventListener("input", () => {
      if (!started && Track) {
        started = true;
        Track.event("inquiry_start", { page: "book-a-shoot" });
      }
      errEl.classList.remove("is-visible");
      syncPreview();
    });
    form.addEventListener("change", syncPreview);

    waBtn.addEventListener("click", (e) => {
      const f = readFields();
      if (!f.service || !f.location) {
        e.preventDefault();
        errEl.classList.add("is-visible");
        return;
      }
      syncPreview();
      if (Track) {
        Track.event("inquiry_complete", { method: "whatsapp", service: f.service, location: f.location });
        Track.event("whatsapp_click", { source: "quotation_builder", service: f.service });
      }
    });

    emailBtn.addEventListener("click", () => {
      const f = readFields();
      if (Track) Track.event("inquiry_complete", { method: "email", service: f.service, location: f.location });
    });

    syncPreview();
  }

  /* ------------------------------------------------------------------
     PRIVACY POLICY, TERMS & CONDITIONS, AND 404
     ------------------------------------------------------------------ */
  function renderPrivacy(appEl) {
    const leg = pack.legal || {};
    const sections = leg.privacySections || [];
    appEl.innerHTML = `
      <section class="sub-container">
        ${renderBreadcrumbs([{ label: pack.nav.wall, href: url("/") }, { label: leg.privacyTitle || "Privacy Policy" }])}
        <h1 class="display-title">${leg.privacyTitle || "Privacy Policy"}</h1>
        <div class="prose-wrap">
          <p>${leg.privacyIntro || ""}</p>
          ${sections.map((s) => `<h2>${s.h}</h2><p>${s.p}</p>`).join("")}
        </div>
        ${renderFooter()}
      </section>
    `;
  }

  function renderTerms(appEl) {
    const leg = pack.legal || {};
    const sections = leg.termsSections || [];
    appEl.innerHTML = `
      <section class="sub-container">
        ${renderBreadcrumbs([{ label: pack.nav.wall, href: url("/") }, { label: leg.termsTitle || "Terms & Conditions" }])}
        <h1 class="display-title">${leg.termsTitle || "Terms & Conditions"}</h1>
        <div class="prose-wrap">
          <p>${leg.termsIntro || ""}</p>
          ${sections.map((s) => `<h2>${s.h}</h2><p>${s.p}</p>`).join("")}
        </div>
        ${renderFooter()}
      </section>
    `;
  }

  function render404(appEl) {
    const leg = pack.legal || {};
    appEl.innerHTML = `
      <section class="sub-container not-found-page">
        <h1 class="display-title">404</h1>
        <p class="lead-copy">${leg.notFoundDesc || "That frame is missing from the roll. Return to the wall or browse all series."}</p>
        <div class="not-found-actions">
          <a href="${url("/")}" class="pill-btn pill-btn-dark">${pack.nav.backToWall}</a>
          <a href="${url("/work")}" class="pill-btn">${pack.common.viewAllWork}</a>
        </div>
        ${renderFooter()}
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     ROUTE DISPATCHER (Works on Static SEO Pages & Root Wall)
     ------------------------------------------------------------------ */
  function renderPage() {
    const appEl = document.getElementById("app");
    if (!appEl) return;

    window.Wall.unmount();
    const r = PAGE_ROUTE.replace(/\/+$/, "") || "/";

    if (r === "/") {
      renderHome(appEl);
      return;
    }

    body.classList.remove("page-home", "explore-open");
    body.classList.add("page-sub");

    if (r === "/work") {
      body.classList.remove("show-back");
      renderWork(appEl);
    } else if (r.startsWith("/work/")) {
      body.classList.add("show-back");
      renderSeries(appEl, r.slice("/work/".length));
    } else if (r === "/services") {
      body.classList.remove("show-back");
      renderServicesIndex(appEl);
    } else if (r.startsWith("/services/")) {
      body.classList.add("show-back");
      renderServiceDetail(appEl, r.slice("/services/".length));
    } else if (r === "/locations") {
      body.classList.remove("show-back");
      renderLocationsIndex(appEl);
    } else if (r.startsWith("/locations/")) {
      body.classList.add("show-back");
      renderLocationDetail(appEl, r.slice("/locations/".length));
    } else if (r === "/about") {
      body.classList.remove("show-back");
      renderAbout(appEl);
    } else if (r === "/journal") {
      body.classList.remove("show-back");
      renderJournalIndex(appEl);
    } else if (r.startsWith("/journal/")) {
      body.classList.add("show-back");
      renderJournalArticle(appEl, r.slice("/journal/".length));
    } else if (r === "/book-a-shoot" || r === "/book") {
      body.classList.add("show-back");
      renderBook(appEl);
    } else if (r === "/privacy-policy" || r === "/privacy") {
      body.classList.add("show-back");
      renderPrivacy(appEl);
    } else if (r === "/terms") {
      body.classList.add("show-back");
      renderTerms(appEl);
    } else {
      body.classList.remove("show-back");
      render404(appEl);
    }
  }

  if (handleLegacyHash()) return;
  hydrateChromeAndMenu();
  renderPage();

  if (Track) {
    Track.bindTracking();
    Track.init(pack);
    if (document.referrer && /google\.|bing\.|duckduckgo\.|yahoo\./i.test(document.referrer)) {
      Track.event("organic_landing_view", { referrer: document.referrer, route: PAGE_ROUTE });
    }
  }
})();
