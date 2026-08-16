"use client";

import { useRouter } from "next/navigation";
import type { DiagnosticScenario } from "@/types/diagnostic";
import { useDiagnosticSession } from "@/lib/diagnostic/useDiagnosticSession";
import { getStepSummaries } from "@/lib/diagnostic/engine";
import ProgressIndicator from "./ProgressIndicator";
import DiagnosticHistory from "./DiagnosticHistory";
import QuestionCard from "./QuestionCard";
import DiagnosticResult from "./DiagnosticResult";

type DiagnosticRunnerProps = {
  scenario: DiagnosticScenario;
};

export default function DiagnosticRunner({ scenario }: DiagnosticRunnerProps) {
  const router = useRouter();
  const { session, currentQuestion, currentResult, progress, answer, back, jumpToStep, reset } =
    useDiagnosticSession(scenario);

  const steps = getStepSummaries(scenario, session);

  function handleExit() {
    reset();
    router.push("/");
  }

  function handlePrevious() {
    if (session.steps.length > 0) {
      back();
    } else {
      router.push("/");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8">
      <div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          {scenario.category} &gt; {scenario.title}
        </p>
        {!currentResult && (
          <div className="mt-3">
            <ProgressIndicator current={progress.current} estimatedTotal={progress.estimatedTotal} />
          </div>
        )}
      </div>

      <DiagnosticHistory steps={steps} onEditStep={jumpToStep} />

      {currentResult ? (
        <DiagnosticResult
          scenario={scenario}
          session={session}
          result={currentResult}
          onRestart={reset}
          onExit={handleExit}
        />
      ) : currentQuestion ? (
        <>
          <QuestionCard question={currentQuestion} onAnswer={(value) => answer(currentQuestion.id, value)} />
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handlePrevious}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              ← Question précédente
            </button>
            <button
              type="button"
              onClick={reset}
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Recommencer
            </button>
          </div>
        </>
      ) : (
        <div className="rounded-2xl border border-red-300 bg-red-50 p-6 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100">
          Une erreur est survenue dans ce diagnostic. Revenez à la sélection des symptômes et recommencez.
        </div>
      )}
    </div>
  );
}
