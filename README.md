# Marrakech Photography — Multilingual Portfolio, SEO & WhatsApp Booking

Official website for **Marrakech Photography** by **Oussama** (Marrakech, Morocco), preserving the original endless 3-plane Wall design while adding full multilingual SEO, WhatsApp custom quotation booking, Google Business & Airbnb integrations, and Studio Settings management.

- **Live Website:** https://oussamaelfarrouji.github.io/marrakech-photography/
- **English:** https://oussamaelfarrouji.github.io/marrakech-photography/en/
- **Français:** https://oussamaelfarrouji.github.io/marrakech-photography/fr/
- **العربية (RTL):** https://oussamaelfarrouji.github.io/marrakech-photography/ar/
- **Sitemap:** https://oussamaelfarrouji.github.io/marrakech-photography/sitemap.xml

---

## Central Configuration (No Code Scattering)

All business details live in one file: **`js/config.js`** (or edit visually via **`admin.html`** and download the updated file):
- WhatsApp number (`contact.whatsappRaw` / `whatsappDisplay`)
- Email (`contact.email`) & Instagram URL (`contact.instagramUrl`)
- Google Business Profile, optional Google Maps directions URL, and review URL (`integrations`)
- Airbnb Services (`Marrakech landmarks portraits by Oussama`) & Airbnb Experiences (`Capture Marrakech: A Guided Photo Tour`) URLs
- Google Analytics 4 Measurement ID (`analytics.ga4MeasurementId`)
- Google Search Console meta verification token (`analytics.searchConsoleVerification`)

After updating `js/config.js`, `js/content.js`, `js/journal.js`, or `js/data.js`, regenerate all static multilingual SEO pages, `sitemap.xml`, and `robots.txt` with one command:

```bash
node scripts/build-seo.js
```

## Replacing Portfolio Photos

All 33 portfolio series (206 photographs) live inside `photos/<category>/<series>/01.jpg..NN.jpg` plus `photos/about/photographer.jpg`. Replace any photo keeping the same filename (`01.jpg` is the cover) — no build step required for photo swaps.

## Publishing Updates to GitHub Pages

```bash
node scripts/build-seo.js
git add -A
git commit -m "Update Marrakech Photography content"
git push origin main
```

GitHub Pages automatically publishes updates within ~1 minute. The original pre-upgrade site is safely preserved on Git branch `backup/v1-original`.
