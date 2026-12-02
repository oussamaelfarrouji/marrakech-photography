# Marrakech Photography

An editorial photography portfolio website built for **Marrakech Photography** (inspired by Catchlight), featuring:

- **3-plane drifting Home Wall** with cursor parallax, rack-focus hover blur, horizontal shoot scrubbing across frames, dynamic ambient color backdrop, frosted-glass studio wordmark, and a live viewfinder minimap.
- **Fullscreen Viewer** with arrows, click, scroll wheel, touch swipe, filmstrip thumbnails, and seamless transition to the next series.
- **Work page** with category filters, counts, Grid view, and Index view with a cursor-following cover preview.
- **Series pages** with client, year, location, notes, and full-bleed frames.
- **Services, Book (3-field form with pre-filled shoot type), About, Privacy Policy, and 404 pages**, plus a persistent frosted-glass Menu overlay with prices and contacts.

---

## How to Replace the Photos With Yours (No Build Step Needed!)

All photos live inside the **`photos/`** folder, organized cleanly by category and series:

```text
photos/
├── portraits/
│   ├── medina-portraits/          (01.jpg, 02.jpg, 03.jpg, 04.jpg)
│   └── studio-headshots/          (01.jpg, 02.jpg, 03.jpg, 04.jpg)
├── personal-brand/
│   ├── atelier-founder/           (01.jpg, 02.jpg, 03.jpg, 04.jpg)
│   └── riad-host/                 (01.jpg, 02.jpg, 03.jpg, 04.jpg)
├── teams/
│   ├── gueliz-architects/         (01.jpg, 02.jpg, 03.jpg, 04.jpg)
│   └── kasbah-collective/         (01.jpg, 02.jpg, 03.jpg, 04.jpg)
├── editorial/
│   ├── kitchen-hours-marrakech/   (01.jpg, 02.jpg, 03.jpg, 04.jpg)
│   └── agafay-dusk/               (01.jpg, 02.jpg, 03.jpg, 04.jpg)
├── weddings/
│   ├── palmeraie-vows/            (01.jpg, 02.jpg, 03.jpg, 04.jpg)
│   └── riad-courtyard-wedding/    (01.jpg, 02.jpg, 03.jpg, 04.jpg)
├── interiors/
│   ├── riad-dar-el-bacha/         (01.jpg, 02.jpg, 03.jpg, 04.jpg)
│   └── villa-ourika/              (01.jpg, 02.jpg, 03.jpg, 04.jpg)
├── products/
│   ├── tadelakt-and-clay/         (01.jpg, 02.jpg, 03.jpg, 04.jpg)
│   └── atlas-botanicals/          (01.jpg, 02.jpg, 03.jpg, 04.jpg)
└── about/
    └── photographer.jpg
```

### Quickest Way to Swap Photos
1. Open `photos/<category>/<series>/`.
2. Replace `01.jpg`, `02.jpg`, `03.jpg`, `04.jpg` with your own JPEGs using the exact same filenames (`01.jpg` is always the cover photo).
3. Refresh the site — your new photos immediately appear on the Home Wall, Work Grid, Work Index, Series page, and Fullscreen Viewer.

### Edit Titles, Clients, Prices, Contacts, or Add More Photos
Open **`js/data.js`** in any text editor. Everything (studio email/phone, prices, FAQs, and every series' title, client, location, and frame list) lives in that single file.

### Update Your Live GitHub Pages Site After Replacing Photos
Open Terminal inside this folder and run:
```bash
git add .
git commit -m "Update photography"
git push
```
GitHub Pages will automatically update your live site within ~1 minute.
