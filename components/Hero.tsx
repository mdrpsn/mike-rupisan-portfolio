import { site } from "@/content/site";
import { Container } from "./Container";
import { ExternalAnchor } from "./ExternalAnchor";

export function Hero() {
  const { hero, nav, contact } = site;
  const github = contact.links.find((l) => l.label === "GitHub");

  return (
    <header id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />

      <Container>
        <nav aria-label="Primary" className="flex items-center justify-between py-5 font-mono text-xs uppercase tracking-[0.08em]">
          <a href="#top" className="text-ink">
            {site.name}
          </a>
          <ul className="flex gap-5 md:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="text-muted transition-colors hover:text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid pb-20 pt-20 md:grid-cols-12 md:pb-28 md:pt-32">
          <div className="md:col-span-10">
            <p className="flex flex-col gap-y-1 md:flex-row md:flex-wrap md:gap-x-3 font-mono text-xs uppercase tracking-[0.08em] text-muted">
              {hero.kicker.map((part, i) => (
                <span key={part} className="flex gap-3">
                  {i > 0 && <span aria-hidden="true" className="hidden md:inline">·</span>}
                  {part}
                </span>
              ))}
            </p>

            <h1 className="mt-6 max-w-[18ch] text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {hero.headline}
            </h1>

            <p className="mt-8 max-w-[62ch] text-lg leading-relaxed text-ink-2">{hero.subhead}</p>

            <div className="mt-10 flex flex-wrap gap-3 font-mono text-sm">
              <a
                href={hero.primaryCta.href}
                className="border border-ink bg-ink px-5 py-3 text-paper transition-colors hover:bg-ink-2"
              >
                {hero.primaryCta.label} <span aria-hidden="true">↓</span>
              </a>
              {github && (
                <ExternalAnchor
                  href={github.href}
                  className="border border-ink bg-surface px-5 py-3 text-ink transition-colors hover:bg-paper"
                >
                  GitHub
                </ExternalAnchor>
              )}
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}
