import Link from "next/link";
import type { DiagnosticCategory } from "@/data/categories";

type DiagnosticCardProps = {
  category: DiagnosticCategory;
};

export default function DiagnosticCard({ category }: DiagnosticCardProps) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{category.title}</h2>
      <ul className="mt-4 flex flex-col gap-2">
        {category.symptoms.map((symptom) => (
          <li key={symptom.label}>
            {symptom.scenarioId ? (
              <Link
                href={`/diagnostic/${symptom.scenarioId}`}
                className="block rounded-lg border border-zinc-200 px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-blue-500 hover:bg-blue-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-blue-500 dark:hover:bg-blue-950"
              >
                {symptom.label}
              </Link>
            ) : (
              <div className="flex items-center justify-between rounded-lg border border-dashed border-zinc-200 px-4 py-3 text-sm text-zinc-400 dark:border-zinc-800 dark:text-zinc-600">
                <span>{symptom.label}</span>
                <span className="text-xs uppercase tracking-wide">Bientôt disponible</span>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
