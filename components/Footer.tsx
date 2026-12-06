import { site } from "@/content/site";
import { Container } from "./Container";
import { ExternalAnchor } from "./ExternalAnchor";

export function Footer() {
  return (
    <footer className="border-t border-rule">
      <Container className="flex flex-wrap items-center justify-between gap-3 py-8 font-mono text-xs uppercase tracking-[0.08em] text-muted">
        <span>© 2026 {site.name}</span>
        <span className="flex gap-3">
          <span>Next.js on Vercel</span>
          <span aria-hidden="true">·</span>
          <ExternalAnchor href={site.sourceUrl} className="text-ink hover:underline">
            Source
          </ExternalAnchor>
        </span>
      </Container>
    </footer>
  );
}
