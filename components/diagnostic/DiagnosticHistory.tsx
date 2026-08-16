import type { StepSummary } from "@/lib/diagnostic/engine";

type DiagnosticHistoryProps = {
  steps: StepSummary[];
  onEditStep: (index: number) => void;
};

export default function DiagnosticHistory({ steps, onEditStep }: DiagnosticHistoryProps) {
  if (steps.length === 0) return null;

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Diagnostic en cours
      </h3>
      <ol className="mt-3 flex flex-col gap-2">
        {steps.map((step, index) => (
          <li key={step.questionId} className="flex items-start justify-between gap-3 text-sm">
            <span className="text-zinc-700 dark:text-zinc-300">
              {index + 1}. {step.questionText} <span className="font-semibold">→ {step.answerLabel}</span>
            </span>
            <button
              type="button"
              onClick={() => onEditStep(index)}
              className="shrink-0 text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
            >
              Modifier
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
