"use client";

import { useCallback, useEffect, useState } from "react";
import type { DiagnosticScenario, DiagnosticSession } from "@/types/diagnostic";
import {
  answerQuestion,
  getCurrentQuestion,
  getCurrentResult,
  getProgress,
  goBack,
  goToStep,
  resetDiagnostic,
} from "./engine";
import { clearDiagnosticSession, loadDiagnosticSession, saveDiagnosticSession } from "./storage";

export function useDiagnosticSession(scenario: DiagnosticScenario) {
  const [session, setSession] = useState<DiagnosticSession>(() => resetDiagnostic(scenario.id));
  const [isRestored, setIsRestored] = useState(false);

  useEffect(() => {
    // localStorage n'existe pas côté serveur : la restauration ne peut se faire
    // qu'après le montage, sans équivalent via un initialiseur de useState.
    const stored = loadDiagnosticSession(scenario.id);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored) setSession(stored);
    setIsRestored(true);
  }, [scenario.id]);

  useEffect(() => {
    if (!isRestored) return;
    saveDiagnosticSession(session);
  }, [session, isRestored]);

  const answer = useCallback(
    (questionId: string, answerValue: string) => {
      setSession((current) => answerQuestion(scenario, current, questionId, answerValue));
    },
    [scenario]
  );

  const back = useCallback(() => {
    setSession((current) => goBack(current));
  }, []);

  const jumpToStep = useCallback((index: number) => {
    setSession((current) => goToStep(current, index));
  }, []);

  const reset = useCallback(() => {
    clearDiagnosticSession();
    setSession(resetDiagnostic(scenario.id));
  }, [scenario.id]);

  return {
    session,
    currentQuestion: getCurrentQuestion(scenario, session),
    currentResult: getCurrentResult(scenario, session),
    progress: getProgress(scenario, session),
    answer,
    back,
    jumpToStep,
    reset,
  };
}
