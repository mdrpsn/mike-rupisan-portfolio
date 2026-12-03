import { clinicConfig, formatPriceRange } from './clinicConfig.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Deterministic client-side AI Receptionist engine.
 * Strict priority order:
 *   1. Medical safety escalation guardrail (hard stop on urgent symptom keywords)
 *   2. Live slot booking & calendar locking
 *   3. Exact config-backed treatment pricing lookup (never invents numbers)
 *   4. Branch / hours / location lookup
 *   5. Safe out-of-scope fallback
 */
export function evaluateReceptionistMessage(rawInput, store) {
  const input = rawInput.trim();
  const lower = input.toLowerCase();
  const state = store.getState();

  // -------------------------------------------------------------------------
  // PRIORITY 1: Hard Medical Safety Escalation Guardrail
  // -------------------------------------------------------------------------
  const matchedSafetyTerms = clinicConfig.safetyGuardrail.keywords.filter((kw) =>
    lower.includes(kw.toLowerCase())
  );

  if (matchedSafetyTerms.length > 0) {
    const escalationPayload = {
      event: 'clinic.triage.medical_safety_escalation',
      clinic_id: clinicConfig.clinicId,
      automation_halted: true,
      calendar_booking_blocked: true,
      severity: 'urgent_human_triage',
      matched_guardrail_terms: matchedSafetyTerms,
      recommended_hotline: clinicConfig.emergencyHotline,
      timestamp: new Date().toISOString(),
    };

    return {
      type: 'safety_escalation',
      matchedTerms: matchedSafetyTerms,
      text:
        `Urgent symptom alert detected (${matchedSafetyTerms.join(', ')}). ` +
        `I have paused automated booking because this AI receptionist cannot diagnose or triage medical emergencies. ` +
        `Please call our Urgent Clinical Triage Desk immediately at ${clinicConfig.emergencyHotline} or proceed to the nearest Emergency Room.`,
      webhookPayload: escalationPayload,
    };
  }

  // -------------------------------------------------------------------------
  // PRIORITY 2: Deterministic Slot Booking & Live Locking
  // -------------------------------------------------------------------------
  const wantsToBook =
    /\b(book|reserve|schedule|lock|confirm|appointment|slot)\b/.test(lower) ||
    /saturday.*2:?00|2:?00\s*pm|11:?30|2:?30|4:?30|10:?00/.test(lower);

  if (wantsToBook) {
    const slots = state.slots;

    // Match explicit slot mentions deterministically
    let targetSlot = null;
    if (lower.includes('saturday') && (lower.includes('2:00') || lower.includes('2pm') || lower.includes('2 pm'))) {
      targetSlot = slots.find((s) => s.id === 'sat-1400');
    } else if (lower.includes('saturday') && lower.includes('10')) {
      targetSlot = slots.find((s) => s.id === 'sat-1000');
    } else if (lower.includes('11:30') || lower.includes('1130')) {
      targetSlot = slots.find((s) => s.id === 'today-1130');
    } else if (lower.includes('2:30') || lower.includes('230')) {
      targetSlot = slots.find((s) => s.id === 'today-1430');
    } else if (lower.includes('4:30') || lower.includes('430')) {
      targetSlot = slots.find((s) => s.id === 'today-1630');
    } else if (lower.includes('saturday')) {
      targetSlot =
        slots.find((s) => s.id === 'sat-1400' && s.status === 'available') ||
        slots.find((s) => s.dayGroup === 'Saturday' && s.status === 'available') ||
        slots.find((s) => s.id === 'sat-1400');
    } else if (lower.includes('today')) {
      targetSlot = slots.find((s) => s.dayGroup === 'Today' && s.status === 'available');
    }

    // Match any treatment mentioned in the booking prompt
    const matchedTreatment = clinicConfig.treatments.find((t) =>
      t.keywords.some((kw) => lower.includes(kw.toLowerCase())) || lower.includes(t.name.toLowerCase())
    );

    if (!targetSlot) {
      const openSlots = slots.filter((s) => s.status === 'available');
      if (openSlots.length === 0) {
        return {
          type: 'info',
          text: `All demo slots are currently locked. Click "Reset Demo Slots" on the Hero Availability Card to test another live booking.`,
        };
      }
      const list = openSlots.map((s) => `• ${s.dayLabel} ${s.timeLabel} (${s.specialist})`).join('\n');
      return {
        type: 'info',
        text: `Here are our current open slots:\n${list}\n\nTell me which time you'd like (for example, "Book Saturday 2:00 PM") and I'll lock it live.`,
      };
    }

    if (targetSlot.status === 'booked') {
      const remaining = slots.filter((s) => s.status === 'available');
      const altText = remaining.length
        ? `Available alternatives right now: ${remaining.map((s) => `${s.dayLabel} ${s.timeLabel}`).join(', ')}.`
        : `All demo slots are currently locked — click "Reset Demo Slots" on the Hero card to test again.`;
      return {
        type: 'info',
        text: `${targetSlot.dayLabel} at ${targetSlot.timeLabel} is already locked (Ref: ${targetSlot.bookingRef}). ${altText}`,
      };
    }

    const result = store.lockSlot(targetSlot.id, {
      treatmentId: matchedTreatment ? matchedTreatment.id : state.selectedTreatmentId,
      patientName: 'Live Demo Visitor',
      source: 'ai_receptionist_widget',
    });

    if (result.ok) {
      const priceText = formatPriceRange(result.treatment, state.currency);
      return {
        type: 'booking_confirmed',
        slotId: result.slot.id,
        text:
          `Confirmed & locked live on the Hero availability card.\n\n` +
          `• Reference: ${result.bookingRef}\n` +
          `• Slot: ${result.slot.dayLabel}, ${result.slot.timeLabel}\n` +
          `• Branch: ${result.branch.name}\n` +
          `• Clinician: ${result.slot.specialist}\n` +
          `• Treatment: ${result.treatment.name} (${priceText})`,
        webhookPayload: result.payload,
      };
    }
  }

  // -------------------------------------------------------------------------
  // PRIORITY 3: Exact Config-Backed Treatment Pricing Lookup
  // -------------------------------------------------------------------------
  const matchedTreatment = clinicConfig.treatments.find(
    (t) =>
      lower.includes(t.name.toLowerCase()) ||
      t.keywords.some((kw) => lower.includes(kw.toLowerCase()))
  );

  if (matchedTreatment) {
    const activePrice = formatPriceRange(matchedTreatment, state.currency);
    const altCode = state.currency === 'PHP' ? 'USD' : 'PHP';
    const altPrice = formatPriceRange(matchedTreatment, altCode);

    return {
      type: 'pricing',
      treatmentId: matchedTreatment.id,
      text:
        `${matchedTreatment.name} (${matchedTreatment.duration})\n` +
        `• Approved clinic rate: ${activePrice} (${altPrice})\n` +
        `• Includes: ${matchedTreatment.includes}\n\n` +
        `Quoted directly from clinicConfig.js. Would you like me to lock Saturday 2:00 PM or another open slot today?`,
    };
  }

  if (/\b(price|pricing|cost|rate|how much|fee|menu)\b/.test(lower)) {
    const menuLines = clinicConfig.treatments
      .map((t) => `• ${t.name}: ${formatPriceRange(t, state.currency)}`)
      .join('\n');
    return {
      type: 'pricing',
      text:
        `Here are our approved ${state.currency} treatment ranges from clinicConfig.js:\n\n${menuLines}\n\n` +
        `Ask about any procedure by name or click "Book Saturday 2:00 PM" to lock an appointment.`,
    };
  }

  // -------------------------------------------------------------------------
  // PRIORITY 4: Branches, Hours & Location Info
  // -------------------------------------------------------------------------
  if (/\b(branch|location|address|where|hours|open|parking|phone|contact)\b/.test(lower)) {
    const branchesText = clinicConfig.branches
      .map((b) => `• ${b.name}\n  ${b.address}\n  Hours: ${b.hours} · Tel: ${b.phone}`)
      .join('\n\n');
    return {
      type: 'info',
      text: `We operate two clinics in Davao City:\n\n${branchesText}`,
    };
  }

  // -------------------------------------------------------------------------
  // PRIORITY 5: Strict Anti-Hallucination Fallback
  // -------------------------------------------------------------------------
  return {
    type: 'fallback',
    text:
      `I only quote approved treatments and live slots defined in clinicConfig.js—I never estimate unlisted procedures.\n\n` +
      `Try asking for "Pico Laser price", "Teeth Whitening cost", "Book Saturday 2:00 PM", or test the safety guardrail with "severe pain" or "bleeding".`,
  };
}

export function initAIReceptionistWidget(store) {
  const launcherBtn = document.getElementById('ai-widget-launcher');
  const panel = document.getElementById('ai-widget-panel');
  const closeBtn = document.getElementById('ai-widget-close');
  const messagesEl = document.getElementById('ai-chat-messages');
  const form = document.getElementById('ai-chat-form');
  const inputEl = document.getElementById('ai-chat-input');
  const safetyBanner = document.getElementById('ai-safety-banner');
  const safetyBannerTerms = document.getElementById('ai-safety-terms');
  const safetyHotlineEl = document.getElementById('ai-safety-hotline');
  const safetyInstructionsEl = document.getElementById('ai-safety-instructions');
  const dismissSafetyBtn = document.getElementById('ai-safety-dismiss');
  const quickTestBtns = document.querySelectorAll('.ai-quick-test-btn');

  if (!launcherBtn || !panel || !messagesEl) return null;

  if (safetyHotlineEl) safetyHotlineEl.textContent = clinicConfig.emergencyHotline;
  if (safetyInstructionsEl) safetyInstructionsEl.textContent = clinicConfig.emergencyInstructions;

  let isOpen = false;

  function setOpen(nextOpen) {
    isOpen = nextOpen;
    panel.classList.toggle('hidden', !isOpen);
    panel.classList.toggle('flex', isOpen);
    launcherBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      setTimeout(() => inputEl?.focus(), 60);
    }
  }

  function showSafetyBanner(terms) {
    if (!safetyBanner) return;
    safetyBanner.classList.remove('hidden');
    if (safetyBannerTerms) {
      safetyBannerTerms.textContent = `Triggered by: ${terms.join(', ')}`;
    }
  }

  function hideSafetyBanner() {
    safetyBanner?.classList.add('hidden');
  }

  function appendMessage(role, text, { webhookPayload = null, isSafety = false } = {}) {
    const wrapper = document.createElement('div');
    wrapper.className = `animate-reveal flex flex-col ${role === 'user' ? 'items-end' : 'items-start'}`;

    const bubbleStyle =
      role === 'user'
        ? 'bg-slate-900 text-white rounded-2xl rounded-br-sm'
        : isSafety
          ? 'bg-red-50 border border-red-300 text-red-950 rounded-2xl rounded-bl-sm'
          : 'bg-slate-100 text-slate-800 rounded-2xl rounded-bl-sm';

    const webhookHtml = webhookPayload
      ? `
        <details class="mt-2.5 w-full overflow-hidden rounded-xl border border-slate-200 bg-white text-left">
          <summary class="flex items-center justify-between gap-2 px-3 py-2 font-mono text-[11px] font-semibold text-teal-800 hover:bg-slate-50">
            <span>View Webhook JSON Payload</span>
            <span class="text-slate-400">JSON</span>
          </summary>
          <pre class="max-h-52 overflow-auto border-t border-slate-200 bg-slate-900 p-3 font-mono text-[10.5px] leading-relaxed text-teal-200">${escapeHtml(
            JSON.stringify(webhookPayload, null, 2)
          )}</pre>
        </details>`
      : '';

    wrapper.innerHTML = `
      <div class="max-w-[92%] px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line sm:text-[13px] ${bubbleStyle}">
        ${escapeHtml(text)}
      </div>
      ${webhookHtml}
    `;

    messagesEl.appendChild(wrapper);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function sendUserQuery(query) {
    const clean = query.trim();
    if (!clean) return;
    if (!isOpen) setOpen(true);

    appendMessage('user', clean);
    const reply = evaluateReceptionistMessage(clean, store);

    if (reply.type === 'safety_escalation') {
      showSafetyBanner(reply.matchedTerms);
      appendMessage('assistant', reply.text, {
        webhookPayload: reply.webhookPayload,
        isSafety: true,
      });
    } else {
      appendMessage('assistant', reply.text, {
        webhookPayload: reply.webhookPayload || null,
      });
    }
  }

  // Seed concise welcome message
  appendMessage(
    'assistant',
    `Hello — I'm Lumina's 24/7 AI Receptionist. Every price I quote comes straight from clinicConfig.js, and bookings lock slots live on this page.\n\nUse the quick-test buttons below or type a question.`
  );

  launcherBtn.addEventListener('click', () => setOpen(!isOpen));
  closeBtn?.addEventListener('click', () => setOpen(false));
  dismissSafetyBtn?.addEventListener('click', hideSafetyBanner);

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = inputEl?.value || '';
    if (!val.trim()) return;
    inputEl.value = '';
    sendUserQuery(val);
  });

  quickTestBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const prompt = btn.dataset.prompt;
      if (prompt) sendUserQuery(prompt);
    });
  });

  return {
    openWithQuery(query) {
      setOpen(true);
      sendUserQuery(query);
    },
    open() {
      setOpen(true);
    },
    appendDirectBookingConfirmation(result) {
      if (!result?.ok) return;
      appendMessage(
        'assistant',
        `Slot locked directly from the Hero Availability Card:\n• Ref: ${result.bookingRef}\n• ${result.slot.dayLabel}, ${result.slot.timeLabel} — ${result.treatment.name}`,
        { webhookPayload: result.payload }
      );
    },
  };
}
