import type { DiagnosticResult, DiagnosticScenario, DiagnosticSession } from "@/types/diagnostic";
import { getStepSummaries } from "./engine";

export function generateReportText(
  scenario: DiagnosticScenario,
  session: DiagnosticSession,
  result: DiagnosticResult,
  date: Date = new Date()
): string {
  const steps = getStepSummaries(scenario, session);
  const topCause = [...result.probableCauses].sort((a, b) => b.probability - a.probability)[0];

  const lines = [
    "Rapport de diagnostic",
    "",
    `Date : ${date.toLocaleDateString("fr-FR")}`,
    `Type de panne : ${scenario.title}`,
    `Symptôme initial : ${scenario.description ?? scenario.title}`,
    "",
    "Contrôles réalisés :",
    ...steps.map((step) => `- ${step.questionText} : ${step.answerLabel}`),
    "",
    "Observations :",
    `- ${result.description}`,
    ...(result.priorityZone ? [`- Zone à contrôler en priorité : ${result.priorityZone}`] : []),
    "",
    "Diagnostic probable :",
    result.title,
    "",
    "Cause retenue :",
    topCause ? `${topCause.label} (${topCause.probability}%)` : "Non déterminée",
    "",
    "Action conseillée :",
    result.recommendation,
  ];

  return lines.join("\n");
}
