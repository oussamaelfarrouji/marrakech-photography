/**
 * MARRAKECH PHOTOGRAPHY — Endless 360° 3-Plane Parallax Wall
 * Features:
 * - Infinite toroidal scrolling in every direction (up, down, left, right, diagonal)
 *   via scroll wheel / trackpad, click-or-touch drag with momentum, cursor edge-drift, and arrow keys
 * - Three depth planes with distinct parallax speeds & depth-of-field blur
 * - Rack-focus hover effect: hovered frame snaps crisp, surrounding frames blur out
 * - Moving horizontally across a hovered frame flips through every photo in that shoot
 * - Dynamic ambient color canvas reacting to movement & active series
 * - Canvas-masked frosted glass studio wordmark that shifts as photos pass behind it
 * - Real-time toroidal viewfinder minimap showing spatial position across wraps
 * - Respects prefers-reduced-motion (disables automatic cursor drift)
 */
(function () {
  const WORLD_W = 2520;
  const WORLD_H = 1620;
  const PLANE_DEPTHS = [0.68, 1.0, 1.32];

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

  function wrapMod(val, period) {
    return ((val % period) + period) % period;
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
    viewport.setAttribute('aria-label', 'Endless interactive photography wall');

    // 1. Dynamic ambient color canvas
    const ambientCanvas = document.createElement('canvas');
    ambientCanvas.className = 'ambient-canvas';
    ambientCanvas.width = 128;
    ambientCanvas.height = 80;
    viewport.appendChild(ambientCanvas);
    const ambientCtx = ambientCanvas.getContext('2d');

    // 2. Subtle top-left interaction hint (fades out after first move/scroll)
    const hintEl = document.createElement('div');
    hintEl.className = 'wall-hint';
    hintEl.textContent = reducedMotion
      ? 'Scroll or drag endlessly · Hover to scrub frames'
      : isCoarsePointer
      ? 'Drag endlessly in any direction · Tap a series'
      : 'Scroll, drag, or move to drift endlessly · Hover to scrub frames';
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
    let didDrag = false;
    const cardEls = [];
    const cardState = data.series.map(() => ({ activeFrame: 0 }));

    data.series.forEach((series, idx) => {
      const w = series.wall;
      const card = document.createElement('a');
      card.href = `#/work/${series.slug}`;
      card.className = 'wall-card';
      card.dataset.plane = String(w.plane);
      card.dataset.index = String(idx);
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

      const centerX = w.x + w.w * 0.5;
      const centerY = w.y + w.h * 0.5;
      cardEls.push({ card, imgs, badge, segs, caption, series, w, centerX, centerY });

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
        if (dragActive) return;
        focusedIndex = idx;
        viewport.classList.add('has-focus');
        cardEls.forEach((c, i) => c.card.classList.toggle('is-focused', i === idx));
        updateCaptionSide();
        imgs.forEach((im) => {
          im.loading = 'eager';
        });
      });

      card.addEventListener('mousemove', (e) => {
        if (dragActive) return;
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
      card.addEventListener('click', (e) => {
        e.preventDefault();
        if (didDrag) return;
        window.Viewer.open(idx, cardState[idx].activeFrame);
      });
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

    // =========================================================================
    // ENDLESS 360° CAMERA PHYSICS (Unbounded world-space camera + inertia)
    // =========================================================================
    // Start centered on the curated hero cluster
    let camX = WORLD_W * 0.5;
    let camY = WORLD_H * 0.5;
    let targetCamX = camX;
    let targetCamY = camY;
    let velX = 0;
    let velY = 0;

    // Cursor position normalized [-1..1] for endless gentle drift
    let cursorNX = 0;
    let cursorNY = 0;
    let cursorInside = false;
    let hasInteracted = false;

    // Ambient color interpolation
    let ambR = 157;
    let ambG = 155;
    let ambB = 149;

    function markInteracted() {
      if (hasInteracted) return;
      hasInteracted = true;
      setTimeout(() => hintEl.classList.add('is-hidden'), 1800);
    }

    function isUiOverlayOpen() {
      return window.Viewer.isOpen() || document.body.classList.contains('menu-open');
    }

    // 1) Cursor position for endless edge-drift + subtle parallax feel
    const onPointerMove = (e) => {
      if (isUiOverlayOpen()) return;
      if (e.pointerType === 'mouse') {
        const vw = window.innerWidth || 1;
        const vh = window.innerHeight || 1;
        cursorNX = clamp((e.clientX / vw - 0.5) * 2, -1, 1);
        cursorNY = clamp((e.clientY / vh - 0.5) * 2, -1, 1);
        cursorInside = true;
        markInteracted();
      }
    };

    const onPointerLeave = () => {
      cursorInside = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    cleanupFns.push(() => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    });

    // 2) Endless 2D Wheel / Trackpad Scrolling (vertical, horizontal, diagonal)
    const onWheel = (e) => {
      if (isUiOverlayOpen()) return;
      e.preventDefault();
      markInteracted();
      const mult = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? 400 : 1.15;
      targetCamX += e.deltaX * mult;
      targetCamY += e.deltaY * mult;
    };
    viewport.addEventListener('wheel', onWheel, { passive: false });
    cleanupFns.push(() => viewport.removeEventListener('wheel', onWheel));

    // 3) Endless Click-and-Drag / Touch-Drag with smooth throw momentum
    let dragActive = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let lastDragX = 0;
    let lastDragY = 0;

    const onPointerDown = (e) => {
      if (isUiOverlayOpen()) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragActive = true;
      didDrag = false;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      velX = 0;
      velY = 0;
    };

    const onDragMove = (e) => {
      if (!dragActive) return;
      const dx = e.clientX - lastDragX;
      const dy = e.clientY - lastDragY;
      lastDragX = e.clientX;
      lastDragY = e.clientY;

      if (!didDrag && Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) > 7) {
        didDrag = true;
        viewport.classList.add('is-dragging');
        markInteracted();
        // Clear hover blur while actively dragging so all photos stay crisp as you pan
        if (focusedIndex >= 0) {
          focusedIndex = -1;
          viewport.classList.remove('has-focus');
          cardEls.forEach((c) => c.card.classList.remove('is-focused'));
        }
      }

      if (didDrag) {
        const vw = window.innerWidth || 1440;
        const vh = window.innerHeight || 900;
        const worldScale = clamp(Math.min(vw / 1440, vh / 900) * 1.02, 0.58, 1.15);
        const moveX = -dx / worldScale;
        const moveY = -dy / worldScale;
        targetCamX += moveX;
        targetCamY += moveY;
        velX = moveX * 0.85;
        velY = moveY * 0.85;
      }
    };

    const onPointerUp = () => {
      if (!dragActive) return;
      dragActive = false;
      viewport.classList.remove('is-dragging');
      if (didDrag) {
        // Carry gentle throw momentum
        targetCamX += velX * 8;
        targetCamY += velY * 8;
        setTimeout(() => {
          didDrag = false;
        }, 40);
      }
    };

    viewport.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onDragMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    cleanupFns.push(() => {
      viewport.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onDragMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    });

    // 4) Keyboard arrow scrolling for accessibility & desktop cruising
    const keysDown = new Set();
    const onKeyDown = (e) => {
      if (isUiOverlayOpen()) return;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        keysDown.add(e.key);
        markInteracted();
      }
    };
    const onKeyUp = (e) => keysDown.delete(e.key);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    cleanupFns.push(() => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    });

    // Resize HiDPI viewfinder canvas
    const setupVf = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssW = window.innerWidth <= 700 ? 56 : 72;
      const cssH = window.innerWidth <= 700 ? 35 : 45;
      vfCanvas.width = Math.round(cssW * dpr);
      vfCanvas.height = Math.round(cssH * dpr);
    };
    setupVf();
    window.addEventListener('resize', setupVf);
    cleanupFns.push(() => window.removeEventListener('resize', setupVf));

    function drawAmbient(cx, cy) {
      const phaseX = Math.sin(cx * 0.0022);
      const phaseY = Math.cos(cy * 0.0022);
      const targetColor =
        focusedIndex >= 0
          ? hexToRgb(data.series[focusedIndex].ambient)
          : [157 + phaseX * 10, 154 - phaseY * 8, 148 - phaseX * 8];

      ambR = lerp(ambR, targetColor[0], 0.045);
      ambG = lerp(ambG, targetColor[1], 0.045);
      ambB = lerp(ambB, targetColor[2], 0.045);

      const w = ambientCanvas.width;
      const h = ambientCanvas.height;
      ambientCtx.fillStyle = `rgb(${Math.round(ambR)}, ${Math.round(ambG)}, ${Math.round(ambB)})`;
      ambientCtx.fillRect(0, 0, w, h);

      const blobs = [
        { x: w * (0.28 - phaseX * 0.16), y: h * (0.32 - phaseY * 0.14), r: 58, col: 'rgba(210, 198, 180, 0.52)' },
        { x: w * (0.74 + phaseY * 0.16), y: h * (0.68 - phaseX * 0.14), r: 64, col: 'rgba(92, 82, 70, 0.48)' },
        { x: w * (0.52 + phaseX * 0.12), y: h * (0.22 + phaseY * 0.12), r: 52, col: 'rgba(186, 178, 166, 0.42)' }
      ];
      blobs.forEach((b) => {
        const g = ambientCtx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r);
        g.addColorStop(0, b.col);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ambientCtx.fillStyle = g;
        ambientCtx.fillRect(0, 0, w, h);
      });
    }

    function drawViewfinder(vw, vh, cx, cy, scale, periodW, periodH) {
      const ctx = vfCanvas.getContext('2d');
      const cw = vfCanvas.width;
      const ch = vfCanvas.height;
      ctx.clearRect(0, 0, cw, ch);

      const sx = cw / periodW;
      const sy = ch / periodH;

      // Draw miniature rectangles for all 14 series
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

      // Draw toroidal wrapped viewport rectangle (splits seamlessly across edges!)
      const viewW = (vw / scale) * sx;
      const viewH = (vh / scale) * sy;
      const wrappedX = wrapMod(cx - (vw / scale) * 0.5, periodW) * sx;
      const wrappedY = wrapMod(cy - (vh / scale) * 0.5, periodH) * sy;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.lineWidth = Math.max(1, cw / 72);

      const offsetsX = wrappedX + viewW > cw ? [0, -cw] : [0];
      const offsetsY = wrappedY + viewH > ch ? [0, -ch] : [0];
      offsetsX.forEach((ox) => {
        offsetsY.forEach((oy) => {
          ctx.strokeRect(wrappedX + ox, wrappedY + oy, viewW, viewH);
        });
      });
    }

    function tick() {
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;

      const worldScale = clamp(Math.min(vw / 1440, vh / 900) * 1.02, 0.58, 1.15);

      // Guarantee toroidal wrap period is always comfortably wider/taller than viewport
      const periodW = Math.max(WORLD_W, vw / worldScale + 520);
      const periodH = Math.max(WORLD_H, vh / worldScale + 520);

      // Continuous endless cursor drift (smoothly pauses near center & slows when hovering a card to scrub!)
      if (!reducedMotion && !isCoarsePointer && cursorInside && !dragActive && !isUiOverlayOpen()) {
        const deadZone = 0.22;
        const magX = Math.max(0, Math.abs(cursorNX) - deadZone) / (1 - deadZone);
        const magY = Math.max(0, Math.abs(cursorNY) - deadZone) / (1 - deadZone);
        const hoverDamp = focusedIndex >= 0 ? 0.12 : 1.0;
        const maxDriftSpeed = 7.2; // px per frame in world space at viewport edges
        targetCamX += Math.sign(cursorNX) * Math.pow(magX, 1.55) * maxDriftSpeed * hoverDamp;
        targetCamY += Math.sign(cursorNY) * Math.pow(magY, 1.55) * maxDriftSpeed * hoverDamp;
      }

      // Keyboard arrow scrolling
      const keySpeed = 14;
      if (keysDown.has('ArrowRight')) targetCamX += keySpeed;
      if (keysDown.has('ArrowLeft')) targetCamX -= keySpeed;
      if (keysDown.has('ArrowDown')) targetCamY += keySpeed;
      if (keysDown.has('ArrowUp')) targetCamY -= keySpeed;

      // Smooth damped camera glide
      const smooth = dragActive ? 0.28 : 0.085;
      camX = lerp(camX, targetCamX, smooth);
      camY = lerp(camY, targetCamY, smooth);

      // Position every card seamlessly in its parallax depth plane with toroidal wrap
      for (let i = 0; i < cardEls.length; i++) {
        const item = cardEls[i];
        const depth = PLANE_DEPTHS[item.w.plane];

        const relX =
          wrapMod(item.centerX - camX * depth + periodW * 0.5, periodW) - periodW * 0.5;
        const relY =
          wrapMod(item.centerY - camY * depth + periodH * 0.5, periodH) - periodH * 0.5;

        const screenX = vw * 0.5 + (relX - item.w.w * 0.5) * worldScale;
        const screenY = vh * 0.5 + (relY - item.w.h * 0.5) * worldScale;

        item.card.style.transform = `translate3d(${screenX.toFixed(2)}px, ${screenY.toFixed(2)}px, 0) scale(${worldScale.toFixed(4)})`;
      }

      drawAmbient(camX, camY);
      drawViewfinder(vw, vh, camX, camY, worldScale, periodW, periodH);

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
