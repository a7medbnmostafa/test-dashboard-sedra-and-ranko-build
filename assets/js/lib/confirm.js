/* =========================================================
   LIB — CONFIRM DIALOG + UNDO TOAST
   Confirmation is a managed modal (single instance, role=dialog,
   aria-modal, labelled/described, trapped focus, Escape/backdrop = cancel,
   focus restored to the previous element by OverlayManager).
========================================================= */

function confirmDialog({ title, message, confirmLabel = 'تأكيد', cancelLabel = 'إلغاء', danger = true } = {}) {
  return new Promise(resolve => {
    const root = document.createElement('div');
    root.id = 'confirmDialog';
    root.className = 'fixed inset-0 flex items-center justify-center p-4';
    const hasTitle = !!(title || '');
    const hasMessage = !!(message || '');
    root.innerHTML = `
      <div class="absolute inset-0 bg-black/50 backdrop-blur-[2px]" data-overlay-backdrop></div>
      <div id="confirmDialogPanel" class="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-6 fade-in" tabindex="-1">
        <div class="flex items-start gap-3 mb-4">
          <div class="w-10 h-10 rounded-full ${danger ? 'bg-error-50 text-error' : 'bg-primary-50 text-primary'} flex items-center justify-center flex-shrink-0">
            <i data-lucide="${danger ? 'alert-triangle' : 'help-circle'}" class="w-5 h-5"></i>
          </div>
          <div class="min-w-0 flex-1">
            ${hasTitle ? `<h3 id="confirmDialogTitle" class="font-bold text-ink text-lg">${escapeHtml(title)}</h3>` : ''}
            ${hasMessage ? `<p id="confirmDialogDesc" class="text-sm text-ink-secondary mt-1 whitespace-pre-line">${escapeHtml(message)}</p>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-2 justify-end">
          <button type="button" data-confirm-cancel class="touch-target h-11 md:h-9 px-4 rounded-lg border border-gray-300 bg-white text-sm font-medium text-ink-secondary hover:border-primary hover:text-primary">${escapeHtml(cancelLabel)}</button>
          <button type="button" data-confirm-ok class="touch-target h-11 md:h-9 px-4 rounded-lg ${danger ? 'bg-error hover:bg-[#a8071a]' : 'bg-primary hover:bg-primary-600'} text-white text-sm font-medium">${escapeHtml(confirmLabel)}</button>
        </div>
      </div>`;
    document.body.appendChild(root);
    refreshIcons();

    let settled = false;
    const settle = value => {
      if (settled) return;
      settled = true;
      resolve(value);
    };

    const panel = root.querySelector('#confirmDialogPanel');
    const entry = OverlayManager.open({
      id: 'confirmDialog',
      type: 'confirm',
      root,
      panel,
      labelledBy: hasTitle ? 'confirmDialogTitle' : null,
      describedBy: hasMessage ? 'confirmDialogDesc' : null,
      ariaLabel: hasTitle ? null : 'تأكيد الإجراء',
      initialFocus: () => root.querySelector('[data-confirm-cancel]'),
      dismissible: true,
      closeOnBackdrop: true,
      onClose: () => {
        if (root.isConnected) root.remove();
        settle(false);
      }
    });
    if (!entry) {
      if (root.isConnected) root.remove();
      settle(false);
      return;
    }

    root.querySelector('[data-confirm-cancel]').addEventListener('click', () => {
      OverlayManager.close('confirmDialog');
    });
    root.querySelector('[data-confirm-ok]').addEventListener('click', () => {
      if (settled) return;
      settled = true;
      resolve(true);
      OverlayManager.close('confirmDialog');
    });
  });
}

function showUndoToast(message, onUndo, duration = 5000) {
  const old = document.getElementById('undo-toast');
  if (old) old.remove();
  const el = document.createElement('div');
  el.id = 'undo-toast';
  el.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg bg-ink text-white text-sm fade-in';
  el.innerHTML = `<span>${escapeHtml(message)}</span><button type="button" class="touch-target min-h-[44px] md:min-h-0 px-2 text-primary-300 font-medium hover:text-primary-200" aria-label="تراجع عن الحذف">تراجع</button>`;
  document.body.appendChild(el);
  const t = setTimeout(() => el.remove(), duration);
  el.querySelector('button').addEventListener('click', () => {
    clearTimeout(t);
    el.remove();
    onUndo && onUndo();
  });
}
