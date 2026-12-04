/**
 * MARRAKECH PHOTOGRAPHY — Endless 360° 3-Plane Optical Parallax Wall
 * Exact Catchlight-calibrated optical lens physics + infinite toroidal scrolling:
 * - Real per-plane depth-of-field rack-focus (`--b` on frame only, never on captions/HUD):
 *     Idle:             plane 0 = 2.6px | plane 1 = 0px   | plane 2 = 0px
 *     Focus plane 2:    focused = 0px   | plane 2 = 4.0px | plane 1 = 2.4px | plane 0 = 4.5px
 *     Focus plane 1:    focused = 0px   | plane 1 = 2.4px | plane 0 = 4.5px | plane 2 = 4.0px
 *     Focus plane 0:    focused = 0px   | plane 0 = 2.6px | plane 1 = 4.0px | plane 2 = 6.2px
 * - True physical 3D z-layering: plane 0 (z=1) & plane 1 (z=2) pass BEHIND the frosted-glass
 *   wordmark (z=3), while foreground plane 2 (z=4) passes IN FRONT of it
 * - Live photo-sampled ambient glow canvas + subtle SVG analog film grain overlay
 * - Darkroom exposure reveal on initial load
 * - Instantaneous zero-ghosting shutter frame flip on horizontal scrub (`ew-resize` cursor)
 * - Endless 360° toroidal scroll via wheel/trackpad, drag with inertia, cursor edge-drift,
 *   arrow keys, and interactive click/drag viewfinder minimap
 */
(function () {
  const BASE_W = 3560;
  const BASE_H = 2460;
  const SPACE_EXPAND = 1.12;
  const WORLD_W = Math.round(BASE_W * SPACE_EXPAND);
  const WORLD_H = Math.round(BASE_H * SPACE_EXPAND);
  const PLANE_DEPTHS = [0.74, 1.0, 1.24];

  let rafId = null;
  let cleanupFns = [];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function wrapMod(val, period) {
    return ((val % period) + period) % period;
  }

  function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
  }

  /**
   * Picks a vertical tile stride coprime to the series frame count so scrolling
   * horizontally, vertically, or diagonally cycles through every photo in the group.
   */
  function getVerticalStep(count) {
    if (count <= 3) return 1;
    for (let s = 2; s < count; s++) {
      if (gcd(s, count) === 1 && (s + 1) % count !== 0 && (s - 1) % count !== 0) {
        return s;
      }
    }
    for (let s = 2; s < count; s++) {
      if (gcd(s, count) === 1) return s;
    }
    return 1;
  }

  /**
   * Computes authentic camera-lens blur radius (in px) for a card based on its
   * physical plane relative to the currently focused plane.
   * When the user hovers any gallery frame, it snaps razor-clear (0px) while
   * surrounding frames rack smoothly into luminous camera bokeh by depth distance.
   */
  function getOpticalBlurPx(cardPlane, isFocused, focusedPlane) {
    if (focusedPlane === -1) {
      // Idle optical depth: far background plane softly out of focus, mid & foreground crisp
      return cardPlane === 0 ? 2.8 : 0;
    }
    if (isFocused) return 0;

    const dist = Math.abs(cardPlane - focusedPlane);
    if (dist === 0) return 4.5; // sibling on same plane
    if (dist === 1) return 6.5; // one plane away
    return 9.5; // two planes away (deepest bokeh)
  }

  /**
   * Generates a crisp PNG alpha mask of the frosted-glass wordmark text so
   * CSS backdrop-filter: blur(18px) applies exclusively inside the letterforms.
   */
  function buildWordmarkMask(textEl, glassEl, lines) {
    const render = () => {
      const rect = textEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const padX = 12;
      const padY = 8;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil((rect.width + padX * 2) * dpr);
      canvas.height = Math.ceil((rect.height + padY * 2) * dpr);
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.translate(padX, padY);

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
    viewport.className = 'wall-viewport' + (reducedMotion ? '' : ' is-pre');
    viewport.setAttribute('aria-label', 'Endless interactive photography wall');

    // 1. Live photo-sampled ambient glow canvas
    const ambientCanvas = document.createElement('canvas');
    ambientCanvas.className = 'ambient-canvas';
    ambientCanvas.width = 128;
    ambientCanvas.height = 80;
    viewport.appendChild(ambientCanvas);
    const ambientCtx = ambientCanvas.getContext('2d');

    // 2. Subtle analog film grain layer over ambient glow
    const grainEl = document.createElement('div');
    grainEl.className = 'wall-grain';
    grainEl.setAttribute('aria-hidden', 'true');
    viewport.appendChild(grainEl);

    // 3. Clean unified 3D stage (no cluttered tutorial text — pure museum gallery!)
    const stage = document.createElement('div');
    stage.className = 'wall-stage';
    viewport.appendChild(stage);

    // Track card states
    let focusedIndex = -1;
    let didDrag = false;
    let dragActive = false;
    const cardEls = [];
    const cardState = data.series.map(() => ({ activeFrame: 0 }));

    function applyOpticalBlur() {
      const focusedPlane = focusedIndex >= 0 ? cardEls[focusedIndex].w.plane : -1;
      for (let i = 0; i < cardEls.length; i++) {
        const item = cardEls[i];
        const isFoc = i === focusedIndex;
        const blurPx = getOpticalBlurPx(item.w.plane, isFoc, focusedPlane);
        item.media.style.setProperty('--b', `${blurPx}px`);
        item.card.classList.toggle('is-focused', isFoc);
      }
      viewport.classList.toggle('on-photo', focusedIndex >= 0);
      stage.classList.toggle('has-focus', focusedIndex >= 0);
    }

    function resolveFull(src) {
      return typeof window.MP_ASSET === 'function' ? window.MP_ASSET(src) : src;
    }

    function resolveThumb(src) {
      return typeof window.MP_THUMB === 'function' ? window.MP_THUMB(src) : resolveFull(src);
    }

    function hydrateImg(img, priority, onReady) {
      if (!img) return;
      if (img.dataset.loaded) {
        if (onReady) {
          if (img.complete && img.naturalWidth > 0) onReady();
          else img.addEventListener('load', onReady, { once: true });
        }
        return;
      }
      img.dataset.loaded = '1';
      if (priority && 'fetchPriority' in img) {
        img.fetchPriority = priority;
      }
      if (onReady) {
        img.addEventListener('load', onReady, { once: true });
      }
      img.loading = 'eager';
      img.src = img.dataset.src;
    }

    data.series.forEach((series, idx) => {
      const w = series.wall;
      const card = document.createElement('a');
      card.href = typeof window.MP_URL === 'function' ? window.MP_URL(`/work/${series.slug}`) : `#/work/${series.slug}`;
      card.className = 'wall-card';
      card.dataset.plane = String(w.plane);
      card.dataset.index = String(idx);
      card.style.width = `${w.w}px`;
      card.style.height = `${w.h}px`;
      card.setAttribute('aria-label', `${series.title} — ${series.category}, ${series.year}`);

      const media = document.createElement('div');
      media.className = 'wall-card-media';
      // Set initial idle optical blur immediately
      media.style.setProperty('--b', `${getOpticalBlurPx(w.plane, false, -1)}px`);

      const imgs = series.frames.map((src, fIdx) => {
        const img = document.createElement('img');
        img.className = 'wall-card-img' + (fIdx === 0 ? ' is-active' : '');
        img.dataset.src = resolveThumb(src);
        img.dataset.fallback = resolveFull(src);
        img.alt = `${series.title} ${fIdx + 1}`;
        img.decoding = 'async';
        img.draggable = false;
        img.addEventListener('error', () => {
          if (img.dataset.fallback && img.src !== img.dataset.fallback) {
            img.src = img.dataset.fallback;
          }
        }, { once: true });
        media.appendChild(img);
        return img;
      });

      const badge = document.createElement('span');
      badge.className = 'wall-card-badge';
      badge.textContent = `1/${series.frames.length}`;

      const segsWrap = document.createElement('div');
      segsWrap.className = 'wall-card-segments';
      const segs = series.frames.map((_, fIdx) => {
        const seg = document.createElement('span');
        seg.className = 'wall-card-seg' + (fIdx === 0 ? ' is-active' : '');
        segsWrap.appendChild(seg);
        return seg;
      });

      const activeLang = (document.documentElement.dataset.lang || document.documentElement.lang || "en").slice(0, 2);
      const locSeries = window.SITE_I18N && window.SITE_I18N.localizeSeries ? window.SITE_I18N.localizeSeries(series, activeLang) : series;
      const caption = document.createElement('div');
      caption.className = 'wall-card-caption pos-bottom';
      caption.innerHTML = `<span class="wall-card-title">${locSeries.title}</span><span class="wall-card-meta">${locSeries.categoryLabel || series.category}, ${series.year}</span>`;

      // HUD (badge + segments) and caption sit OUTSIDE .wall-card-media so they stay razor sharp!
      card.appendChild(media);
      card.appendChild(badge);
      card.appendChild(segsWrap);
      card.appendChild(caption);
      stage.appendChild(card);

      let pendingFrame = -1;
      function commitFrame(fIdx) {
        cardState[idx].activeFrame = fIdx;
        imgs.forEach((im, i) => im.classList.toggle('is-active', i === fIdx));
        segs.forEach((sg, i) => sg.classList.toggle('is-active', i === fIdx));
        badge.textContent = `${fIdx + 1}/${series.frames.length}`;
      }

      function setFrame(fIdx, immediate) {
        if (cardState[idx].activeFrame === fIdx) return;
        const targetImg = imgs[fIdx];
        if (!targetImg) return;
        pendingFrame = fIdx;
        if (immediate || (targetImg.dataset.loaded && targetImg.complete && targetImg.naturalWidth > 0)) {
          hydrateImg(targetImg, 'auto');
          commitFrame(fIdx);
        } else {
          // Keep current loaded photo visible until the new photo finishes loading (zero blank boxes!)
          hydrateImg(targetImg, 'low', () => {
            if (pendingFrame === fIdx) commitFrame(fIdx);
          });
        }
      }

      const centerX = (w.x + w.w * 0.5) * SPACE_EXPAND;
      const centerY = (w.y + w.h * 0.5) * SPACE_EXPAND;
      const baseTileX = Math.floor(centerX / WORLD_W);
      const baseTileY = Math.floor(centerY / WORLD_H);
      cardEls.push({
        card,
        media,
        imgs,
        badge,
        segs,
        caption,
        series,
        w,
        centerX,
        centerY,
        baseTileX,
        baseTileY,
        curTileX: baseTileX,
        curTileY: baseTileY,
        verticalStep: getVerticalStep(series.frames.length),
        setFrame,
        screenX: 0,
        screenY: 0,
        screenW: w.w,
        screenH: w.h,
        microScale: 0.997
      });

      function updateCaptionSide() {
        const r = card.getBoundingClientRect();
        const isLower = r.bottom > window.innerHeight * 0.72;
        caption.classList.toggle('pos-top', isLower);
        caption.classList.toggle('pos-bottom', !isLower);
      }

      let scrubOriginX = null;
      let scrubUnlocked = false;

      card.addEventListener('mouseenter', (e) => {
        if (dragActive) return;
        focusedIndex = idx;
        scrubOriginX = e.clientX;
        scrubUnlocked = false;
        applyOpticalBlur();
        updateCaptionSide();
        imgs.forEach((im) => hydrateImg(im, 'auto'));
      });

      card.addEventListener('mousemove', (e) => {
        if (dragActive) return;
        if (focusedIndex !== idx) {
          focusedIndex = idx;
          scrubOriginX = e.clientX;
          scrubUnlocked = false;
          applyOpticalBlur();
          updateCaptionSide();
        }
        if (scrubOriginX === null) scrubOriginX = e.clientX;
        if (!scrubUnlocked) {
          if (Math.abs(e.clientX - scrubOriginX) < 22) return;
          scrubUnlocked = true;
        }
        const rect = card.getBoundingClientRect();
        if (!rect.width) return;
        const pct = clamp((e.clientX - rect.left) / rect.width, 0, 0.9999);
        const fIdx = Math.floor(pct * series.frames.length);
        setFrame(fIdx, true);
      });

      card.addEventListener('mouseleave', () => {
        scrubOriginX = null;
        scrubUnlocked = false;
        if (focusedIndex === idx) {
          focusedIndex = -1;
          applyOpticalBlur();
        }
      });

      card.addEventListener('focus', () => {
        focusedIndex = idx;
        applyOpticalBlur();
        updateCaptionSide();
      });

      card.addEventListener('blur', () => {
        if (focusedIndex === idx) {
          focusedIndex = -1;
          applyOpticalBlur();
        }
      });

      card.addEventListener('click', (e) => {
        e.preventDefault();
        if (didDrag) return;
        window.Viewer.open(idx, cardState[idx].activeFrame, card.getBoundingClientRect());
      });
    });

    // 5. Transparent Frosted-Glass Wordmark — refracts and changes color with every photo passing behind it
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
    stage.appendChild(wordmarkWrap);

    container.appendChild(viewport);
    buildWordmarkMask(wordmarkText, wordmarkGlass, data.studio.wordmarkLines);

    // Trigger darkroom exposure reveal right after mount
    if (!reducedMotion) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          viewport.classList.remove('is-pre');
        });
      });
    }

    // =========================================================================
    // ENDLESS 360° CAMERA PHYSICS + SLOW AUTONOMOUS DRIFT WHEN IDLE
    // =========================================================================
    let camX = WORLD_W * 0.5;
    let camY = WORLD_H * 0.5;
    let targetCamX = camX;
    let targetCamY = camY;
    let velX = 0;
    let velY = 0;

    // Smooth bounded cursor parallax tilt
    let cursorNX = 0;
    let cursorNY = 0;
    let smoothCursorX = 0;
    let smoothCursorY = 0;
    let hasInteracted = false;

    // Slow autonomous drift runs automatically until the user hovers, scrolls, or drags,
    // then smoothly pauses and gently resumes after 3.2s of idle with no photo hovered.
    let lastUserActivity = 0;
    let autoDriftFactor = reducedMotion ? 0 : 1;
    let driftTime = 0;

    function pauseAutoDrift() {
      lastUserActivity = performance.now();
    }

    function markInteracted() {
      hasInteracted = true;
    }

    function isUiOverlayOpen() {
      return (
        window.Viewer.isOpen() ||
        document.body.classList.contains('menu-open') ||
        document.body.classList.contains('explore-open')
      );
    }

    // 1) Cursor position for smooth 3-plane parallax tilt
    const onPointerMove = (e) => {
      if (isUiOverlayOpen()) return;
      if (e.pointerType === 'mouse') {
        const vw = window.innerWidth || 1;
        const vh = window.innerHeight || 1;
        cursorNX = clamp((e.clientX / vw - 0.5) * 2, -1, 1);
        cursorNY = clamp((e.clientY / vh - 0.5) * 2, -1, 1);
        markInteracted();
      }
    };

    const onPointerLeave = () => {
      cursorNX = 0;
      cursorNY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    cleanupFns.push(() => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    });

    // 2) Endless 2D Wheel / Trackpad Scrolling (calm, weighted glide)
    const onWheel = (e) => {
      if (isUiOverlayOpen()) return;
      e.preventDefault();
      pauseAutoDrift();
      markInteracted();
      const mult = e.deltaMode === 1 ? 22 : e.deltaMode === 2 ? 320 : 0.72;
      targetCamX += e.deltaX * mult;
      targetCamY += e.deltaY * mult;
    };
    viewport.addEventListener('wheel', onWheel, { passive: false });
    cleanupFns.push(() => viewport.removeEventListener('wheel', onWheel));

    // 3) Endless Click-and-Drag / Touch-Drag with smooth inertia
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

    function computeWorldScale(vw, vh) {
      // Keeps gallery richly framed with subtle breathing space around every photo
      if (vw <= 700) {
        return clamp(vw / 780, 0.48, 0.68);
      }
      return Math.max(vw / 1500, vh / 940, 0.9);
    }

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
        if (focusedIndex >= 0) {
          focusedIndex = -1;
          applyOpticalBlur();
        }
      }

      if (didDrag) {
        pauseAutoDrift();
        const vw = window.innerWidth || 1440;
        const vh = window.innerHeight || 900;
        const worldScale = computeWorldScale(vw, vh);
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

    // 4) Keyboard arrow scrolling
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

    /**
     * Full-bleed Catchlight-style live ambient light-field:
     * Draws expanded 2.4x overlapping pools from every visible/nearby photo across
     * the entire 128x80 canvas so there are ZERO flat uniform grey gaps—creating
     * a rich, continuous, luminous atmospheric backdrop that moves with the photos.
     */
    let frameCount = 0;
    function drawAmbientGlow(vw, vh) {
      const cw = ambientCanvas.width;
      const ch = ambientCanvas.height;

      // Subtle warm darkroom base veil with gentle temporal persistence
      ambientCtx.globalAlpha = frameCount < 4 ? 1.0 : 0.08;
      ambientCtx.fillStyle = '#8b877f';
      ambientCtx.fillRect(0, 0, cw, ch);

      const scaleX = cw / vw;
      const scaleY = ch / vh;
      const expand = 2.35; // Expand every photo pool so colors blend edge-to-edge

      for (let i = 0; i < cardEls.length; i++) {
        const item = cardEls[i];
        const drawW = item.screenW * expand;
        const drawH = item.screenH * expand;
        const drawX = item.screenX + (item.screenW - drawW) * 0.5;
        const drawY = item.screenY + (item.screenH - drawH) * 0.5;

        if (drawX + drawW < -20 || drawX > vw + 20 || drawY + drawH < -20 || drawY > vh + 20) {
          continue;
        }
        const activeImg = item.imgs[cardState[i].activeFrame];
        if (!activeImg || !activeImg.complete || activeImg.naturalWidth === 0) continue;

        const isFoc = i === focusedIndex;
        ambientCtx.globalAlpha = frameCount < 4 ? 0.58 : isFoc ? 0.28 : 0.14;
        try {
          ambientCtx.drawImage(
            activeImg,
            drawX * scaleX,
            drawY * scaleY,
            drawW * scaleX,
            drawH * scaleY
          );
        } catch (_) {
          // Ignore unready image
        }
      }
      ambientCtx.globalAlpha = 1.0;
    }

    let lastTickTime = performance.now();

    function tick() {
      frameCount++;
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;

      const worldScale = computeWorldScale(vw, vh);
      const periodW = WORLD_W;
      const periodH = WORLD_H;

      // Frame-rate independent timing (keeps 120Hz ProMotion identical to 60Hz)
      const now = performance.now();
      const dtScale = clamp((now - lastTickTime) / 16.6667, 0.2, 2.0);
      lastTickTime = now;

      // Calm, meditative autonomous drift until user hovers a photo, scrolls, drags, or uses keys
      const userScrollingOrHovered =
        focusedIndex >= 0 ||
        dragActive ||
        keysDown.size > 0 ||
        isUiOverlayOpen() ||
        (lastUserActivity > 0 && now - lastUserActivity < 3600);

      const targetAuto = reducedMotion || userScrollingOrHovered ? 0 : 1;
      const autoBlend = 1 - Math.pow(1 - (targetAuto === 0 ? 0.14 : 0.022), dtScale);
      autoDriftFactor = lerp(autoDriftFactor, targetAuto, autoBlend);

      if (autoDriftFactor > 0.004) {
        driftTime += 0.0012 * dtScale;
        // Ultra-calm diagonal gallery float across all 3 depth planes
        const driftVX = (0.16 + Math.sin(driftTime) * 0.05) * autoDriftFactor * dtScale;
        const driftVY = (-0.065 + Math.cos(driftTime * 0.7) * 0.035) * autoDriftFactor * dtScale;
        targetCamX += driftVX;
        targetCamY += driftVY;
      }

      // Gentle bounded 3-plane parallax cursor shift
      const parallaxReachX = reducedMotion || isCoarsePointer ? 0 : 72;
      const parallaxReachY = reducedMotion || isCoarsePointer ? 0 : 48;
      const parallaxLerp = 1 - Math.pow(1 - (focusedIndex >= 0 ? 0.018 : 0.042), dtScale);
      smoothCursorX = lerp(smoothCursorX, cursorNX * parallaxReachX, parallaxLerp);
      smoothCursorY = lerp(smoothCursorY, cursorNY * parallaxReachY, parallaxLerp);

      const keySpeed = 9 * dtScale;
      if (keysDown.has('ArrowRight')) { targetCamX += keySpeed; pauseAutoDrift(); }
      if (keysDown.has('ArrowLeft')) { targetCamX -= keySpeed; pauseAutoDrift(); }
      if (keysDown.has('ArrowDown')) { targetCamY += keySpeed; pauseAutoDrift(); }
      if (keysDown.has('ArrowUp')) { targetCamY -= keySpeed; pauseAutoDrift(); }

      const smooth = 1 - Math.pow(1 - (dragActive ? 0.22 : 0.055), dtScale);
      camX = lerp(camX, targetCamX, smooth);
      camY = lerp(camY, targetCamY, smooth);

      // Position every card seamlessly across its parallax depth plane + crisp focus lift
      const homeX = WORLD_W * 0.5;
      const homeY = WORLD_H * 0.5;
      const preloadMargin = Math.max(vw, vh) * 0.55;

      for (let i = 0; i < cardEls.length; i++) {
        const item = cardEls[i];
        const depth = PLANE_DEPTHS[item.w.plane];

        const planeCamX = homeX + (camX - homeX + smoothCursorX) * depth;
        const planeCamY = homeY + (camY - homeY + smoothCursorY) * depth;

        const rawX = item.centerX - planeCamX + periodW * 0.5;
        const rawY = item.centerY - planeCamY + periodH * 0.5;
        const tileX = Math.floor(rawX / periodW);
        const tileY = Math.floor(rawY / periodH);

        if (tileX !== item.curTileX || tileY !== item.curTileY) {
          item.curTileX = tileX;
          item.curTileY = tileY;
          const totalFrames = item.series.frames.length;
          if (totalFrames > 1 && i !== focusedIndex) {
            const dX = tileX - item.baseTileX;
            const dY = tileY - item.baseTileY;
            const tileFrame = wrapMod(dX + dY * item.verticalStep, totalFrames);
            item.setFrame(tileFrame, false);
          }
        }

        const relX = wrapMod(rawX, periodW) - periodW * 0.5;
        const relY = wrapMod(rawY, periodH) - periodH * 0.5;

        const targetMicro = i === focusedIndex ? 1.016 : 0.996;
        item.microScale = lerp(item.microScale, targetMicro, 0.12);

        const s = worldScale * item.microScale;
        const screenW = item.w.w * s;
        const screenH = item.w.h * s;
        const screenX = vw * 0.5 + relX * worldScale - screenW * 0.5;
        const screenY = vh * 0.5 + relY * worldScale - screenH * 0.5;

        item.screenX = screenX;
        item.screenY = screenY;
        item.screenW = screenW;
        item.screenH = screenH;

        const inPreload =
          screenX + screenW > -preloadMargin &&
          screenX < vw + preloadMargin &&
          screenY + screenH > -preloadMargin &&
          screenY < vh + preloadMargin;

        if (inPreload) {
          const activeImg = item.imgs[cardState[i].activeFrame];
          hydrateImg(activeImg, 'high');
        }

        item.card.style.transform = `translate3d(${screenX.toFixed(2)}px, ${screenY.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
      }

      // Update live photo-sampled ambient backdrop every 2nd frame for ultra-smooth 60fps
      if (frameCount % 2 === 1 || frameCount < 8) {
        drawAmbientGlow(vw, vh);
      }

      rafId = requestAnimationFrame(tick);
    }

    // Run first frame immediately so visible hero WebPs load on ms 0,
    // then gently warm the remaining cover thumbnails 180ms later so scrolling never sees blank cards
    tick();
    const warmTimer = setTimeout(() => {
      cardEls.forEach((item) => hydrateImg(item.imgs[0], 'low'));
    }, 180);
    cleanupFns.push(() => clearTimeout(warmTimer));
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
