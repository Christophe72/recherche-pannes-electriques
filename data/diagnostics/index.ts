import type { DiagnosticScenario } from "@/types/diagnostic";
import { priseSimpleScenario, prisesMultiplesScenario } from "./prises";
import { lampeSimpleScenario } from "./eclairage";
import { disjoncteurDeclencheScenario } from "./disjoncteur";
import { differentielDeclencheScenario } from "./differentiel";

export const scenarios: Record<string, DiagnosticScenario> = {
  [priseSimpleScenario.id]: priseSimpleScenario,
  [prisesMultiplesScenario.id]: prisesMultiplesScenario,
  [lampeSimpleScenario.id]: lampeSimpleScenario,
  [disjoncteurDeclencheScenario.id]: disjoncteurDeclencheScenario,
  [differentielDeclencheScenario.id]: differentielDeclencheScenario,
};

export function getAllScenarios(): DiagnosticScenario[] {
  return Object.values(scenarios);
}

export {
  priseSimpleScenario,
  prisesMultiplesScenario,
  lampeSimpleScenario,
  disjoncteurDeclencheScenario,
  differentielDeclencheScenario,
};
