/**
 * MARRAKECH PHOTOGRAPHY — Single Portfolio CMS Collection ("Series")
 * Curated from 83 original Marrakech photographs grouped by person and shoot
 * into 14 cohesive editorial series on the 2080x1320 3-plane parallax wall.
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
      tagline: "Portraits, couples, weddings, editorial & evening photography in Marrakech, Morocco.",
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
      "Editorial",
      "Personal brand",
      "Couples",
      "Events"
    ],

    /**
     * 14 original Marrakech portfolio series — dense 2080x1320 3-plane wall coordinates
     * with original photographs grouped by subject inside photos/<category>/<series>/01..NN.jpg.
     */
    series: [
      {
        slug: "velvet-tailoring",
        title: "Tailored in Velvet",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private editorial",
        location: "Marrakech Salon",
        note: "Cream pinstriped tailoring and wide-brim straw photographed in warm tungsten and velvet shadow.",
        aspect: "portrait",
        ambient: "#8e5c32",
        wall: { x: 1020, y: 455, w: 450, h: 562, plane: 2 },
        frames: [
          "photos/editorial/velvet-tailoring/01.jpg",
          "photos/editorial/velvet-tailoring/02.jpg",
          "photos/editorial/velvet-tailoring/03.jpg"
        ]
      },
      {
        slug: "banquette-rose",
        title: "Rosé at the Banquette",
        category: "Portraits",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private session",
        location: "Medina, Marrakech",
        note: "An intimate five-frame afternoon portrait sequence in warm daylight beside framed monochrome prints.",
        aspect: "portrait",
        ambient: "#b89678",
        wall: { x: 540, y: 515, w: 375, h: 468, plane: 1 },
        frames: [
          "photos/portraits/banquette-rose/01.jpg",
          "photos/portraits/banquette-rose/02.jpg",
          "photos/portraits/banquette-rose/03.jpg",
          "photos/portraits/banquette-rose/04.jpg",
          "photos/portraits/banquette-rose/05.jpg"
        ]
      },
      {
        slug: "emerald-ivory",
        title: "Ivory in the Emerald Salon",
        category: "Personal brand",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-gardens-and-palaces",
        year: "2026",
        client: "Private session",
        location: "Marrakech, Morocco",
        note: "Three quiet evening frames pairing ivory knitwear against deep emerald walls and warm brass pendants.",
        aspect: "portrait",
        ambient: "#3d5e4d",
        wall: { x: 1120, y: 20, w: 365, h: 456, plane: 1 },
        frames: [
          "photos/personal-brand/emerald-ivory/01.jpg",
          "photos/personal-brand/emerald-ivory/02.jpg",
          "photos/personal-brand/emerald-ivory/03.jpg"
        ]
      },
      {
        slug: "candlelit-couples",
        title: "Candlelit Evenings",
        category: "Couples",
        serviceSlug: "couple-photoshoots",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private clients",
        location: "Medina, Marrakech",
        note: "Couples and intimate dinner tables photographed unposed in warm candlelight and velvet rooms.",
        aspect: "landscape",
        ambient: "#733b2e",
        wall: { x: 35, y: 585, w: 435, h: 290, plane: 1 },
        frames: [
          "photos/couples/candlelit-couples/01.jpg",
          "photos/couples/candlelit-couples/02.jpg",
          "photos/couples/candlelit-couples/03.jpg",
          "photos/couples/candlelit-couples/04.jpg",
          "photos/couples/candlelit-couples/05.jpg"
        ]
      },
      {
        slug: "noir-evening-gowns",
        title: "Noir After Dusk",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Marrakech Nights",
        location: "Marrakech, Morocco",
        note: "Black lace, tailored blazers, and velvet armchairs captured across candlelit evening salons.",
        aspect: "portrait",
        ambient: "#5e2f29",
        wall: { x: 40, y: 25, w: 420, h: 525, plane: 2 },
        frames: [
          "photos/editorial/noir-evening-gowns/01.jpg",
          "photos/editorial/noir-evening-gowns/02.jpg",
          "photos/editorial/noir-evening-gowns/03.jpg",
          "photos/editorial/noir-evening-gowns/04.jpg",
          "photos/editorial/noir-evening-gowns/05.jpg",
          "photos/editorial/noir-evening-gowns/06.jpg",
          "photos/editorial/noir-evening-gowns/07.jpg",
          "photos/editorial/noir-evening-gowns/08.jpg"
        ]
      },
      {
        slug: "vintage-library-notes",
        title: "Notes from the Salon",
        category: "Personal brand",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-gardens-and-palaces",
        year: "2026",
        client: "Hospitality editorial",
        location: "Medina, Marrakech",
        note: "Vintage rotary telephones, carved cedar counters, and sunlit gallery walls in classic Marrakech interiors.",
        aspect: "landscape",
        ambient: "#8a6744",
        wall: { x: 555, y: 1015, w: 365, h: 244, plane: 0 },
        frames: [
          "photos/personal-brand/vintage-library-notes/01.jpg",
          "photos/personal-brand/vintage-library-notes/02.jpg",
          "photos/personal-brand/vintage-library-notes/03.jpg",
          "photos/personal-brand/vintage-library-notes/04.jpg",
          "photos/personal-brand/vintage-library-notes/05.jpg",
          "photos/personal-brand/vintage-library-notes/06.jpg"
        ]
      },
      {
        slug: "moorish-arch-duo",
        title: "Under the Moorish Arch",
        category: "Portraits",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-gardens-and-palaces",
        year: "2026",
        client: "Private clients",
        location: "Medina, Marrakech",
        note: "Natural afternoon light filtering through carved wooden mashrabiya arches, palms, and warm Moroccan lanterns.",
        aspect: "portrait",
        ambient: "#5f6e52",
        wall: { x: 565, y: 30, w: 365, h: 456, plane: 1 },
        frames: [
          "photos/portraits/moorish-arch-duo/01.jpg",
          "photos/portraits/moorish-arch-duo/02.jpg",
          "photos/portraits/moorish-arch-duo/03.jpg",
          "photos/portraits/moorish-arch-duo/04.jpg",
          "photos/portraits/moorish-arch-duo/05.jpg"
        ]
      },
      {
        slug: "men-of-marrakech",
        title: "Gentlemen of the Medina",
        category: "Personal brand",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Editorial portraits",
        location: "Marrakech, Morocco",
        note: "Character portraits of men across rooftops, brass lanterns, velvet bars, and gilded mirrors.",
        aspect: "portrait",
        ambient: "#725842",
        wall: { x: 1555, y: 855, w: 375, h: 468, plane: 1 },
        frames: [
          "photos/personal-brand/men-of-marrakech/01.jpg",
          "photos/personal-brand/men-of-marrakech/02.jpg",
          "photos/personal-brand/men-of-marrakech/03.jpg",
          "photos/personal-brand/men-of-marrakech/04.jpg",
          "photos/personal-brand/men-of-marrakech/05.jpg",
          "photos/personal-brand/men-of-marrakech/06.jpg",
          "photos/personal-brand/men-of-marrakech/07.jpg",
          "photos/personal-brand/men-of-marrakech/08.jpg"
        ]
      },
      {
        slug: "red-fez-portraits",
        title: "The Red Fez Series",
        category: "Portraits",
        serviceSlug: "travel-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Marrakech Travelers",
        location: "Medina Rooftops, Marrakech",
        note: "Moroccan mint tea, crimson fez hats, and golden sunset light over the ochre rooftops of the Medina.",
        aspect: "landscape",
        ambient: "#a35042",
        wall: { x: 55, y: 945, w: 435, h: 290, plane: 1 },
        frames: [
          "photos/portraits/red-fez-portraits/01.jpg",
          "photos/portraits/red-fez-portraits/02.jpg",
          "photos/portraits/red-fez-portraits/03.jpg",
          "photos/portraits/red-fez-portraits/04.jpg",
          "photos/portraits/red-fez-portraits/05.jpg",
          "photos/portraits/red-fez-portraits/06.jpg",
          "photos/portraits/red-fez-portraits/07.jpg",
          "photos/portraits/red-fez-portraits/08.jpg"
        ]
      },
      {
        slug: "marrakech-soiree",
        title: "Nights of Celebration",
        category: "Events",
        serviceSlug: "event-photography",
        locationSlug: "palmeraie",
        year: "2026",
        client: "Private events",
        location: "Marrakech, Morocco",
        note: "Long candlelit tables, live Moroccan performances, and late-night toasts beneath hanging botanicals.",
        aspect: "landscape",
        ambient: "#4d634a",
        wall: { x: 1575, y: 530, w: 445, h: 296, plane: 1 },
        frames: [
          "photos/events/marrakech-soiree/01.jpg",
          "photos/events/marrakech-soiree/02.jpg",
          "photos/events/marrakech-soiree/03.jpg",
          "photos/events/marrakech-soiree/04.jpg",
          "photos/events/marrakech-soiree/05.jpg",
          "photos/events/marrakech-soiree/06.jpg",
          "photos/events/marrakech-soiree/07.jpg"
        ]
      },
      {
        slug: "champagne-velvet-muse",
        title: "Champagne & Crimson",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private editorial",
        location: "Marrakech, Morocco",
        note: "Warm amber lamplight, gilded mirrors, and evening silhouettes photographed in Marrakech's hidden bars.",
        aspect: "portrait",
        ambient: "#8b4132",
        wall: { x: 1615, y: 25, w: 385, h: 480, plane: 1 },
        frames: [
          "photos/editorial/champagne-velvet-muse/01.jpg",
          "photos/editorial/champagne-velvet-muse/02.jpg",
          "photos/editorial/champagne-velvet-muse/03.jpg",
          "photos/editorial/champagne-velvet-muse/04.jpg",
          "photos/editorial/champagne-velvet-muse/05.jpg"
        ]
      },
      {
        slug: "golden-hour-terrace",
        title: "Golden Hour Terrace",
        category: "Portraits",
        serviceSlug: "travel-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private sessions",
        location: "Medina Terraces, Marrakech",
        note: "Late-afternoon sun pouring across terrace windows, straw hats, rosé glasses, and warm terracotta walls.",
        aspect: "portrait",
        ambient: "#b5835c",
        wall: { x: 1380, y: 265, w: 295, h: 368, plane: 0 },
        frames: [
          "photos/portraits/golden-hour-terrace/01.jpg",
          "photos/portraits/golden-hour-terrace/02.jpg",
          "photos/portraits/golden-hour-terrace/03.jpg",
          "photos/portraits/golden-hour-terrace/04.jpg",
          "photos/portraits/golden-hour-terrace/05.jpg",
          "photos/portraits/golden-hour-terrace/06.jpg",
          "photos/portraits/golden-hour-terrace/07.jpg"
        ]
      },
      {
        slug: "botanical-twilight",
        title: "Botanical Twilight",
        category: "Portraits",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-gardens-and-palaces",
        year: "2026",
        client: "Private sessions",
        location: "Marrakech Rooftops",
        note: "Blue hour above the Medina when trailing greenery meets glowing glass lanterns and warm candlelight.",
        aspect: "portrait",
        ambient: "#435948",
        wall: { x: 1055, y: 940, w: 315, h: 394, plane: 0 },
        frames: [
          "photos/portraits/botanical-twilight/01.jpg",
          "photos/portraits/botanical-twilight/02.jpg",
          "photos/portraits/botanical-twilight/03.jpg",
          "photos/portraits/botanical-twilight/04.jpg",
          "photos/portraits/botanical-twilight/05.jpg",
          "photos/portraits/botanical-twilight/06.jpg",
          "photos/portraits/botanical-twilight/07.jpg"
        ]
      },
      {
        slug: "amber-table-stories",
        title: "Amber Table Stories",
        category: "Events",
        serviceSlug: "event-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Hospitality & Events",
        location: "Marrakech, Morocco",
        note: "Candid moments of conversation, Moroccan tea rituals, and warm laughter around evening tables.",
        aspect: "portrait",
        ambient: "#8c613d",
        wall: { x: 325, y: 295, w: 315, h: 394, plane: 0 },
        frames: [
          "photos/events/amber-table-stories/01.jpg",
          "photos/events/amber-table-stories/02.jpg",
          "photos/events/amber-table-stories/03.jpg",
          "photos/events/amber-table-stories/04.jpg",
          "photos/events/amber-table-stories/05.jpg",
          "photos/events/amber-table-stories/06.jpg"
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
