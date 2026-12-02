/**
 * MARRAKECH PHOTOGRAPHY — Privacy-First GA4 Analytics & Conversion Tracking
 * Reads GA4 Measurement ID centrally from window.SITE_CONFIG.analytics.ga4MeasurementId.
 * Never fabricates analytics data and respects explicit visitor consent.
 */
(function (root) {
  const CONSENT_KEY = "mp_analytics_consent";
  let gaLoaded = false;

  function getConfigId() {
    return (root.SITE_CONFIG && root.SITE_CONFIG.analytics && root.SITE_CONFIG.analytics.ga4MeasurementId || "").trim();
  }

  function getConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch (_) {
      return null;
    }
  }

  function setConsent(val) {
    try {
      localStorage.setItem(CONSENT_KEY, val);
    } catch (_) {}
    if (val === "granted") loadGA();
  }

  function loadGA() {
    const id = getConfigId();
    if (!id || gaLoaded) return;
    gaLoaded = true;

    root.dataLayer = root.dataLayer || [];
    root.gtag = function () {
      root.dataLayer.push(arguments);
    };
    root.gtag("js", new Date());
    root.gtag("config", id, { anonymize_ip: true });

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(script);
  }

  function trackEvent(eventName, params) {
    const payload = Object.assign(
      {
        page_path: location.pathname,
        page_lang: document.documentElement.lang || "en"
      },
      params || {}
    );
    if (typeof root.gtag === "function" && getConsent() === "granted") {
      root.gtag("event", eventName, payload);
    }
  }

  function initConsentBanner(pack) {
    const id = getConfigId();
    if (!id) return; // Only show analytics consent banner when a real GA4 Measurement ID is configured
    const existing = getConsent();
    if (existing === "granted") {
      loadGA();
      return;
    }
    if (existing === "denied") return;

    if (document.getElementById("mp-consent-bar")) return;
    const bar = document.createElement("div");
    bar.id = "mp-consent-bar";
    bar.className = "consent-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", "Analytics privacy preferences");
    bar.innerHTML = `
      <span class="consent-text">${pack.footer.consentText}</span>
      <div class="consent-actions">
        <button type="button" class="pill-btn" id="consent-decline">${pack.footer.consentDecline}</button>
        <button type="button" class="pill-btn pill-btn-dark" id="consent-accept">${pack.footer.consentAccept}</button>
      </div>
    `;
    document.body.appendChild(bar);

    bar.querySelector("#consent-accept").addEventListener("click", () => {
      setConsent("granted");
      bar.remove();
    });
    bar.querySelector("#consent-decline").addEventListener("click", () => {
      setConsent("denied");
      bar.remove();
    });
  }

  // Bind delegated conversion tracking on links with data-track attributes
  function bindTracking() {
    document.addEventListener("click", (e) => {
      const el = e.target.closest("[data-track]");
      if (!el) return;
      const evt = el.getAttribute("data-track");
      const label = el.getAttribute("data-track-label") || el.textContent.trim().slice(0, 60);
      trackEvent(evt, { event_label: label });
    });
  }

  root.MPAnalytics = {
    init: initConsentBanner,
    event: trackEvent,
    bindTracking
  };
})(window);
