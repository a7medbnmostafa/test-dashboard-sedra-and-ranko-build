/* =========================================================
   LIB — TOAST (يدعم رابط إجراء / عرض)
========================================================= */

function showToast(msg, opts) {
  const t = document.getElementById('toast');
  if (!t) return;
  if (opts && opts.actionLabel) {
    t.innerHTML = `<div class="flex items-center gap-3"><span>${escapeHtml(msg)}</span><button type="button" id="toastActionBtn" class="text-primary-200 font-bold underline ms-2">${escapeHtml(opts.actionLabel)}</button></div>`;
    const btn = document.getElementById('toastActionBtn');
    if (btn) btn.onclick = () => { t.classList.add('opacity-0'); if (opts.onAction) opts.onAction(); };
  } else {
    t.textContent = msg;
  }
  t.classList.remove('opacity-0');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => t.classList.add('opacity-0'), 3200);
}










// /* =========================================================
//    LIB — TOAST
// ========================================================= */

// function showToast(msg){
//   const t = document.getElementById('toast');
//   t.textContent = msg;
//   t.classList.remove('opacity-0');
//   clearTimeout(window.__toastT);
//   window.__toastT = setTimeout(() => t.classList.add('opacity-0'), 2400);
// }