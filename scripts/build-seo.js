#!/usr/bin/env node
/**
 * MARRAKECH PHOTOGRAPHY — Static Multilingual SEO Generator
 * Generates crawlable static HTML pages for /en/, /fr/, /ar/ (and root /index.html),
 * complete with unique titles, descriptions, canonical, hreflang, Open Graph,
 * factual JSON-LD structured data, pre-rendered semantic HTML for crawlers,
 * sitemap.xml (with hreflang + image sitemap tags), and robots.txt.
 *
 * Usage: node scripts/build-seo.js
 */
const fs = require("fs");
const path = require("path");

const ROOT_DIR = path.resolve(__dirname, "..");
const cfg = require(path.join(ROOT_DIR, "js/config.js"));
const data = require(path.join(ROOT_DIR, "js/data.js"));
const content = require(path.join(ROOT_DIR, "js/content.js"));
const journal = require(path.join(ROOT_DIR, "js/journal.js"));
const i18n = require(path.join(ROOT_DIR, "js/i18n.js"));

const SITE_URL = cfg.siteUrl.replace(/\/+$/, "");
const LANGS = cfg.i18n.seoLanguages || ["en", "fr", "ar"];
const TODAY = new Date().toISOString().slice(0, 10);

function esc(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function writeOut(relPath, html) {
  const full = path.join(ROOT_DIR, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, "utf8");
}

function canonicalFor(lang, route) {
  const clean = route.replace(/^\/+|\/+$/g, "");
  if (!lang) return `${SITE_URL}/`;
  return clean ? `${SITE_URL}/${lang}/${clean}/` : `${SITE_URL}/${lang}/`;
}

function rootPrefixFor(outRelPath) {
  const depth = outRelPath.split("/").length - 1;
  return depth === 0 ? "" : "../".repeat(depth);
}

function buildJsonLd(lang, route, meta, pack) {
  const graphs = [];
  const sameAs = [cfg.contact.instagramUrl, cfg.integrations.googleBusinessUrl].filter(Boolean);
  if (cfg.integrations.airbnbServices.url) sameAs.push(cfg.integrations.airbnbServices.url);
  if (cfg.integrations.airbnbExperiences.url) sameAs.push(cfg.integrations.airbnbExperiences.url);

  // LocalBusiness / ProfessionalService (factual only — zero invented ratings/prices)
  graphs.push({
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#business`,
    name: cfg.brand.name,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/photos/editorial/velvet-tailoring/01.jpg`,
    telephone: cfg.contact.whatsappDisplay,
    email: cfg.contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: cfg.brand.city,
      addressCountry: "MA"
    },
    areaServed: [
      "Marrakech",
      "Agafay Desert",
      "Palmeraie",
      "Ourika Valley",
      "Atlas Mountains",
      "Essaouira",
      "Morocco"
    ],
    founder: {
      "@type": "Person",
      "@id": `${SITE_URL}/#photographer`,
      name: cfg.brand.photographer,
      jobTitle: "Photographer",
      worksFor: { "@id": `${SITE_URL}/#business` }
    },
    sameAs
  });

  if (meta.breadcrumbs && meta.breadcrumbs.length) {
    graphs.push({
      "@type": "BreadcrumbList",
      itemListElement: meta.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        item: b.url
      }))
    });
  }

  if (meta.schemaType === "Service" && meta.serviceObj) {
    graphs.push({
      "@type": "Service",
      name: meta.serviceObj.name,
      description: meta.description,
      serviceType: meta.serviceObj.name,
      provider: { "@id": `${SITE_URL}/#business` },
      areaServed: cfg.brand.serviceArea,
      url: meta.canonical
    });
  }

  if (meta.schemaType === "Article" && meta.articleObj) {
    graphs.push({
      "@type": "Article",
      headline: meta.articleObj.title,
      description: meta.description,
      image: meta.ogImage,
      datePublished: meta.articleObj.date,
      dateModified: TODAY,
      inLanguage: lang || "en",
      author: { "@id": `${SITE_URL}/#photographer` },
      publisher: { "@id": `${SITE_URL}/#business` },
      mainEntityOfPage: meta.canonical
    });
  }

  if (meta.faqs && meta.faqs.length) {
    graphs.push({
      "@type": "FAQPage",
      mainEntity: meta.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graphs });
}

function renderHtmlPage({ outRelPath, lang, route, title, description, ogImage, schemaType, serviceObj, articleObj, faqs, breadcrumbs, staticMainHtml }) {
  const effectiveLang = lang || "en";
  const pack = i18n.getPack(effectiveLang);
  const dir = pack.dir || "ltr";
  const rootPrefix = rootPrefixFor(outRelPath);
  const canonical = canonicalFor(lang || "en", route);
  const ogImgAbs = ogImage ? `${SITE_URL}/${ogImage.replace(/^\/+/, "")}` : `${SITE_URL}/photos/editorial/velvet-tailoring/01.jpg`;
  const isHome = route === "/";

  const hreflangs = LANGS.map(
    (l) => `  <link rel="alternate" hreflang="${l}" href="${esc(canonicalFor(l, route))}" />`
  ).join("\n");

  const gscMeta = cfg.analytics.searchConsoleVerification
    ? `\n  <meta name="google-site-verification" content="${esc(cfg.analytics.searchConsoleVerification)}" />`
    : "";

  const fontLink =
    effectiveLang === "ar"
      ? "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Schibsted+Grotesk:wght@400;500;600&display=swap"
      : "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Schibsted+Grotesk:wght@400;500;600&display=swap";

  const jsonLd = buildJsonLd(
    effectiveLang,
    route,
    { canonical, description, ogImage: ogImgAbs, schemaType, serviceObj, articleObj, faqs, breadcrumbs },
    pack
  );

  const langMeta = (cfg.i18n.languages || []).find((l) => l.code === effectiveLang) || { locale: "en_US" };
  const ogLocale = langMeta.locale || "en_US";
  const ogLocaleAlts = (cfg.i18n.languages || [])
    .filter((l) => l.code !== effectiveLang && l.locale)
    .map((l) => `  <meta property="og:locale:alternate" content="${l.locale}" />`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="${esc(pack.htmlLang || effectiveLang)}" dir="${dir}" data-lang="${effectiveLang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="theme-color" content="#9d9b95" />${gscMeta}
  <link rel="canonical" href="${esc(canonical)}" />
${hreflangs}
  <link rel="alternate" hreflang="x-default" href="${esc(canonicalFor("en", route))}" />
  <meta property="og:type" content="${schemaType === "Article" ? "article" : "website"}" />
  <meta property="og:locale" content="${ogLocale}" />
${ogLocaleAlts}
  <meta property="og:site_name" content="${esc(cfg.brand.name)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonical)}" />
  <meta property="og:image" content="${esc(ogImgAbs)}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${esc(ogImgAbs)}" />
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230b0b0a'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-weight='800' font-size='28'%3EMP%3C/text%3E%3C/svg%3E" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${fontLink}" rel="stylesheet" />
  <link rel="stylesheet" href="${rootPrefix}css/styles.css" />
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body class="${isHome ? "page-home" : "page-sub"}" data-root="${rootPrefix}" data-lang="${effectiveLang}" data-route="${esc(route)}">
  <!-- Persistent top navigation chrome -->
  <header class="site-chrome" id="site-chrome">
    <a href="${rootPrefix}${effectiveLang}/" class="brand-pill" id="brand-pill" aria-label="${esc(cfg.brand.name)}">
      ${esc(cfg.brand.name)}
    </a>
    <button type="button" class="back-pill" id="back-pill" aria-label="${esc(pack.nav.back)}">
      <span aria-hidden="true">${dir === "rtl" ? "&rarr;" : "&larr;"}</span> ${esc(pack.nav.back)}
    </button>

    <div class="chrome-right">
      <div class="lang-switcher" id="lang-switcher">
        <button type="button" class="lang-btn" id="lang-btn" aria-haspopup="true" aria-expanded="false" aria-label="${esc(pack.common.language)}">
          <span>${effectiveLang.toUpperCase()}</span><span aria-hidden="true">&#9662;</span>
        </button>
        <div class="lang-dropdown" id="lang-dropdown" role="menu"></div>
      </div>

      <a href="${rootPrefix}${effectiveLang}/book-a-shoot/" class="chrome-wa-pill" id="chrome-wa-pill" data-track="whatsapp_click" data-track-label="Top Chrome">
        <span class="wa-dot" aria-hidden="true"></span><span>${esc(pack.nav.whatsapp)}</span>
      </a>

      <button type="button" class="menu-trigger" id="menu-trigger" aria-label="${esc(pack.nav.menuOpen)}" aria-expanded="false" aria-controls="menu-overlay">
        <span class="menu-icon" aria-hidden="true">
          <span class="line line-1"></span>
          <span class="line line-2"></span>
        </span>
      </button>
    </div>
  </header>

  <!-- Main view mount (pre-rendered semantic HTML for crawlers, hydrated by app.js) -->
  <main id="app" aria-live="polite">
${staticMainHtml}
  </main>

  <!-- Floating subtle WhatsApp action -->
  <a href="https://wa.me/${esc(cfg.contact.whatsappRaw)}" target="_blank" rel="noopener noreferrer" class="floating-wa" id="floating-wa" data-track="whatsapp_click" data-track-label="Floating Button">
    <span class="wa-dot" aria-hidden="true"></span><span>${esc(pack.common.chatOnWhatsapp)}</span>
  </a>

  <!-- Global Menu Overlay -->
  <div class="menu-overlay" id="menu-overlay" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Site navigation and studio details">
    <div class="menu-inner">
      <nav class="menu-nav" aria-label="Primary navigation">
        <ul class="menu-links" id="menu-links"></ul>
        <div class="menu-footer">
          <span id="menu-copyright">&copy; ${esc(cfg.brand.copyrightYear)} ${esc(cfg.brand.name)}</span>
          <a href="${rootPrefix}${effectiveLang}/privacy-policy/" class="text-link" id="menu-privacy-link">${esc(pack.nav.privacy)}</a>
          <a href="${rootPrefix}${effectiveLang}/terms/" class="text-link" id="menu-terms-link">${esc(pack.nav.terms)}</a>
        </div>
      </nav>

      <aside class="menu-meta">
        <div class="menu-section">
          <div class="menu-label" id="menu-price-label">${esc(pack.common.quotationModel)}</div>
          <div class="menu-price-list" id="menu-price-list"></div>
          <a href="${rootPrefix}${effectiveLang}/services/" class="text-link menu-process-link" id="menu-process-link">${esc(pack.nav.pricesProcess)}</a>
        </div>

        <div class="menu-section menu-studio">
          <div class="menu-label" id="menu-studio-label">${esc(pack.common.studio)}</div>
          <div class="menu-contacts" id="menu-contacts"></div>
        </div>
      </aside>
    </div>
  </div>

  <!-- Fullscreen Lightbox / Filmstrip Viewer -->
  <div class="viewer" id="viewer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Full screen image viewer">
    <div class="viewer-ambient" id="viewer-ambient"></div>
    <div class="viewer-scrim"></div>

    <div class="viewer-top">
      <div class="viewer-meta">
        <h2 class="viewer-title" id="viewer-title"></h2>
        <div class="viewer-sub" id="viewer-sub-1"></div>
        <div class="viewer-sub viewer-sub-muted" id="viewer-sub-2"></div>
      </div>
      <button type="button" class="viewer-close" id="viewer-close" aria-label="Close full screen viewer">
        <span class="close-x" aria-hidden="true"></span>
      </button>
    </div>

    <div class="viewer-stage" id="viewer-stage">
      <button type="button" class="viewer-arrow viewer-prev" id="viewer-prev" aria-label="Previous image">
        <span aria-hidden="true">&lsaquo;</span>
      </button>
      <div class="viewer-frame-wrap" id="viewer-frame-wrap">
        <img class="viewer-image is-current" id="viewer-image" alt="" draggable="false" />
        <img class="viewer-image" id="viewer-image-b" alt="" draggable="false" aria-hidden="true" />
      </div>
      <button type="button" class="viewer-arrow viewer-next" id="viewer-next" aria-label="Next image">
        <span aria-hidden="true">&rsaquo;</span>
      </button>
      <div class="viewer-cursor" id="viewer-cursor" aria-hidden="true">
        <span id="viewer-cursor-glyph">&rarr;</span>
      </div>
    </div>

    <div class="viewer-bottom">
      <div class="viewer-counter" id="viewer-counter">1 / 4</div>
      <div class="viewer-filmstrip" id="viewer-filmstrip" role="tablist" aria-label="Series frames"></div>
      <div class="viewer-actions">
        <a href="${rootPrefix}${effectiveLang}/work/" class="viewer-link" id="viewer-open-series">${esc(pack.common.openSeries)}</a>
        <a href="${rootPrefix}${effectiveLang}/book-a-shoot/" class="viewer-link" id="viewer-book">${esc(pack.nav.book)}</a>
      </div>
    </div>
  </div>

  <!-- Floating Cursor Preview for Work Index -->
  <div class="index-preview" id="index-preview" aria-hidden="true">
    <img id="index-preview-img" alt="" />
  </div>

  <script defer src="${rootPrefix}js/config.js"></script>
  <script defer src="${rootPrefix}js/i18n-extra.js"></script>
  <script defer src="${rootPrefix}js/i18n.js"></script>
  <script defer src="${rootPrefix}js/data.js"></script>
  <script defer src="${rootPrefix}js/content.js"></script>
  <script defer src="${rootPrefix}js/content-i18n.js"></script>
  <script defer src="${rootPrefix}js/journal.js"></script>
  <script defer src="${rootPrefix}js/journal-i18n.js"></script>
  <script defer src="${rootPrefix}js/analytics.js"></script>
  <script defer src="${rootPrefix}js/whatsapp.js"></script>
  <script defer src="${rootPrefix}js/viewer.js"></script>
  <script defer src="${rootPrefix}js/wall.js"></script>
  <script defer src="${rootPrefix}js/app.js"></script>
</body>
</html>`;
}

// Track all generated pages for sitemap.xml
const sitemapEntries = [];

function registerPage(spec) {
  const html = renderHtmlPage(spec);
  writeOut(spec.outRelPath, html);
  if (spec.includeInSitemap !== false) {
    sitemapEntries.push({
      lang: spec.lang || "en",
      route: spec.route,
      loc: canonicalFor(spec.lang || "en", spec.route),
      image: spec.ogImage ? `${SITE_URL}/${spec.ogImage}` : null,
      title: spec.title
    });
  }
}

// 1. Root index.html (Preserves exact Wall homepage at root URL + legacy hash redirects)
const enPack = i18n.getPack("en");
registerPage({
  outRelPath: "index.html",
  lang: "en",
  route: "/",
  title: enPack.home.seoTitle,
  description: enPack.home.seoDesc,
  ogImage: "photos/editorial/velvet-tailoring/01.jpg",
  includeInSitemap: false, // canonical is /en/
  staticMainHtml: `    <section class="sub-container">
      <h1>${esc(cfg.brand.name)} — ${esc(cfg.brand.serviceArea)}</h1>
      <p>${esc(enPack.home.seoDesc)}</p>
      <p><a href="en/work/">Portfolio</a> · <a href="en/services/">Services</a> · <a href="en/locations/">Locations</a> · <a href="en/about/">About Oussama</a> · <a href="en/journal/">Journal</a> · <a href="en/book-a-shoot/">Book a Shoot</a></p>
    </section>`
});

// 2. Generate complete localized static SEO trees for EN, FR, AR
for (const lang of LANGS) {
  const pack = i18n.getPack(lang);
  const homeUrl = canonicalFor(lang, "/");

  // Home (/{lang}/)
  registerPage({
    outRelPath: `${lang}/index.html`,
    lang,
    route: "/",
    title: pack.home.seoTitle,
    description: pack.home.seoDesc,
    ogImage: "photos/editorial/velvet-tailoring/01.jpg",
    staticMainHtml: `    <section class="sub-container">
      <h1>${esc(cfg.brand.name)}</h1>
      <p>${esc(pack.home.seoDesc)}</p>
      <h2>${esc(pack.home.servicesTitle)}</h2>
      <ul>${content.SERVICES.map((s) => `<li><a href="services/${s.slug}/">${esc(s[lang].name)}</a></li>`).join("")}</ul>
      <h2>${esc(pack.home.locationsTitle)}</h2>
      <ul>${content.LOCATIONS.map((l) => `<li><a href="locations/${l.slug}/">${esc(l[lang].name)}</a></li>`).join("")}</ul>
    </section>`
  });

  // Work index (/{lang}/work/)
  registerPage({
    outRelPath: `${lang}/work/index.html`,
    lang,
    route: "/work",
    title: pack.work.seoTitle,
    description: pack.work.seoDesc,
    ogImage: data.series[0].frames[0],
    breadcrumbs: [
      { name: pack.nav.wall, url: homeUrl },
      { name: pack.nav.work, url: canonicalFor(lang, "/work") }
    ],
    staticMainHtml: `    <section class="sub-container">
      <h1>${esc(pack.work.title)}</h1>
      <ul>${data.series.map((raw) => {
        const s = i18n.localizeSeries(raw, lang);
        return `<li><a href="${s.slug}/">${esc(s.title)} — ${esc(s.categoryLabel)}, ${esc(s.year)}</a></li>`;
      }).join("")}</ul>
    </section>`
  });

  // All 14 portfolio projects (/{lang}/work/{slug}/)
  for (const raw of data.series) {
    const s = i18n.localizeSeries(raw, lang);
    registerPage({
      outRelPath: `${lang}/work/${s.slug}/index.html`,
      lang,
      route: `/work/${s.slug}`,
      title: `${s.title} — ${s.categoryLabel} · ${s.location} | ${cfg.brand.name}`,
      description: `${s.note} ${s.location} — ${cfg.brand.name}.`,
      ogImage: s.frames[0],
      breadcrumbs: [
        { name: pack.nav.wall, url: homeUrl },
        { name: pack.nav.work, url: canonicalFor(lang, "/work") },
        { name: s.title, url: canonicalFor(lang, `/work/${s.slug}`) }
      ],
      staticMainHtml: `    <article class="sub-container">
      <h1>${esc(s.title)}</h1>
      <p>${esc(s.categoryLabel)} · ${esc(s.client)} · ${esc(s.year)} · ${esc(s.location)}</p>
      <p>${esc(s.note)}</p>
    </article>`
    });
  }

  // Services index (/{lang}/services/)
  registerPage({
    outRelPath: `${lang}/services/index.html`,
    lang,
    route: "/services",
    title: pack.servicesPage.seoTitle,
    description: pack.servicesPage.seoDesc,
    ogImage: "photos/portraits/golden-hour-terrace/02.jpg",
    faqs: pack.servicesPage.faqs,
    breadcrumbs: [
      { name: pack.nav.wall, url: homeUrl },
      { name: pack.nav.services, url: canonicalFor(lang, "/services") }
    ],
    staticMainHtml: `    <section class="sub-container">
      <h1>${esc(pack.servicesPage.title)}</h1>
      <p>${esc(pack.servicesPage.lead)}</p>
      <ul>${content.SERVICES.map((s) => `<li><a href="${s.slug}/">${esc(s[lang].name)}</a> — ${esc(s[lang].shortDesc)}</li>`).join("")}</ul>
    </section>`
  });

  // All 9 dedicated Service landing pages
  for (const s of content.SERVICES) {
    const t = s[lang];
    registerPage({
      outRelPath: `${lang}/services/${s.slug}/index.html`,
      lang,
      route: `/services/${s.slug}`,
      title: t.seoTitle,
      description: t.seoDesc,
      ogImage: s.hero,
      schemaType: "Service",
      serviceObj: { name: t.name },
      faqs: t.faqs,
      breadcrumbs: [
        { name: pack.nav.wall, url: homeUrl },
        { name: pack.nav.services, url: canonicalFor(lang, "/services") },
        { name: t.name, url: canonicalFor(lang, `/services/${s.slug}`) }
      ],
      staticMainHtml: `    <article class="sub-container">
      <h1>${esc(t.name)}</h1>
      <p>${esc(t.lead)}</p>
      <h2>${esc(pack.servicesPage.includedTitle)}</h2>
      <ul>${t.included.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </article>`
    });
  }

  // Locations index (/{lang}/locations/)
  registerPage({
    outRelPath: `${lang}/locations/index.html`,
    lang,
    route: "/locations",
    title: pack.locationsPage.seoTitle,
    description: pack.locationsPage.seoDesc,
    ogImage: "photos/portraits/red-fez-portraits/01.jpg",
    breadcrumbs: [
      { name: pack.nav.wall, url: homeUrl },
      { name: pack.nav.locations, url: canonicalFor(lang, "/locations") }
    ],
    staticMainHtml: `    <section class="sub-container">
      <h1>${esc(pack.locationsPage.title)}</h1>
      <p>${esc(pack.locationsPage.lead)}</p>
      <ul>${content.LOCATIONS.map((l) => `<li><a href="${l.slug}/">${esc(l[lang].name)}</a> — ${esc(l[lang].shortDesc)}</li>`).join("")}</ul>
    </section>`
  });

  // All 7 dedicated Location SEO landing pages
  for (const l of content.LOCATIONS) {
    const t = l[lang];
    registerPage({
      outRelPath: `${lang}/locations/${l.slug}/index.html`,
      lang,
      route: `/locations/${l.slug}`,
      title: t.seoTitle,
      description: t.seoDesc,
      ogImage: l.hero,
      faqs: t.faqs,
      breadcrumbs: [
        { name: pack.nav.wall, url: homeUrl },
        { name: pack.nav.locations, url: canonicalFor(lang, "/locations") },
        { name: t.name, url: canonicalFor(lang, `/locations/${l.slug}`) }
      ],
      staticMainHtml: `    <article class="sub-container">
      <h1>${esc(t.name)}</h1>
      <p>${esc(t.description)}</p>
      <h2>${esc(pack.locationsPage.opportunitiesTitle)}</h2>
      <ul>${t.opportunities.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
    </article>`
    });
  }

  // About Me (/{lang}/about/)
  registerPage({
    outRelPath: `${lang}/about/index.html`,
    lang,
    route: "/about",
    title: pack.about.seoTitle,
    description: pack.about.seoDesc,
    ogImage: data.studio.aboutPhoto,
    breadcrumbs: [
      { name: pack.nav.wall, url: homeUrl },
      { name: pack.nav.about, url: canonicalFor(lang, "/about") }
    ],
    staticMainHtml: `    <article class="sub-container">
      <h1>${esc(pack.about.title)}</h1>
      ${pack.about.intro.map((p) => `<p>${esc(p)}</p>`).join("\n      ")}
    </article>`
  });

  // Journal index (/{lang}/journal/)
  registerPage({
    outRelPath: `${lang}/journal/index.html`,
    lang,
    route: "/journal",
    title: pack.journalPage.seoTitle,
    description: pack.journalPage.seoDesc,
    ogImage: journal[0].hero,
    breadcrumbs: [
      { name: pack.nav.wall, url: homeUrl },
      { name: pack.nav.journal, url: canonicalFor(lang, "/journal") }
    ],
    staticMainHtml: `    <section class="sub-container">
      <h1>${esc(pack.journalPage.title)}</h1>
      <p>${esc(pack.journalPage.lead)}</p>
      <ul>${journal.map((a) => `<li><a href="${a.slug}/">${esc(a[lang].title)}</a> — ${esc(a[lang].excerpt)}</li>`).join("")}</ul>
    </section>`
  });

  // All 10 Journal SEO Articles
  for (const a of journal) {
    const t = a[lang];
    registerPage({
      outRelPath: `${lang}/journal/${a.slug}/index.html`,
      lang,
      route: `/journal/${a.slug}`,
      title: t.seoTitle,
      description: t.seoDesc,
      ogImage: a.hero,
      schemaType: "Article",
      articleObj: { title: t.title, date: a.date },
      breadcrumbs: [
        { name: pack.nav.wall, url: homeUrl },
        { name: pack.nav.journal, url: canonicalFor(lang, "/journal") },
        { name: t.title, url: canonicalFor(lang, `/journal/${a.slug}`) }
      ],
      staticMainHtml: `    <article class="sub-container">
      <h1>${esc(t.title)}</h1>
      <p>${esc(t.excerpt)}</p>
      ${t.sections.map((sec) => `<h2>${esc(sec.h)}</h2><p>${esc(sec.p)}</p>`).join("\n      ")}
    </article>`
    });
  }

  // Book a Shoot (/{lang}/book-a-shoot/)
  registerPage({
    outRelPath: `${lang}/book-a-shoot/index.html`,
    lang,
    route: "/book-a-shoot",
    title: pack.booking.seoTitle,
    description: pack.booking.seoDesc,
    ogImage: "photos/portraits/golden-hour-terrace/02.jpg",
    breadcrumbs: [
      { name: pack.nav.wall, url: homeUrl },
      { name: pack.nav.book, url: canonicalFor(lang, "/book-a-shoot") }
    ],
    staticMainHtml: `    <section class="sub-container">
      <h1>${esc(pack.booking.title.replace("\n", " "))}</h1>
      <p>${esc(pack.booking.lead)}</p>
    </section>`
  });

  // Privacy Policy & Terms
  registerPage({
    outRelPath: `${lang}/privacy-policy/index.html`,
    lang,
    route: "/privacy-policy",
    title: `${pack.legal.privacyTitle} — ${cfg.brand.name}`,
    description: `${pack.legal.privacyTitle} for ${cfg.brand.name} in ${cfg.brand.serviceArea}.`,
    breadcrumbs: [
      { name: pack.nav.wall, url: homeUrl },
      { name: pack.legal.privacyTitle, url: canonicalFor(lang, "/privacy-policy") }
    ],
    staticMainHtml: `    <section class="sub-container"><h1>${esc(pack.legal.privacyTitle)}</h1></section>`
  });

  registerPage({
    outRelPath: `${lang}/terms/index.html`,
    lang,
    route: "/terms",
    title: `${pack.legal.termsTitle} — ${cfg.brand.name}`,
    description: `${pack.legal.termsTitle} for ${cfg.brand.name} in ${cfg.brand.serviceArea}.`,
    breadcrumbs: [
      { name: pack.nav.wall, url: homeUrl },
      { name: pack.legal.termsTitle, url: canonicalFor(lang, "/terms") }
    ],
    staticMainHtml: `    <section class="sub-container"><h1>${esc(pack.legal.termsTitle)}</h1></section>`
  });
}

// 3. Build XML Sitemap (with hreflang xhtml:link alternates & image tags)
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${sitemapEntries
  .map((entry) => {
    const alts = LANGS.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(canonicalFor(l, entry.route))}" />`
    ).join("\n");
    const imgBlock = entry.image
      ? `\n    <image:image>\n      <image:loc>${esc(entry.image)}</image:loc>\n      <image:title>${esc(entry.title)}</image:title>\n    </image:image>`
      : "";
    return `  <url>
    <loc>${esc(entry.loc)}</loc>
    <lastmod>${TODAY}</lastmod>
${alts}
    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(canonicalFor("en", entry.route))}" />${imgBlock}
  </url>`;
  })
  .join("\n")}
</urlset>
`;
writeOut("sitemap.xml", sitemapXml);

// 4. Build robots.txt
const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin.html

Sitemap: ${SITE_URL}/sitemap.xml
`;
writeOut("robots.txt", robotsTxt);

console.log(`Generated ${sitemapEntries.length + 1} static HTML pages, sitemap.xml (${sitemapEntries.length} URLs), and robots.txt!`);
