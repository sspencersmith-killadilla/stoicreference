import { createFileRoute, Link } from "@tanstack/react-router";
import { EXERCISES } from "@/data/practice";
import { ReferencePage } from "@/components/reference/ReferencePage";
import { referenceHead } from "@/lib/reference-seo";
export const Route = createFileRoute("/practice/")({
  head: () =>
    referenceHead(
      "Daily Stoic Practice",
      "Practice morning preparation, evening review, the dichotomy of control, preparation for adversity, and the view from above.",
      "/practice",
    ),
  component: PracticeIndex,
});
function PracticeIndex() {
  return (
    <ReferencePage
      label="Philosophy as a way of living"
      title="The Practice Room"
      introduction="Understanding is a beginning. Return to a few deliberate exercises, observe your judgments, and choose the next appropriate action."
    >
      <ul className="divide-y divide-border border-y border-border">
        {EXERCISES.map((e, i) => (
          <li key={e.slug}>
            <Link
              to="/practice/$exercise"
              params={{ exercise: e.slug }}
              className="grid sm:grid-cols-[60px_1fr_100px] gap-4 py-8 group"
            >
              <span className="font-display italic text-muted-foreground text-xl">0{i + 1}</span>
              <div>
                <h2 className="font-display text-xl md:text-2xl group-hover:underline decoration-border underline-offset-4">
                  {e.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3 max-w-xl">
                  {e.description}
                </p>
              </div>
              <span className="text-xs text-muted-foreground sm:text-right">{e.duration} →</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xs text-muted-foreground leading-relaxed max-w-2xl">
        Reflections are stored only in this browser, not sent to the Ask service. Shared devices are
        not private; clearing browser data removes unsaved exports. These exercises are
        philosophical reflection, not mental-health treatment.
      </p>
    </ReferencePage>
  );
}
