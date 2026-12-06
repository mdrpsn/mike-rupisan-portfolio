// Renders a linear pipeline as numbered boxes joined by hairline arrows.
// Horizontal from md up, vertical on small screens. Pure CSS + inline SVG.
export function FlowDiagram({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="flex flex-col md:flex-row md:items-stretch">
      {steps.map((step, i) => (
        <li key={step} className="flex flex-col md:flex-1 md:flex-row md:items-center">
          <div className="flex h-full flex-1 flex-col gap-1 border border-ink bg-surface px-3 py-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs leading-snug text-ink">{step}</span>
          </div>
          {i < steps.length - 1 && <Arrow />}
        </li>
      ))}
    </ol>
  );
}

function Arrow() {
  return (
    <span aria-hidden="true" className="flex shrink-0 justify-start pl-4 md:pl-0">
      <svg className="h-5 w-3 md:hidden" viewBox="0 0 12 20" fill="none">
        <path d="M6 0v18M2 14l4 4 4-4" stroke="currentColor" strokeWidth="1" />
      </svg>
      <svg className="hidden h-3 w-6 md:block" viewBox="0 0 24 12" fill="none">
        <path d="M0 6h22M18 2l4 4-4 4" stroke="currentColor" strokeWidth="1" />
      </svg>
    </span>
  );
}
