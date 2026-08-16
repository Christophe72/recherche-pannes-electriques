import type { DiagnosticScenario } from "@/types/diagnostic";
import { priseSimpleScenario, prisesMultiplesScenario, priseIntermittenteScenario, tensionAnormaleScenario } from "./prises";
import {
  lampeSimpleScenario,
  lampesMultiplesScenario,
  eclairageClignoteScenario,
  interrupteurSimpleScenario,
  telerupteurSimpleScenario,
} from "./eclairage";
import { disjoncteurDeclencheScenario } from "./disjoncteur";
import { differentielDeclencheScenario } from "./differentiel";
import { coupureGeneraleScenario, circuitNonAlimenteScenario } from "./tableau";
import { appareilNonAlimenteScenario } from "./appareils";
import {
  panneIntermittenteScenario,
  odeurBruleScenario,
  echauffementScenario,
  bruitInhabituelScenario,
  tensionInstableScenario,
} from "./autres";

export const scenarios: Record<string, DiagnosticScenario> = {
  [priseSimpleScenario.id]: priseSimpleScenario,
  [prisesMultiplesScenario.id]: prisesMultiplesScenario,
  [priseIntermittenteScenario.id]: priseIntermittenteScenario,
  [tensionAnormaleScenario.id]: tensionAnormaleScenario,
  [lampeSimpleScenario.id]: lampeSimpleScenario,
  [lampesMultiplesScenario.id]: lampesMultiplesScenario,
  [eclairageClignoteScenario.id]: eclairageClignoteScenario,
  [interrupteurSimpleScenario.id]: interrupteurSimpleScenario,
  [telerupteurSimpleScenario.id]: telerupteurSimpleScenario,
  [disjoncteurDeclencheScenario.id]: disjoncteurDeclencheScenario,
  [differentielDeclencheScenario.id]: differentielDeclencheScenario,
  [coupureGeneraleScenario.id]: coupureGeneraleScenario,
  [circuitNonAlimenteScenario.id]: circuitNonAlimenteScenario,
  [appareilNonAlimenteScenario.id]: appareilNonAlimenteScenario,
  [panneIntermittenteScenario.id]: panneIntermittenteScenario,
  [odeurBruleScenario.id]: odeurBruleScenario,
  [echauffementScenario.id]: echauffementScenario,
  [bruitInhabituelScenario.id]: bruitInhabituelScenario,
  [tensionInstableScenario.id]: tensionInstableScenario,
};

export function getAllScenarios(): DiagnosticScenario[] {
  return Object.values(scenarios);
}

export {
  priseSimpleScenario,
  prisesMultiplesScenario,
  priseIntermittenteScenario,
  tensionAnormaleScenario,
  lampeSimpleScenario,
  lampesMultiplesScenario,
  eclairageClignoteScenario,
  interrupteurSimpleScenario,
  telerupteurSimpleScenario,
  disjoncteurDeclencheScenario,
  differentielDeclencheScenario,
  coupureGeneraleScenario,
  circuitNonAlimenteScenario,
  appareilNonAlimenteScenario,
  panneIntermittenteScenario,
  odeurBruleScenario,
  echauffementScenario,
  bruitInhabituelScenario,
  tensionInstableScenario,
};
