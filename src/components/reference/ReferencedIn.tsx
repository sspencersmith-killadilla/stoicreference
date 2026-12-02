import { Link } from "@tanstack/react-router";
import type { ReceptionStudy } from "@/data/reception";

/** Collapsed footer drawer listing reception case studies; renders nothing when none apply. */
export function ReferencedIn({ studies }: { studies: ReceptionStudy[] }) {
  if (!studies.length) return null;
  return (
    <details className="mt-12 border-t border-border pt-5 group">
      <summary className="cursor-pointer small-caps text-[10px] text-muted-foreground hover:text-ink list-none">
        Referenced in modern media ({studies.length})
        <span className="ml-2 group-open:hidden">+</span>
        <span className="ml-2 hidden group-open:inline">−</span>
      </summary>
      <ul className="mt-4 divide-y divide-border">
        {studies.map((s) => (
          <li key={s.slug} className="py-3 text-sm">
            <Link
              to="/reception/$slug"
              params={{ slug: s.slug }}
              className="underline decoration-border underline-offset-4"
            >
              {s.title}
            </Link>
            <span className="text-muted-foreground">
              {" "}
              · {s.medium}, {s.year} · {s.type}
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
