import { siteConfig } from '../config/siteConfig.js';

export function initArchitectureModal() {
  const openBtn = document.getElementById('open-architecture-modal');
  const modal = document.getElementById('architecture-modal');
  const closeBtn = document.getElementById('close-architecture-modal');
  const stagesEl = document.getElementById('arch-stages');
  const whyCustomEl = document.getElementById('arch-why-custom');
  const codeBlock = document.getElementById('arch-code-block');
  const copyCodeBtn = document.getElementById('copy-arch-code');
  const tabBtns = document.querySelectorAll('.arch-code-tab');

  if (!openBtn || !modal) return;

  const { stages, whyCustomPoints, tabs } = siteConfig.architectureDemo;
  let activeTab = 'schema';
  let lastFocusedEl = null;

  function renderStaticSections() {
    if (stagesEl) {
      stagesEl.innerHTML = stages
        .map(
          (s) => `
          <div class="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs font-semibold text-teal-700">${s.step}</span>
              <span class="rounded bg-white px-2 py-0.5 font-mono text-[11px] text-slate-600 border border-slate-200">${s.tech}</span>
            </div>
            <h4 class="mt-2.5 text-sm font-semibold text-slate-900">${s.title}</h4>
            <p class="mt-1 text-xs leading-relaxed text-slate-600">${s.detail}</p>
          </div>`
        )
        .join('');
    }

    if (whyCustomEl) {
      whyCustomEl.innerHTML = whyCustomPoints
        .map(
          (pt) => `
          <div class="rounded-lg border border-slate-200/80 bg-white p-3.5">
            <h5 class="text-sm font-semibold text-slate-900">${pt.title}</h5>
            <p class="mt-1 text-xs leading-relaxed text-slate-600">${pt.detail}</p>
          </div>`
        )
        .join('');
    }
  }

  function renderCodeTab(tabKey) {
    activeTab = tabKey;
    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.setAttribute('aria-selected', String(active));
      if (active) {
        btn.classList.add('bg-slate-900', 'text-white');
        btn.classList.remove('bg-slate-100', 'text-slate-600', 'hover:text-slate-900');
      } else {
        btn.classList.remove('bg-slate-900', 'text-white');
        btn.classList.add('bg-slate-100', 'text-slate-600', 'hover:text-slate-900');
      }
    });

    if (codeBlock) {
      codeBlock.textContent = tabs[tabKey] || '';
    }
  }

  function openModal() {
    lastFocusedEl = document.activeElement;
    renderStaticSections();
    renderCodeTab(activeTab);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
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

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => renderCodeTab(btn.dataset.tab));
  });

  copyCodeBtn?.addEventListener('click', async () => {
    const content = tabs[activeTab] || '';
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = content;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const prev = copyCodeBtn.textContent;
    copyCodeBtn.textContent = 'Copied ✓';
    setTimeout(() => {
      copyCodeBtn.textContent = prev;
    }, 1800);
  });
}
