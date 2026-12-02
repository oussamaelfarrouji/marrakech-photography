/**
 * MARRAKECH PHOTOGRAPHY — Fullscreen Filmstrip Viewer
 * Supports arrows, click, wheel, swipe, filmstrip thumbnails, and seamless next/prev series wrap.
 */
(function () {
  const viewerEl = document.getElementById('viewer');
  const ambientEl = document.getElementById('viewer-ambient');
  const titleEl = document.getElementById('viewer-title');
  const sub1El = document.getElementById('viewer-sub-1');
  const sub2El = document.getElementById('viewer-sub-2');
  const imageEl = document.getElementById('viewer-image');
  const counterEl = document.getElementById('viewer-counter');
  const filmstripEl = document.getElementById('viewer-filmstrip');
  const openSeriesEl = document.getElementById('viewer-open-series');
  const bookEl = document.getElementById('viewer-book');
  const closeBtn = document.getElementById('viewer-close');
  const prevBtn = document.getElementById('viewer-prev');
  const nextBtn = document.getElementById('viewer-next');
  const frameWrap = document.getElementById('viewer-frame-wrap');
  const stageEl = document.getElementById('viewer-stage');

  let isOpen = false;
  let seriesIdx = 0;
  let frameIdx = 0;
  let wheelLock = false;
  let touchStartX = null;
  let touchStartY = null;

  function getSeriesList() {
    return window.SITE_DATA.series;
  }

  function renderFilmstrip(series) {
    filmstripEl.innerHTML = '';
    series.frames.forEach((src, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filmstrip-thumb' + (i === frameIdx ? ' is-active' : '');
      btn.setAttribute('aria-label', `Frame ${i + 1} of ${series.frames.length}`);
      btn.setAttribute('aria-selected', i === frameIdx ? 'true' : 'false');
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${series.title} thumbnail ${i + 1}`;
      btn.appendChild(img);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        frameIdx = i;
        updateView(false);
      });
      filmstripEl.appendChild(btn);
    });
  }

  function preloadNeighbors() {
    const list = getSeriesList();
    const s = list[seriesIdx];
    const nextSeries = list[(seriesIdx + 1) % list.length];
    const srcs = [
      s.frames[(frameIdx + 1) % s.frames.length],
      s.frames[(frameIdx - 1 + s.frames.length) % s.frames.length],
      nextSeries.frames[0]
    ];
    srcs.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }

  function updateView(rebuildFilmstrip = true) {
    const list = getSeriesList();
    const series = list[seriesIdx];
    const src = series.frames[frameIdx];

    titleEl.textContent = series.title;
    sub1El.textContent = `${series.category}, ${series.year}`;
    sub2El.textContent = `${series.client}, ${series.location}`;
    counterEl.textContent = `${frameIdx + 1} / ${series.frames.length}`;

    openSeriesEl.href = `#/work/${series.slug}`;
    bookEl.href = `#/book?service=${encodeURIComponent(series.category)}`;

    imageEl.classList.add('is-switching');
    const tmp = new Image();
    tmp.onload = () => {
      imageEl.src = src;
      imageEl.alt = `${series.title} — frame ${frameIdx + 1}`;
      ambientEl.style.backgroundImage = `url("${src}")`;
      requestAnimationFrame(() => imageEl.classList.remove('is-switching'));
    };
    tmp.onerror = () => {
      imageEl.src = src;
      imageEl.classList.remove('is-switching');
    };
    tmp.src = src;

    if (rebuildFilmstrip) {
      renderFilmstrip(series);
    } else {
      const thumbs = filmstripEl.querySelectorAll('.filmstrip-thumb');
      thumbs.forEach((t, i) => {
        t.classList.toggle('is-active', i === frameIdx);
        t.setAttribute('aria-selected', i === frameIdx ? 'true' : 'false');
      });
    }

    preloadNeighbors();
  }

  function nextFrame() {
    const list = getSeriesList();
    const series = list[seriesIdx];
    if (frameIdx < series.frames.length - 1) {
      frameIdx += 1;
      updateView(false);
    } else {
      // Seamlessly move on to the next series at the end
      seriesIdx = (seriesIdx + 1) % list.length;
      frameIdx = 0;
      updateView(true);
    }
  }

  function prevFrame() {
    const list = getSeriesList();
    if (frameIdx > 0) {
      frameIdx -= 1;
      updateView(false);
    } else {
      seriesIdx = (seriesIdx - 1 + list.length) % list.length;
      frameIdx = list[seriesIdx].frames.length - 1;
      updateView(true);
    }
  }

  function open(slugOrIdx, startFrame = 0) {
    const list = getSeriesList();
    if (typeof slugOrIdx === 'string') {
      const found = list.findIndex((s) => s.slug === slugOrIdx);
      seriesIdx = found >= 0 ? found : 0;
    } else {
      seriesIdx = Math.max(0, Math.min(list.length - 1, slugOrIdx));
    }
    const maxF = list[seriesIdx].frames.length - 1;
    frameIdx = Math.max(0, Math.min(maxF, startFrame));

    isOpen = true;
    viewerEl.classList.add('is-open');
    viewerEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    updateView(true);
    closeBtn.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    viewerEl.classList.remove('is-open');
    viewerEl.setAttribute('aria-hidden', 'true');
    if (!document.body.classList.contains('menu-open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  // Event listeners
  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    prevFrame();
  });
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    nextFrame();
  });

  // Click left/right side of image to step backward/forward
  frameWrap.addEventListener('click', (e) => {
    const rect = frameWrap.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    if (relX < 0.32) {
      prevFrame();
    } else {
      nextFrame();
    }
  });

  // Clicking empty stage backdrop advances or closes on Escape
  stageEl.addEventListener('click', (e) => {
    if (e.target === stageEl) {
      nextFrame();
    }
  });

  // Navigation links close the viewer cleanly
  openSeriesEl.addEventListener('click', () => close());
  bookEl.addEventListener('click', () => close());

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      nextFrame();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevFrame();
    }
  });

  // Mouse wheel navigation (debounced for trackpad smoothness)
  viewerEl.addEventListener(
    'wheel',
    (e) => {
      if (!isOpen) return;
      e.preventDefault();
      if (wheelLock) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 18) return;
      wheelLock = true;
      if (delta > 0) nextFrame();
      else prevFrame();
      setTimeout(() => {
        wheelLock = false;
      }, 260);
    },
    { passive: false }
  );

  // Touch swipe support
  viewerEl.addEventListener(
    'touchstart',
    (e) => {
      if (!isOpen || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  viewerEl.addEventListener(
    'touchend',
    (e) => {
      if (!isOpen || touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      touchStartY = null;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) nextFrame();
        else prevFrame();
      }
    },
    { passive: true }
  );

  window.Viewer = {
    open,
    close,
    isOpen: () => isOpen
  };
})();
