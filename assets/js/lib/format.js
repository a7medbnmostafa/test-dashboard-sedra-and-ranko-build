/* =========================================================
   LIB — FORMATTING (قاعدة واحدة: أرقام لاتينية 0-9 للكل)
========================================================= */

const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

function formatNumber(n) {
  const num = Number(n || 0);
  return num.toLocaleString('en-US');
}

function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  const day = String(d.getDate()).padStart(2, '0');
  const month = AR_MONTHS[d.getMonth()];
  const year = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${year} · ${hh}:${mm}`;
}

function formatDateShort(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '—';
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}



















// /* =========================================================
//    LIB — FORMATTING
// ========================================================= */

// function formatDateTime(iso){
//   if (!iso) return '—';
//   const d = new Date(iso);
//   return d.toLocaleDateString('ar-SA',{day:'numeric',month:'short',year:'numeric'})
//     + ' · '
//     + d.toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'});
// }