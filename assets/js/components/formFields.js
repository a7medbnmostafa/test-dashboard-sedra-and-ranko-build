/* =========================================================
   COMPONENTS — PAGE FORM FIELD HELPERS
   حقول موحّدة لصفحات الإنشاء (مقال / مجموعة) والإعدادات:
   label/for + مطلوب/اختياري + مساعدة + خطأ + عداد أحرف + شارات AR/EN
========================================================= */

function ffId(prefix, path) {
  return 'ff-' + String(prefix || 'f') + '-' + String(path).replace(/[^a-zA-Z0-9_-]/g, '-');
}

function ffLen(text) {
  return Array.from(String(text ?? '')).length;
}

function ffHead(o) {
  const id = ffId(o.prefix, o.path);
  const required = !!o.required;
  const tag = o.lang === 'en'
    ? '<span class="field-tag field-tag-en">EN</span>'
    : (o.lang === 'ar' ? '<span class="field-tag field-tag-ar">ع</span>' : '');
  const star = required
    ? '<span class="field-required" aria-hidden="true">*</span><span class="sr-only">(حقل مطلوب)</span>'
    : (o.optional ? '<span class="field-optional">اختياري</span>' : '');
  return `<label class="field-label" for="${id}">${escapeHtml(o.label || '')} ${star} ${tag}</label>`;
}

function ffFoot(o) {
  const id = ffId(o.prefix, o.path);
  const err = o.error
    ? `<div class="field-error" id="${id}-err" role="alert"><i data-lucide="alert-circle" class="w-3.5 h-3.5 flex-shrink-0 mt-0.5"></i><span>${escapeHtml(o.error)}</span></div>`
    : '';
  const help = o.help
    ? `<div class="field-help" id="${id}-help"><i data-lucide="info" class="w-3.5 h-3.5 flex-shrink-0 mt-0.5"></i><span>${escapeHtml(o.help)}</span></div>`
    : '';
  return `${err}${help}`;
}

function ffDescribedBy(o) {
  const id = ffId(o.prefix, o.path);
  return [o.help ? id + '-help' : '', o.error ? id + '-err' : ''].filter(Boolean).join(' ');
}

function ffInput(o) {
  const id = ffId(o.prefix, o.path);
  const type = o.type || 'text';
  const err = o.error ? ' aria-invalid="true"' : '';
  const ariaDesc = ffDescribedBy(o);
  const descAttr = ariaDesc ? ` aria-describedby="${ariaDesc}"` : '';
  const reqAttr = o.required ? ' required' : '';
  const val = o.value === null || o.value === undefined ? '' : o.value;
  const wrapClass = o.wrapClass || '';

  /* checkbox — switch style */
  if (type === 'checkbox') {
    return `<div class="${wrapClass || 'mb-4'}">
      <label class="ui-switch" for="${id}">
        <input type="checkbox" id="${id}" data-ff-path="${escapeAttr(o.path)}" ${val ? 'checked' : ''}${err}${descAttr}>
        <span class="ui-switch-track" aria-hidden="true"></span>
      </label>
    </div>`;
  }

  let control = '';
  const inputClass = `field-input${type === 'textarea' ? (o.rows && o.rows >= 8 ? ' field-input-lg' : '') : ''}`;
  if (type === 'textarea') {
    control = `<textarea id="${id}" data-ff-path="${escapeAttr(o.path)}" rows="${o.rows || 3}" class="${inputClass}"${o.lang === 'en' ? ' dir="ltr"' : ''} placeholder="${escapeAttr(o.placeholder || '')}"${o.maxLength ? ` maxlength="${o.maxLength}"` : ''}${err}${descAttr}${reqAttr}>${escapeHtml(val)}</textarea>`;
  } else if (type === 'select') {
    const options = o.options || [];
    control = `<select id="${id}" data-ff-path="${escapeAttr(o.path)}" class="field-input"${err}${descAttr}${reqAttr}>
      ${o.placeholder ? `<option value="" ${val === '' || val === null || val === undefined ? 'selected' : ''}>${escapeHtml(o.placeholder)}</option>` : ''}
      ${options.map(op => `<option value="${escapeAttr(op.value)}" ${String(val) === String(op.value) ? 'selected' : ''}>${escapeHtml(op.label)}</option>`).join('')}
    </select>`;
  } else if (type === 'icon' || type === 'imagePath') {
    const preview = type === 'icon'
      ? `<span class="w-11 h-11 rounded-lg border border-gray-200 bg-gray-50 text-ink-secondary flex items-center justify-center flex-shrink-0" aria-hidden="true"><i data-lucide="${escapeAttr(val || 'circle-help')}" class="w-5 h-5"></i></span>`
      : '';
    control = `<div class="flex items-center gap-2">
      ${preview}
      <input type="text" id="${id}" data-ff-path="${escapeAttr(o.path)}" value="${escapeAttr(val)}" dir="ltr" class="field-input"${o.lang === 'en' ? ' dir="ltr"' : ''} placeholder="${escapeAttr(o.placeholder || '')}" style="font-family:ui-monospace,monospace;text-align:left"${err}${descAttr}${reqAttr}>
    </div>`;
  } else {
    const htmlType = type === 'email' ? 'email' : (type === 'url' ? 'url' : (type === 'number' ? 'number' : (type === 'date' ? 'date' : 'text')));
    const ltr = type === 'number' || type === 'date' || type === 'email' || type === 'url' || o.lang === 'en' || o.dir === 'ltr';
    const minAttr = o.min !== undefined ? ` min="${o.min}"` : '';
    const maxAttr = o.max !== undefined ? ` max="${o.max}"` : '';
    const stepAttr = o.step !== undefined ? ` step="${o.step}"` : '';
    const mlAttr = o.maxLength ? ` maxlength="${o.maxLength}"` : '';
    control = `<input type="${htmlType}" id="${id}" data-ff-path="${escapeAttr(o.path)}" value="${escapeAttr(val)}" class="${inputClass}"${ltr ? ' dir="ltr"' : ''} placeholder="${escapeAttr(o.placeholder || '')}"${minAttr}${maxAttr}${stepAttr}${mlAttr}${err}${descAttr}${reqAttr} autocomplete="off">`;
  }

  const counter = o.maxLength
    ? `<div class="flex justify-end mt-1"><span class="field-count ${ffLen(val) > o.maxLength ? 'is-over' : ''}" data-ff-count="${escapeAttr(o.path)}" data-ff-max="${o.maxLength}">${ffLen(val)} / ${o.maxLength}</span></div>`
    : '';
  if (type === 'icon') {
    const picker = o.value ? '' : '';
    return `<div class="${wrapClass || 'mb-4'}">${ffHead(o)}${control}${picker}${counter}${ffFoot(o)}</div>`;
  }
  return `<div class="${wrapClass || 'mb-4'}">${ffHead(o)}${control}${counter}${ffFoot(o)}</div>`;
}

/* Photo picker row reuseable for create pages (imagePath + buttons) */
function ffImagePickerField(o) {
  const id = ffId(o.prefix, o.path);
  const err = o.error ? ' aria-invalid="true"' : '';
  const descAttr = o.error ? ` aria-describedby="${id}-err"` : '';
  return `<div class="${o.wrapClass || 'mb-4'}">
    ${ffHead(o)}
    <div class="rounded-xl border ${o.error ? 'border-error' : 'border-gray-200'} bg-gray-50/60 p-3">
      <div class="flex items-start gap-3">
        <div class="w-24 h-24 rounded-lg border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden flex-shrink-0" data-ff-preview="${escapeAttr(o.path)}">
          ${o.value ? imgTag(o.value, '', 'w-full h-full object-cover') : `<div class="text-center text-ink-tertiary"><i data-lucide="image" class="w-6 h-6 mx-auto mb-1"></i><span class="text-[10px]">لا توجد صورة</span></div>`}
        </div>
        <div class="flex-1 min-w-0 space-y-2">
          <label class="sr-only" for="${id}">${escapeHtml(o.label || 'مسار الصورة')}</label>
          <input type="text" id="${id}" data-ff-path="${escapeAttr(o.path)}" value="${escapeAttr(o.value || '')}" dir="ltr" class="field-input" placeholder="${escapeAttr(o.placeholder || 'assets/img/...')}"${err}${descAttr} style="text-align:left">
          <div class="flex items-center gap-2 flex-wrap">
            <button type="button" onclick="${o.pickAction}" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-ink-secondary hover:border-primary hover:text-primary flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i> ${o.value ? 'تغيير الصورة' : 'اختيار صورة'}</button>
            ${o.removeAction ? `<button type="button" data-ff-remove-image="${escapeAttr(o.path)}" onclick="${o.removeAction}" class="touch-target h-11 md:h-9 px-3 rounded-lg border border-gray-300 bg-white text-xs font-medium text-error hover:bg-error-50 flex items-center gap-1.5 ${o.value ? '' : 'hidden'}"><i data-lucide="x" class="w-3.5 h-3.5"></i> إزالة</button>` : ''}
          </div>
        </div>
      </div>
    </div>
    ${ffFoot(o)}
  </div>`;
}

/* Binds input/change on a container to a data object with data-ff-path */
function ffBind(container, getData, onChange) {
  if (!container) return;
  for (const evt of ['input', 'change']) {
    container.addEventListener(evt, e => {
      const el = e.target.closest('[data-ff-path]');
      if (!el || !container.contains(el)) return;
      const path = el.dataset.ffPath;
      let val;
      if (el.type === 'checkbox') val = el.checked;
      else if (el.type === 'radio') { if (!el.checked) return; val = el.value; }
      else if (el.type === 'number') val = el.value === '' ? '' : Number(el.value);
      else val = el.value;
      setByPath(getData(), path, val);

      /* live counter */
      const counter = container.querySelector(`[data-ff-count="${CSS.escape(path)}"]`);
      if (counter) {
        const max = Number(counter.dataset.ffMax);
        const len = ffLen(el.value);
        counter.textContent = `${len} / ${max}`;
        counter.classList.toggle('is-over', len > max);
      }
      /* clear inline error on edit */
      if (el.getAttribute('aria-invalid') === 'true') {
        el.removeAttribute('aria-invalid');
        const errId = el.id + '-err';
        const errEl = document.getElementById(errId);
        if (errEl) errEl.remove();
      }
      if (typeof onChange === 'function') onChange(path, val, el);
    });
  }
}

function ffScrollToFirstError(container, errors) {
  if (!container || !errors) return;
  const firstKey = Object.keys(errors)[0];
  if (!firstKey) return;
  const el = container.querySelector(`[data-ff-path="${CSS.escape(firstKey)}"]`) || container.querySelector('[aria-invalid="true"]');
  if (el) {
    try { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (_) {}
    try { el.focus({ preventScroll: true }); } catch (_) {}
  }
}

function ffErrorSummary(errors) {
  const list = Object.values(errors || {});
  if (!list.length) return '';
  return `<div class="form-error-summary" role="alert" tabindex="-1" data-ff-summary>
    <div class="flex items-start gap-2">
      <i data-lucide="alert-triangle" class="w-4 h-4 flex-shrink-0 mt-0.5"></i>
      <div>
        <strong class="font-bold block">تعذّر الحفظ — راجع الحقول التالية (${formatNumber(list.length)}):</strong>
        <ul>${list.map(m => `<li>${escapeHtml(m)}</li>`).join('')}</ul>
      </div>
    </div>
  </div>`;
}
