/**
 * MARRAKECH PHOTOGRAPHY — Single CMS Collection ("Series") & Studio Config
 *
 * HOW TO REPLACE PHOTOS WITH YOUR OWN:
 * 1. Open the "photos" folder inside this project folder.
 * 2. Open any category folder (portraits, personal-brand, teams, editorial, weddings, interiors, products).
 * 3. Inside each shoot folder, replace 01.jpg, 02.jpg, 03.jpg, 04.jpg with your own photos using the same names!
 * 4. To add more photos to a shoot or change titles, clients, locations, prices, or contacts, edit this file below.
 */

window.SITE_DATA = {
  studio: {
    name: "Marrakech Photography",
    wordmarkLines: ["Marrakech", "Photography"],
    tagline: "Portraits, interiors, weddings & editorial studio in Marrakech.",
    email: "studio@marrakechphotography.com",
    phone: "+212 524 43 01 82",
    locationNote: "Gueliz & Medina, Marrakech. Address sent after booking.",
    instagramLabel: "Instagram",
    instagramUrl: "https://instagram.com",
    copyright: "© 2026 Marrakech Photography",
    aboutPhoto: "photos/about/photographer.jpg",
    aboutLead:
      "Marrakech Photography is a portrait and editorial studio rooted in Marrakech. We photograph people at work and in quiet light, destination weddings in palm groves and riads, and the architecture and craft of Morocco.",
    aboutBody: [
      "Every session is built around calm pacing. Most people feel stiff in front of a camera for the first ten minutes, so we shoot unhurriedly in natural Marrakech daylight and review frames together as we go.",
      "Based between a daylight studio in Gueliz and locations across the Medina, Palmeraie, Agafay Desert, and the Ourika Valley, we work with private clients, riad owners, architects, chefs, and international publications."
    ],
    selectedClients: [
      "Maison Dar El Bacha",
      "Gueliz Architecture Atelier",
      "La Table de Marrakech",
      "Palmeraie Botanical",
      "Atelier Tadelakt & Clay",
      "Kasbah Creative Collective",
      "Riad Al-Nour",
      "Atlas Magazine"
    ]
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
   * 14 Series across 7 categories (56 original local frames).
   * wall: { x, y, w, h, plane } defines position in the 2400x1500 virtual wall canvas.
   * plane: 0 = deep background, 1 = mid ground, 2 = foreground.
   */
  series: [
    {
      slug: "kitchen-hours-marrakech",
      title: "Kitchen Hours",
      category: "Editorial",
      year: "2025",
      client: "Atlas Magazine",
      location: "Medina, Marrakech",
      note: "Chefs and bakers in the quiet hour before evening service, photographed in warm tungsten and courtyard light.",
      aspect: "portrait",
      ambient: "#6e6154",
      wall: { x: 1380, y: 690, w: 380, h: 475, plane: 2 },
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
      year: "2025",
      client: "Kasbah Collective",
      location: "Gueliz, Marrakech",
      note: "Consistent daylight portraits for a multi-disciplinary design practice, photographed in their Avenue Mohammed V studio.",
      aspect: "portrait",
      ambient: "#8b8f94",
      wall: { x: 960, y: 675, w: 318, h: 398, plane: 1 },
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
      year: "2026",
      client: "Private commission",
      location: "Sidi Ghanem Studio",
      note: "A half-day portrait and process series for a ceramic artist preparing her autumn monograph in Sidi Ghanem.",
      aspect: "portrait",
      ambient: "#9c9489",
      wall: { x: 1525, y: 240, w: 300, h: 375, plane: 1 },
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
      year: "2025",
      client: "Maison Dar El Bacha",
      location: "Dar El Bacha, Medina",
      note: "Morning and late-afternoon light moving across lime plaster arches, zellige tilework, and orange-tree courtyards.",
      aspect: "landscape",
      ambient: "#a69784",
      wall: { x: 350, y: 465, w: 365, h: 243, plane: 1 },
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
      year: "2026",
      client: "Private clients",
      location: "La Palmeraie, Marrakech",
      note: "An intimate garden ceremony beneath century-old palms, documented without staging from morning preparations to dusk.",
      aspect: "portrait",
      ambient: "#9e988c",
      wall: { x: 115, y: 120, w: 380, h: 475, plane: 2 },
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
      year: "2026",
      client: "Palmeraie Botanical",
      location: "Gueliz Studio",
      note: "Seasonal menus, hand-thrown stoneware, and Atlas herbal infusions photographed in directional north window light.",
      aspect: "landscape",
      ambient: "#978f80",
      wall: { x: 750, y: 760, w: 278, h: 185, plane: 0 },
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
      year: "2026",
      client: "Private commission",
      location: "Majorelle, Marrakech",
      note: "Editorial portraits for an interior stylist launching an independent hospitality consultancy in Marrakech.",
      aspect: "portrait",
      ambient: "#8c8279",
      wall: { x: 920, y: 110, w: 300, h: 375, plane: 1 },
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
      year: "2026",
      client: "Atelier Tadelakt & Clay",
      location: "Sidi Ghanem Studio",
      note: "Small-batch vessels and raw clay forms shot against limewash backdrops for a seasonal lookbook.",
      aspect: "portrait",
      ambient: "#9e978e",
      wall: { x: 1520, y: 1120, w: 305, h: 380, plane: 1 },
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
      year: "2025",
      client: "Private clients",
      location: "Kasbah, Marrakech",
      note: "A long-table wedding dinner beneath lantern strings in a restored Medina courtyard as dusk settled over the rooftops.",
      aspect: "landscape",
      ambient: "#7a7570",
      wall: { x: 375, y: 1150, w: 365, h: 243, plane: 1 },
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
      year: "2025",
      client: "Gueliz Architecture Atelier",
      location: "Gueliz, Marrakech",
      note: "Architects and modelmakers photographed mid-review for their new website and press kit.",
      aspect: "landscape",
      ambient: "#8f8d88",
      wall: { x: 1960, y: 810, w: 385, h: 256, plane: 1 },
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
      year: "2024",
      client: "Atlas Magazine",
      location: "Agafay Desert",
      note: "Forty minutes outside the city walls, photographed in the last twenty minutes of amber light over stone dunes.",
      aspect: "portrait",
      ambient: "#9b8068",
      wall: { x: 1980, y: 165, w: 325, h: 406, plane: 1 },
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
      year: "2026",
      client: "Private clients",
      location: "Gueliz Studio",
      note: "Quiet, unforced headshots made on two natural backdrops with live tethered review during the session.",
      aspect: "portrait",
      ambient: "#91908c",
      wall: { x: 1850, y: 470, w: 215, h: 268, plane: 0 },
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
      year: "2026",
      client: "Riad Al-Nour",
      location: "Ourika Valley",
      note: "Poured concrete, raw cedar, and desert sun documented for an architectural monograph.",
      aspect: "portrait",
      ambient: "#a19485",
      wall: { x: 1840, y: 1090, w: 205, h: 256, plane: 0 },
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
      year: "2024",
      client: "Private clients",
      location: "Medina, Marrakech",
      note: "Family portraits made at home in natural afternoon window light across three generations.",
      aspect: "portrait",
      ambient: "#8f867c",
      wall: { x: 790, y: 270, w: 225, h: 280, plane: 0 },
      frames: [
        "photos/portraits/medina-portraits/01.jpg",
        "photos/portraits/medina-portraits/02.jpg",
        "photos/portraits/medina-portraits/03.jpg",
        "photos/portraits/medina-portraits/04.jpg"
      ]
    }
  ],

  services: [
    {
      name: "Headshots",
      menuPrice: "€350 + €90 per image",
      price: "€350",
      unit: "session + €90 per image",
      description:
        "45 minutes in the Gueliz daylight studio, two backgrounds. You pick your favourites from an online gallery after the shoot."
    },
    {
      name: "Personal brand",
      menuPrice: "€1,100 half day",
      price: "€1,100",
      unit: "half day",
      description:
        "A half day in the studio or at one location in Marrakech. Ten retouched images included, additional frames at €95 each."
    },
    {
      name: "Teams",
      menuPrice: "from €1,500",
      price: "from €1,500",
      unit: "up to ten people",
      description:
        "At your office or studio, one retouched portrait each. Consistent lighting for everyone, so new hires can be added later."
    },
    {
      name: "Weddings",
      menuPrice: "from €3,800",
      price: "from €3,800",
      unit: "full day coverage",
      description:
        "Documentary coverage in Marrakech, the Palmeraie, or Agafay Desert. Full curated high-resolution gallery delivered within three weeks."
    },
    {
      name: "Interiors",
      menuPrice: "from €1,300",
      price: "from €1,300",
      unit: "half day, up to 12 images",
      description:
        "Riads, villas, studios, and hospitality spaces for architects, interior designers, and boutique hotel owners."
    },
    {
      name: "Products",
      menuPrice: "from €950",
      price: "from €950",
      unit: "half day, up to 15 images",
      description:
        "Still life, ceramics, textiles, and culinary menus in our daylight studio or on location for shops and lookbooks."
    },
    {
      name: "Editorial & commercial",
      menuPrice: "on request",
      price: "On request",
      unit: "quoted from your brief",
      description:
        "Campaigns, hospitality stories, and magazine commissions across Morocco. The estimate lists usage rights and production fees."
    }
  ],

  processSteps: [
    {
      number: "1",
      title: "Tell us what it’s for",
      body: "Share a few details in the booking form. We reply within one business day with available dates and a clear quote."
    },
    {
      number: "2",
      title: "Plan the shoot on a call",
      body: "We align on light, wardrobe, riad or studio location, and where the images will live. You receive a one-page prep note."
    },
    {
      number: "3",
      title: "See each frame as we shoot",
      body: "In the studio and on location, a tethered screen shows frames as we go. We guide pacing and posture so nothing feels forced."
    },
    {
      number: "4",
      title: "Choose your images",
      body: "Pick your favourites from a private online gallery. Retouched high-resolution files arrive within five business days."
    }
  ],

  faqs: [
    {
      q: "Do you shoot outside Marrakech?",
      a: "Yes. We regularly work in the Agafay Desert, Ourika Valley, Essaouira, Casablanca, Tangier, and across Europe. Travel is quoted transparently at cost."
    },
    {
      q: "How far in advance should we book?",
      a: "For headshots, portraits, and interiors, two weeks is usually plenty. For destination weddings and multi-day hospitality commissions, two to six months is recommended."
    },
    {
      q: "What usage rights are included?",
      a: "Every personal, portrait, interior, and brand image includes retouching and perpetual use across your website, press, and social channels. Commercial advertising usage is itemized separately."
    },
    {
      q: "What if we need to reschedule?",
      a: "Sessions can be rescheduled once at no extra cost with at least 48 hours' notice. Outdoor shoots include a rain or harsh-wind backup plan."
    },
    {
      q: "Can you help arrange a riad or studio location?",
      a: "Yes. In addition to our Gueliz daylight studio, we maintain a curated list of private riads, rooftops, and desert camps available for half-day or full-day hire."
    }
  ]
};
