/**
 * ============================================================================
 * LUMINA AESTHETIC & DENTAL CLINIC — SINGLE-FILE CLIENT CONFIG
 * ============================================================================
 * Clone & rebrand this entire live demo for any clinic prospect in ~2 minutes:
 * 1. Swap clinic name, tagline, contact details, and branches below.
 * 2. Update treatment price ranges (USD & PHP) — the UI menu AND the AI
 *    Receptionist both read exclusively from this array (zero invented prices).
 * 3. Adjust available slots and medical escalation keywords as needed.
 * ============================================================================
 */
export const clinicConfig = {
  clinicId: 'lumina_clinic_ph_01',
  name: 'Lumina Aesthetic & Dental Clinic',
  shortName: 'Lumina Clinic',
  tagline: 'Evidence-based dermatology and cosmetic dentistry with transparent pricing.',
  heroHeadline: 'Modern aesthetic & dental care—with live slot booking and upfront pricing.',
  heroSubhead:
    'Board-certified dermatologists and cosmetic dentists using FDA-cleared laser systems and gentle restorative protocols. Check exact treatment ranges and lock your appointment in seconds.',

  trustBadges: [
    'FDA-Cleared Pico & Laser Suite',
    'PRC-Licensed Dentists & Dermatologists',
    'Upfront Treatment Pricing',
    'Hospital-Grade Sterilization',
  ],

  emergencyHotline: '+63 (82) 298-4410',
  emergencyInstructions:
    'If you are experiencing uncontrolled bleeding, severe post-procedure pain, rapid facial swelling, or trouble breathing, stop online booking and call our Urgent Clinical Triage Desk immediately or proceed to the nearest Emergency Room.',

  defaultCurrency: 'PHP',
  currencies: {
    PHP: { code: 'PHP', symbol: '₱', label: 'PHP (₱)' },
    USD: { code: 'USD', symbol: '$', label: 'USD ($)' },
  },

  branches: [
    {
      id: 'davao-bajada',
      name: 'Davao — Bajada Main Suite',
      shortName: 'Bajada Main',
      address: '3F Alveo Medical Plaza, J.P. Laurel Ave, Bajada, Davao City',
      hours: 'Mon–Sat · 9:00 AM – 6:30 PM',
      phone: '+63 (82) 298-4401',
      parking: 'Complimentary basement clinic parking',
    },
    {
      id: 'davao-lanang',
      name: 'Davao — Lanang Premier Wing',
      shortName: 'Lanang Wing',
      address: '2F Harbour Medical Arcade, Lanang, Davao City',
      hours: 'Mon–Sat · 10:00 AM – 7:00 PM',
      phone: '+63 (82) 298-4408',
      parking: 'Direct street-level drop-off & valet',
    },
  ],

  /**
   * All treatment prices are read deterministically by both the Treatment Menu
   * and the AI Receptionist widget. Prices are never invented or extrapolated.
   */
  treatments: [
    {
      id: 'pico-laser',
      name: 'Pico Laser Skin Rejuvenation',
      category: 'Aesthetic & Laser',
      duration: '45 mins',
      pricePHP: { min: 8500, max: 12500 },
      priceUSD: { min: 145, max: 215 },
      description:
        'Ultra-short picosecond pulses targeting stubborn melasma, acne scars, and enlarged pores with minimal downtime.',
      includes: 'VISIA skin scan + dermatologist consult + post-laser soothing mask',
      keywords: ['pico', 'laser', 'melasma', 'pigment', 'acne scar', 'scars', 'rejuvenation', 'spots'],
    },
    {
      id: 'laser-teeth-whitening',
      name: 'In-Office Laser Teeth Whitening',
      category: 'Cosmetic Dentistry',
      duration: '60 mins',
      pricePHP: { min: 9500, max: 14000 },
      priceUSD: { min: 165, max: 240 },
      description:
        'Single-visit clinical whitening lifting 4–7 shades with desensitizing enamel gel to keep post-treatment sensitivity low.',
      includes: 'Pre-shade assessment + gingival barrier + take-home desensitizer',
      keywords: ['whitening', 'white', 'teeth whitening', 'bleach', 'bleaching', 'brighten'],
    },
    {
      id: 'porcelain-veneers',
      name: 'Ultra-Thin Porcelain Veneers (Per Tooth)',
      category: 'Cosmetic Dentistry',
      duration: '2 Visits',
      pricePHP: { min: 22000, max: 28000 },
      priceUSD: { min: 380, max: 485 },
      description:
        'Hand-layered E-max ceramic veneers designed with digital smile mockups for natural translucency and conservative prep.',
      includes: 'Digital smile preview + custom shade matching + 2-year glaze care',
      keywords: ['veneer', 'veneers', 'porcelain', 'emax', 'smile makeover'],
    },
    {
      id: 'clear-aligners',
      name: 'Clear Aligners Assessment & 3D Scan',
      category: 'Cosmetic Dentistry',
      duration: '40 mins',
      pricePHP: { min: 2500, max: 3500 },
      priceUSD: { min: 45, max: 60 },
      description:
        'Full intraoral 3D scan and digital orthodontic simulation showing projected tooth movement and total aligner plan.',
      includes: '3D iTero-style scan + bite evaluation + written treatment timeline',
      keywords: ['aligner', 'aligners', 'invisalign', 'braces', 'orthodontic', '3d scan'],
    },
    {
      id: 'hydrafacial-md',
      name: 'Medical HydraFacial & LED Therapy',
      category: 'Aesthetic & Laser',
      duration: '50 mins',
      pricePHP: { min: 4800, max: 6800 },
      priceUSD: { min: 85, max: 118 },
      description:
        'Vortex extraction, gentle salicylic resurfacing, antioxidant peptide infusion, and red LED recovery—zero redness.',
      includes: 'Deep pore extraction + hyaluronic serum + 15-min LED phototherapy',
      keywords: ['hydra', 'hydrafacial', 'facial', 'pores', 'glow', 'led'],
    },
    {
      id: 'ultrasonic-prophylaxis',
      name: 'Ultrasonic Scaling, Polishing & Dental Exam',
      category: 'Preventive Care',
      duration: '45 mins',
      pricePHP: { min: 1800, max: 2800 },
      priceUSD: { min: 32, max: 48 },
      description:
        'Gentle piezo-ultrasonic plaque removal, air-flow stain polishing, and comprehensive periodontal charting.',
      includes: 'Full oral exam + digital bitewing screening + fluoride varnish',
      keywords: ['cleaning', 'prophylaxis', 'scaling', 'polish', 'checkup', 'exam', 'dentist'],
    },
  ],

  /**
   * Initial live slots shown on the Hero Availability Card.
   * Booking via slot click or via the AI Receptionist updates state in real time.
   */
  initialSlots: [
    {
      id: 'today-1130',
      dayGroup: 'Today',
      dayLabel: 'Today',
      timeLabel: '11:30 AM',
      iso: '2026-12-03T11:30:00+08:00',
      specialist: 'Dr. Elena Santos (Dermatology)',
      branchId: 'davao-bajada',
      status: 'available',
    },
    {
      id: 'today-1430',
      dayGroup: 'Today',
      dayLabel: 'Today',
      timeLabel: '2:30 PM',
      iso: '2026-12-03T14:30:00+08:00',
      specialist: 'Dr. Marco Villanueva (Cosmetic Dental)',
      branchId: 'davao-bajada',
      status: 'available',
    },
    {
      id: 'today-1630',
      dayGroup: 'Today',
      dayLabel: 'Today',
      timeLabel: '4:30 PM',
      iso: '2026-12-03T16:30:00+08:00',
      specialist: 'Dr. Elena Santos (Dermatology)',
      branchId: 'davao-lanang',
      status: 'available',
    },
    {
      id: 'sat-1000',
      dayGroup: 'Saturday',
      dayLabel: 'Saturday',
      timeLabel: '10:00 AM',
      iso: '2026-12-05T10:00:00+08:00',
      specialist: 'Dr. Marco Villanueva (Cosmetic Dental)',
      branchId: 'davao-lanang',
      status: 'available',
    },
    {
      id: 'sat-1400',
      dayGroup: 'Saturday',
      dayLabel: 'Saturday',
      timeLabel: '2:00 PM',
      iso: '2026-12-05T14:00:00+08:00',
      specialist: 'Dr. Elena Santos (Dermatology & Laser)',
      branchId: 'davao-bajada',
      status: 'available',
      featuredWeekend: true,
    },
  ],

  /**
   * Hard medical safety escalation rules — evaluated BEFORE pricing or booking.
   */
  safetyGuardrail: {
    keywords: [
      'bleeding',
      'severe pain',
      'swelling',
      'swollen',
      'difficulty breathing',
      'cant breathe',
      "can't breathe",
      'chest pain',
      'uncontrolled',
      'high fever',
      'fever',
      'abscess',
      'pus',
      'numbness',
      'fainting',
      'emergency',
      'throbbing pain',
    ],
    bannerTitle: 'Urgent Clinical Safety Escalation',
    bannerSubtitle: 'Automated booking paused — urgent symptoms require direct human medical triage.',
  },
};

export function formatPriceRange(treatment, currencyCode = clinicConfig.defaultCurrency) {
  const isUSD = currencyCode === 'USD';
  const range = isUSD ? treatment.priceUSD : treatment.pricePHP;
  const symbol = isUSD ? '$' : '₱';
  const fmt = (n) => n.toLocaleString('en-US');
  return `${symbol}${fmt(range.min)} – ${symbol}${fmt(range.max)}`;
}
