/* =========================================================
   LIB — PLACEHOLDER SVG IMAGES
   بديل محلي لأي صورة مفقودة (branded)
========================================================= */

function generatePlaceholderDataUrl(label, width, height) {
  const w = width || 800;
  const h = height || 600;
  const text = String(label || 'RANKO BUILD').slice(0, 40)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e6f4ff"/>
        <stop offset="1" stop-color="#bae0ff"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <g fill="#1677ff" opacity="0.12">
      <circle cx="${w*0.15}" cy="${h*0.2}" r="${w*0.08}"/>
      <circle cx="${w*0.85}" cy="${h*0.8}" r="${w*0.12}"/>
      <circle cx="${w*0.7}" cy="${h*0.15}" r="${w*0.05}"/>
    </g>
    <g transform="translate(${w/2}, ${h/2})" text-anchor="middle" font-family="IBM Plex Sans Arabic, Tajawal, sans-serif">
      <text y="-${h*0.02}" fill="#1677ff" font-size="${Math.max(24, Math.round(w/16))}" font-weight="700">${text}</text>
      <text y="${h*0.08}" fill="#1677ff" opacity="0.65" font-size="${Math.max(13, Math.round(w/36))}" font-weight="500" letter-spacing="2">RANKO BUILD</text>
    </g>
  </svg>`;

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/* onerror handler — بيدّه الصورة placeholder محلي */
function imgFallback(el) {
  if (!el || el.dataset.fallbackApplied === '1') return;
  el.dataset.fallbackApplied = '1';
  const label = el.dataset.placeholder || el.getAttribute('alt') || 'RANKO BUILD';
  el.src = generatePlaceholderDataUrl(label, 800, 600);
  el.classList.add('img-placeholder');
}

/* helper: img tag جاهز */
function imgTag(src, alt, extraClass, placeholderLabel) {
  const safeSrc = escapeAttr(src || '');
  const safeAlt = escapeAttr(alt || '');
  const ph = escapeAttr(placeholderLabel || alt || 'RANKO BUILD');
  return `<img src="${safeSrc}" alt="${safeAlt}" data-placeholder="${ph}" class="${extraClass || ''}" loading="lazy" onerror="imgFallback(this)">`;
}