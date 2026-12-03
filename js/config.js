/**
 * MARRAKECH PHOTOGRAPHY — Central Business & Integration Configuration
 * Edit ONLY this file (or use admin.html) to update contact info, external links,
 * WhatsApp number, Google Business, Airbnb listings, or Analytics/Search Console IDs.
 * Never hardcode contact details in templates or page scripts.
 */

const SITE_CONFIG = {
  siteUrl: "https://oussamaelfarrouji.github.io/marrakech-photography",
  basePath: "/marrakech-photography",

  brand: {
    name: "Marrakech Photography",
    photographer: "Oussama",
    wordmarkLines: ["Marrakech", "Photography"],
    city: "Marrakech",
    country: "Morocco",
    serviceArea: "Marrakech, Morocco",
    copyrightYear: "2026"
  },

  contact: {
    // International digits only for wa.me links (no spaces or +)
    whatsappRaw: "212634752706",
    whatsappDisplay: "+212 634 75 27 06",
    email: "Oussamaelfarrouji@gmail.com",
    instagramHandle: "@marrakech_photography",
    instagramUrl:
      "https://www.instagram.com/marrakech_photography?evlk=Z3gxdzBidG1qYnd6&utm_source=qr"
  },

  integrations: {
    googleBusinessUrl: "https://share.google/FSN3ybhspTZSWOMUJ",
    // Optional: add a direct Google Maps place/directions URL if you publish a public studio address
    googleMapsUrl: "",
    // Optional: add your direct Google "Write a review" link if different from googleBusinessUrl
    googleReviewUrl: "",

    airbnbServices: {
      title: "Marrakech landmarks portraits by Oussama",
      // Optional: paste your direct Airbnb Services listing URL here when ready
      url: ""
    },
    airbnbExperiences: {
      title: "Capture Marrakech: A Guided Photo Tour",
      // Optional: paste your direct Airbnb Experiences listing URL here when ready
      url: ""
    }
  },

  analytics: {
    // Paste your GA4 Measurement ID (e.g. "G-XXXXXXXXXX") to enable conversion tracking
    ga4MeasurementId: "",
    // Paste your Google Search Console HTML meta verification token (content attribute only)
    searchConsoleVerification: ""
  },

  i18n: {
    defaultLang: "en",
    // All 8 visitor languages get full dedicated static SEO URL trees (/en/, /fr/, /ar/, /es/, /de/, /it/, /pt/, /zh/)
    seoLanguages: ["en", "fr", "ar", "es", "de", "it", "pt", "zh"],
    // Full language selector including major international visitor languages
    languages: [
      { code: "en", label: "EN", name: "English", dir: "ltr", seoTree: "en", locale: "en_US" },
      { code: "fr", label: "FR", name: "Français", dir: "ltr", seoTree: "fr", locale: "fr_FR" },
      { code: "ar", label: "AR", name: "العربية", dir: "rtl", seoTree: "ar", locale: "ar_MA" },
      { code: "es", label: "ES", name: "Español", dir: "ltr", seoTree: "es", locale: "es_ES" },
      { code: "de", label: "DE", name: "Deutsch", dir: "ltr", seoTree: "de", locale: "de_DE" },
      { code: "it", label: "IT", name: "Italiano", dir: "ltr", seoTree: "it", locale: "it_IT" },
      { code: "pt", label: "PT", name: "Português", dir: "ltr", seoTree: "pt", locale: "pt_PT" },
      { code: "zh", label: "ZH", name: "中文", dir: "ltr", seoTree: "zh", locale: "zh_CN" }
    ]
  }
};

if (typeof window !== "undefined") {
  window.SITE_CONFIG = SITE_CONFIG;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE_CONFIG;
}
