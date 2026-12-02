/**
 * MARRAKECH PHOTOGRAPHY — SPA Router & Page Renderers
 * Pages: Home Wall (#/), Work (#/work), Series (#/work/:slug), Services (#/services),
 *        Book (#/book), About (#/about), Privacy (#/privacy), 404 (#/404)
 */
(function () {
  const appEl = document.getElementById('app');
  const menuTrigger = document.getElementById('menu-trigger');
  const menuOverlay = document.getElementById('menu-overlay');
  const menuPriceList = document.getElementById('menu-price-list');
  const menuContacts = document.getElementById('menu-contacts');
  const menuWorkCount = document.getElementById('menu-work-count');
  const menuCopyright = document.getElementById('menu-copyright');
  const backPill = document.getElementById('back-pill');
  const indexPreview = document.getElementById('index-preview');
  const indexPreviewImg = document.getElementById('index-preview-img');

  const data = window.SITE_DATA;
  let workState = { category: 'All', view: 'grid' };
  let previousHash = '#/';

  /* ------------------------------------------------------------------
     GLOBAL MENU HYDRATION & TOGGLE
     ------------------------------------------------------------------ */
  function hydrateMenu() {
    menuWorkCount.textContent = String(data.series.length);
    menuCopyright.textContent = data.studio.copyright;

    menuPriceList.innerHTML = data.services
      .map(
        (s) => `
        <div class="menu-price-row">
          <span class="menu-price-name">${s.name}</span>
          <span class="menu-price-val">${s.menuPrice}</span>
        </div>`
      )
      .join('');

    menuContacts.innerHTML = `
      <a href="mailto:${data.studio.email}" class="text-link">${data.studio.email}</a>
      <a href="tel:${data.studio.phone.replace(/\s+/g, '')}" class="text-link">${data.studio.phone}</a>
      <p class="menu-location-note">${data.studio.locationNote}</p>
      <a href="${data.studio.instagramUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn">${data.studio.instagramLabel} &#8599;</a>
    `;
  }

  function setMenuOpen(open) {
    document.body.classList.toggle('menu-open', open);
    document.body.classList.toggle('no-scroll', open);
    menuTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuTrigger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuOverlay.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  menuTrigger.addEventListener('click', () => {
    setMenuOpen(!document.body.classList.contains('menu-open'));
  });

  menuOverlay.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setMenuOpen(false);
    }
  });

  backPill.addEventListener('click', () => {
    if (window.history.length > 1 && previousHash && previousHash !== location.hash) {
      window.history.back();
    } else {
      location.hash = '#/work';
    }
  });

  /* ------------------------------------------------------------------
     WORK PAGE (Grid + Cursor-following Index + Category Filter)
     ------------------------------------------------------------------ */
  function hideIndexPreview() {
    indexPreview.classList.remove('is-visible');
  }

  function renderWork() {
    const counts = { All: data.series.length };
    data.series.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });

    const filtered =
      workState.category === 'All'
        ? data.series
        : data.series.filter((s) => s.category === workState.category);

    const pillsHtml = data.categories
      .filter((c) => counts[c])
      .map(
        (c) => `
        <button type="button" class="filter-pill ${workState.category === c ? 'is-active' : ''}" data-cat="${c}">
          ${c}<sup>${counts[c]}</sup>
        </button>`
      )
      .join('');

    let bodyHtml = '';
    if (workState.view === 'grid') {
      bodyHtml = `
        <div class="work-grid">
          ${filtered
            .map(
              (s) => `
            <a href="#/work/${s.slug}" class="work-card ${s.aspect === 'landscape' ? 'is-landscape' : 'is-portrait'}">
              <div class="work-card-img-wrap">
                <img src="${s.frames[0]}" alt="${s.title}" loading="lazy" />
              </div>
              <div class="work-card-caption">
                <span class="work-card-name">${s.title}</span>
                <span class="work-card-sub">${s.category}, ${s.year}</span>
              </div>
            </a>`
            )
            .join('')}
        </div>`;
    } else {
      bodyHtml = `
        <div class="work-index" id="work-index">
          ${filtered
            .map(
              (s) => `
            <a href="#/work/${s.slug}" class="index-row" data-cover="${s.frames[0]}" data-aspect="${s.aspect}">
              <span class="index-title">${s.title}</span>
              <span class="index-cell index-cat">${s.category}</span>
              <span class="index-cell index-client">${s.client}</span>
              <span class="index-cell index-year">${s.year}</span>
            </a>`
            )
            .join('')}
        </div>`;
    }

    appEl.innerHTML = `
      <section class="sub-container">
        <h1 class="display-title">Work</h1>
        <div class="work-toolbar">
          <div class="filter-pills" role="group" aria-label="Filter work by category">
            ${pillsHtml}
          </div>
          <div class="view-toggle" role="group" aria-label="Switch work layout">
            <button type="button" class="toggle-pill ${workState.view === 'grid' ? 'is-active' : ''}" data-view="grid">Grid</button>
            <button type="button" class="toggle-pill ${workState.view === 'index' ? 'is-active' : ''}" data-view="index">Index</button>
          </div>
        </div>
        ${bodyHtml}
      </section>
    `;

    appEl.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        workState.category = btn.dataset.cat;
        hideIndexPreview();
        renderWork();
      });
    });

    appEl.querySelectorAll('.toggle-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        workState.view = btn.dataset.view;
        hideIndexPreview();
        renderWork();
      });
    });

    // Cursor-following cover preview on Index rows
    const indexEl = document.getElementById('work-index');
    if (indexEl) {
      let px = 0;
      let py = 0;

      const positionPreview = (e) => {
        const w = indexPreview.offsetWidth || 240;
        const h = indexPreview.offsetHeight || 300;
        const margin = 24;
        px = e.clientX + margin;
        py = e.clientY - h * 0.45;
        if (px + w > window.innerWidth - 16) {
          px = e.clientX - w - margin;
        }
        py = Math.max(16, Math.min(window.innerHeight - h - 16, py));
        indexPreview.style.transform = `translate3d(${px}px, ${py}px, 0) scale(1)`;
      };

      indexEl.querySelectorAll('.index-row').forEach((row) => {
        row.addEventListener('mouseenter', (e) => {
          indexPreviewImg.src = row.dataset.cover;
          indexPreview.style.aspectRatio = row.dataset.aspect === 'landscape' ? '3 / 2' : '4 / 5';
          indexPreview.style.width = row.dataset.aspect === 'landscape' ? '290px' : '235px';
          positionPreview(e);
          indexPreview.classList.add('is-visible');
        });
        row.addEventListener('mousemove', positionPreview);
        row.addEventListener('mouseleave', hideIndexPreview);
      });
    }
  }

  /* ------------------------------------------------------------------
     SERIES DETAIL PAGE
     ------------------------------------------------------------------ */
  function renderSeries(slug) {
    const idx = data.series.findIndex((s) => s.slug === slug);
    if (idx < 0) {
      render404();
      return;
    }
    const series = data.series[idx];
    const nextSeries = data.series[(idx + 1) % data.series.length];

    document.title = `${series.title} — ${data.studio.name}`;

    appEl.innerHTML = `
      <article class="sub-container">
        <header class="series-header">
          <h1 class="display-title series-title">${series.title}</h1>
          <div class="series-details">
            <dl class="series-meta-grid">
              <dt class="series-meta-key">Type</dt><dd class="series-meta-val" style="margin:0">${series.category}</dd>
              <dt class="series-meta-key">Client</dt><dd class="series-meta-val" style="margin:0">${series.client}</dd>
              <dt class="series-meta-key">Year</dt><dd class="series-meta-val" style="margin:0">${series.year}</dd>
              <dt class="series-meta-key">Location</dt><dd class="series-meta-val" style="margin:0">${series.location}</dd>
            </dl>
            <p class="series-note">${series.note}</p>
          </div>
        </header>

        <div class="series-frames">
          ${series.frames
            .map(
              (src, fIdx) => `
            <button type="button" class="series-frame-btn" data-frame="${fIdx}" aria-label="Open frame ${fIdx + 1} full screen">
              <img src="${src}" alt="${series.title} — frame ${fIdx + 1}" loading="${fIdx === 0 ? 'eager' : 'lazy'}" />
            </button>`
            )
            .join('')}
        </div>

        <footer class="series-footer">
          <div>
            <div class="series-next-label">Next series</div>
            <a href="#/work/${nextSeries.slug}" class="series-next-link">${nextSeries.title} &rarr;</a>
          </div>
          <a href="#/book?service=${encodeURIComponent(series.category)}" class="pill-btn">Book a ${series.category.toLowerCase()} shoot</a>
        </footer>
      </article>
    `;

    appEl.querySelectorAll('.series-frame-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Viewer.open(idx, Number(btn.dataset.frame), btn.getBoundingClientRect());
      });
    });
  }

  /* ------------------------------------------------------------------
     SERVICES PAGE
     ------------------------------------------------------------------ */
  function renderServices() {
    appEl.innerHTML = `
      <section class="sub-container">
        <h1 class="display-title">Services</h1>
        <p class="lead-copy">
          Prices are listed so you can plan before you get in touch. Every image includes retouching and use on your own profiles and company site.
        </p>

        <div class="services-table">
          ${data.services
            .map(
              (s) => `
            <div class="service-row">
              <div class="service-name">${s.name}</div>
              <div class="service-price-wrap">
                <span class="service-price">${s.price}</span>
                <span class="service-unit">${s.unit}</span>
              </div>
              <p class="service-desc">${s.description}</p>
              <div>
                <a href="#/book?service=${encodeURIComponent(s.name)}" class="pill-btn">Book this</a>
              </div>
            </div>`
            )
            .join('')}
        </div>

        <section class="process-section">
          <h2 class="section-heading">How a shoot works</h2>
          <div class="process-grid">
            ${data.processSteps
              .map(
                (step) => `
              <div class="process-card">
                <div class="process-num-row">
                  <span class="process-num">${step.number}</span>
                  <span class="process-rule" aria-hidden="true"></span>
                </div>
                <h3 class="process-title">${step.title}</h3>
                <p class="process-body">${step.body}</p>
              </div>`
              )
              .join('')}
          </div>
        </section>

        <section class="faq-section">
          <h2 class="section-heading">Common questions</h2>
          <div class="faq-list">
            ${data.faqs
              .map(
                (item, i) => `
              <div class="faq-item ${i === 0 ? 'is-open' : ''}">
                <button type="button" class="faq-q" aria-expanded="${i === 0 ? 'true' : 'false'}">
                  <span>${item.q}</span>
                  <span class="faq-plus" aria-hidden="true">+</span>
                </button>
                <div class="faq-a">${item.a}</div>
              </div>`
              )
              .join('')}
          </div>
        </section>
      </section>
    `;

    appEl.querySelectorAll('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const opening = !item.classList.contains('is-open');
        item.classList.toggle('is-open', opening);
        btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      });
    });
  }

  /* ------------------------------------------------------------------
     BOOK PAGE (3-field minimal inquiry form + carried shoot type)
     ------------------------------------------------------------------ */
  function renderBook(queryStr) {
    const params = new URLSearchParams(queryStr || '');
    let selectedService = params.get('service') || '';

    const prefillAbout = selectedService
      ? `Interested in: ${selectedService}\nPreferred dates / location in Marrakech: `
      : '';

    appEl.innerHTML = `
      <section class="sub-container">
        <div class="book-layout">
          <div class="book-intro">
            <h1 class="display-title book-title">Book a<br />shoot</h1>
            <p class="lead-copy">
              Share a few details and we’ll reply within one business day with available dates and a quote.
            </p>
            <ol class="book-steps">
              <li><span class="book-step-num">1</span><span>We reply within one business day with dates and a quote.</span></li>
              <li><span class="book-step-num">2</span><span>We plan the shoot on a short call.</span></li>
              <li><span class="book-step-num">3</span><span>You get a one-page prep note before the day.</span></li>
            </ol>

            <div class="book-direct-label">Prefer email or a call?</div>
            <div class="book-direct-links">
              <a href="mailto:${data.studio.email}" class="text-link">${data.studio.email}</a>
              <a href="tel:${data.studio.phone.replace(/\s+/g, '')}" class="text-link">${data.studio.phone}</a>
            </div>
            <a href="${data.studio.instagramUrl}" target="_blank" rel="noopener noreferrer" class="pill-btn">${data.studio.instagramLabel} &#8599;</a>
          </div>

          <div class="book-form-col" id="book-form-col">
            ${
              selectedService
                ? `<div class="book-service-chip" id="book-service-chip">
                    <span>Shoot type: <strong>${selectedService}</strong></span>
                    <button type="button" class="book-service-clear" id="book-service-clear" aria-label="Clear shoot type">&times;</button>
                  </div>`
                : ''
            }
            <form class="book-form" id="book-form" novalidate>
              <div class="field-group">
                <label class="field-label" for="book-name">Your name</label>
                <input class="field-input" id="book-name" name="name" type="text" required autocomplete="name" />
              </div>

              <div class="field-group">
                <label class="field-label" for="book-email">Email</label>
                <input class="field-input" id="book-email" name="email" type="email" required autocomplete="email" />
              </div>

              <div class="field-group">
                <label class="field-label" for="book-about">About the shoot</label>
                <textarea class="field-textarea" id="book-about" name="about" required placeholder="What you’re planning, when, and where.">${prefillAbout}</textarea>
              </div>

              <div class="book-submit-row">
                <button type="submit" class="pill-btn pill-btn-dark">Send inquiry</button>
                <span class="book-privacy-note">See the <a href="#/privacy" class="text-link">Privacy Policy</a> for how this information is used.</span>
              </div>
            </form>
          </div>
        </div>
      </section>
    `;

    const clearBtn = document.getElementById('book-service-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        selectedService = '';
        const chip = document.getElementById('book-service-chip');
        if (chip) chip.remove();
        const ta = document.getElementById('book-about');
        if (ta && ta.value.startsWith('Interested in:')) ta.value = '';
      });
    }

    const form = document.getElementById('book-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name').value.trim();
      const email = document.getElementById('book-email').value.trim();
      const about = document.getElementById('book-about').value.trim();

      if (!name || !email || !about) {
        form.reportValidity();
        return;
      }

      const subject = encodeURIComponent(
        selectedService
          ? `Shoot Inquiry (${selectedService}) — ${name}`
          : `Shoot Inquiry — ${name}`
      );
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${about}`);
      const mailto = `mailto:${data.studio.email}?subject=${subject}&body=${body}`;

      document.getElementById('book-form-col').innerHTML = `
        <div class="book-success">
          <h2>Inquiry received</h2>
          <p>Thank you, ${name}. We reply within one business day with available dates and a tailored quote for your Marrakech shoot.</p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;">
            <a href="${mailto}" class="pill-btn pill-btn-dark">Open in Mail app</a>
            <a href="#/" class="pill-btn">Return to wall</a>
          </div>
        </div>
      `;
    });
  }

  /* ------------------------------------------------------------------
     ABOUT PAGE
     ------------------------------------------------------------------ */
  function renderAbout() {
    appEl.innerHTML = `
      <section class="sub-container">
        <div class="about-layout">
          <div class="about-photo-wrap">
            <img src="${data.studio.aboutPhoto}" alt="${data.studio.name}" />
          </div>
          <div class="about-content">
            <h1 class="display-title">About</h1>
            <p class="about-lead">${data.studio.aboutLead}</p>
            ${data.studio.aboutBody.map((p) => `<p class="about-p">${p}</p>`).join('')}

            <div class="clients-section">
              <div class="clients-label">Selected clients</div>
              <ul class="clients-list">
                ${data.studio.selectedClients.map((c) => `<li>${c}</li>`).join('')}
              </ul>
            </div>

            <div style="margin-top:42px;display:flex;flex-wrap:wrap;gap:12px;">
              <a href="#/book" class="pill-btn pill-btn-dark">Book a shoot</a>
              <a href="#/services" class="pill-btn">Prices and process</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     PRIVACY POLICY & 404
     ------------------------------------------------------------------ */
  function renderPrivacy() {
    appEl.innerHTML = `
      <section class="sub-container">
        <h1 class="display-title">Privacy</h1>
        <div class="prose-wrap">
          <p>Marrakech Photography respects your privacy and collects only the minimum information required to respond to your booking inquiry and deliver your photography commission.</p>
          <h2>Information you share</h2>
          <p>When you submit the booking form or email ${data.studio.email}, we receive your name, email address, and project details solely to check availability, prepare a quote, and plan your shoot.</p>
          <h2>No tracking or resale</h2>
          <p>This website uses no third-party advertising cookies or behavioral tracking. Your contact details and private client galleries are never sold or shared with third parties.</p>
          <h2>Client galleries &amp; removal</h2>
          <p>Delivered galleries are kept private unless you explicitly agree to portfolio publication. You may request deletion of your inquiry correspondence or portfolio imagery at any time by writing to <a href="mailto:${data.studio.email}" class="text-link">${data.studio.email}</a>.</p>
        </div>
      </section>
    `;
  }

  function render404() {
    appEl.innerHTML = `
      <section class="sub-container not-found-page">
        <h1 class="display-title">404</h1>
        <p class="lead-copy">That frame is missing from the roll. Return to the wall or browse all series.</p>
        <div class="not-found-actions">
          <a href="#/" class="pill-btn pill-btn-dark">Back to the wall</a>
          <a href="#/work" class="pill-btn">Browse all work</a>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------
     HASH ROUTER
     ------------------------------------------------------------------ */
  function route() {
    const rawHash = location.hash || '#/';
    const cleaned = rawHash.replace(/^#/, '') || '/';
    const [pathPart, queryPart] = cleaned.split('?');
    const path = pathPart.replace(/\/+$/, '') || '/';

    hideIndexPreview();
    window.Wall.unmount();

    // Home wall
    if (path === '/' || path === '') {
      document.title = `${data.studio.name} — Portraits, Interiors & Editorial Studio`;
      document.body.classList.add('page-home');
      document.body.classList.remove('page-sub', 'show-back');
      appEl.innerHTML = '';
      window.Wall.mount(appEl);
      previousHash = rawHash;
      return;
    }

    // Subpages
    document.body.classList.remove('page-home');
    document.body.classList.add('page-sub');
    window.scrollTo(0, 0);

    if (path === '/work') {
      document.title = `Work — ${data.studio.name}`;
      document.body.classList.remove('show-back');
      renderWork();
    } else if (path.startsWith('/work/')) {
      const slug = path.slice('/work/'.length);
      document.body.classList.add('show-back');
      renderSeries(slug);
    } else if (path === '/services') {
      document.title = `Services — ${data.studio.name}`;
      document.body.classList.remove('show-back');
      renderServices();
    } else if (path === '/book') {
      document.title = `Book a shoot — ${data.studio.name}`;
      document.body.classList.add('show-back');
      renderBook(queryPart);
    } else if (path === '/about') {
      document.title = `About — ${data.studio.name}`;
      document.body.classList.remove('show-back');
      renderAbout();
    } else if (path === '/privacy') {
      document.title = `Privacy Policy — ${data.studio.name}`;
      document.body.classList.add('show-back');
      renderPrivacy();
    } else {
      document.title = `404 — ${data.studio.name}`;
      document.body.classList.remove('show-back');
      render404();
    }

    previousHash = rawHash;
  }

  hydrateMenu();
  window.addEventListener('hashchange', route);
  route();
})();
