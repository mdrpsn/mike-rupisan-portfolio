import type { Project } from "@/content/site";
import { ExternalAnchor } from "./ExternalAnchor";
import { FlowDiagram } from "./FlowDiagram";

const metaLabel = "font-mono text-[11px] uppercase tracking-[0.08em] text-muted";

export function SystemCard({ project, index }: { project: Project; index: number }) {
  const { title, status, live, note, summary, detail, flow, stack, links } = project;

  return (
    <article aria-labelledby={`${project.id}-title`} className="border border-rule bg-surface">
      <div className="p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className={metaLabel}>S-{String(index + 1).padStart(2, "0")}</span>
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink">
            <span aria-hidden="true" className={`size-2 ${live ? "bg-signal" : "bg-muted"}`} />
            {status}
            {note && <span className="text-muted">· {note}</span>}
          </span>
        </div>

        <h3 id={`${project.id}-title`} className="mt-5 text-2xl font-semibold tracking-[-0.02em] md:text-[1.75rem]">
          {title}
        </h3>
        <p className="mt-4 max-w-[65ch] leading-relaxed text-ink-2">{summary}</p>
        {detail && <p className="mt-3 max-w-[65ch] leading-relaxed text-ink-2">{detail}</p>}
      </div>

      <div className="border-t border-rule bg-paper/60 p-6 md:p-8">
        <p className={`${metaLabel} mb-4`}>Flow</p>
        <FlowDiagram steps={flow} />
      </div>

      {(stack || links) && (
        <div className="flex flex-col gap-6 border-t border-rule p-6 md:flex-row md:items-end md:justify-between md:p-8">
          {stack && (
            <div>
              <p className={`${metaLabel} mb-3`}>Stack</p>
              <ul className="flex flex-wrap gap-2">
                {stack.map((item) => (
                  <li key={item} className="border border-rule px-2 py-1 font-mono text-xs text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {links && (
            <ul className="flex shrink-0 flex-col gap-2 whitespace-nowrap font-mono text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <ExternalAnchor
                    href={link.href}
                    className="underline decoration-rule underline-offset-4 transition-colors hover:decoration-signal"
                  >
                    {link.label}
                  </ExternalAnchor>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </article>
  );
}
