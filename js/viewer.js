/**
 * MARRAKECH PHOTOGRAPHY — Fullscreen Filmstrip Viewer
 * - Smooth zoom-from-tile opening transition over live blurred wall backdrop
 * - Dual-layer photographic crossfade dissolve between frames
 * - Floating 60x60 frosted-glass circular arrow cursor (desktop)
 * - Supports arrows, click, wheel, swipe, filmstrip thumbnails, and seamless next/prev series wrap
 */
(function () {
  const viewerEl = document.getElementById('viewer');
  const ambientEl = document.getElementById('viewer-ambient');
  const titleEl = document.getElementById('viewer-title');
  const sub1El = document.getElementById('viewer-sub-1');
  const sub2El = document.getElementById('viewer-sub-2');
  const imgA = document.getElementById('viewer-image');
  const imgB = document.getElementById('viewer-image-b');
  const counterEl = document.getElementById('viewer-counter');
  const filmstripEl = document.getElementById('viewer-filmstrip');
  const openSeriesEl = document.getElementById('viewer-open-series');
  const bookEl = document.getElementById('viewer-book');
  const closeBtn = document.getElementById('viewer-close');
  const prevBtn = document.getElementById('viewer-prev');
  const nextBtn = document.getElementById('viewer-next');
  const frameWrap = document.getElementById('viewer-frame-wrap');
  const stageEl = document.getElementById('viewer-stage');
  const cursorEl = document.getElementById('viewer-cursor');
  const cursorGlyph = document.getElementById('viewer-cursor-glyph');

  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let isOpen = false;
  let seriesIdx = 0;
  let frameIdx = 0;
  let activeSlot = 0; // 0 = imgA, 1 = imgB
  let wheelLock = false;
  let touchStartX = null;
  let touchStartY = null;
  let cursorDir = 'next';

  function getSeriesList() {
    return window.SITE_DATA.series;
  }

  function resolveAsset(p) {
    return typeof window.MP_ASSET === 'function' ? window.MP_ASSET(p) : p;
  }

  function resolveThumb(p) {
    return typeof window.MP_THUMB === 'function' ? window.MP_THUMB(p) : resolveAsset(p);
  }

  function resolveUrl(route, query) {
    return typeof window.MP_URL === 'function' ? window.MP_URL(route, null, query) : `#${route}`;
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
      img.src = resolveThumb(src);
      img.alt = `${series.title} thumbnail ${i + 1}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      btn.appendChild(img);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (i === frameIdx) return;
        frameIdx = i;
        updateView(false, null);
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
      img.src = resolveAsset(src);
    });
  }

  function applyZoomFromRect(el, sourceRect) {
    if (!sourceRect || reducedMotion) return;
    const targetRect = el.getBoundingClientRect();
    if (!targetRect.width || !targetRect.height) return;

    const dx = sourceRect.left + sourceRect.width * 0.5 - (targetRect.left + targetRect.width * 0.5);
    const dy = sourceRect.top + sourceRect.height * 0.5 - (targetRect.top + targetRect.height * 0.5);
    const scaleX = sourceRect.width / targetRect.width;
    const scaleY = sourceRect.height / targetRect.height;
    const s = Math.max(0.2, Math.min(1.1, Math.min(scaleX, scaleY)));

    el.style.transition = 'none';
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
    // Force layout flush so the zoom-in transitions cleanly from the exact wall card rectangle
    void el.offsetWidth;
    el.style.transition = '';
    el.style.transform = 'translate3d(0, 0, 0) scale(1)';
  }

  function updateView(rebuildFilmstrip = true, sourceRect = null) {
    const list = getSeriesList();
    const series = list[seriesIdx];
    const src = resolveAsset(series.frames[frameIdx]);
    const thumbSrc = resolveThumb(series.frames[frameIdx]);

    titleEl.textContent = series.title;
    sub1El.textContent = `${series.category}, ${series.year}`;
    sub2El.textContent = `${series.client}, ${series.location}`;
    counterEl.textContent = `${frameIdx + 1} / ${series.frames.length}`;

    openSeriesEl.href = resolveUrl(`/work/${series.slug}`);
    bookEl.href = resolveUrl('/book-a-shoot', `service=${encodeURIComponent(series.category)}`);

    if (window.MPAnalytics) {
      window.MPAnalytics.event('portfolio_view', { series_slug: series.slug, series_title: series.title });
    }

    const incoming = activeSlot === 0 ? imgB : imgA;
    const outgoing = activeSlot === 0 ? imgA : imgB;
    activeSlot = activeSlot === 0 ? 1 : 0;

    const swapIn = () => {
      incoming.src = src;
      incoming.alt = `${series.title} — frame ${frameIdx + 1}`;
      incoming.style.transform = 'translate3d(0, 0, 0) scale(1)';
      ambientEl.style.backgroundImage = `url("${thumbSrc}")`;

      if (sourceRect) {
        // Immediate visibility on first open, then FLIP zoom from wall tile position
        outgoing.classList.remove('is-current');
        incoming.classList.add('is-current');
        requestAnimationFrame(() => applyZoomFromRect(incoming, sourceRect));
      } else {
        // Silky dual-layer photographic crossfade dissolve
        incoming.classList.add('is-current');
        outgoing.classList.remove('is-current');
      }
    };

    const pre = new Image();
    pre.onload = swapIn;
    pre.onerror = swapIn;
    pre.src = src;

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
      updateView(false, null);
    } else {
      seriesIdx = (seriesIdx + 1) % list.length;
      frameIdx = 0;
      updateView(true, null);
    }
  }

  function prevFrame() {
    const list = getSeriesList();
    if (frameIdx > 0) {
      frameIdx -= 1;
      updateView(false, null);
    } else {
      seriesIdx = (seriesIdx - 1 + list.length) % list.length;
      frameIdx = list[seriesIdx].frames.length - 1;
      updateView(true, null);
    }
  }

  function open(slugOrIdx, startFrame = 0, sourceRect = null) {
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
    viewerEl.classList.toggle('has-custom-cursor', isFinePointer);
    viewerEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    updateView(true, sourceRect);
    closeBtn.focus();
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    cursorEl.classList.remove('is-visible');
    viewerEl.classList.remove('is-open');
    viewerEl.setAttribute('aria-hidden', 'true');
    if (!document.body.classList.contains('menu-open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  // Floating frosted-glass circular arrow cursor tracking
  if (isFinePointer && cursorEl) {
    stageEl.addEventListener('pointermove', (e) => {
      if (!isOpen || e.pointerType !== 'mouse') return;
      const vw = window.innerWidth || 1440;
      cursorDir = e.clientX < vw * 0.35 ? 'prev' : 'next';
      cursorGlyph.innerHTML = cursorDir === 'prev' ? '&larr;' : '&rarr;';
      cursorEl.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      cursorEl.classList.add('is-visible');
    });

    stageEl.addEventListener('pointerleave', () => {
      cursorEl.classList.remove('is-visible');
    });
  }

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    prevFrame();
  });
  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    nextFrame();
  });

  // Clicking left third goes previous, right two-thirds advances (matches floating cursor!)
  stageEl.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    const vw = window.innerWidth || 1440;
    if (e.clientX < vw * 0.35) {
      prevFrame();
    } else {
      nextFrame();
    }
  });

  openSeriesEl.addEventListener('click', () => close());
  bookEl.addEventListener('click', () => close());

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
      }, 280);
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
