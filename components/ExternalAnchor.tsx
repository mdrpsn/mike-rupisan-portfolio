import type { ReactNode } from "react";

// Every outbound link opens in a new tab, says so to screen readers, and shows a plain arrow.
export function ExternalAnchor({
  href,
  children,
  className = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      {arrow && <span aria-hidden="true"> ↗</span>}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
