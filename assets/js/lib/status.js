/* =========================================================
   LIB — STATUS COLORS + HELPERS
   inline styles — مش Tailwind classes عشان أسماء الألوان حرة
========================================================= */

const STATUS_COLORS = {
  blue:        { bg:'#e6f4ff', text:'#0958d9', dot:'#0958d9', border:'#91caff' },
  yellow:      { bg:'#fffbe6', text:'#874d00', dot:'#ad6800', border:'#ffe58f' },
  gray:        { bg:'#f5f5f5', text:'#595959', dot:'#737373', border:'#d9d9d9' },
  green:       { bg:'#f6ffed', text:'#237804', dot:'#237804', border:'#b7eb8f' },
  red:         { bg:'#fff2f0', text:'#cf1322', dot:'#cf1322', border:'#ffa39e' },
  'dark-blue': { bg:'#003eb3', text:'#ffffff', dot:'#ffffff', border:'#003eb3' },
  'light-green':{ bg:'#d9f7be', text:'#237804', dot:'#1c6b03', border:'#b7eb8f' },
};

const STATUS_COLOR_OPTIONS = [
  { value:'blue', label:'أزرق' },
  { value:'yellow', label:'أصفر' },
  { value:'gray', label:'رمادي' },
  { value:'green', label:'أخضر' },
  { value:'red', label:'أحمر' },
  { value:'dark-blue', label:'أزرق غامق' },
  { value:'light-green', label:'أخضر فاتح' },
];

function getStatusColorLabel(colorValue) {
  const opt = STATUS_COLOR_OPTIONS.find(o => o.value === colorValue);
  return opt ? opt.label : colorValue;
}

function getStatusLabel(st) {
  if (!st) return '';
  if (typeof st.label === 'string') return st.label;
  return st.label?.ar || st.label?.en || st.id || '';
}

function getStatusLabelEn(st) {
  if (!st) return '';
  if (typeof st.label === 'string') return st.label;
  return st.label?.en || st.label?.ar || st.id || '';
}

function getStatusColors(color) {
  return STATUS_COLORS[color] || STATUS_COLORS.gray;
}

function renderStatusBadge(st, opts) {
  if (!st) return '';
  const c = getStatusColors(st.color);
  const label = getStatusLabel(st);
  const size = opts?.size || 'sm';
  const fs = size === 'xs' ? '10px' : '11px';
  const finalTag = st.isFinal ? `<span style="font-size:10px;font-weight:500;margin-inline-start:3px">• نهائية</span>` : '';
  return `<span style="background:${c.bg};color:${c.text};border:1px solid ${c.border};display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:9999px;font-size:${fs};font-weight:500;white-space:nowrap"><span style="width:6px;height:6px;border-radius:9999px;background:${c.dot};flex-shrink:0"></span>${escapeHtml(label)}${finalTag}</span>`;
}

function renderPaymentBadge(paymentStatusId) {
  const ps = (window.paymentStatuses || []).find(x => x.id === paymentStatusId);
  return ps ? renderStatusBadge(ps) : '';
}

function copyOrderNumber(num) {
  if (!num) return;
  if (navigator.clipboard) navigator.clipboard.writeText(num).then(() => showToast('تم نسخ رقم الطلب'));
  else showToast('تعذر النسخ');
}

















// /* =========================================================
//    LIB — STATUS COLORS + HELPERS
//    inline styles — مش Tailwind classes عشان أسماء الألوان حرة
// ========================================================= */

// const STATUS_COLORS = {
//   blue:        { bg:'#e6f4ff', text:'#0958d9', dot:'#1677ff', border:'#91caff' },
//   yellow:      { bg:'#fffbe6', text:'#d48806', dot:'#faad14', border:'#ffe58f' },
//   gray:        { bg:'#f5f5f5', text:'#595959', dot:'#8c8c8c', border:'#d9d9d9' },
//   green:       { bg:'#f6ffed', text:'#389e0d', dot:'#52c41a', border:'#b7eb8f' },
//   red:         { bg:'#fff2f0', text:'#cf1322', dot:'#ff4d4f', border:'#ffa39e' },
//   'dark-blue': { bg:'#003eb3', text:'#ffffff', dot:'#ffffff', border:'#003eb3' },
//   'light-green':{ bg:'#d9f7be', text:'#237804', dot:'#73d13d', border:'#b7eb8f' },
// };

// const STATUS_COLOR_OPTIONS = [
//   { value:'blue', label:'أزرق' },
//   { value:'yellow', label:'أصفر' },
//   { value:'gray', label:'رمادي' },
//   { value:'green', label:'أخضر' },
//   { value:'red', label:'أحمر' },
//   { value:'dark-blue', label:'أزرق غامق' },
//   { value:'light-green', label:'أخضر فاتح' },
// ];

// function getStatusLabel(st) {
//   if (!st) return '';
//   if (typeof st.label === 'string') return st.label;
//   return st.label?.ar || st.label?.en || st.id || '';
// }

// function getStatusLabelEn(st) {
//   if (!st) return '';
//   if (typeof st.label === 'string') return st.label;
//   return st.label?.en || st.label?.ar || st.id || '';
// }

// function getStatusColors(color) {
//   return STATUS_COLORS[color] || STATUS_COLORS.gray;
// }

// function renderStatusBadge(st, opts) {
//   if (!st) return '';
//   const c = getStatusColors(st.color);
//   const label = getStatusLabel(st);
//   const size = opts?.size || 'sm';
//   const fs = size === 'xs' ? '10px' : '11px';
//   const finalTag = st.isFinal ? `<span style="font-size:9px;opacity:0.75;margin-inline-start:3px">• نهائية</span>` : '';
//   return `<span style="background:${c.bg};color:${c.text};border:1px solid ${c.border};display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:9999px;font-size:${fs};font-weight:500;white-space:nowrap"><span style="width:6px;height:6px;border-radius:9999px;background:${c.dot};flex-shrink:0"></span>${escapeHtml(label)}${finalTag}</span>`;
// }

// function renderPaymentBadge(paymentStatusId) {
//   const ps = (window.paymentStatuses || []).find(x => x.id === paymentStatusId);
//   return ps ? renderStatusBadge(ps) : '';
// }

// function copyOrderNumber(num) {
//   if (!num) return;
//   if (navigator.clipboard) navigator.clipboard.writeText(num).then(() => showToast('تم نسخ رقم الطلب'));
//   else showToast('تعذر النسخ');
// }