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
  const WORLD_W = 2520;
  const WORLD_H = 1620;
  const PLANE_DEPTHS = [0.68, 1.0, 1.32];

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

    // 3. Subtle top-left interaction hint
    const hintEl = document.createElement('div');
    hintEl.className = 'wall-hint';
    hintEl.textContent = reducedMotion
      ? 'Scroll or drag endlessly · Hover to scrub frames'
      : isCoarsePointer
      ? 'Drag endlessly in any direction · Tap a series'
      : 'Scroll, drag, or move to drift endlessly · Hover to scrub frames';
    viewport.appendChild(hintEl);

    // 4. Unified 3D stage (plane 0 = z:1, plane 1 = z:2, wordmark = z:3, plane 2 = z:4)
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
    }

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
      // Set initial idle optical blur immediately
      media.style.setProperty('--b', `${getOpticalBlurPx(w.plane, false, -1)}px`);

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

      const segsWrap = document.createElement('div');
      segsWrap.className = 'wall-card-segments';
      const segs = series.frames.map((_, fIdx) => {
        const seg = document.createElement('span');
        seg.className = 'wall-card-seg' + (fIdx === 0 ? ' is-active' : '');
        segsWrap.appendChild(seg);
        return seg;
      });

      const caption = document.createElement('div');
      caption.className = 'wall-card-caption pos-bottom';
      caption.innerHTML = `<span class="wall-card-title">${series.title}</span><span class="wall-card-meta">${series.category}, ${series.year}</span>`;

      // HUD (badge + segments) and caption sit OUTSIDE .wall-card-media so they stay razor sharp!
      card.appendChild(media);
      card.appendChild(badge);
      card.appendChild(segsWrap);
      card.appendChild(caption);
      stage.appendChild(card);

      const centerX = w.x + w.w * 0.5;
      const centerY = w.y + w.h * 0.5;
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
        screenX: 0,
        screenY: 0,
        screenW: w.w,
        screenH: w.h,
        microScale: 0.997
      });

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
        applyOpticalBlur();
        updateCaptionSide();
        imgs.forEach((im) => {
          im.loading = 'eager';
        });
      });

      card.addEventListener('mousemove', (e) => {
        if (dragActive) return;
        if (focusedIndex !== idx) {
          focusedIndex = idx;
          applyOpticalBlur();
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

    // 5. Frosted Glass Wordmark INSIDE stage at z-index: 3 (between mid plane 2 and foreground plane 4!)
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

    // 6. Interactive Viewfinder Minimap
    const vfWrap = document.createElement('div');
    vfWrap.className = 'viewfinder-wrap';
    const vfCanvas = document.createElement('canvas');
    vfCanvas.className = 'viewfinder-canvas';
    vfWrap.appendChild(vfCanvas);
    viewport.appendChild(vfWrap);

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
      if (hasInteracted) return;
      hasInteracted = true;
      setTimeout(() => hintEl.classList.add('is-hidden'), 1800);
    }

    function isUiOverlayOpen() {
      return window.Viewer.isOpen() || document.body.classList.contains('menu-open');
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

    // 2) Endless 2D Wheel / Trackpad Scrolling
    const onWheel = (e) => {
      if (isUiOverlayOpen()) return;
      e.preventDefault();
      pauseAutoDrift();
      markInteracted();
      const mult = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? 400 : 1.15;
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
      if (e.target === vfCanvas) return;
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
        if (focusedIndex >= 0) {
          focusedIndex = -1;
          applyOpticalBlur();
        }
      }

      if (didDrag) {
        pauseAutoDrift();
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

    // 4) Interactive Viewfinder Click/Drag Navigation
    let vfDragging = false;
    const panToViewfinderPoint = (e) => {
      const r = vfCanvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = clamp((e.clientX - r.left) / r.width, 0, 1);
      const ny = clamp((e.clientY - r.top) / r.height, 0, 1);
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;
      const worldScale = clamp(Math.min(vw / 1440, vh / 900) * 1.02, 0.58, 1.15);
      const periodW = Math.max(WORLD_W, vw / worldScale + 520);
      const periodH = Math.max(WORLD_H, vh / worldScale + 520);
      // Preserve current wrap cycle so jumping inside minimap feels shortest-path smooth
      const baseCycleX = Math.floor(targetCamX / periodW) * periodW;
      const baseCycleY = Math.floor(targetCamY / periodH) * periodH;
      targetCamX = baseCycleX + nx * periodW;
      targetCamY = baseCycleY + ny * periodH;
      markInteracted();
    };

    const onVfDown = (e) => {
      e.stopPropagation();
      vfDragging = true;
      panToViewfinderPoint(e);
    };
    const onVfMove = (e) => {
      if (!vfDragging) return;
      panToViewfinderPoint(e);
    };
    const onVfUp = () => {
      vfDragging = false;
    };

    vfCanvas.addEventListener('pointerdown', onVfDown);
    window.addEventListener('pointermove', onVfMove);
    window.addEventListener('pointerup', onVfUp);
    cleanupFns.push(() => {
      vfCanvas.removeEventListener('pointerdown', onVfDown);
      window.removeEventListener('pointermove', onVfMove);
      window.removeEventListener('pointerup', onVfUp);
    });

    // 5) Keyboard arrow scrolling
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

    function drawViewfinder(vw, vh, cx, cy, scale, periodW, periodH) {
      const ctx = vfCanvas.getContext('2d');
      const cw = vfCanvas.width;
      const ch = vfCanvas.height;
      ctx.clearRect(0, 0, cw, ch);

      const sx = cw / periodW;
      const sy = ch / periodH;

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

      const viewW = (vw / scale) * sx;
      const viewH = (vh / scale) * sy;
      const wrappedX = wrapMod(cx - (vw / scale) * 0.5, periodW) * sx;
      const wrappedY = wrapMod(cy - (vh / scale) * 0.5, periodH) * sy;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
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
      frameCount++;
      const vw = window.innerWidth || 1440;
      const vh = window.innerHeight || 900;

      const worldScale = clamp(Math.min(vw / 1440, vh / 900) * 1.02, 0.58, 1.15);
      const periodW = Math.max(WORLD_W, vw / worldScale + 520);
      const periodH = Math.max(WORLD_H, vh / worldScale + 520);

      // Slow autonomous drift until user hovers a photo, scrolls, drags, or uses keys
      const now = performance.now();
      const userScrollingOrHovered =
        focusedIndex >= 0 ||
        dragActive ||
        vfDragging ||
        keysDown.size > 0 ||
        isUiOverlayOpen() ||
        (lastUserActivity > 0 && now - lastUserActivity < 3200);

      const targetAuto = reducedMotion || userScrollingOrHovered ? 0 : 1;
      autoDriftFactor = lerp(autoDriftFactor, targetAuto, targetAuto === 0 ? 0.18 : 0.03);

      if (autoDriftFactor > 0.005) {
        driftTime += 0.0045;
        // Slow, hypnotic diagonal gallery float across all 3 depth planes
        const driftVX = (0.58 + Math.sin(driftTime) * 0.18) * autoDriftFactor;
        const driftVY = (-0.22 + Math.cos(driftTime * 0.7) * 0.14) * autoDriftFactor;
        targetCamX += driftVX;
        targetCamY += driftVY;
      }

      // Smooth bounded 3-plane parallax cursor shift
      const parallaxReachX = reducedMotion || isCoarsePointer ? 0 : 115;
      const parallaxReachY = reducedMotion || isCoarsePointer ? 0 : 80;
      const parallaxLerp = focusedIndex >= 0 ? 0.028 : 0.065;
      smoothCursorX = lerp(smoothCursorX, cursorNX * parallaxReachX, parallaxLerp);
      smoothCursorY = lerp(smoothCursorY, cursorNY * parallaxReachY, parallaxLerp);

      const keySpeed = 14;
      if (keysDown.has('ArrowRight')) { targetCamX += keySpeed; pauseAutoDrift(); }
      if (keysDown.has('ArrowLeft')) { targetCamX -= keySpeed; pauseAutoDrift(); }
      if (keysDown.has('ArrowDown')) { targetCamY += keySpeed; pauseAutoDrift(); }
      if (keysDown.has('ArrowUp')) { targetCamY -= keySpeed; pauseAutoDrift(); }

      const smooth = dragActive || vfDragging ? 0.28 : 0.088;
      camX = lerp(camX, targetCamX, smooth);
      camY = lerp(camY, targetCamY, smooth);

      // Position every card seamlessly across its parallax depth plane + crisp focus lift
      const homeX = WORLD_W * 0.5;
      const homeY = WORLD_H * 0.5;
      for (let i = 0; i < cardEls.length; i++) {
        const item = cardEls[i];
        const depth = PLANE_DEPTHS[item.w.plane];

        const planeCamX = homeX + (camX - homeX + smoothCursorX) * depth;
        const planeCamY = homeY + (camY - homeY + smoothCursorY) * depth;

        const relX =
          wrapMod(item.centerX - planeCamX + periodW * 0.5, periodW) - periodW * 0.5;
        const relY =
          wrapMod(item.centerY - planeCamY + periodH * 0.5, periodH) - periodH * 0.5;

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

        item.card.style.transform = `translate3d(${screenX.toFixed(2)}px, ${screenY.toFixed(2)}px, 0) scale(${s.toFixed(4)})`;
      }

      // Update live photo-sampled ambient backdrop every 2nd frame for ultra-smooth 60fps
      if (frameCount % 2 === 1 || frameCount < 6) {
        drawAmbientGlow(vw, vh);
      }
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
