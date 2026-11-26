const STORAGE = {
  language: 'sua-casa-language',
  fullName: 'sua-casa-attendee-name',
  deviceId: 'sua-casa-device-id',
  receipts: 'sua-casa-registrations',
};

const messages = {
  es: {
    language: 'Idioma', title: 'Elegí tu próxima actividad',
    intro: 'Inscribí a una persona, elegí un horario y confirmá su lugar.',
    attendeeTitle: '¿A quién vas a inscribir?',
    attendeeHelp: 'Ingresá el nombre y apellido completos de la persona que participará. Puede ser otra persona.',
    fullName: 'Nombre y apellido completos', placeholder: 'Ej.: María González',
    nameRequired: 'Completá el nombre y apellido de la persona.', nameInvalid: 'Ingresá al menos un nombre y un apellido.',
    filter: 'Filtrar por horario', all: 'Todos', activities: 'Actividades disponibles', bilingual: 'Actividad en PT y ES',
    spots: '{count} lugares', oneSpot: '1 lugar', full: 'Sin cupo', choose: 'Elegir {time}',
    confirmTitle: 'Confirmar inscripción', person: 'Persona', activity: 'Actividad', time: 'Horario', available: 'Disponibles ahora',
    back: 'Volver', confirm: 'Confirmar lugar', registering: 'Reservando…',
    my: 'Inscripciones desde este celular', myHelp: 'Desde acá podés cancelar los lugares reservados en este dispositivo.',
    none: 'Todavía no hiciste inscripciones desde este celular.', cancel: 'Cancelar lugar', canceling: 'Cancelando…',
    cancelQuestion: '¿Querés cancelar este lugar? Quedará disponible para otra persona.', success: '¡Lugar reservado!', canceled: 'La inscripción fue cancelada.',
    updated: 'Los cupos se actualizan automáticamente.', loading: 'Cargando actividades…', retry: 'Reintentar',
    connection: 'No pudimos consultar los cupos. Revisá tu conexión.', generic: 'No pudimos completar la operación. Intentá nuevamente.',
    fullError: 'Ese horario acaba de quedarse sin cupo.', conflict: 'Esta persona ya tiene otra actividad en ese horario.',
    invalid: 'Revisá el nombre y la actividad elegida.', close: 'Cerrar', eyebrow: 'DEALER MEETING 27',
  },
  pt: {
    language: 'Idioma', title: 'Escolha sua próxima atividade',
    intro: 'Inscreva uma pessoa, escolha um horário e confirme a vaga.',
    attendeeTitle: 'Quem você vai inscrever?',
    attendeeHelp: 'Digite o nome e sobrenome completos de quem vai participar. Pode ser outra pessoa.',
    fullName: 'Nome e sobrenome completos', placeholder: 'Ex.: Maria González',
    nameRequired: 'Preencha o nome e sobrenome da pessoa.', nameInvalid: 'Digite pelo menos um nome e um sobrenome.',
    filter: 'Filtrar por horário', all: 'Todos', activities: 'Atividades disponíveis', bilingual: 'Atividade em PT e ES',
    spots: '{count} vagas', oneSpot: '1 vaga', full: 'Sem vagas', choose: 'Escolher {time}',
    confirmTitle: 'Confirmar inscrição', person: 'Pessoa', activity: 'Atividade', time: 'Horário', available: 'Disponíveis agora',
    back: 'Voltar', confirm: 'Confirmar vaga', registering: 'Reservando…',
    my: 'Inscrições feitas neste celular', myHelp: 'Aqui você pode cancelar as vagas reservadas neste dispositivo.',
    none: 'Ainda não há inscrições feitas neste celular.', cancel: 'Cancelar vaga', canceling: 'Cancelando…',
    cancelQuestion: 'Deseja cancelar esta vaga? Ela ficará disponível para outra pessoa.', success: 'Vaga reservada!', canceled: 'A inscrição foi cancelada.',
    updated: 'As vagas são atualizadas automaticamente.', loading: 'Carregando atividades…', retry: 'Tentar novamente',
    connection: 'Não foi possível consultar as vagas. Verifique sua conexão.', generic: 'Não foi possível concluir a operação. Tente novamente.',
    fullError: 'Esse horário acabou de ficar sem vagas.', conflict: 'Esta pessoa já tem outra atividade nesse horário.',
    invalid: 'Revise o nome e a atividade escolhida.', close: 'Fechar', eyebrow: 'DEALER MEETING 27',
  },
  en: {
    language: 'Language', title: 'Choose your next activity',
    intro: 'Register a person, choose a time, and confirm their spot.',
    attendeeTitle: 'Who are you registering?',
    attendeeHelp: 'Enter the participant’s full first and last name. You may register someone else.',
    fullName: 'Full first and last name', placeholder: 'E.g., Maria Gonzalez',
    nameRequired: 'Enter the participant’s first and last name.', nameInvalid: 'Enter at least one first name and one last name.',
    filter: 'Filter by time', all: 'All', activities: 'Available activities', bilingual: 'Activity in PT and ES',
    spots: '{count} spots', oneSpot: '1 spot', full: 'Full', choose: 'Choose {time}',
    confirmTitle: 'Confirm registration', person: 'Participant', activity: 'Activity', time: 'Time', available: 'Available now',
    back: 'Back', confirm: 'Confirm spot', registering: 'Booking…',
    my: 'Registrations from this phone', myHelp: 'You can cancel spots booked on this device here.',
    none: 'No registrations have been made from this phone yet.', cancel: 'Cancel spot', canceling: 'Canceling…',
    cancelQuestion: 'Cancel this spot? It will become available to someone else.', success: 'Spot booked!', canceled: 'The registration was canceled.',
    updated: 'Availability refreshes automatically.', loading: 'Loading activities…', retry: 'Try again',
    connection: 'We could not check availability. Check your connection.', generic: 'We could not complete the request. Please try again.',
    fullError: 'That time has just filled up.', conflict: 'This person already has another activity at that time.',
    invalid: 'Review the participant name and selected activity.', close: 'Close', eyebrow: 'DEALER MEETING 27',
  },
};

const languageNames = { es: 'Español', pt: 'Português', en: 'English' };
const safeParse = (value, fallback) => { try { return JSON.parse(value); } catch { return fallback; } };
const initialLanguage = localStorage.getItem(STORAGE.language);
const state = {
  language: ['es', 'pt', 'en'].includes(initialLanguage) ? initialLanguage : 'es',
  fullName: localStorage.getItem(STORAGE.fullName) || '',
  activities: [], receipts: safeParse(localStorage.getItem(STORAGE.receipts) || '[]', []),
  selectedTime: 'all', selected: null, loading: true, loadError: false,
  nameError: '', operationError: '', toast: '', submitting: false, cancelingId: '',
};
const root = document.getElementById('app');

const t = (key, values = {}) => {
  let text = messages[state.language][key];
  for (const [token, value] of Object.entries(values)) text = text.replace(`{${token}}`, String(value));
  return text;
};
const esc = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
const validName = (value) => value.trim().replace(/\s+/g, ' ').length >= 5 && value.trim().split(/\s+/).length >= 2;
const remaining = (count) => count === 1 ? t('oneSpot') : t('spots', { count });

class ApiError extends Error { constructor(status, body) { super(body.message || 'API error'); this.status = status; this.code = body.code || 'UNKNOWN'; } }
async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { 'Content-Type': 'application/json', ...(options.headers || {}) } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(response.status, body);
  return body;
}
function deviceId() {
  let value = localStorage.getItem(STORAGE.deviceId);
  if (!value) { value = crypto.randomUUID(); localStorage.setItem(STORAGE.deviceId, value); }
  return value;
}
function errorKey(error) {
  if (error instanceof ApiError) {
    if (error.code === 'SLOT_FULL') return 'fullError';
    if (error.code === 'SCHEDULE_CONFLICT') return 'conflict';
    if (['INVALID_REQUEST', 'SLOT_NOT_FOUND'].includes(error.code)) return 'invalid';
  }
  return 'generic';
}

function captureFocus() {
  const active = document.activeElement;
  if (!active?.id) return null;
  return { id: active.id, start: active.selectionStart, end: active.selectionEnd };
}
function restoreFocus(focus) {
  if (!focus) return;
  const element = document.getElementById(focus.id);
  if (!element) return;
  element.focus({ preventScroll: true });
  if (typeof element.setSelectionRange === 'function' && focus.start != null) element.setSelectionRange(focus.start, focus.end);
}

function activityCards() {
  const activities = state.selectedTime === 'all' ? state.activities : state.activities
    .map((activity) => ({ ...activity, slots: activity.slots.filter((slot) => slot.startTime === state.selectedTime) }))
    .filter((activity) => activity.slots.length);
  return activities.map((activity) => `
    <article class="activity-card">
      <div class="activity-header"><h3>${esc(activity.name[state.language])}</h3><span class="language-badge">PT · ES</span></div>
      <p class="activity-language">${t('bilingual')}</p>
      <div class="slot-grid">
        ${activity.slots.map((slot) => `
          <button class="slot-button ${slot.isFull ? 'full' : ''}" data-activity="${esc(activity.id)}" data-slot="${esc(slot.id)}" ${slot.isFull ? 'disabled' : ''}
            aria-label="${esc(slot.isFull ? `${slot.startTime}, ${t('full')}` : `${t('choose', { time: slot.startTime })}, ${remaining(slot.remaining)}`)}">
            <span class="slot-time">${slot.startTime}</span>
            <span class="slot-status">${slot.isFull ? t('full') : remaining(slot.remaining)}</span>
            ${slot.isFull ? '' : '<span class="slot-arrow" aria-hidden="true">→</span>'}
          </button>`).join('')}
      </div>
    </article>`).join('');
}

function confirmationSheet() {
  if (!state.selected) return '';
  const { activity, slot } = state.selected;
  return `<div class="sheet-backdrop" id="sheet-backdrop">
    <section class="confirmation-sheet" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div class="sheet-handle"></div>
      <button class="close-button" id="close-sheet" ${state.submitting ? 'disabled' : ''} aria-label="${t('close')}">×</button>
      <span class="eyebrow">${t('eyebrow')}</span><h2 id="confirm-title">${t('confirmTitle')}</h2>
      <dl class="confirmation-details">
        <div><dt>${t('person')}</dt><dd>${esc(state.fullName.trim())}</dd></div>
        <div><dt>${t('activity')}</dt><dd>${esc(activity.name[state.language])}</dd></div>
        <div><dt>${t('time')}</dt><dd>${slot.startTime}</dd></div>
        <div><dt>${t('available')}</dt><dd>${remaining(slot.remaining)}</dd></div>
      </dl>
      ${state.operationError ? `<p class="operation-error" role="alert">${t(state.operationError)}</p>` : ''}
      <div class="sheet-actions">
        <button class="secondary-button" id="back-button" ${state.submitting ? 'disabled' : ''}>${t('back')}</button>
        <button class="primary-button" id="confirm-button" ${state.submitting ? 'disabled' : ''}>${state.submitting ? `<span class="spinner small"></span>${t('registering')}` : t('confirm')}</button>
      </div>
    </section>
  </div>`;
}

function render() {
  const focus = captureFocus();
  document.documentElement.lang = state.language;
  const times = [...new Set(state.activities.flatMap((activity) => activity.slots.map((slot) => slot.startTime)))].sort();
  root.innerHTML = `<div class="app-shell">
    <header class="hero">
      <div class="hero-shade"></div>
      <div class="language-control"><label for="language">${t('language')}</label>
        <select id="language" aria-label="${t('language')}">${Object.entries(languageNames).map(([code, label]) => `<option value="${code}" ${code === state.language ? 'selected' : ''}>${label}</option>`).join('')}</select>
      </div>
    </header>
    <main>
      <section class="intro-section"><span class="eyebrow">${t('eyebrow')}</span><h1>${t('title')}</h1><p>${t('intro')}</p></section>
      <section class="panel attendee-panel" aria-labelledby="attendee-heading">
        <div class="section-heading"><div class="heading-icon" aria-hidden="true">♙</div><div><h2 id="attendee-heading">${t('attendeeTitle')}</h2><p>${t('attendeeHelp')}</p></div></div>
        <label class="field-label" for="full-name">${t('fullName')}</label>
        <input id="full-name" type="text" autocomplete="name" maxlength="120" value="${esc(state.fullName)}" placeholder="${t('placeholder')}" aria-invalid="${Boolean(state.nameError)}" ${state.nameError ? 'aria-describedby="name-error"' : ''}>
        ${state.nameError ? `<p id="name-error" class="field-error" role="alert">${esc(state.nameError)}</p>` : ''}
      </section>
      <section class="filter-section" aria-labelledby="filter-heading">
        <div class="title-row"><div><span class="eyebrow">${t('filter')}</span><h2 id="filter-heading">${t('activities')}</h2></div><span class="clock-icon" aria-hidden="true">◷</span></div>
        <div class="filter-chips" role="group" aria-label="${t('filter')}">
          <button class="chip ${state.selectedTime === 'all' ? 'active' : ''}" data-time="all">${t('all')}</button>
          ${times.map((time) => `<button class="chip ${state.selectedTime === time ? 'active' : ''}" data-time="${time}">${time}</button>`).join('')}
        </div>
      </section>
      ${state.loading ? `<div class="state-card"><span class="spinner"></span>${t('loading')}</div>` : ''}
      ${!state.loading && state.loadError && !state.activities.length ? `<div class="state-card error-state" role="alert"><p>${t('connection')}</p><button class="secondary-button" id="retry">${t('retry')}</button></div>` : ''}
      <section class="activity-list" aria-live="polite">${activityCards()}</section>
      ${state.activities.length ? `<p class="auto-update"><span>●</span>${t('updated')}</p>` : ''}
      <section class="registrations-section" aria-labelledby="registrations-heading">
        <div class="title-row light"><div><span class="eyebrow">${String(state.receipts.length).padStart(2, '0')}</span><h2 id="registrations-heading">${t('my')}</h2></div></div>
        <p class="registrations-help">${t('myHelp')}</p>
        ${state.receipts.length ? `<div class="receipt-list">${state.receipts.map((receipt) => `<article class="receipt-card">
          <div class="receipt-copy"><strong>${esc(receipt.activityName[state.language])}</strong><span>${esc(receipt.startTime)} · ${esc(receipt.fullName)}</span></div>
          <button class="cancel-button" data-cancel="${esc(receipt.id)}" ${state.cancelingId === receipt.id ? 'disabled' : ''}>${state.cancelingId === receipt.id ? t('canceling') : t('cancel')}</button>
        </article>`).join('')}</div>` : `<p class="empty-message">${t('none')}</p>`}
      </section>
    </main>
    ${confirmationSheet()}
    ${state.operationError && !state.selected ? `<div class="floating-error" role="alert"><span>${t(state.operationError)}</span><button id="close-error" aria-label="${t('close')}">×</button></div>` : ''}
    ${state.toast ? `<div class="toast" role="status">✓ ${t(state.toast)}</div>` : ''}
  </div>`;
  bindEvents();
  restoreFocus(focus);
}

function bindEvents() {
  document.getElementById('language')?.addEventListener('change', (event) => {
    state.language = event.target.value; localStorage.setItem(STORAGE.language, state.language); render();
  });
  document.getElementById('full-name')?.addEventListener('input', (event) => {
    state.fullName = event.target.value; localStorage.setItem(STORAGE.fullName, state.fullName);
    if (state.nameError && validName(state.fullName)) { state.nameError = ''; document.getElementById('name-error')?.remove(); event.target.setAttribute('aria-invalid', 'false'); }
  });
  document.querySelectorAll('[data-time]').forEach((button) => button.addEventListener('click', () => { state.selectedTime = button.dataset.time; render(); }));
  document.querySelectorAll('[data-slot]').forEach((button) => button.addEventListener('click', () => {
    state.fullName = document.getElementById('full-name')?.value || state.fullName;
    if (!state.fullName.trim() || !validName(state.fullName)) {
      state.nameError = !state.fullName.trim() ? t('nameRequired') : t('nameInvalid'); render();
      const input = document.getElementById('full-name'); input?.focus(); input?.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
    }
    const activity = state.activities.find((item) => item.id === button.dataset.activity);
    const slot = activity?.slots.find((item) => item.id === button.dataset.slot);
    if (activity && slot && !slot.isFull) { state.selected = { activity, slot }; state.operationError = ''; render(); }
  }));
  document.getElementById('retry')?.addEventListener('click', () => loadActivities(true));
  document.getElementById('close-error')?.addEventListener('click', () => { state.operationError = ''; render(); });
  document.getElementById('close-sheet')?.addEventListener('click', closeSheet);
  document.getElementById('back-button')?.addEventListener('click', closeSheet);
  document.getElementById('sheet-backdrop')?.addEventListener('click', (event) => { if (event.target.id === 'sheet-backdrop') closeSheet(); });
  document.getElementById('confirm-button')?.addEventListener('click', confirmRegistration);
  document.querySelectorAll('[data-cancel]').forEach((button) => button.addEventListener('click', () => cancelReceipt(button.dataset.cancel)));
}
function closeSheet() { if (!state.submitting) { state.selected = null; state.operationError = ''; render(); } }
function showToast(key) { state.toast = key; render(); setTimeout(() => { if (state.toast === key) { state.toast = ''; render(); } }, 3400); }

async function loadActivities(showSpinner = false) {
  if (showSpinner) { state.loading = true; render(); }
  try {
    const data = await request('/api/activities');
    state.activities = data.activities; state.loadError = false;
  } catch { state.loadError = true; }
  finally { state.loading = false; render(); }
}
async function confirmRegistration() {
  if (!state.selected || state.submitting) return;
  state.submitting = true; state.operationError = ''; render();
  try {
    const data = await request('/api/register', { method: 'POST', body: JSON.stringify({ fullName: state.fullName.trim().replace(/\s+/g, ' '), slotId: state.selected.slot.id, deviceId: deviceId() }) });
    state.receipts.unshift(data.registration); localStorage.setItem(STORAGE.receipts, JSON.stringify(state.receipts));
    state.selected = null; state.submitting = false; await loadActivities(false); showToast('success');
  } catch (error) {
    state.operationError = errorKey(error); state.submitting = false;
    if (['SLOT_FULL', 'SCHEDULE_CONFLICT'].includes(error.code)) await loadActivities(false); else render();
  }
}
async function cancelReceipt(id) {
  if (state.cancelingId || !window.confirm(t('cancelQuestion'))) return;
  const receipt = state.receipts.find((item) => item.id === id); if (!receipt) return;
  state.cancelingId = id; state.operationError = ''; render();
  try {
    await request('/api/cancel', { method: 'POST', body: JSON.stringify({ id, cancelToken: receipt.cancelToken }) });
    state.receipts = state.receipts.filter((item) => item.id !== id); localStorage.setItem(STORAGE.receipts, JSON.stringify(state.receipts));
    state.cancelingId = ''; await loadActivities(false); showToast('canceled');
  } catch (error) { state.cancelingId = ''; state.operationError = errorKey(error); render(); }
}

render();
loadActivities(true);
setInterval(() => loadActivities(false), 8000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') loadActivities(false); });
