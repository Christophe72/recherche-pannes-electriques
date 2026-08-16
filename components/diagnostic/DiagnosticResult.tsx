"use client";

import { useMemo, useState } from "react";
import type {
  DiagnosticResult as DiagnosticResultType,
  DiagnosticScenario,
  DiagnosticSession,
} from "@/types/diagnostic";
import { getStepSummaries } from "@/lib/diagnostic/engine";
import { generateReportText } from "@/lib/diagnostic/report";
import SafetyWarning from "./SafetyWarning";

type DiagnosticResultProps = {
  scenario: DiagnosticScenario;
  session: DiagnosticSession;
  result: DiagnosticResultType;
  onRestart: () => void;
  onExit: () => void;
};

export default function DiagnosticResult({ scenario, session, result, onRestart, onExit }: DiagnosticResultProps) {
  const steps = useMemo(() => getStepSummaries(scenario, session), [scenario, session]);
  const [showReport, setShowReport] = useState(false);
  const [copied, setCopied] = useState(false);
  const reportText = useMemo(() => generateReportText(scenario, session, result), [scenario, session, result]);
  const sortedCauses = [...result.probableCauses].sort((a, b) => b.probability - a.probability);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(reportText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // le presse-papiers peut être indisponible selon le navigateur ou les permissions
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {(result.severity === "danger" || result.severity === "high") && <SafetyWarning severity={result.severity} />}

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
          Diagnostic probable
        </p>
        <h2 className="mt-1 text-2xl font-bold text-zinc-900 dark:text-zinc-50">{result.title}</h2>
        <p className="mt-3 text-zinc-700 dark:text-zinc-300">{result.description}</p>

        {steps.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Raisonnement</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
              {steps.map((step) => (
                <li key={step.questionId}>
                  {step.questionText} <span className="font-medium">→ {step.answerLabel}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {sortedCauses.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Causes probables</h3>
            <ul className="mt-2 flex flex-col gap-2">
              {sortedCauses.map((cause) => (
                <li key={cause.label}>
                  <div className="flex items-center justify-between text-sm text-zinc-700 dark:text-zinc-300">
                    <span>{cause.label}</span>
                    <span className="font-medium">{cause.probability}%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${cause.probability}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
              Ces pourcentages sont indicatifs et ne constituent pas une certitude scientifique.
            </p>
          </div>
        )}

        {result.priorityZone && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Zone à contrôler en priorité</h3>
            <p className="mt-1 text-zinc-700 dark:text-zinc-300">{result.priorityZone}</p>
          </div>
        )}

        {result.checks.length > 0 && (
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Contrôles suggérés</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
              {result.checks.map((check) => (
                <li key={check}>{check}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-6">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Recommandation</h3>
          <p className="mt-1 text-zinc-700 dark:text-zinc-300">{result.recommendation}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setShowReport((value) => !value)}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          {showReport ? "Masquer le rapport" : "Générer le rapport"}
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Recommencer ce diagnostic
        </button>
        <button
          type="button"
          onClick={onExit}
          className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Retour à la sélection des symptômes
        </button>
      </div>

      {showReport && (
        <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Rapport de diagnostic</h3>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                {copied ? "Copié !" : "Copier"}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
              >
                Imprimer
              </button>
            </div>
          </div>
          <pre className="mt-3 whitespace-pre-wrap font-sans text-sm text-zinc-700 dark:text-zinc-300">
            {reportText}
          </pre>
        </div>
      )}
    </div>
  );
}
