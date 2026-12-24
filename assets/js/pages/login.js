/* =========================================================
   PAGE — LOGIN
   إظهار/إخفاء كلمة المرور + حالة تحميل + رسالة خطأ واضحة
   (API integration: replace the setTimeout with real fetch)
========================================================= */

window.Pages.login = function(){
  return `<div class="login-bg"><div class="w-full max-w-md">
    <div class="bg-white rounded-2xl border border-gray-200 shadow-card p-6 md:p-8">
      <div class="flex flex-col items-center mb-6 md:mb-8">
        <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-600 text-white flex items-center justify-center shadow-sm mb-4"><i data-lucide="snowflake" class="w-7 h-7"></i></div>
        <h1 class="text-xl font-extrabold text-ink">رانكو بيلد</h1>
        <p class="text-xs text-ink-quaternary tracking-wide mt-1">RANKO BUILD · ADMIN</p>
      </div>
      <div class="space-y-4">
        <div>
          <label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label>
          <div class="relative">
            <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="mail" class="w-4 h-4"></i></span>
            <input id="loginEmail" type="email" dir="ltr" value="${APP_CONFIG.ADMIN_EMAIL}" autocomplete="username" class="w-full h-11 md:h-10 pr-10 pl-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">
          </div>
        </div>
        <div>
          <label class="text-xs font-medium text-ink-secondary mb-1.5 block">كلمة المرور</label>
          <div class="relative">
            <span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="lock" class="w-4 h-4"></i></span>
            <input id="loginPass" type="password" dir="ltr" value="${APP_CONFIG.ADMIN_PASS}" autocomplete="current-password" class="w-full h-11 md:h-10 pr-10 pl-10 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary-100">
            <button type="button" onclick="togglePasswordVisibility()" class="touch-target absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg hover:bg-gray-100 flex items-center justify-center text-ink-tertiary" aria-label="إظهار/إخفاء كلمة المرور"><i id="loginPassIcon" data-lucide="eye" class="w-4 h-4"></i></button>
          </div>
        </div>
        <div id="loginError" class="hidden text-xs text-error bg-error-50 border border-error-100 rounded-lg px-3 py-2.5 flex items-start gap-2">
          <i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0 mt-0.5"></i>
          <div class="min-w-0">
            <div class="font-medium">تعذر تسجيل الدخول</div>
            <div class="text-[11px] opacity-80 mt-0.5">تأكد من البريد الإلكتروني وكلمة المرور</div>
          </div>
        </div>
        <button id="loginBtn" onclick="handleLogin()" class="w-full h-11 md:h-10 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center justify-center gap-2 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed">
          <i data-lucide="log-in" class="w-4 h-4"></i>
          <span>تسجيل الدخول</span>
        </button>
      </div>
    </div>
    <p class="text-center text-[11px] text-ink-quaternary mt-6">© ${new Date().getFullYear()} رانكو بيلد — جميع الحقوق محفوظة</p>
  </div></div>`;
};

function togglePasswordVisibility() {
  const input = document.getElementById('loginPass');
  const icon = document.getElementById('loginPassIcon');
  if (!input || !icon) return;
  if (input.type === 'password') {
    input.type = 'text';
    icon.setAttribute('data-lucide', 'eye-off');
  } else {
    input.type = 'password';
    icon.setAttribute('data-lucide', 'eye');
  }
  refreshIcons();
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('loginError');
  const btn = document.getElementById('loginBtn');
  if (!btn || btn.disabled) return;

  err.classList.add('hidden');
  btn.disabled = true;

  // Loading state
  const originalHtml = btn.innerHTML;
  btn.innerHTML = `<svg class="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg><span>جاري التحقق...</span>`;

  // Simulate API delay — replace with real fetch() in API phase
  setTimeout(() => {
    if (email === APP_CONFIG.ADMIN_EMAIL && pass === APP_CONFIG.ADMIN_PASS) {
      setLoggedIn(true);
      navigate('/overview');
    } else {
      err.classList.remove('hidden');
      btn.innerHTML = originalHtml;
      btn.disabled = false;
      refreshIcons();
    }
  }, 400);
}


















// /* =========================================================
//    PAGE — LOGIN
// ========================================================= */

// window.Pages.login = function(){
//   return `<div class="login-bg"><div class="w-full max-w-md">
//     <div class="bg-white rounded-2xl border border-gray-200 shadow-card p-8">
//       <div class="flex flex-col items-center mb-8">
//         <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-primary-600 text-white flex items-center justify-center shadow-sm mb-4"><i data-lucide="snowflake" class="w-7 h-7"></i></div>
//         <h1 class="text-xl font-extrabold text-ink">رانكو بيلد</h1>
//         <p class="text-xs text-ink-quaternary tracking-wide mt-1">RANKO BUILD · ADMIN</p>
//       </div>
//       <div class="space-y-4">
//         <div>
//           <label class="text-xs font-medium text-ink-secondary mb-1.5 block">البريد الإلكتروني</label>
//           <div class="relative"><span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="mail" class="w-4 h-4"></i></span>
//             <input id="loginEmail" type="email" dir="ltr" value="${APP_CONFIG.ADMIN_EMAIL}" class="w-full h-10 pr-10 pl-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary">
//           </div>
//         </div>
//         <div>
//           <label class="text-xs font-medium text-ink-secondary mb-1.5 block">كلمة المرور</label>
//           <div class="relative"><span class="absolute right-3 top-1/2 -translate-y-1/2 text-ink-quaternary"><i data-lucide="lock" class="w-4 h-4"></i></span>
//             <input id="loginPass" type="password" dir="ltr" value="${APP_CONFIG.ADMIN_PASS}" class="w-full h-10 pr-10 pl-3 rounded-lg border border-gray-300 bg-white text-sm text-left focus:outline-none focus:border-primary">
//           </div>
//         </div>
//         <div id="loginError" class="hidden text-xs text-error bg-error-50 border border-error-100 rounded-lg px-3 py-2 flex items-center gap-2">
//           <i data-lucide="alert-circle" class="w-4 h-4 flex-shrink-0"></i><span>بيانات الدخول غير صحيحة</span>
//         </div>
//         <button onclick="handleLogin()" class="w-full h-10 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-600 flex items-center justify-center gap-2 shadow-sm">
//           <i data-lucide="log-in" class="w-4 h-4"></i> تسجيل الدخول
//         </button>
//       </div>
//     </div>
//     <p class="text-center text-[11px] text-ink-quaternary mt-6">© ${new Date().getFullYear()} رانكو بيلد — جميع الحقوق محفوظة</p>
//   </div></div>`;
// };

// function handleLogin(){
//   const email = document.getElementById('loginEmail').value.trim();
//   const pass  = document.getElementById('loginPass').value;
//   const err   = document.getElementById('loginError');
//   if (email === APP_CONFIG.ADMIN_EMAIL && pass === APP_CONFIG.ADMIN_PASS) {
//     setLoggedIn(true);
//     navigate('/overview');
//   } else {
//     err.classList.remove('hidden');
//     refreshIcons();
//   }
// }