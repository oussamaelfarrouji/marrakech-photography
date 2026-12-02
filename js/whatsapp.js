/**
 * MARRAKECH PHOTOGRAPHY — Dynamic WhatsApp Quotation URL Builder
 * Uses central SITE_CONFIG.contact.whatsappRaw and translates messages cleanly.
 * Never sends messages automatically; generates a clickable https://wa.me/... link.
 */
(function (root) {
  function getWhatsappNumber() {
    const raw =
      (root.SITE_CONFIG && root.SITE_CONFIG.contact && root.SITE_CONFIG.contact.whatsappRaw) ||
      "212634752706";
    return String(raw).replace(/[^\d]/g, "");
  }

  function buildMessage(fields, pack) {
    const b = pack.booking;
    const L = b.waLabels;
    const lines = [b.waGreeting, "", b.waIntro, ""];

    if (fields.service) lines.push(`${L.service}: ${fields.service}`);
    if (fields.location) lines.push(`${L.location}: ${fields.location}`);
    if (fields.date) lines.push(`${L.date}: ${fields.date}`);
    if (fields.participants) lines.push(`${L.participants}: ${fields.participants}`);
    if (fields.duration) lines.push(`${L.duration}: ${fields.duration}`);
    if (fields.name) lines.push(`${L.name}: ${fields.name}`);
    if (fields.country) lines.push(`${L.country}: ${fields.country}`);
    if (fields.requirements) lines.push(`${L.requirements}: ${fields.requirements}`);

    if (fields.message) {
      lines.push("", `${L.details}:`, fields.message);
    }

    lines.push("", b.waClosing);
    return lines.join("\n");
  }

  function buildUrl(message) {
    const num = getWhatsappNumber();
    return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
  }

  function quickUrl(pack, contextNote) {
    const b = pack.booking;
    const lines = [b.waGreeting, "", b.waIntro];
    if (contextNote) lines.push("", contextNote);
    lines.push("", b.waClosing);
    return buildUrl(lines.join("\n"));
  }

  root.MPWhatsApp = {
    getNumber: getWhatsappNumber,
    buildMessage,
    buildUrl,
    quickUrl
  };
})(window);
