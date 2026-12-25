/* =========================================================
   LIB — UNIFIED OVERLAY MANAGER
   One lifecycle for modals, drawers, confirmations, nested layers:
   - stack tracking (topmost wins)
   - focus entry, focus trap, focus restore
   - inert/aria-hidden background isolation
   - body scroll lock with exact restore
   - unsaved-changes guard + de-duplicated confirmations
========================================================= */

var OverlayManager = (() => {
  const stack = [];
  const FOCUSABLE = [
    'a[href]', 'area[href]', 'button', 'input', 'select', 'textarea',
    'iframe', 'object', 'embed', '[contenteditable="true"]', '[tabindex]'
  ].join(',');
  const SKIP_ISOLATION = new Set(['SCRIPT', 'STYLE', 'LINK', 'TEMPLATE', 'NOSCRIPT', 'META', 'TITLE']);
  const LIVE_IDS = new Set(['toast', 'undo-toast']);
  let isolationRecords = [];
  let scrollLock = null;
  let lastFocused = null;
  let observer = null;
  let handlingMutation = false;
  let redirectingFocus = false;

  function topEntry() { return stack.length ? stack[stack.length - 1] : null; }
  function getEntry(id) { return stack.find(e => e.id === id) || null; }
  function hasConfirmOpen() { return stack.some(e => e.type === 'confirm'); }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    if (el.disabled) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return false;
    if (el.getClientRects().length === 0) return false;
    return true;
  }

  function getFocusable(scope) {
    if (!scope) return [];
    const nodes = [...scope.querySelectorAll(FOCUSABLE)];
    return nodes.filter(el => {
      if (el.tabIndex < 0) return false;
      if (el.hasAttribute('disabled')) return false;
      if (el.getAttribute('aria-hidden') === 'true') return false;
      if (el.closest('[inert]')) return false;
      return isVisible(el);
    });
  }

  function isUsableFocus(el) {
    if (!el || !el.isConnected || el === document.body || el === document.documentElement) return false;
    if (el.closest('[inert]')) return false;
    if (el.getAttribute('aria-hidden') === 'true') return false;
    return isVisible(el);
  }

  function focusElement(el, preventScroll = true) {
    if (!el || !el.isConnected) return false;
    try {
      el.focus({ preventScroll });
    } catch (_) {
      try { el.focus(); } catch (__) { return false; }
    }
    return document.activeElement === el;
  }

  function resolveInitialFocus(entry) {
    let el = null;
    if (typeof entry.initialFocus === 'function') {
      try { el = entry.initialFocus(entry); } catch (err) { console.error('Overlay initialFocus error:', err); }
    } else if (typeof entry.initialFocus === 'string') {
      el = entry.panel.querySelector(entry.initialFocus);
    }
    if (el && isUsableFocus(el)) return el;
    const focusables = getFocusable(entry.panel);
    if (focusables.length) return focusables[0];
    return entry.panel;
  }

  function focusInitial(entry) {
    const el = resolveInitialFocus(entry);
    if (el && focusElement(el, true)) return;
    focusElement(entry.panel, true);
  }

  function pageFallbackFocus() {
    const candidates = [
      document.querySelector('#page h1'),
      document.querySelector('main h1'),
      document.querySelector('#page'),
      document.querySelector('main') || document.getElementById('app')
    ].filter(Boolean);
    const el = candidates[0];
    if (!el) return false;
    if (!el.hasAttribute('tabindex')) {
      el.setAttribute('tabindex', '-1');
      el.dataset.overlayFallback = '1';
      el.addEventListener('blur', () => {
        if (el.dataset.overlayFallback === '1') {
          el.removeAttribute('tabindex');
          delete el.dataset.overlayFallback;
        }
      }, { once: true });
    }
    return focusElement(el, false);
  }

  function restoreFocusFor(entry) {
    let target = entry.trigger;
    if (!isUsableFocus(target)) target = null;
    if (!target && typeof entry.fallbackFocus === 'function') {
      try {
        const candidate = entry.fallbackFocus(entry);
        if (isUsableFocus(candidate)) target = candidate;
      } catch (err) { console.error('Overlay fallbackFocus error:', err); }
    }
    if (!target && entry.trigger && entry.trigger.id) {
      // trigger rerendered with the same id
      const byId = document.getElementById(entry.trigger.id);
      if (isUsableFocus(byId) && !entry.root.contains(byId)) target = byId;
    }
    if (!target) {
      const top = topEntry();
      if (top) target = resolveInitialFocus(top);
    }
    if (target && focusElement(target, false)) return;
    pageFallbackFocus();
  }

  function applyIsolation() {
    isolationRecords.forEach(rec => {
      rec.el.inert = rec.prevInert;
      if (rec.prevAriaHidden === null) rec.el.removeAttribute('aria-hidden');
      else rec.el.setAttribute('aria-hidden', rec.prevAriaHidden);
      rec.el.style.pointerEvents = rec.prevPointerEvents;
    });
    isolationRecords = [];

    const top = topEntry();
    if (!top) return;

    // Ancestors of the active overlay must stay visible to AT (never aria-hidden).
    const ancestors = new Set();
    let node = top.root.parentElement;
    while (node && node !== document.documentElement) {
      ancestors.add(node);
      node = node.parentElement;
    }

    const candidates = [];
    const visit = parent => {
      for (const child of parent.children) {
        if (child === top.root) continue;
        if (ancestors.has(child)) { visit(child); continue; }
        if (SKIP_ISOLATION.has(child.tagName)) continue;
        if (LIVE_IDS.has(child.id)) continue;
        if (child.hasAttribute('data-overlay-live')) continue;
        candidates.push(child);
      }
    };
    visit(document.body);

    const supportsInert = 'inert' in HTMLElement.prototype;
    candidates.forEach(el => {
      const rec = {
        el,
        prevInert: !!el.inert,
        prevAriaHidden: el.getAttribute('aria-hidden'),
        prevPointerEvents: el.style.pointerEvents
      };
      isolationRecords.push(rec);
      el.inert = true;
      el.setAttribute('aria-hidden', 'true');
      // Safe fallback for engines without inert support.
      if (!supportsInert) el.style.pointerEvents = 'none';
    });
  }

  function updateScrollLock() {
    const shouldLock = stack.length > 0;
    if (shouldLock && !scrollLock) {
      const body = document.body;
      const html = document.documentElement;
      const gap = Math.max(0, window.innerWidth - html.clientWidth);
      const rtl = getComputedStyle(html).direction === 'rtl';
      scrollLock = {
        bodyOverflow: body.style.overflow,
        htmlOverflow: html.style.overflow,
        bodyPaddingLeft: body.style.paddingLeft,
        bodyPaddingRight: body.style.paddingRight,
        scrollX: window.scrollX,
        scrollY: window.scrollY
      };
      body.style.overflow = 'hidden';
      html.style.overflow = 'hidden';
      body.classList.add('overlay-scroll-locked');
      html.classList.add('overlay-scroll-locked');
      if (gap > 0) {
        if (rtl) body.style.paddingLeft = `${gap}px`;
        else body.style.paddingRight = `${gap}px`;
      }
    } else if (!shouldLock && scrollLock) {
      const prev = scrollLock;
      scrollLock = null;
      const body = document.body;
      const html = document.documentElement;
      body.style.overflow = prev.bodyOverflow;
      html.style.overflow = prev.htmlOverflow;
      body.classList.remove('overlay-scroll-locked');
      html.classList.remove('overlay-scroll-locked');
      body.style.paddingLeft = prev.bodyPaddingLeft;
      body.style.paddingRight = prev.bodyPaddingRight;
      if (Math.abs(window.scrollY - prev.scrollY) > 1) {
        try { window.scrollTo(prev.scrollX, prev.scrollY); } catch (_) {}
      }
    }
  }

  function refreshLayerState() {
    // Topmost overlay always wins stacking order, regardless of its template z-index.
    stack.forEach((entry, idx) => {
      entry.root.style.zIndex = String(100 + idx * 10);
    });
    applyIsolation();
    updateScrollLock();
  }

  function ensureObserver() {
    if (observer) return;
    observer = new MutationObserver(() => {
      if (handlingMutation) return;
      const stale = stack.filter(e => !e.root.isConnected);
      if (!stale.length) return;
      handlingMutation = true;
      stale.forEach(entry => {
        const idx = stack.indexOf(entry);
        if (idx >= 0) stack.splice(idx, 1);
        try { if (entry.onClose) entry.onClose({ external: true }); } catch (err) { console.error('Overlay external close error:', err); }
      });
      handlingMutation = false;
      refreshLayerState();
      const top = topEntry();
      if (top) {
        if (!top.panel.contains(document.activeElement)) focusInitial(top);
      } else if (document.activeElement === document.body) {
        pageFallbackFocus();
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  function open(config) {
    if (!config || !config.id || !config.root) return null;
    const root = config.root;
    if (!root.isConnected) return null;
    const existing = getEntry(config.id);
    if (existing) {
      if (existing.root === root) return existing;
      finishEntry(existing, { restoreFocus: false });
    }

    const panel = config.panel || root;
    const active = document.activeElement;
    let trigger = null;
    if (active && active !== document.body && active !== document.documentElement && active.isConnected && !root.contains(active)) {
      trigger = active;
    } else if (lastFocused && lastFocused.isConnected && !root.contains(lastFocused) && !lastFocused.closest('[inert]')) {
      trigger = lastFocused;
    }

    const entry = {
      id: config.id,
      type: config.type || 'dialog',
      root,
      panel,
      trigger,
      initialFocus: config.initialFocus || null,
      fallbackFocus: config.fallbackFocus || null,
      isDirty: typeof config.isDirty === 'function' ? config.isDirty : null,
      unsaved: Object.assign({
        title: 'توجد تغييرات غير محفوظة',
        message: 'هل تريد إغلاق النافذة وفقدان التعديلات غير المحفوظة؟',
        confirmLabel: 'إغلاق بدون حفظ',
        cancelLabel: 'متابعة التعديل'
      }, config.unsaved || {}),
      dismissible: config.dismissible !== false,
      closeOnBackdrop: config.closeOnBackdrop !== false,
      pendingConfirm: false,
      onClose: typeof config.onClose === 'function' ? config.onClose : null,
      labelledBy: config.labelledBy || null,
      describedBy: config.describedBy || null
    };

    root.removeAttribute('aria-hidden');
    panel.setAttribute('role', config.role || 'dialog');
    panel.setAttribute('aria-modal', 'true');
    if (entry.labelledBy) panel.setAttribute('aria-labelledby', entry.labelledBy);
    else if (!panel.hasAttribute('aria-label')) panel.setAttribute('aria-label', config.ariaLabel || 'نافذة');
    if (entry.describedBy) panel.setAttribute('aria-describedby', entry.describedBy);
    else panel.removeAttribute('aria-describedby');
    if (!panel.hasAttribute('tabindex')) panel.setAttribute('tabindex', '-1');

    stack.push(entry);
    refreshLayerState();
    focusInitial(entry);
    ensureObserver();
    return entry;
  }

  async function requestClose(id, { force = false } = {}) {
    const entry = getEntry(id);
    if (!entry) return false;
    if (!force && entry.isDirty && entry.isDirty()) {
      if (entry.pendingConfirm) return false;
      if (hasConfirmOpen() || typeof confirmDialog !== 'function') return false;
      entry.pendingConfirm = true;
      let ok = false;
      try {
        ok = await confirmDialog({
          title: entry.unsaved.title,
          message: entry.unsaved.message,
          confirmLabel: entry.unsaved.confirmLabel,
          cancelLabel: entry.unsaved.cancelLabel,
          danger: true,
          _ownerEntryId: entry.id
        });
      } finally {
        entry.pendingConfirm = false;
      }
      if (!ok) return false;
      const current = getEntry(id);
      if (!current) return false;
      finishEntry(current, { restoreFocus: true });
      return true;
    }
    finishEntry(entry, { restoreFocus: true });
    return true;
  }

  function close(id, { restoreFocus = true, force = true } = {}) {
    const entry = getEntry(id);
    if (!entry) return false;
    finishEntry(entry, { restoreFocus });
    return true;
  }

  function finishEntry(entry, { restoreFocus = true, external = false } = {}) {
    const idx = stack.indexOf(entry);
    if (idx < 0) return;
    stack.splice(idx, 1);
    refreshLayerState();
    try {
      if (entry.onClose) entry.onClose({ external });
    } catch (err) {
      console.error('Overlay close error:', err);
    }
    if (restoreFocus) restoreFocusFor(entry);
  }

  function closeAll({ restoreFocus = false, silent = false } = {}) {
    while (stack.length) {
      const entry = stack[stack.length - 1];
      finishEntry(entry, { restoreFocus });
    }
    if (!silent) return;
  }

  function handleEscape() {
    const top = topEntry();
    if (!top) return false;
    if (!top.dismissible) return true;
    requestClose(top.id);
    return true;
  }

  function trapTab(e) {
    const top = topEntry();
    if (!top) return false;
    const focusables = getFocusable(top.panel);
    if (!focusables.length) {
      e.preventDefault();
      focusElement(top.panel, true);
      return true;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (!top.panel.contains(active) || active === top.panel || !focusables.includes(active)) {
      e.preventDefault();
      focusElement(e.shiftKey ? last : first, true);
      return true;
    }
    if (e.shiftKey && active === first) {
      e.preventDefault();
      focusElement(last, true);
      return true;
    }
    if (!e.shiftKey && active === last) {
      e.preventDefault();
      focusElement(first, true);
      return true;
    }
    return false;
  }

  function getTop() { return topEntry(); }
  function isOpen(id) { return !!getEntry(id); }
  function getStack() { return stack.slice(); }

  // Global listeners (capture phase so page handlers cannot bypass modal keys)
  document.addEventListener('keydown', e => {
    if (!stack.length) return;
    if (e.key === 'Tab') {
      trapTab(e);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (e.repeat) return;
      handleEscape();
    }
  }, true);

  document.addEventListener('click', e => {
    const top = topEntry();
    if (!top || !top.closeOnBackdrop || !top.dismissible) return;
    const target = e.target;
    if (!(target instanceof Element)) return;
    const backdrop = target.closest('[data-overlay-backdrop]');
    if (backdrop && top.root.contains(backdrop)) {
      e.preventDefault();
      requestClose(top.id);
    }
  }, true);

  document.addEventListener('focusin', e => {
    const target = e.target;
    if (!stack.length) {
      if (target instanceof HTMLElement && target !== document.body && target !== document.documentElement) {
        lastFocused = target;
      }
      return;
    }
    if (redirectingFocus) return;
    const top = topEntry();
    if (!top || !(target instanceof Node)) return;
    if (top.panel.contains(target)) return;
    redirectingFocus = true;
    const el = resolveInitialFocus(top);
    focusElement(el, true);
    redirectingFocus = false;
  }, true);

  return {
    open, close, requestClose, closeAll, handleEscape,
    getTop, isOpen, getStack,
    focusTop: () => { const top = topEntry(); if (top) focusInitial(top); }
  };
})();
