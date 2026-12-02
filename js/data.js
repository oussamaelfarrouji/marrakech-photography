/**
 * MARRAKECH PHOTOGRAPHY — Single Portfolio CMS Collection ("Series")
 * Preserves all 14 existing portfolio series and all 57 local photographs untouched.
 * Reads studio contact details from window.SITE_CONFIG (js/config.js).
 */
(function (root) {
  const cfg = (typeof window !== "undefined" && window.SITE_CONFIG) ||
    (typeof require === "function" ? require("./config.js") : {});

  const SITE_DATA = {
    studio: {
      name: cfg.brand?.name || "Marrakech Photography",
      photographer: cfg.brand?.photographer || "Oussama",
      wordmarkLines: cfg.brand?.wordmarkLines || ["Marrakech", "Photography"],
      tagline: "Portraits, couples, weddings, interiors & editorial photography in Marrakech, Morocco.",
      email: cfg.contact?.email || "Oussamaelfarrouji@gmail.com",
      whatsappRaw: cfg.contact?.whatsappRaw || "212634752706",
      phone: cfg.contact?.whatsappDisplay || "+212 634 75 27 06",
      locationNote: cfg.brand?.serviceArea || "Marrakech, Morocco",
      instagramLabel: "Instagram",
      instagramUrl: cfg.contact?.instagramUrl || "https://www.instagram.com/marrakech_photography",
      copyright: `© ${cfg.brand?.copyrightYear || "2026"} ${cfg.brand?.name || "Marrakech Photography"}`,
      aboutPhoto: "photos/about/photographer.jpg"
    },

    categories: [
      "All",
      "Portraits",
      "Personal brand",
      "Teams",
      "Editorial",
      "Weddings",
      "Interiors",
      "Products"
    ],

    /**
     * All 14 original portfolio series — 100% preserved with exact dense 2080x1320 wall coordinates
     * and original local photographs inside photos/<category>/<series>/01..04.jpg.
     */
    series: [
      {
        slug: "kitchen-hours-marrakech",
        title: "Kitchen Hours",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2025",
        client: "Atlas Magazine",
        location: "Medina, Marrakech",
        note: "Chefs and bakers in the quiet hour before evening service, photographed in warm tungsten and courtyard light.",
        aspect: "portrait",
        ambient: "#6e6154",
        wall: { x: 1020, y: 455, w: 450, h: 562, plane: 2 },
        frames: [
          "photos/editorial/kitchen-hours-marrakech/01.jpg",
          "photos/editorial/kitchen-hours-marrakech/02.jpg",
          "photos/editorial/kitchen-hours-marrakech/03.jpg",
          "photos/editorial/kitchen-hours-marrakech/04.jpg"
        ]
      },
      {
        slug: "kasbah-collective",
        title: "Partners, Gueliz",
        category: "Teams",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2025",
        client: "Kasbah Collective",
        location: "Gueliz, Marrakech",
        note: "Consistent daylight portraits for a multi-disciplinary design practice, photographed in their Avenue Mohammed V studio.",
        aspect: "portrait",
        ambient: "#8b8f94",
        wall: { x: 540, y: 515, w: 375, h: 468, plane: 1 },
        frames: [
          "photos/teams/kasbah-collective/01.jpg",
          "photos/teams/kasbah-collective/02.jpg",
          "photos/teams/kasbah-collective/03.jpg",
          "photos/teams/kasbah-collective/04.jpg"
        ]
      },
      {
        slug: "atelier-founder",
        title: "Before the Exhibition",
        category: "Personal brand",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private commission",
        location: "Sidi Ghanem Studio",
        note: "A half-day portrait and process series for a ceramic artist preparing her autumn monograph in Sidi Ghanem.",
        aspect: "portrait",
        ambient: "#9c9489",
        wall: { x: 1120, y: 20, w: 365, h: 456, plane: 1 },
        frames: [
          "photos/personal-brand/atelier-founder/01.jpg",
          "photos/personal-brand/atelier-founder/02.jpg",
          "photos/personal-brand/atelier-founder/03.jpg",
          "photos/personal-brand/atelier-founder/04.jpg"
        ]
      },
      {
        slug: "riad-dar-el-bacha",
        title: "Riad Dar El Bacha",
        category: "Interiors",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-gardens-and-palaces",
        year: "2025",
        client: "Maison Dar El Bacha",
        location: "Dar El Bacha, Medina",
        note: "Morning and late-afternoon light moving across lime plaster arches, zellige tilework, and orange-tree courtyards.",
        aspect: "landscape",
        ambient: "#a69784",
        wall: { x: 35, y: 585, w: 435, h: 290, plane: 1 },
        frames: [
          "photos/interiors/riad-dar-el-bacha/01.jpg",
          "photos/interiors/riad-dar-el-bacha/02.jpg",
          "photos/interiors/riad-dar-el-bacha/03.jpg",
          "photos/interiors/riad-dar-el-bacha/04.jpg"
        ]
      },
      {
        slug: "palmeraie-vows",
        title: "Palmeraie, Spring",
        category: "Weddings",
        serviceSlug: "wedding-photography",
        locationSlug: "palmeraie",
        year: "2026",
        client: "Private clients",
        location: "La Palmeraie, Marrakech",
        note: "An intimate garden ceremony beneath century-old palms, documented without staging from morning preparations to dusk.",
        aspect: "portrait",
        ambient: "#9e988c",
        wall: { x: 40, y: 25, w: 420, h: 525, plane: 2 },
        frames: [
          "photos/weddings/palmeraie-vows/01.jpg",
          "photos/weddings/palmeraie-vows/02.jpg",
          "photos/weddings/palmeraie-vows/03.jpg",
          "photos/weddings/palmeraie-vows/04.jpg"
        ]
      },
      {
        slug: "atlas-botanicals",
        title: "Spring Table",
        category: "Products",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Palmeraie Botanical",
        location: "Gueliz Studio",
        note: "Seasonal menus, hand-thrown stoneware, and Atlas herbal infusions photographed in directional north window light.",
        aspect: "landscape",
        ambient: "#978f80",
        wall: { x: 555, y: 1015, w: 365, h: 244, plane: 0 },
        frames: [
          "photos/products/atlas-botanicals/01.jpg",
          "photos/products/atlas-botanicals/02.jpg",
          "photos/products/atlas-botanicals/03.jpg",
          "photos/products/atlas-botanicals/04.jpg"
        ]
      },
      {
        slug: "riad-host",
        title: "New Practice",
        category: "Personal brand",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-gardens-and-palaces",
        year: "2026",
        client: "Private commission",
        location: "Majorelle, Marrakech",
        note: "Editorial portraits for an interior stylist launching an independent hospitality consultancy in Marrakech.",
        aspect: "portrait",
        ambient: "#8c8279",
        wall: { x: 565, y: 30, w: 365, h: 456, plane: 1 },
        frames: [
          "photos/personal-brand/riad-host/01.jpg",
          "photos/personal-brand/riad-host/02.jpg",
          "photos/personal-brand/riad-host/03.jpg",
          "photos/personal-brand/riad-host/04.jpg"
        ]
      },
      {
        slug: "tadelakt-and-clay",
        title: "Glaze and Terracotta",
        category: "Products",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Atelier Tadelakt & Clay",
        location: "Sidi Ghanem Studio",
        note: "Small-batch vessels and raw clay forms shot against limewash backdrops for a seasonal lookbook.",
        aspect: "portrait",
        ambient: "#9e978e",
        wall: { x: 1555, y: 855, w: 375, h: 468, plane: 1 },
        frames: [
          "photos/products/tadelakt-and-clay/01.jpg",
          "photos/products/tadelakt-and-clay/02.jpg",
          "photos/products/tadelakt-and-clay/03.jpg",
          "photos/products/tadelakt-and-clay/04.jpg"
        ]
      },
      {
        slug: "riad-courtyard-wedding",
        title: "Courtyard Candlelight",
        category: "Weddings",
        serviceSlug: "wedding-photography",
        locationSlug: "marrakech-medina",
        year: "2025",
        client: "Private clients",
        location: "Kasbah, Marrakech",
        note: "A long-table wedding dinner beneath lantern strings in a restored Medina courtyard as dusk settled over the rooftops.",
        aspect: "landscape",
        ambient: "#7a7570",
        wall: { x: 55, y: 945, w: 435, h: 290, plane: 1 },
        frames: [
          "photos/weddings/riad-courtyard-wedding/01.jpg",
          "photos/weddings/riad-courtyard-wedding/02.jpg",
          "photos/weddings/riad-courtyard-wedding/03.jpg",
          "photos/weddings/riad-courtyard-wedding/04.jpg"
        ]
      },
      {
        slug: "gueliz-architects",
        title: "Gueliz Studio at Work",
        category: "Teams",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2025",
        client: "Gueliz Architecture Atelier",
        location: "Gueliz, Marrakech",
        note: "Architects and modelmakers photographed mid-review for their new website and press kit.",
        aspect: "landscape",
        ambient: "#8f8d88",
        wall: { x: 1575, y: 530, w: 445, h: 296, plane: 1 },
        frames: [
          "photos/teams/gueliz-architects/01.jpg",
          "photos/teams/gueliz-architects/02.jpg",
          "photos/teams/gueliz-architects/03.jpg",
          "photos/teams/gueliz-architects/04.jpg"
        ]
      },
      {
        slug: "agafay-dusk",
        title: "Agafay at Dusk",
        category: "Editorial",
        serviceSlug: "travel-photography",
        locationSlug: "agafay-desert",
        year: "2024",
        client: "Atlas Magazine",
        location: "Agafay Desert",
        note: "Forty minutes outside the city walls, photographed in the last twenty minutes of amber light over stone dunes.",
        aspect: "portrait",
        ambient: "#9b8068",
        wall: { x: 1615, y: 25, w: 385, h: 480, plane: 1 },
        frames: [
          "photos/editorial/agafay-dusk/01.jpg",
          "photos/editorial/agafay-dusk/02.jpg",
          "photos/editorial/agafay-dusk/03.jpg",
          "photos/editorial/agafay-dusk/04.jpg"
        ]
      },
      {
        slug: "studio-headshots",
        title: "Studio Headshots",
        category: "Portraits",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private clients",
        location: "Gueliz Studio",
        note: "Quiet, unforced headshots made on two natural backdrops with live tethered review during the session.",
        aspect: "portrait",
        ambient: "#91908c",
        wall: { x: 1380, y: 265, w: 295, h: 368, plane: 0 },
        frames: [
          "photos/portraits/studio-headshots/01.jpg",
          "photos/portraits/studio-headshots/02.jpg",
          "photos/portraits/studio-headshots/03.jpg",
          "photos/portraits/studio-headshots/04.jpg"
        ]
      },
      {
        slug: "villa-ourika",
        title: "Villa on Ourika Road",
        category: "Interiors",
        serviceSlug: "commercial-photography",
        locationSlug: "ourika-valley",
        year: "2026",
        client: "Riad Al-Nour",
        location: "Ourika Valley",
        note: "Poured concrete, raw cedar, and desert sun documented for an architectural monograph.",
        aspect: "portrait",
        ambient: "#a19485",
        wall: { x: 1055, y: 940, w: 315, h: 394, plane: 0 },
        frames: [
          "photos/interiors/villa-ourika/01.jpg",
          "photos/interiors/villa-ourika/02.jpg",
          "photos/interiors/villa-ourika/03.jpg",
          "photos/interiors/villa-ourika/04.jpg"
        ]
      },
      {
        slug: "medina-portraits",
        title: "Three Generations",
        category: "Portraits",
        serviceSlug: "family-photography",
        locationSlug: "marrakech-medina",
        year: "2024",
        client: "Private clients",
        location: "Medina, Marrakech",
        note: "Family portraits made at home in natural afternoon window light across three generations.",
        aspect: "portrait",
        ambient: "#8f867c",
        wall: { x: 325, y: 295, w: 315, h: 394, plane: 0 },
        frames: [
          "photos/portraits/medina-portraits/01.jpg",
          "photos/portraits/medina-portraits/02.jpg",
          "photos/portraits/medina-portraits/03.jpg",
          "photos/portraits/medina-portraits/04.jpg"
        ]
      }
    ]
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = SITE_DATA;
  } else {
    root.SITE_DATA = SITE_DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
