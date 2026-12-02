/**
 * MARRAKECH PHOTOGRAPHY — Interactive 3-Plane Parallax Wall
 * Features:
 * - Three depth planes drifting smoothly with cursor (or touch-drag on mobile)
 * - Rack-focus hover effect: hovered frame snaps crisp, surrounding frames blur out
 * - Moving horizontally across a hovered frame flips through every photo in that shoot
 * - Dynamic ambient color canvas reacting to viewport & active series
 * - Canvas-masked frosted glass studio wordmark that shifts as photos pass behind it
 * - Real-time viewfinder minimap showing spatial position on the wall
 * - Respects prefers-reduced-motion (wall stands still cleanly)
 */
(function () {
  const WORLD_W = 2400;
  const WORLD_H = 1500;
  const PLANE_DEPTHS = [0.64, 0.94, 1.24];

  let rafId = null;
  let cleanupFns = [];

  function hexToRgb(hex) {
    const clean = (hex || '#9d9b95').replace('#', '');
    const num = parseInt(clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  /**
   * Generates a crisp PNG alpha mask of the frosted-glass wordmark text so
   * CSS backdrop-filter: blur(18px) applies exclusively inside the letterforms.
   */
  function buildWordmarkMask(textEl, glassEl, lines) {
    const render = () => {
      const rect = textEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(rect.width * dpr);
      canvas.height = Math.ceil(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);

      const cs = getComputedStyle(textEl);
      const fontSize = parseFloat(cs.fontSize);
      const letterSpacing = parseFloat(cs.letterSpacing) || 0;
      const fontWeight = cs.fontWeight || '800';
      const fontFamily = cs.fontFamily;

      ctx.fillStyle = '#ffffff';
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      ctx.textBaseline = 'top';
      if ('letterSpacing' in ctx) {
        ctx.letterSpacing = `${letterSpacing}px`;
      }

      const spans = textEl.querySelectorAll('span');
      spans.forEach((span, idx) => {
        const sRect = span.getBoundingClientRect();
        const x = sRect.left - rect.left;
        const y = sRect.top - rect.top;
        const text = lines[idx] || span.textContent;

        if ('letterSpacing' in ctx) {
          ctx.fillText(text, x, y);
        } else if (Math.abs(letterSpacing) > 0.1) {
          let cursorX = x;
          for (let i = 0; i < text.length; i++) {
            const ch = text[i];
            ctx.fillText(ch, cursorX, y);
            cursorX += ctx.measureText(ch).width + letterSpacing;
          }
        } else {
          ctx.fillText(text, x, y);
        }
      });

      const dataUrl = canvas.toDataURL('image/png');
      glassEl.style.maskImage = `url("${dataUrl}")`;
      glassEl.style.webkitMaskImage = `url("${dataUrl}")`;
      glassEl.classList.add('is-ready');
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(render));
    } else {
      setTimeout(render, 200);
    }

    const onResize = () => requestAnimationFrame(render);
    window.addEventListener('resize', onResize);
    cleanupFns.push(() => window.removeEventListener('resize', onResize));
  }

  function mount(container) {
    unmount();

    const data = window.SITE_DATA;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    const viewport = document.createElement('section');
    viewport.className = 'wall-viewport';
    viewport.setAttribute('aria-label', 'Interactive photography wall');

    // 1. Dynamic ambient color canvas
    const ambientCanvas = document.createElement('canvas');
    ambientCanvas.className = 'ambient-canvas';
    ambientCanvas.width = 128;
    ambientCanvas.height = 80;
    viewport.appendChild(ambientCanvas);
    const ambientCtx = ambientCanvas.getContext('2d');

    // 2. Subtle top-left interaction hint (fades out after first move)
    const hintEl = document.createElement('div');
    hintEl.className = 'wall-hint';
    hintEl.textContent = reducedMotion
      ? 'Hover a series to scrub frames · Click to open'
      : isCoarsePointer
      ? 'Drag to explore · Tap a series to view'
      : 'Move to drift · Hover to scrub frames';
    viewport.appendChild(hintEl);

    // 3. Stage with 3 parallax depth planes
    const stage = document.createElement('div');
    stage.className = 'wall-stage';
    const planes = [0, 1, 2].map((p) => {
      const planeEl = document.createElement('div');
      planeEl.className = 'wall-plane';
      planeEl.dataset.plane = String(p);
      stage.appendChild(planeEl);
      return planeEl;
    });
    viewport.appendChild(stage);

    // Track card states
    let focusedIndex = -1;
    const cardEls = [];
    const cardState = data.series.map(() => ({ activeFrame: 0 }));

    data.series.forEach((series, idx) => {
      const w = series.wall;
      const card = document.createElement('a');
      card.href = `#/work/${series.slug}`;
      card.className = 'wall-card';
      card.dataset.plane = String(w.plane);
      card.dataset.index = String(idx);
      card.style.left = `${w.x}px`;
      card.style.top = `${w.y}px`;
      card.style.width = `${w.w}px`;
      card.style.height = `${w.h}px`;
      card.setAttribute('aria-label', `${series.title} — ${series.category}, ${series.year}`);

      const media = document.createElement('div');
      media.className = 'wall-card-media';

      const imgs = series.frames.map((src, fIdx) => {
        const img = document.createElement('img');
        img.className = 'wall-card-img' + (fIdx === 0 ? ' is-active' : '');
        img.src = src;
        img.alt = `${series.title} ${fIdx + 1}`;
        img.loading = fIdx === 0 ? 'eager' : 'lazy';
        img.decoding = 'async';
        img.draggable = false;
        media.appendChild(img);
        return img;
      });

      const badge = document.createElement('span');
      badge.className = 'wall-card-badge';
      badge.textContent = `1/${series.frames.length}`;
      media.appendChild(badge);

      const segsWrap = document.createElement('div');
      segsWrap.className = 'wall-card-segments';
      const segs = series.frames.map((_, fIdx) => {
        const seg = document.createElement('span');
        seg.className = 'wall-card-seg' + (fIdx === 0 ? ' is-active' : '');
        segsWrap.appendChild(seg);
        return seg;
      });
      media.appendChild(segsWrap);

      const caption = document.createElement('div');
      caption.className = 'wall-card-caption pos-bottom';
      caption.innerHTML = `<span class="wall-card-title">${series.title}</span><span class="wall-card-meta">${series.category}, ${series.year}</span>`;

      card.appendChild(media);
      card.appendChild(caption);
      planes[w.plane].appendChild(card);
      cardEls.push({ card, imgs, badge, segs, caption, series });

      function setFrame(fIdx) {
        if (cardState[idx].activeFrame === fIdx) return;
        cardState[idx].activeFrame = fIdx;
        imgs.forEach((im, i) => im.classList.toggle('is-active', i === fIdx));
        segs.forEach((sg, i) => sg.classList.toggle('is-active', i === fIdx));
        badge.textContent = `${fIdx + 1}/${series.frames.length}`;
      }

      function updateCaptionSide() {
        const r = card.getBoundingClientRect();
        const isLower = r.bottom > window.innerHeight * 0.72;
        caption.classList.toggle('pos-top', isLower);
        caption.classList.toggle('pos-bottom', !isLower);
      }

      card.addEventListener('mouseenter', () => {
        focusedIndex = idx;
        viewport.classList.add('has-focus');
        cardEls.forEach((c, i) => c.card.classList.toggle('is-focused', i === idx));
        updateCaptionSide();
        // Eagerly warm remaining frames for zero-lag scrubbing
        imgs.forEach((im) => {
          im.loading = 'eager';
        });
      });

      card.addEventListener('mousemove', (e) => {
        if (focusedIndex !== idx) {
          focusedIndex = idx;
          viewport.classList.add('has-focus');
          cardEls.forEach((c, i) => c.card.classList.toggle('is-focused', i === idx));
          updateCaptionSide();
        }
        const rect = card.getBoundingClientRect();
        if (!rect.width) return;
        const pct = clamp((e.clientX - rect.left) / rect.width, 0, 0.9999);
        const fIdx = Math.floor(pct * series.frames.length);
        setFrame(fIdx);
      });

      card.addEventListener('mouseleave', () => {
        if (focusedIndex === idx) {
          focusedIndex = -1;
          viewport.classList.remove('has-focus');
          card.classList.remove('is-focused');
        }
      });

      card.addEventListener('focus', () => {
        focusedIndex = idx;
        viewport.classList.add('has-focus');
        cardEls.forEach((c, i) => c.card.classList.toggle('is-focused', i === idx));
        updateCaptionSide();
      });

      card.addEventListener('blur', () => {
        if (focusedIndex === idx) {
          focusedIndex = -1;
          viewport.classList.remove('has-focus');
          card.classList.remove('is-focused');
        }
      });

      // Clicking opens the Fullscreen Viewer at the exact scrubbed frame
      let didDrag = false;
      card.addEventListener('pointerdown', () => {
        didDrag = false;
      });
      card.addEventListener('click', (e) => {
        e.preventDefault();
        if (didDrag) return;
        window.Viewer.open(idx, cardState[idx].activeFrame);
      });
      card._markDragged = () => {
        didDrag = true;
      };
    });

    // 4. Frosted Glass Wordmark (Marrakech / Photography)
    const wordmarkWrap = document.createElement('div');
    wordmarkWrap.className = 'wordmark-wrap';
    const wordmarkGlass = document.createElement('div');
    wordmarkGlass.className = 'wordmark-glass';
    wordmarkGlass.setAttribute('aria-hidden', 'true');
    const wordmarkText = document.createElement('h1');
    wordmarkText.className = 'wordmark-text';
    data.studio.wordmarkLines.forEach((line) => {
      const span = document.createElement('span');
      span.textContent = line;
      wordmarkText.appendChild(span);
    });
    wordmarkWrap.appendChild(wordmarkGlass);
    wordmarkWrap.appendChild(wordmarkText);
    viewport.appendChild(wordmarkWrap);

    // 5. Viewfinder Minimap
    const vfWrap = document.createElement('div');
    vfWrap.className = 'viewfinder-wrap';
    const vfCanvas = document.createElement('canvas');
    vfCanvas.className = 'viewfinder-canvas';
    vfWrap.appendChild(vfCanvas);
    viewport.appendChild(vfWrap);

    container.appendChild(viewport);
    buildWordmarkMask(wordmarkText, wordmarkGlass, data.studio.wordmarkLines);

    // Camera state (normalized -1..1 from center of wall)
    let targetNX = 0;
    let targetNY = 0;
    let currentNX = 0;
    let currentNY = 0;
    let hasMoved = false;

    // Ambient color interpolation
    let ambR = 157;
    let ambG = 155;
    let ambB = 149;

    // Desktop mouse drift
    const onPointerMove = (e) => {
      if (reducedMotion || isCoarsePointer) return;
      if (window.Viewer.isOpen() || document.body.classList.contains('menu-open')) return;
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      // Map viewport cursor position to [-1, 1] with gentle edge cushion
      targetNX = clamp((e.clientX / vw - 0.5) * 2.15, -1, 1);
      targetNY = clamp((e.clientY / vh - 0.5) * 2.15, -1, 1);
      if (!hasMoved) {
        hasMoved = true;
        setTimeout(() => hintEl.classList.add('is-hidden'), 1800);
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    cleanupFns.push(() => window.removeEventListener('pointermove', onPointerMove));

    // Touch / drag panning for tablet & phone
    let dragActive = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragBaseNX = 0;
    let dragBaseNY = 0;

    const onTouchDown = (e) => {
      if (!isCoarsePointer && e.pointerType !== 'touch') return;
      dragActive = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragBaseNX = targetNX;
      dragBaseNY = targetNY;
    };

    const onTouchMove = (e) => {
      if (!dragActive) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (Math.hypot(dx, dy) > 8) {
        cardEls.forEach((c) => c.card._markDragged && c.card._markDragged());
        hintEl.classList.add('is-hidden');
      }
      targetNX = clamp(dragBaseNX - dx / 420, -1, 1);
      targetNY = clamp(dragBaseNY - dy / 340, -1, 1);
    };

    const onTouchUp = () => {
      dragActive = false;
    };

    viewport.addEventListener('pointerdown', onTouchDown);
    window.addEventListener('pointermove', onTouchMove);
    window.addEventListener('pointerup', onTouchUp);
    cleanupFns.push(() => {
      viewport.removeEventListener('pointerdown', onTouchDown);
      window.removeEventListener('pointermove', onTouchMove);
      window.removeEventListener('pointerup', onTouchUp);
    });

    // Resize HiDPI viewfinder canvas
    const setupVf = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vfCanvas.width = Math.round(72 * dpr);
      vfCanvas.height = Math.round(45 * dpr);
    };
    setupVf();
    window.addEventListener('resize', setupVf);
    cleanupFns.push(() => window.removeEventListener('resize', setupVf));

    function drawAmbient(nx, ny) {
      const targetColor =
        focusedIndex >= 0
          ? hexToRgb(data.series[focusedIndex].ambient)
          : [157 + nx * 10, 154 - ny * 8, 148 - nx * 8];

      ambR = lerp(ambR, targetColor[0], 0.045);
      ambG = lerp(ambG, targetColor[1], 0.045);
      ambB = lerp(ambB, targetColor[2], 0.045);

      const w = ambientCanvas.width;
      const h = ambientCanvas.height;
      ambientCtx.fillStyle = `rgb(${Math.round(ambR)}, ${Math.round(ambG)}, ${Math.round(ambB)})`;
      ambientCtx.fillRect(0, 0, w, h);

      // Soft warm/cool moving light blobs echoing the wall's editorial photography
      const blobs = [
        { x: w * (0.28 - nx * 0.14), y: h * (0.32 - ny * 0.12), r: 58, col: 'rgba(210, 198, 180, 0.52)' },
        { x: w * (0.74 - nx * 0.18), y: h * (0.68 - ny * 0.16), r: 64, col: 'rgba(92, 82, 70, 0.48)' },
        { x: w * (0.52 + nx * 0.12), y: h * (0.22 + ny * 0.1), r: 52, col: 'rgba(186, 178, 166, 0.42)' }
      ];
      blobs.forEach((b) => {
        const g = ambientCtx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r);
        g.addColorStop(0, b.col);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ambientCtx.fillStyle = g;
        ambientCtx.fillRect(0, 0, w, h);
      });
    }

    function drawViewfinder(vw, vh, baseOffsetX, baseOffsetY, scale) {
      const ctx = vfCanvas.getContext('2d');
      const cw = vfCanvas.width;
      const ch = vfCanvas.height;
      ctx.clearRect(0, 0, cw, ch);

      const sx = cw / WORLD_W;
      const sy = ch / WORLD_H;

      // Draw each series card miniature rectangle
      data.series.forEach((s, i) => {
        const isFoc = i === focusedIndex;
        ctx.fillStyle = isFoc ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.34)';
        ctx.fillRect(
          s.wall.x * sx,
          s.wall.y * sy,
          Math.max(2, s.wall.w * sx),
          Math.max(2, s.wall.h * sy)
        );
      });

      // Draw current viewport viewfinder box
      const viewWorldW = vw / scale;
      const viewWorldH = vh / scale;
      const viewWorldX = -baseOffsetX / scale;
      const viewWorldY = -baseOffsetY / scale;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.lineWidth = Math.max(1, cw / 72);
      ctx.strokeRect(
        clamp(viewWorldX * sx, 1, cw - 6),
        clamp(viewWorldY * sy, 1, ch - 6),
        clamp(viewWorldW * sx, 6, cw - 2),
        clamp(viewWorldH * sy, 6, ch - 2)
      );
    }

    function tick() {
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;

      // Responsive world scale so desktop, tablet, and phone feel well-proportioned
      const worldScale = clamp(Math.min(vw / 1440, vh / 900) * 1.02, 0.58, 1.15);
      const scaledW = WORLD_W * worldScale;
      const scaledH = WORLD_H * worldScale;

      if (reducedMotion) {
        currentNX = 0;
        currentNY = 0;
      } else {
        currentNX = lerp(currentNX, targetNX, 0.068);
        currentNY = lerp(currentNY, targetNY, 0.068);
      }

      const maxTravelX = Math.max(120, (scaledW - vw) * 0.54);
      const maxTravelY = Math.max(100, (scaledH - vh) * 0.54);

      const centerOffsetX = (vw - scaledW) * 0.5;
      const centerOffsetY = (vh - scaledH) * 0.5;

      // Apply three planes of depth with distinct parallax velocities
      planes.forEach((planeEl, pIdx) => {
        const depth = PLANE_DEPTHS[pIdx];
        const tx = centerOffsetX - currentNX * maxTravelX * depth;
        const ty = centerOffsetY - currentNY * maxTravelY * depth;
        planeEl.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${worldScale.toFixed(4)})`;
        planeEl.style.transformOrigin = '0 0';
      });

      const midOffsetX = centerOffsetX - currentNX * maxTravelX * PLANE_DEPTHS[1];
      const midOffsetY = centerOffsetY - currentNY * maxTravelY * PLANE_DEPTHS[1];

      drawAmbient(currentNX, currentNY);
      drawViewfinder(vw, vh, midOffsetX, midOffsetY, worldScale);

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
  }

  function unmount() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    cleanupFns.forEach((fn) => fn());
    cleanupFns = [];
  }

  window.Wall = { mount, unmount };
})();
