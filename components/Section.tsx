import type { ReactNode } from "react";
import { Container } from "./Container";

// Shared section frame: full-width hairline on top, index label in the left
// three columns, content in the remaining nine.
export function Section({
  id,
  index,
  label,
  children,
}: {
  id: string;
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-label`} className="scroll-mt-4 border-t border-rule">
      <Container className="grid gap-y-10 py-16 md:grid-cols-12 md:gap-x-8 md:py-24">
        <div className="md:col-span-3">
          <h2
            id={`${id}-label`}
            className="font-mono text-xs uppercase tracking-[0.08em] text-muted md:sticky md:top-8"
          >
            <span className="text-ink">{index}</span> / {label}
          </h2>
        </div>
        <div className="md:col-span-9">{children}</div>
      </Container>
    </section>
  );
}
