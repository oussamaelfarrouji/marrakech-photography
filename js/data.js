/**
 * MARRAKECH PHOTOGRAPHY — Single Portfolio CMS Collection ("Series")
 * Curated from 206 original Marrakech & Morocco photographs grouped by subject
 * and shoot into 33 cohesive editorial series on the 3560x2460 3-plane parallax wall.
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
     * 33 curated Marrakech & Morocco portfolio series — balanced 3560x2460 3-plane wall coordinates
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
        wall: { x: 1523, y: 1022, w: 420, h: 525, plane: 2 },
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
        wall: { x: 1042, y: 945, w: 368, h: 460, plane: 1 },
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
        wall: { x: 118, y: 453, w: 368, h: 460, plane: 1 },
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
        wall: { x: 2616, y: 640, w: 425, h: 284, plane: 1 },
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
        wall: { x: 1014, y: 2395, w: 420, h: 525, plane: 2 },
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
        wall: { x: 538, y: 183, w: 355, h: 236, plane: 0 },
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
        wall: { x: 3169, y: 1446, w: 368, h: 460, plane: 1 },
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
        wall: { x: 2566, y: 2059, w: 368, h: 460, plane: 1 },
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
        wall: { x: 1106, y: 541, w: 425, h: 284, plane: 1 },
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
        wall: { x: 89, y: 1525, w: 425, h: 284, plane: 1 },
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
        wall: { x: 2566, y: 109, w: 368, h: 460, plane: 1 },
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
        wall: { x: 2182, y: 491, w: 308, h: 385, plane: 0 },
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
        wall: { x: 1070, y: 1960, w: 308, h: 385, plane: 0 },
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
        wall: { x: 53, y: 982, w: 308, h: 385, plane: 0 },
        frames: [
          "photos/events/amber-table-stories/01.jpg",
          "photos/events/amber-table-stories/02.jpg",
          "photos/events/amber-table-stories/03.jpg",
          "photos/events/amber-table-stories/04.jpg",
          "photos/events/amber-table-stories/05.jpg",
          "photos/events/amber-table-stories/06.jpg"
        ]
      },

      /* --- 19 NEW CURATED SERIES (123 ADDITIONAL ORIGINAL PHOTOGRAPHS) --- */

      {
        slug: "morocco-automotive-campaign",
        title: "Grand Tour Morocco",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "essaouira",
        year: "2026",
        client: "Automotive Campaign",
        location: "Rabat & Morocco Coast",
        note: "Location automotive photography pairing contemporary design with monumental Moroccan stone arches, palm boulevards, and coastal horizons.",
        aspect: "landscape",
        ambient: "#7fa2ba",
        wall: { x: 1599, y: 651, w: 425, h: 284, plane: 1 },
        frames: [
          "photos/editorial/morocco-automotive-campaign/01.jpg",
          "photos/editorial/morocco-automotive-campaign/02.jpg",
          "photos/editorial/morocco-automotive-campaign/03.jpg",
          "photos/editorial/morocco-automotive-campaign/04.jpg",
          "photos/editorial/morocco-automotive-campaign/05.jpg",
          "photos/editorial/morocco-automotive-campaign/06.jpg",
          "photos/editorial/morocco-automotive-campaign/07.jpg",
          "photos/editorial/morocco-automotive-campaign/08.jpg"
        ]
      },
      {
        slug: "ben-youssef-romance",
        title: "Courtyard of Zellige",
        category: "Couples",
        serviceSlug: "couple-photoshoots",
        locationSlug: "marrakech-gardens-and-palaces",
        year: "2026",
        client: "Private couple",
        location: "Ben Youssef Madrasa, Marrakech",
        note: "Intimate couple portraits framed by hand-carved stucco, geometric zellige mosaic walls, and upper cedarwood galleries.",
        aspect: "landscape",
        ambient: "#8b7e7d",
        wall: { x: 1599, y: 1635, w: 425, h: 284, plane: 1 },
        frames: [
          "photos/couples/ben-youssef-romance/01.jpg",
          "photos/couples/ben-youssef-romance/02.jpg",
          "photos/couples/ben-youssef-romance/03.jpg",
          "photos/couples/ben-youssef-romance/04.jpg",
          "photos/couples/ben-youssef-romance/05.jpg",
          "photos/couples/ben-youssef-romance/06.jpg",
          "photos/couples/ben-youssef-romance/07.jpg",
          "photos/couples/ben-youssef-romance/08.jpg",
          "photos/couples/ben-youssef-romance/09.jpg"
        ]
      },
      {
        slug: "koutoubia-medina-walk",
        title: "Under Ochre Arches",
        category: "Couples",
        serviceSlug: "couple-photoshoots",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private couple",
        location: "Koutoubia & Medina, Marrakech",
        note: "A sunlit walking session winding through rose-ochre Medina passages, carved archways, and the open esplanade beneath Koutoubia.",
        aspect: "portrait",
        ambient: "#a88376",
        wall: { x: 2555, y: 974, w: 420, h: 525, plane: 2 },
        frames: [
          "photos/couples/koutoubia-medina-walk/01.jpg",
          "photos/couples/koutoubia-medina-walk/02.jpg",
          "photos/couples/koutoubia-medina-walk/03.jpg",
          "photos/couples/koutoubia-medina-walk/04.jpg",
          "photos/couples/koutoubia-medina-walk/05.jpg",
          "photos/couples/koutoubia-medina-walk/06.jpg",
          "photos/couples/koutoubia-medina-walk/07.jpg",
          "photos/couples/koutoubia-medina-walk/08.jpg",
          "photos/couples/koutoubia-medina-walk/09.jpg",
          "photos/couples/koutoubia-medina-walk/10.jpg",
          "photos/couples/koutoubia-medina-walk/11.jpg",
          "photos/couples/koutoubia-medina-walk/12.jpg"
        ]
      },
      {
        slug: "emerald-riad-vows",
        title: "Emerald Riad Vows",
        category: "Couples",
        serviceSlug: "wedding-photography",
        locationSlug: "marrakech-gardens-and-palaces",
        year: "2026",
        client: "Private wedding",
        location: "Marrakech Riad Courtyard",
        note: "Traditional emerald Moroccan attire photographed amidst turquoise zellige basins, white arches, and quiet garden light.",
        aspect: "portrait",
        ambient: "#636760",
        wall: { x: 2074, y: 923, w: 368, h: 460, plane: 1 },
        frames: [
          "photos/couples/emerald-riad-vows/01.jpg",
          "photos/couples/emerald-riad-vows/02.jpg",
          "photos/couples/emerald-riad-vows/03.jpg",
          "photos/couples/emerald-riad-vows/04.jpg",
          "photos/couples/emerald-riad-vows/05.jpg",
          "photos/couples/emerald-riad-vows/06.jpg"
        ]
      },
      {
        slug: "palmeraie-desert-safari",
        title: "Palmeraie Desert Safari",
        category: "Events",
        serviceSlug: "travel-photography",
        locationSlug: "palmeraie",
        year: "2026",
        client: "Travel Experience",
        location: "Palmeraie & Dunes, Marrakech",
        note: "Vibrant kaftans, camel rides, off-road buggies, and sunlit mint tea poured beneath woven Berber camp canopies.",
        aspect: "portrait",
        ambient: "#b39287",
        wall: { x: 2137, y: 1429, w: 368, h: 460, plane: 1 },
        frames: [
          "photos/events/palmeraie-desert-safari/01.jpg",
          "photos/events/palmeraie-desert-safari/02.jpg",
          "photos/events/palmeraie-desert-safari/03.jpg",
          "photos/events/palmeraie-desert-safari/04.jpg",
          "photos/events/palmeraie-desert-safari/05.jpg",
          "photos/events/palmeraie-desert-safari/06.jpg",
          "photos/events/palmeraie-desert-safari/07.jpg",
          "photos/events/palmeraie-desert-safari/08.jpg",
          "photos/events/palmeraie-desert-safari/09.jpg",
          "photos/events/palmeraie-desert-safari/10.jpg",
          "photos/events/palmeraie-desert-safari/11.jpg"
        ]
      },
      {
        slug: "desert-dusk-horizons",
        title: "Desert Dusk & Balloons",
        category: "Editorial",
        serviceSlug: "travel-photography",
        locationSlug: "agafay-desert",
        year: "2026",
        client: "Desert Escape",
        location: "Agafay & Marrakech Skies",
        note: "Luxury desert camps, golden dune mornings, hot-air balloons drifting over Marrakech, and tranquil blue-hour pool reflections.",
        aspect: "portrait",
        ambient: "#9a817c",
        wall: { x: 1165, y: 1474, w: 308, h: 385, plane: 0 },
        frames: [
          "photos/editorial/desert-dusk-horizons/01.jpg",
          "photos/editorial/desert-dusk-horizons/02.jpg",
          "photos/editorial/desert-dusk-horizons/03.jpg",
          "photos/editorial/desert-dusk-horizons/04.jpg",
          "photos/editorial/desert-dusk-horizons/05.jpg"
        ]
      },
      {
        slug: "medina-personal-brand",
        title: "Souk & Riad Portraits",
        category: "Personal brand",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Founder Portrait Session",
        location: "Medina & Coast, Morocco",
        note: "Natural-light personal brand portraits walking through historic souk alleys, carved riad balconies, and sunlit coastal walls.",
        aspect: "portrait",
        ambient: "#766b63",
        wall: { x: 2074, y: 1936, w: 368, h: 460, plane: 1 },
        frames: [
          "photos/personal-brand/medina-personal-brand/01.jpg",
          "photos/personal-brand/medina-personal-brand/02.jpg",
          "photos/personal-brand/medina-personal-brand/03.jpg",
          "photos/personal-brand/medina-personal-brand/04.jpg",
          "photos/personal-brand/medina-personal-brand/05.jpg",
          "photos/personal-brand/medina-personal-brand/06.jpg"
        ]
      },
      {
        slug: "riad-courtyard-architecture",
        title: "Sanctuaries of Light",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Riad & Hospitality Architecture",
        location: "Medina Riads, Marrakech",
        note: "Architectural studies of traditional Marrakech riads — emerald courtyard pools, sculpted plasterwork, carved cedar doors, and quiet salons.",
        aspect: "landscape",
        ambient: "#6e6b5c",
        wall: { x: 490, y: 1135, w: 450, h: 300, plane: 2 },
        frames: [
          "photos/editorial/riad-courtyard-architecture/01.jpg",
          "photos/editorial/riad-courtyard-architecture/02.jpg",
          "photos/editorial/riad-courtyard-architecture/03.jpg",
          "photos/editorial/riad-courtyard-architecture/04.jpg",
          "photos/editorial/riad-courtyard-architecture/05.jpg",
          "photos/editorial/riad-courtyard-architecture/06.jpg",
          "photos/editorial/riad-courtyard-architecture/07.jpg"
        ]
      },
      {
        slug: "villa-interiors-gardens",
        title: "Minimalist Villa & Gardens",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "palmeraie",
        year: "2026",
        client: "Boutique Hospitality",
        location: "Palmeraie & Marrakech Outskirts",
        note: "Warm minimalist suites, woven rattan lighting, sunlit poolside architecture, and tranquil sunset gardens around Marrakech.",
        aspect: "portrait",
        ambient: "#8f7761",
        wall: { x: 624, y: 563, w: 368, h: 460, plane: 1 },
        frames: [
          "photos/editorial/villa-interiors-gardens/01.jpg",
          "photos/editorial/villa-interiors-gardens/02.jpg",
          "photos/editorial/villa-interiors-gardens/03.jpg",
          "photos/editorial/villa-interiors-gardens/04.jpg",
          "photos/editorial/villa-interiors-gardens/05.jpg",
          "photos/editorial/villa-interiors-gardens/06.jpg",
          "photos/editorial/villa-interiors-gardens/07.jpg",
          "photos/editorial/villa-interiors-gardens/08.jpg",
          "photos/editorial/villa-interiors-gardens/09.jpg"
        ]
      },
      {
        slug: "chiaroscuro-studio-portraits",
        title: "Chiaroscuro & Studio",
        category: "Portraits",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Editorial Portraits",
        location: "Marrakech Studio & Lounges",
        note: "Sculpted monochrome spotlight portraits paired with bold evening fashion and moody editorial frames.",
        aspect: "portrait",
        ambient: "#343434",
        wall: { x: 3199, y: 490, w: 308, h: 385, plane: 0 },
        frames: [
          "photos/portraits/chiaroscuro-studio-portraits/01.jpg",
          "photos/portraits/chiaroscuro-studio-portraits/02.jpg",
          "photos/portraits/chiaroscuro-studio-portraits/03.jpg",
          "photos/portraits/chiaroscuro-studio-portraits/04.jpg",
          "photos/portraits/chiaroscuro-studio-portraits/05.jpg"
        ]
      },
      {
        slug: "moroccan-artisan-craft",
        title: "Moroccan Craft Objects",
        category: "Personal brand",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Artisan Lookbook",
        location: "Marrakech Studio",
        note: "Clean studio e-commerce photography highlighting full-grain Moroccan leatherwork and hand-turned thuya burl wood.",
        aspect: "portrait",
        ambient: "#8c7764",
        wall: { x: 53, y: 1966, w: 308, h: 385, plane: 0 },
        frames: [
          "photos/personal-brand/moroccan-artisan-craft/01.jpg",
          "photos/personal-brand/moroccan-artisan-craft/02.jpg"
        ]
      },
      {
        slug: "ivory-suit-editorial",
        title: "Ivory Suit & Mirror Light",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Fashion Editorial",
        location: "Marrakech Salon",
        note: "Sharp ivory tailoring, hand-painted straw headwear, and warm brass mirror reflections across candlelit Marrakech rooms.",
        aspect: "portrait",
        ambient: "#7b4b1d",
        wall: { x: 2057, y: 2444, w: 368, h: 460, plane: 1 },
        frames: [
          "photos/editorial/ivory-suit-editorial/01.jpg",
          "photos/editorial/ivory-suit-editorial/02.jpg",
          "photos/editorial/ivory-suit-editorial/03.jpg",
          "photos/editorial/ivory-suit-editorial/04.jpg",
          "photos/editorial/ivory-suit-editorial/05.jpg"
        ]
      },
      {
        slug: "velvet-noir-salon",
        title: "Velvet Noir & Salon",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Marrakech Nights",
        location: "Medina Salons, Marrakech",
        note: "Tailored black silhouettes, crimson velvet lounges, crystal chandeliers, and moody after-hours salon atmosphere.",
        aspect: "portrait",
        ambient: "#6f3f1d",
        wall: { x: 3091, y: 936, w: 368, h: 460, plane: 1 },
        frames: [
          "photos/editorial/velvet-noir-salon/01.jpg",
          "photos/editorial/velvet-noir-salon/02.jpg",
          "photos/editorial/velvet-noir-salon/03.jpg",
          "photos/editorial/velvet-noir-salon/04.jpg",
          "photos/editorial/velvet-noir-salon/05.jpg",
          "photos/editorial/velvet-noir-salon/06.jpg"
        ]
      },
      {
        slug: "gilded-bar-muse",
        title: "Candlelight at the Bar",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Hospitality Editorial",
        location: "Marrakech, Morocco",
        note: "Amber candlelight, sculpted bronze accents, backlit spirits, and glowing evening portraits at Marrakech's signature bar.",
        aspect: "portrait",
        ambient: "#4b260f",
        wall: { x: 1522, y: 2006, w: 420, h: 525, plane: 2 },
        frames: [
          "photos/editorial/gilded-bar-muse/01.jpg",
          "photos/editorial/gilded-bar-muse/02.jpg",
          "photos/editorial/gilded-bar-muse/03.jpg",
          "photos/editorial/gilded-bar-muse/04.jpg",
          "photos/editorial/gilded-bar-muse/05.jpg",
          "photos/editorial/gilded-bar-muse/06.jpg"
        ]
      },
      {
        slug: "candlelight-fez-portraits",
        title: "Flame & Crimson Fez",
        category: "Portraits",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private portrait session",
        location: "Medina, Marrakech",
        note: "Intimate portraits illuminated by single taper candles, vintage rotary phones, and traditional crimson Moroccan fez hats.",
        aspect: "portrait",
        ambient: "#674021",
        wall: { x: 2661, y: 1549, w: 368, h: 460, plane: 1 },
        frames: [
          "photos/portraits/candlelight-fez-portraits/01.jpg",
          "photos/portraits/candlelight-fez-portraits/02.jpg",
          "photos/portraits/candlelight-fez-portraits/03.jpg",
          "photos/portraits/candlelight-fez-portraits/04.jpg",
          "photos/portraits/candlelight-fez-portraits/05.jpg",
          "photos/portraits/candlelight-fez-portraits/06.jpg"
        ]
      },
      {
        slug: "emerald-bar-gentleman",
        title: "Evening in the Library Bar",
        category: "Personal brand",
        serviceSlug: "portrait-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Personal Brand Session",
        location: "Marrakech Salon",
        note: "Relaxed evening portraits set against deep emerald lacquer walls, antique bookcases, and warm brass lamps.",
        aspect: "landscape",
        ambient: "#5b411b",
        wall: { x: 538, y: 2151, w: 355, h: 236, plane: 0 },
        frames: [
          "photos/personal-brand/emerald-bar-gentleman/01.jpg",
          "photos/personal-brand/emerald-bar-gentleman/02.jpg",
          "photos/personal-brand/emerald-bar-gentleman/03.jpg"
        ]
      },
      {
        slug: "atlas-rooftop-light",
        title: "Rooftops & Atlas Light",
        category: "Portraits",
        serviceSlug: "travel-photography",
        locationSlug: "atlas-mountains",
        year: "2026",
        client: "Marrakech Travelers",
        location: "Medina Rooftops & Atlas Views",
        note: "Golden-hour sunsets above Koutoubia, terrace coffee overlooking snow-dusted Atlas peaks, and warm afternoon sunbeams.",
        aspect: "portrait",
        ambient: "#8e6c57",
        wall: { x: 626, y: 1547, w: 368, h: 460, plane: 1 },
        frames: [
          "photos/portraits/atlas-rooftop-light/01.jpg",
          "photos/portraits/atlas-rooftop-light/02.jpg",
          "photos/portraits/atlas-rooftop-light/03.jpg",
          "photos/portraits/atlas-rooftop-light/04.jpg"
        ]
      },
      {
        slug: "medina-dinner-nights",
        title: "Rhythm of Marrakech Nights",
        category: "Events",
        serviceSlug: "event-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Private Dining & Shows",
        location: "Medina, Marrakech",
        note: "Live Moroccan dance performances, festive candlelit dinners, and vibrant social toasts under Marrakech's night sky.",
        aspect: "landscape",
        ambient: "#432015",
        wall: { x: 1520, y: 159, w: 425, h: 284, plane: 1 },
        frames: [
          "photos/events/medina-dinner-nights/01.jpg",
          "photos/events/medina-dinner-nights/02.jpg",
          "photos/events/medina-dinner-nights/03.jpg",
          "photos/events/medina-dinner-nights/04.jpg",
          "photos/events/medina-dinner-nights/05.jpg"
        ]
      },
      {
        slug: "candlelit-salon-interiors",
        title: "The Gilded Dining Room",
        category: "Editorial",
        serviceSlug: "commercial-photography",
        locationSlug: "marrakech-medina",
        year: "2026",
        client: "Hospitality Interiors",
        location: "Marrakech, Morocco",
        note: "Botanical ceilings, crimson velvet seating, brass candelabras, and crisp white linens captured from afternoon sun to midnight glow.",
        aspect: "portrait",
        ambient: "#7b5637",
        wall: { x: 3104, y: 1966, w: 308, h: 385, plane: 0 },
        frames: [
          "photos/editorial/candlelit-salon-interiors/01.jpg",
          "photos/editorial/candlelit-salon-interiors/02.jpg",
          "photos/editorial/candlelit-salon-interiors/03.jpg",
          "photos/editorial/candlelit-salon-interiors/04.jpg",
          "photos/editorial/candlelit-salon-interiors/05.jpg",
          "photos/editorial/candlelit-salon-interiors/06.jpg",
          "photos/editorial/candlelit-salon-interiors/07.jpg",
          "photos/editorial/candlelit-salon-interiors/08.jpg"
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
