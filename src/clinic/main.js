import '../styles/main.css';
import { clinicConfig, formatPriceRange } from './clinicConfig.js';
import { createClinicStore } from './store.js';
import { initAIReceptionistWidget } from './aiReceptionist.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function initClinicPage() {
  const store = createClinicStore();
  const aiWidget = initAIReceptionistWidget(store);

  // Static config-driven branding elements
  document.title = `${clinicConfig.name} — Live Booking & AI Receptionist Demo`;
  const brandEls = document.querySelectorAll('[data-clinic-name]');
  brandEls.forEach((el) => {
    el.textContent = clinicConfig.name;
  });
  const headlineEl = document.getElementById('clinic-hero-headline');
  const subheadEl = document.getElementById('clinic-hero-subhead');
  const badgesEl = document.getElementById('clinic-trust-badges');
  if (headlineEl) headlineEl.textContent = clinicConfig.heroHeadline;
  if (subheadEl) subheadEl.textContent = clinicConfig.heroSubhead;
  if (badgesEl) {
    badgesEl.innerHTML = clinicConfig.trustBadges
      .map(
        (b) => `
        <li class="flex items-center gap-2 text-xs font-medium text-slate-700">
          <svg class="h-4 w-4 shrink-0 text-teal-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd"/>
          </svg>
          <span>${escapeHtml(b)}</span>
        </li>`
      )
      .join('');
  }

  // Render branch filter options
  const branchSelect = document.getElementById('hero-branch-filter');
  if (branchSelect) {
    branchSelect.innerHTML =
      `<option value="all">All Davao Branches</option>` +
      clinicConfig.branches
        .map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(b.shortName)}</option>`)
        .join('');
    branchSelect.addEventListener('change', (e) => {
      store.setBranchFilter(e.target.value);
    });
  }

  // Populate inline booking treatment select
  const inlineTreatmentSelect = document.getElementById('inline-booking-treatment');
  if (inlineTreatmentSelect) {
    inlineTreatmentSelect.innerHTML = clinicConfig.treatments
      .map((t) => `<option value="${escapeHtml(t.id)}">${escapeHtml(t.name)}</option>`)
      .join('');
    inlineTreatmentSelect.addEventListener('change', (e) => {
      store.setSelectedTreatment(e.target.value);
    });
  }

  // Render Branches section from clinicConfig.js
  const branchesGrid = document.getElementById('clinic-branches-grid');
  if (branchesGrid) {
    branchesGrid.innerHTML = clinicConfig.branches
      .map(
        (b) => `
        <article class="surface-card rounded-2xl p-6">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="font-mono text-[11px] font-semibold tracking-wider text-teal-700 uppercase">Clinic Suite</p>
              <h3 class="mt-1 text-lg font-bold text-slate-900">${escapeHtml(b.name)}</h3>
            </div>
            <span class="rounded-lg bg-teal-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-teal-800">Open</span>
          </div>
          <dl class="mt-4 space-y-2 text-sm text-slate-600">
            <div>
              <dt class="sr-only">Address</dt>
              <dd class="font-medium text-slate-800">${escapeHtml(b.address)}</dd>
            </div>
            <div class="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600">
              <span>${escapeHtml(b.hours)}</span>
              <span class="font-mono text-slate-800">${escapeHtml(b.phone)}</span>
            </div>
            <div class="text-xs text-teal-800">${escapeHtml(b.parking)}</div>
          </dl>
        </article>`
      )
      .join('');
  }

  // Render Category Filter Tabs
  const categories = ['All', ...new Set(clinicConfig.treatments.map((t) => t.category))];
  const categoryBar = document.getElementById('treatment-category-tabs');

  function renderCategoryTabs(activeCategory) {
    if (!categoryBar) return;
    categoryBar.innerHTML = categories
      .map((cat) => {
        const active = cat === activeCategory;
        return `
          <button
            type="button"
            data-category="${escapeHtml(cat)}"
            aria-pressed="${active}"
            class="treatment-cat-btn rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
              active
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
            }"
          >
            ${escapeHtml(cat)}
          </button>`;
      })
      .join('');

    categoryBar.querySelectorAll('.treatment-cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => store.setCategory(btn.dataset.category));
    });
  }

  // Currency toggles (both header + treatment menu stay synced)
  function syncCurrencyButtons(currency) {
    document.querySelectorAll('.currency-toggle-btn').forEach((btn) => {
      const isActive = btn.dataset.currency === currency;
      btn.setAttribute('aria-pressed', String(isActive));
      if (isActive) {
        btn.classList.add('bg-teal-700', 'text-white', 'shadow-xs');
        btn.classList.remove('text-slate-600', 'hover:text-slate-900');
      } else {
        btn.classList.remove('bg-teal-700', 'text-white', 'shadow-xs');
        btn.classList.add('text-slate-600', 'hover:text-slate-900');
      }
    });
  }

  document.querySelectorAll('.currency-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      store.setCurrency(btn.dataset.currency);
    });
  });

  // Render Treatment Menu Grid
  const treatmentGrid = document.getElementById('treatment-menu-grid');
  function renderTreatments(state) {
    if (!treatmentGrid) return;
    const filtered =
      state.category === 'All'
        ? clinicConfig.treatments
        : clinicConfig.treatments.filter((t) => t.category === state.category);

    treatmentGrid.innerHTML = filtered
      .map((t) => {
        const primaryPrice = formatPriceRange(t, state.currency);
        const altCurrency = state.currency === 'PHP' ? 'USD' : 'PHP';
        const altPrice = formatPriceRange(t, altCurrency);

        return `
          <article class="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-5 sm:p-6">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="font-mono text-[11px] font-semibold text-teal-700 uppercase">${escapeHtml(t.category)}</span>
                <span class="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] text-slate-600">${escapeHtml(t.duration)}</span>
              </div>
              <h3 class="mt-2.5 text-lg font-bold tracking-tight text-slate-900">${escapeHtml(t.name)}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">${escapeHtml(t.description)}</p>
              <p class="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
                <span class="font-semibold text-slate-800">Includes:</span> ${escapeHtml(t.includes)}
              </p>
            </div>

            <div class="mt-5 border-t border-slate-100 pt-4">
              <div class="flex items-baseline justify-between gap-2">
                <div>
                  <div class="font-display text-xl font-extrabold tracking-tight text-slate-900">${escapeHtml(primaryPrice)}</div>
                  <div class="font-mono text-[11px] text-slate-500">Approx. ${escapeHtml(altPrice)}</div>
                </div>
                <button
                  type="button"
                  data-ask-treatment="${escapeHtml(t.id)}"
                  class="ask-treatment-btn rounded-lg border border-teal-700/30 bg-teal-50 px-3.5 py-2 text-xs font-semibold text-teal-900 transition hover:bg-teal-700 hover:text-white"
                >
                  Ask / Book
                </button>
              </div>
            </div>
          </article>`;
      })
      .join('');

    treatmentGrid.querySelectorAll('.ask-treatment-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const treatment = clinicConfig.treatments.find((t) => t.id === btn.dataset.askTreatment);
        if (!treatment) return;
        store.setSelectedTreatment(treatment.id);
        aiWidget?.openWithQuery(`What is the price for ${treatment.name}?`);
      });
    });
  }

  // Render Live Hero Availability Card
  const slotsContainer = document.getElementById('hero-slots-list');
  const openCountBadge = document.getElementById('hero-open-count');
  const inlineBookingPanel = document.getElementById('hero-inline-booking');
  const inlineSlotSummary = document.getElementById('inline-booking-slot-label');
  const inlinePatientInput = document.getElementById('inline-booking-name');
  const inlineConfirmForm = document.getElementById('inline-booking-form');
  const inlineCancelBtn = document.getElementById('inline-booking-cancel');
  const resetSlotsBtn = document.getElementById('reset-demo-slots');
  const heroWebhookCard = document.getElementById('hero-last-webhook');
  const heroWebhookJson = document.getElementById('hero-last-webhook-json');

  function renderSlots(state) {
    if (!slotsContainer) return;

    const visibleSlots =
      state.branchFilter === 'all'
        ? state.slots
        : state.slots.filter((s) => s.branchId === state.branchFilter);

    const openCount = visibleSlots.filter((s) => s.status === 'available').length;
    if (openCountBadge) {
      openCountBadge.textContent = `${openCount} Open`;
    }

    const anyBooked = state.slots.some((s) => s.status === 'booked');
    resetSlotsBtn?.classList.toggle('hidden', !anyBooked);

    slotsContainer.innerHTML = visibleSlots
      .map((slot) => {
        const branch = clinicConfig.branches.find((b) => b.id === slot.branchId);
        const isBooked = slot.status === 'booked';
        const isSelected = state.selectedSlotId === slot.id;
        const pulseClass = slot.justBooked ? 'slot-just-booked' : '';

        if (isBooked) {
          return `
            <div
              data-slot-id="${escapeHtml(slot.id)}"
              data-slot-status="booked"
              class="flex items-center justify-between gap-3 rounded-xl border border-teal-600/40 bg-teal-50/90 px-3.5 py-3 ${pulseClass}"
            >
              <div class="min-w-0">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="font-mono text-xs font-bold text-teal-900">${escapeHtml(slot.dayLabel)} · ${escapeHtml(slot.timeLabel)}</span>
                  <span class="rounded bg-teal-700 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white uppercase">
                    Booked ✓
                  </span>
                </div>
                <div class="mt-0.5 truncate text-xs text-teal-900/80">
                  ${escapeHtml(slot.bookedTreatment || slot.specialist)} · Ref ${escapeHtml(slot.bookingRef)}
                </div>
              </div>
              <span class="shrink-0 font-mono text-[11px] font-semibold text-teal-800">Locked</span>
            </div>`;
        }

        return `
          <button
            type="button"
            data-slot-id="${escapeHtml(slot.id)}"
            data-slot-status="available"
            class="hero-slot-btn flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left transition ${
              isSelected
                ? 'border-teal-700 bg-teal-50/70 ring-1 ring-teal-700'
                : 'border-slate-200 bg-white hover:border-teal-600/50 hover:bg-slate-50/80'
            }"
          >
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono text-xs font-bold text-slate-900">${escapeHtml(slot.dayLabel)} · ${escapeHtml(slot.timeLabel)}</span>
                ${
                  slot.featuredWeekend
                    ? `<span class="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600">Popular Weekend</span>`
                    : ''
                }
              </div>
              <div class="mt-0.5 truncate text-xs text-slate-500">
                ${escapeHtml(slot.specialist)} · ${escapeHtml(branch?.shortName || '')}
              </div>
            </div>
            <span class="shrink-0 rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white">
              Select
            </span>
          </button>`;
      })
      .join('');

    slotsContainer.querySelectorAll('.hero-slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.selectSlotForBooking(btn.dataset.slotId);
      });
    });

    // Inline pre-filled booking form visibility
    const selectedSlot = state.slots.find((s) => s.id === state.selectedSlotId && s.status === 'available');
    if (inlineBookingPanel) {
      if (selectedSlot) {
        const branch = clinicConfig.branches.find((b) => b.id === selectedSlot.branchId);
        inlineBookingPanel.classList.remove('hidden');
        if (inlineSlotSummary) {
          inlineSlotSummary.textContent = `${selectedSlot.dayLabel} at ${selectedSlot.timeLabel} · ${branch?.shortName || ''}`;
        }
        if (inlineTreatmentSelect) {
          inlineTreatmentSelect.value = state.selectedTreatmentId;
        }
      } else {
        inlineBookingPanel.classList.add('hidden');
      }
    }

    // Show collapsible Hero webhook inspector after a live booking
    if (heroWebhookCard && heroWebhookJson) {
      if (state.lastWebhookPayload) {
        heroWebhookCard.classList.remove('hidden');
        heroWebhookJson.textContent = JSON.stringify(state.lastWebhookPayload, null, 2);
      } else {
        heroWebhookCard.classList.add('hidden');
      }
    }
  }

  // Handle inline pre-filled slot booking submission
  inlineConfirmForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const state = store.getState();
    if (!state.selectedSlotId) return;
    const result = store.lockSlot(state.selectedSlotId, {
      treatmentId: inlineTreatmentSelect?.value || state.selectedTreatmentId,
      patientName: inlinePatientInput?.value || 'Website Patient',
      source: 'hero_slot_card',
    });
    if (result.ok) {
      if (inlinePatientInput) inlinePatientInput.value = '';
      aiWidget?.appendDirectBookingConfirmation(result);
    }
  });

  inlineCancelBtn?.addEventListener('click', () => store.clearSelectedSlot());
  resetSlotsBtn?.addEventListener('click', () => store.resetSlots());

  // Hero "Open AI Receptionist" CTA button
  document.getElementById('hero-open-ai-btn')?.addEventListener('click', () => {
    aiWidget?.open();
  });

  function renderAll(state) {
    syncCurrencyButtons(state.currency);
    renderCategoryTabs(state.category);
    renderTreatments(state);
    renderSlots(state);
  }

  store.subscribe(renderAll);
  renderAll(store.getState());
}

document.addEventListener('DOMContentLoaded', initClinicPage);
