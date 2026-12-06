import { site } from "@/content/site";
import { Section } from "./Section";

export function Stack() {
  return (
    <Section id="stack" index="02" label="Stack">
      <div className="grid gap-10 md:grid-cols-3 md:gap-8">
        {site.stack.map((group) => (
          <div key={group.title} className="border-t border-ink pt-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-ink">{group.title}</h3>
            <ul className="mt-4">
              {group.items.map((item) => (
                <li key={item} className="border-b border-rule py-2.5 text-ink-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
