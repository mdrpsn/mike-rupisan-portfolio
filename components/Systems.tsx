import { site } from "@/content/site";
import { Section } from "./Section";
import { SystemCard } from "./SystemCard";

export function Systems() {
  return (
    <Section id="systems" index="01" label="Systems">
      <div className="flex flex-col gap-8">
        {site.projects.map((project, i) => (
          <SystemCard key={project.id} project={project} index={i} />
        ))}
      </div>
      <p className="mt-10 border-t border-rule pt-5 text-sm text-muted">
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink">Now building</span>
        <span className="mx-2" aria-hidden="true">·</span>
        {site.currentlyBuilding}
      </p>
    </Section>
  );
}
