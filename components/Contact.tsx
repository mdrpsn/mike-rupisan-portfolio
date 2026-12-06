import { site } from "@/content/site";
import { ExternalAnchor } from "./ExternalAnchor";
import { Section } from "./Section";

export function Contact() {
  const { heading, body, links } = site.contact;

  return (
    <Section id="contact" index="03" label="Contact">
      <p className="max-w-[22ch] text-3xl font-semibold leading-tight tracking-[-0.02em] md:text-5xl">{heading}</p>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-ink-2">{body}</p>

      <ul className="mt-12 border-b border-rule">
        {links.map((link) => (
          <li key={link.href} className="border-t border-rule">
            <ExternalAnchor
              href={link.href}
              arrow={false}
              className="group flex items-baseline justify-between gap-4 py-5 text-xl md:text-2xl"
            >
              <span className="underline decoration-transparent underline-offset-[6px] transition-colors group-hover:decoration-signal">
                {link.label}
              </span>
              <span className="font-mono text-sm text-muted">
                {link.display} <span aria-hidden="true">↗</span>
              </span>
            </ExternalAnchor>
          </li>
        ))}
      </ul>
    </Section>
  );
}
