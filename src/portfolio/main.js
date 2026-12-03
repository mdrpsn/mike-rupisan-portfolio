import '../styles/main.css';
import { siteConfig } from '../config/siteConfig.js';
import { initEngagementSwitcher } from './engagementSwitcher.js';
import { initQuoteModal } from './quoteModal.js';
import { initArchitectureModal } from './architectureModal.js';
import { initContactBrief } from './contactBrief.js';

function renderStackGrid() {
  const container = document.getElementById('stack-grid');
  if (!container) return;

  container.innerHTML = siteConfig.stackGroups
    .map(
      (group) => `
      <div class="surface-card rounded-2xl p-6 sm:p-7">
        <h3 class="text-lg font-bold tracking-tight text-slate-900">${group.category}</h3>
        <p class="mt-1.5 text-sm text-slate-600">${group.description}</p>
        <dl class="mt-5 divide-y divide-slate-100">
          ${group.items
            .map(
              (item) => `
            <div class="py-3.5 first:pt-0 last:pb-0 sm:flex sm:items-baseline sm:justify-between sm:gap-4">
              <dt class="font-mono text-sm font-semibold text-slate-900 shrink-0">${item.name}</dt>
              <dd class="mt-0.5 text-sm text-slate-600 sm:mt-0 sm:text-right">${item.note}</dd>
            </div>`
            )
            .join('')}
        </dl>
      </div>`
    )
    .join('');
}

function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isHidden = drawer.classList.toggle('hidden');
    toggleBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.add('hidden');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  renderStackGrid();
  const contactBrief = initContactBrief();
  initEngagementSwitcher((track) => contactBrief?.setTrack(track));
  initQuoteModal();
  initArchitectureModal();
});
