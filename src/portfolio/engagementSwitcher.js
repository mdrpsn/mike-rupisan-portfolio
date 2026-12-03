import { siteConfig } from '../config/siteConfig.js';

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function initEngagementSwitcher(onSelectTrackForBrief) {
  const tabAgency = document.getElementById('tab-engagement-agency');
  const tabDirect = document.getElementById('tab-engagement-direct');
  const panel = document.getElementById('engagement-panel');

  if (!tabAgency || !tabDirect || !panel) return;

  const tabs = [tabAgency, tabDirect];
  let activeKey = 'agency';

  function renderPanel(key) {
    const data = siteConfig.engagements[key];
    if (!data) return;
    activeKey = key;

    tabs.forEach((btn) => {
      const isSelected = btn.dataset.track === key;
      btn.setAttribute('aria-selected', String(isSelected));
      btn.tabIndex = isSelected ? 0 : -1;
      if (isSelected) {
        btn.classList.add('bg-slate-900', 'text-white', 'shadow-sm');
        btn.classList.remove('text-slate-600', 'hover:text-slate-900');
      } else {
        btn.classList.remove('bg-slate-900', 'text-white', 'shadow-sm');
        btn.classList.add('text-slate-600', 'hover:text-slate-900');
      }
    });

    panel.setAttribute('aria-labelledby', `tab-engagement-${key}`);
    panel.innerHTML = `
      <div class="animate-reveal grid gap-8 lg:grid-cols-12 lg:items-start">
        <div class="lg:col-span-5">
          <p class="font-mono text-xs font-medium tracking-wider text-teal-700 uppercase">
            ${escapeHtml(data.badge)}
          </p>
          <h3 class="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.7rem] leading-snug">
            ${escapeHtml(data.headline)}
          </h3>
          <p class="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            ${escapeHtml(data.summary)}
          </p>

          <div class="mt-6 rounded-xl border border-slate-200/80 bg-slate-50/80 p-4">
            <p class="text-xs font-semibold tracking-wide text-slate-900 uppercase">Typical Deliverables</p>
            <ul class="mt-3 space-y-2 text-sm text-slate-700">
              ${data.deliverables
                .map(
                  (item) => `
                <li class="flex items-start gap-2.5">
                  <svg class="mt-0.5 h-4 w-4 shrink-0 text-teal-700" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fill-rule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clip-rule="evenodd"/>
                  </svg>
                  <span>${escapeHtml(item)}</span>
                </li>`
                )
                .join('')}
            </ul>
          </div>

          <button
            type="button"
            id="engagement-panel-cta"
            class="mt-6 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            <span>${escapeHtml(data.ctaText)}</span>
            <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd"/>
            </svg>
          </button>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          ${data.highlights
            .map(
              (item, idx) => `
            <div class="rounded-xl border border-slate-200/80 bg-white p-5">
              <span class="font-mono text-xs font-semibold text-teal-700">0${idx + 1}</span>
              <h4 class="mt-2 text-base font-semibold text-slate-900">${escapeHtml(item.title)}</h4>
              <p class="mt-1.5 text-sm leading-relaxed text-slate-600">${escapeHtml(item.detail)}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;

    const ctaBtn = document.getElementById('engagement-panel-cta');
    if (ctaBtn) {
      ctaBtn.addEventListener('click', () => {
        if (typeof onSelectTrackForBrief === 'function') {
          onSelectTrackForBrief(data.briefDefaultTrack);
        }
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  tabs.forEach((btn, index) => {
    btn.addEventListener('click', () => renderPanel(btn.dataset.track));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIndex = (index + 1) % tabs.length;
        tabs[nextIndex].focus();
        renderPanel(tabs[nextIndex].dataset.track);
      }
    });
  });

  renderPanel(activeKey);
}
