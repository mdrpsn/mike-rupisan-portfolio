import { siteConfig } from '../config/siteConfig.js';

export function initContactBrief() {
  const emailDisplay = document.getElementById('contact-email-display');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailStatus = document.getElementById('copy-email-status');
  const linkedinLink = document.getElementById('contact-linkedin-link');

  const form = document.getElementById('project-brief-form');
  const nameInput = document.getElementById('brief-name');
  const trackSelect = document.getElementById('brief-track');
  const scopeSelect = document.getElementById('brief-scope');
  const timelineSelect = document.getElementById('brief-timeline');
  const notesInput = document.getElementById('brief-notes');

  const previewCard = document.getElementById('brief-output-card');
  const previewText = document.getElementById('brief-output-text');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const mailtoBtn = document.getElementById('open-brief-mailto');

  if (emailDisplay) emailDisplay.textContent = siteConfig.email;
  if (linkedinLink) linkedinLink.href = siteConfig.linkedinUrl;

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
  }

  copyEmailBtn?.addEventListener('click', async () => {
    await copyText(siteConfig.email);
    if (copyEmailStatus) {
      copyEmailStatus.textContent = 'Copied to clipboard ✓';
      copyEmailStatus.classList.remove('text-slate-500');
      copyEmailStatus.classList.add('text-teal-700', 'font-medium');
      setTimeout(() => {
        copyEmailStatus.textContent = 'Click to copy email';
        copyEmailStatus.classList.remove('text-teal-700', 'font-medium');
        copyEmailStatus.classList.add('text-slate-500');
      }, 2200);
    }
  });

  function buildBriefSummary() {
    const sender = nameInput?.value.trim() || 'Prospective Client / Partner';
    const track = trackSelect?.value || 'Agency White-Label Partner';
    const scope = scopeSelect?.value || 'Landing Page + AI Lead Booking';
    const timeline = timelineSelect?.value || 'Within 2 weeks';
    const notes = notesInput?.value.trim() || 'Looking to discuss scope, turnaround time, and next steps.';

    const subject = `Project Brief (${track}) — ${scope}`;
    const body =
      `Hi Michael,\n\n` +
      `Name / Team: ${sender}\n` +
      `Engagement Track: ${track}\n` +
      `Primary Scope: ${scope}\n` +
      `Target Timeline: ${timeline}\n\n` +
      `Project Notes:\n${notes}\n\n` +
      `Best,\n${sender}`;

    return { subject, body };
  }

  function updateBriefPreview(reveal = false) {
    if (!previewText || !mailtoBtn) return;
    const { subject, body } = buildBriefSummary();
    previewText.textContent = `Subject: ${subject}\n\n${body}`;
    mailtoBtn.href = `mailto:${encodeURIComponent(siteConfig.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (reveal && previewCard) {
      previewCard.classList.remove('hidden');
      previewCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    updateBriefPreview(true);
  });

  [nameInput, trackSelect, scopeSelect, timelineSelect, notesInput].forEach((el) => {
    el?.addEventListener('input', () => updateBriefPreview(false));
    el?.addEventListener('change', () => updateBriefPreview(false));
  });

  copyBriefBtn?.addEventListener('click', async () => {
    const { subject, body } = buildBriefSummary();
    await copyText(`Subject: ${subject}\n\n${body}`);
    const orig = copyBriefBtn.textContent;
    copyBriefBtn.textContent = 'Brief Copied ✓';
    setTimeout(() => {
      copyBriefBtn.textContent = orig;
    }, 2000);
  });

  updateBriefPreview(false);

  return {
    setTrack(trackValue) {
      if (trackSelect) {
        trackSelect.value = trackValue;
        updateBriefPreview(false);
      }
    },
  };
}
