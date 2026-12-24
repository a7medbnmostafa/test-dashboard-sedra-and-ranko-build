/* =========================================================
   LIB — CONFIRM DIALOG + UNDO TOAST
========================================================= */

function confirmDialog({ title, message, confirmLabel = 'تأكيد', cancelLabel = 'إلغاء', danger = true } = {}) {
  return new Promise(resolve => {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[70] flex items-center justify-center p-4';
    overlay.innerHTML = `
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" data-action="cancel"></div>
      <div class="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-6 fade-in">
        <div class="flex items-start gap-3 mb-4">
          <div class="w-10 h-10 rounded-full ${danger ? 'bg-error-50 text-error' : 'bg-primary-50 text-primary'} flex items-center justify-center flex-shrink-0">
            <i data-lucide="${danger ? 'alert-triangle' : 'help-circle'}" class="w-5 h-5"></i>
          </div>
          <div class="min-w-0">
            <h3 class="font-bold text-ink text-lg">${escapeHtml(title || 'تأكيد الإجراء')}</h3>
            <p class="text-sm text-ink-secondary mt-1">${escapeHtml(message || '')}</p>
          </div>
        </div>
        <div class="flex items-center gap-2 justify-end">
          <button data-action="cancel" class="h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">${escapeHtml(cancelLabel)}</button>
          <button data-action="confirm" class="h-9 px-4 rounded-lg ${danger ? 'bg-error' : 'bg-primary'} text-white text-sm font-medium hover:opacity-90">${escapeHtml(confirmLabel)}</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    refreshIcons();
    overlay.querySelectorAll('[data-action]').forEach(el => {
      el.addEventListener('click', () => {
        overlay.remove();
        resolve(el.dataset.action === 'confirm');
      });
    });
  });
}

function showUndoToast(message, onUndo, duration = 5000) {
  const old = document.getElementById('undo-toast');
  if (old) old.remove();
  const el = document.createElement('div');
  el.id = 'undo-toast';
  el.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[65] flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg bg-ink text-white text-sm fade-in';
  el.innerHTML = `<span>${escapeHtml(message)}</span><button class="text-primary-300 font-medium hover:text-primary-200">تراجع</button>`;
  document.body.appendChild(el);
  const t = setTimeout(() => el.remove(), duration);
  el.querySelector('button').addEventListener('click', () => {
    clearTimeout(t);
    el.remove();
    onUndo && onUndo();
  });
}