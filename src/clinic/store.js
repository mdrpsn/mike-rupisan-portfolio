import { clinicConfig } from './clinicConfig.js';

function cloneInitialSlots() {
  return clinicConfig.initialSlots.map((slot) => ({
    ...slot,
    status: 'available',
    bookedBy: null,
    bookedTreatment: null,
    bookingRef: null,
    justBooked: false,
  }));
}

export function createClinicStore() {
  const state = {
    currency: clinicConfig.defaultCurrency,
    category: 'All',
    branchFilter: 'all',
    slots: cloneInitialSlots(),
    selectedSlotId: null,
    selectedTreatmentId: clinicConfig.treatments[0].id,
    lastWebhookPayload: null,
  };

  const listeners = new Set();

  function notify() {
    listeners.forEach((fn) => fn(state));
  }

  return {
    getState() {
      return state;
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },

    setCurrency(code) {
      if (!clinicConfig.currencies[code] || state.currency === code) return;
      state.currency = code;
      notify();
    },

    setCategory(category) {
      state.category = category;
      notify();
    },

    setBranchFilter(branchId) {
      state.branchFilter = branchId;
      notify();
    },

    selectSlotForBooking(slotId) {
      const slot = state.slots.find((s) => s.id === slotId);
      if (!slot || slot.status !== 'available') return null;
      state.selectedSlotId = slotId;
      notify();
      return slot;
    },

    clearSelectedSlot() {
      state.selectedSlotId = null;
      notify();
    },

    setSelectedTreatment(treatmentId) {
      state.selectedTreatmentId = treatmentId;
      notify();
    },

    lockSlot(slotId, { treatmentId = null, patientName = 'Website Guest', source = 'ai_receptionist' } = {}) {
      const slot = state.slots.find((s) => s.id === slotId);
      if (!slot) return { ok: false, reason: 'not_found' };
      if (slot.status === 'booked') return { ok: false, reason: 'already_booked', slot };

      const treatment =
        clinicConfig.treatments.find((t) => t.id === (treatmentId || state.selectedTreatmentId)) ||
        clinicConfig.treatments[0];
      const branch = clinicConfig.branches.find((b) => b.id === slot.branchId) || clinicConfig.branches[0];
      const bookingRef = `LUM-${slot.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

      // Clear previous pulse flag
      state.slots.forEach((s) => {
        s.justBooked = false;
      });

      slot.status = 'booked';
      slot.bookedBy = patientName.trim() || 'Website Guest';
      slot.bookedTreatment = treatment.name;
      slot.bookingRef = bookingRef;
      slot.justBooked = true;

      if (state.selectedSlotId === slotId) {
        state.selectedSlotId = null;
      }

      const payload = {
        event: 'clinic.appointment.slot_locked',
        schema_version: '1.2',
        booking_ref: bookingRef,
        clinic_id: clinicConfig.clinicId,
        clinic_name: clinicConfig.name,
        source,
        branch: {
          id: branch.id,
          name: branch.name,
        },
        slot: {
          id: slot.id,
          day: slot.dayLabel,
          time: slot.timeLabel,
          iso_start: slot.iso,
          specialist: slot.specialist,
        },
        treatment: {
          id: treatment.id,
          name: treatment.name,
          quoted_php: treatment.pricePHP,
          quoted_usd: treatment.priceUSD,
        },
        patient: {
          name: slot.bookedBy,
          active_currency: state.currency,
        },
        status: 'confirmed_locked',
        dispatched_at: new Date().toISOString(),
      };

      state.lastWebhookPayload = payload;
      notify();

      return { ok: true, slot, treatment, branch, bookingRef, payload };
    },

    resetSlots() {
      state.slots = cloneInitialSlots();
      state.selectedSlotId = null;
      state.lastWebhookPayload = null;
      notify();
    },
  };
}
