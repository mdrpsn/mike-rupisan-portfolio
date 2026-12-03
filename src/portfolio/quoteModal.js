import { siteConfig } from '../config/siteConfig.js';

export function initQuoteModal() {
  const openBtn = document.getElementById('open-quote-modal');
  const modal = document.getElementById('quote-modal');
  const closeBtn = document.getElementById('close-quote-modal');
  const vehicleList = document.getElementById('quote-vehicle-options');
  const tierList = document.getElementById('quote-tier-options');
  const addonList = document.getElementById('quote-addon-options');
  const priceDisplay = document.getElementById('quote-total-price');
  const rangeDisplay = document.getElementById('quote-price-range');
  const durationDisplay = document.getElementById('quote-duration');
  const summaryOutput = document.getElementById('quote-booking-summary');
  const copySummaryBtn = document.getElementById('copy-quote-summary');
  const customerNameInput = document.getElementById('quote-customer-name');
  const preferredDateInput = document.getElementById('quote-preferred-date');
  const webhookPreviewToggle = document.getElementById('toggle-quote-webhook');
  const webhookPreviewBox = document.getElementById('quote-webhook-preview');

  if (!openBtn || !modal) return;

  const { vehicles, tiers, addons } = siteConfig.quoteEngine;

  const state = {
    vehicleId: vehicles[1].id, // Crossover default
    tierId: tiers[1].id,       // Full Interior & Exterior default
    addonIds: new Set(),
    customerName: '',
    preferredDate: 'Saturday · 10:00 AM',
  };

  let lastFocusedEl = null;

  function calculateQuote() {
    const vehicle = vehicles.find((v) => v.id === state.vehicleId) || vehicles[0];
    const tier = tiers.find((t) => t.id === state.tierId) || tiers[0];
    const selectedAddons = addons.filter((a) => state.addonIds.has(a.id));

    const tierScaled = Math.round((tier.basePrice * vehicle.multiplier) / 5) * 5;
    const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
    const exactEstimate = tierScaled + addonsTotal;
    const lowEstimate = Math.max(exactEstimate - 15, 0);
    const highEstimate = exactEstimate + 25;

    const totalHours =
      tier.baseHours +
      vehicle.timeOffsetHrs +
      selectedAddons.reduce((sum, a) => sum + a.hours, 0);

    return {
      vehicle,
      tier,
      selectedAddons,
      tierScaled,
      addonsTotal,
      exactEstimate,
      lowEstimate,
      highEstimate,
      totalHours,
    };
  }

  function formatSummaryText(calc) {
    const addonNames = calc.selectedAddons.length
      ? calc.selectedAddons.map((a) => `${a.label} (+$${a.price})`).join(', ')
      : 'None';
    const clientLine = state.customerName.trim() ? `Client: ${state.customerName.trim()}\n` : '';
    return (
      `AUTO DETAILING INSTANT QUOTE SUMMARY\n` +
      `${clientLine}` +
      `Vehicle Size: ${calc.vehicle.label} (${calc.vehicle.subtitle})\n` +
      `Service Tier: ${calc.tier.label}\n` +
      `Add-Ons: ${addonNames}\n` +
      `Estimated Price: $${calc.exactEstimate} (Final inspection range: $${calc.lowEstimate}–$${calc.highEstimate})\n` +
      `Estimated Shop Time: ~${calc.totalHours.toFixed(1)} hrs\n` +
      `Preferred Drop-off: ${state.preferredDate || 'Flexible'}`
    );
  }

  function renderControls() {
    vehicleList.innerHTML = vehicles
      .map((v) => {
        const active = v.id === state.vehicleId;
        return `
          <button
            type="button"
            data-vehicle-id="${v.id}"
            aria-pressed="${active}"
            class="quote-vehicle-btn rounded-xl border p-3 text-left transition ${
              active
                ? 'border-teal-700 bg-teal-50/70 ring-1 ring-teal-700'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }"
          >
            <div class="text-sm font-semibold text-slate-900">${v.label}</div>
            <div class="mt-0.5 text-xs text-slate-500">${v.subtitle}</div>
          </button>`;
      })
      .join('');

    tierList.innerHTML = tiers
      .map((t) => {
        const active = t.id === state.tierId;
        return `
          <button
            type="button"
            data-tier-id="${t.id}"
            aria-pressed="${active}"
            class="quote-tier-btn w-full rounded-xl border p-3.5 text-left transition ${
              active
                ? 'border-teal-700 bg-teal-50/70 ring-1 ring-teal-700'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="text-sm font-semibold text-slate-900">${t.label}</span>
              <span class="font-mono text-xs font-semibold text-teal-800">from $${t.basePrice}</span>
            </div>
            <p class="mt-1 text-xs leading-relaxed text-slate-600">${t.summary}</p>
          </button>`;
      })
      .join('');

    addonList.innerHTML = addons
      .map((a) => {
        const active = state.addonIds.has(a.id);
        return `
          <button
            type="button"
            data-addon-id="${a.id}"
            aria-pressed="${active}"
            class="quote-addon-btn flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition ${
              active
                ? 'border-teal-700 bg-teal-50 text-teal-900'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
            }"
          >
            <span>${a.label}</span>
            <span class="font-mono font-semibold">+$${a.price}</span>
          </button>`;
      })
      .join('');

    vehicleList.querySelectorAll('.quote-vehicle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.vehicleId = btn.dataset.vehicleId;
        renderAll();
      });
    });

    tierList.querySelectorAll('.quote-tier-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tierId = btn.dataset.tierId;
        renderAll();
      });
    });

    addonList.querySelectorAll('.quote-addon-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.addonId;
        if (state.addonIds.has(id)) {
          state.addonIds.delete(id);
        } else {
          state.addonIds.add(id);
        }
        renderAll();
      });
    });
  }

  function renderOutput() {
    const calc = calculateQuote();
    priceDisplay.textContent = `$${calc.exactEstimate}`;
    rangeDisplay.textContent = `Typical range after paint inspection: $${calc.lowEstimate}–$${calc.highEstimate}`;
    durationDisplay.textContent = `~${calc.totalHours.toFixed(1)} hrs`;
    summaryOutput.textContent = formatSummaryText(calc);

    if (webhookPreviewBox) {
      const payload = {
        event: 'quote.calculated',
        vehicle_size: calc.vehicle.id,
        service_tier: calc.tier.id,
        addons: calc.selectedAddons.map((a) => a.id),
        estimate_usd: calc.exactEstimate,
        duration_hours: Number(calc.totalHours.toFixed(1)),
        preferred_slot: state.preferredDate || 'Flexible',
        customer_name: state.customerName.trim() || 'Anonymous Prospect',
      };
      webhookPreviewBox.textContent = JSON.stringify(payload, null, 2);
    }
  }

  function renderAll() {
    renderControls();
    renderOutput();
  }

  function openModal() {
    lastFocusedEl = document.activeElement;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    renderAll();
    closeBtn?.focus();
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    lastFocusedEl?.focus();
  }

  openBtn.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  customerNameInput?.addEventListener('input', (e) => {
    state.customerName = e.target.value;
    renderOutput();
  });

  preferredDateInput?.addEventListener('change', (e) => {
    state.preferredDate = e.target.value;
    renderOutput();
  });

  webhookPreviewToggle?.addEventListener('click', () => {
    const wrapper = document.getElementById('quote-webhook-wrapper');
    if (!wrapper) return;
    const isHidden = wrapper.classList.toggle('hidden');
    webhookPreviewToggle.setAttribute('aria-expanded', String(!isHidden));
  });

  copySummaryBtn?.addEventListener('click', async () => {
    const calc = calculateQuote();
    const text = formatSummaryText(calc);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted clipboard contexts
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const original = copySummaryBtn.textContent;
    copySummaryBtn.textContent = 'Booking Summary Copied ✓';
    setTimeout(() => {
      copySummaryBtn.textContent = original;
    }, 2000);
  });
}
