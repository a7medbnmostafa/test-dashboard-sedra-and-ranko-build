/* =========================================================
   LIB — DOM HELPERS
========================================================= */

function escapeHtml(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function escapeAttr(s){ return escapeHtml(s); }
function getByPath(obj, path){ return path.split('.').reduce((o,k) => o?.[k], obj); }
function setByPath(obj, path, val){ const p = path.split('.'); let c = obj; for (let i=0;i<p.length-1;i++) c = c[p[i]]; c[p[p.length-1]] = val; }
function refreshIcons(){ if (window.lucide) lucide.createIcons(); }