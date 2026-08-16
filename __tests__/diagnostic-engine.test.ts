import { describe, expect, it } from "vitest";
import { getAllScenarios } from "@/data/diagnostics";
import {
  answerQuestion,
  getCurrentQuestion,
  getCurrentResult,
  getProgress,
  getScenario,
  goBack,
  goToStep,
  resetDiagnostic,
  validateScenario,
} from "@/lib/diagnostic/engine";

describe("intégrité des scénarios", () => {
  for (const scenario of getAllScenarios()) {
    it(`le scénario "${scenario.id}" ne contient aucune référence cassée`, () => {
      expect(validateScenario(scenario)).toEqual([]);
    });

    it(`le scénario "${scenario.id}" a une progression estimée d'au moins 1`, () => {
      const session = resetDiagnostic(scenario.id);
      const progress = getProgress(scenario, session);
      expect(progress.estimatedTotal).toBeGreaterThanOrEqual(1);
    });
  }
});

describe("plusieurs prises ne fonctionnent plus", () => {
  const scenario = getScenario("prises-multiples")!;

  it("identifie un défaut entre la première et la deuxième prise (scénario de la spécification)", () => {
    let session = resetDiagnostic(scenario.id);

    session = answerQuestion(scenario, session, "pm-q1", "oui"); // disjoncteur enclenché
    session = answerQuestion(scenario, session, "pm-q5", "oui"); // tension en sortie de disjoncteur
    session = answerQuestion(scenario, session, "pm-q6", "oui"); // première prise alimentée
    session = answerQuestion(scenario, session, "pm-q7", "non"); // deuxième prise non alimentée

    const result = getCurrentResult(scenario, session);
    expect(result?.id).toBe("pm-r-defaut-1-2");
    expect(result?.title).toBe("Défaut probable entre la première et la deuxième prise");
    expect(getCurrentQuestion(scenario, session)).toBeUndefined();
  });

  it("oriente vers un court-circuit si le disjoncteur redéclenche immédiatement", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "pm-q1", "non");
    session = answerQuestion(scenario, session, "pm-q2", "oui");
    session = answerQuestion(scenario, session, "pm-q3", "oui");
    session = answerQuestion(scenario, session, "pm-q4", "immediat");

    expect(getCurrentResult(scenario, session)?.id).toBe("pm-r-court-circuit");
  });
});

describe("une prise ne fonctionne plus", () => {
  const scenario = getScenario("prise-simple")!;

  it("identifie une prise défectueuse quand la tension est présente et le test avec un appareil fiable échoue", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "ps-q1", "oui");
    session = answerQuestion(scenario, session, "ps-q2", "oui");
    session = answerQuestion(scenario, session, "ps-q3", "oui");

    expect(getCurrentResult(scenario, session)?.id).toBe("ps-r-prise-defectueuse");
  });

  it("identifie un défaut local quand la tension est absente sur la prise mais présente en amont", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "ps-q1", "oui");
    session = answerQuestion(scenario, session, "ps-q2", "non");
    session = answerQuestion(scenario, session, "ps-q4", "oui");

    expect(getCurrentResult(scenario, session)?.id).toBe("ps-r-defaut-local");
  });

  it("redirige vers le scénario multi-prises si d'autres prises sont aussi hors service", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "ps-q1", "non");

    expect(getCurrentResult(scenario, session)?.id).toBe("ps-r-multiple");
  });
});

describe("le différentiel déclenche", () => {
  const scenario = getScenario("differentiel-declenche")!;

  it("signale un défaut sur le différentiel si le réarmement échoue tous circuits coupés", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "df-q1", "non");

    expect(getCurrentResult(scenario, session)?.id).toBe("df-r-defaut-differentiel");
  });

  it("identifie un appareil fixe en défaut d'isolement", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "df-q1", "oui");
    session = answerQuestion(scenario, session, "df-q2", "oui");
    session = answerQuestion(scenario, session, "df-q3", "appareil-fixe");
    session = answerQuestion(scenario, session, "df-q5", "oui");

    expect(getCurrentResult(scenario, session)?.id).toBe("df-r-appareil-fixe");
  });
});

describe("un disjoncteur déclenche", () => {
  const scenario = getScenario("disjoncteur-declenche")!;

  it("signale un défaut bloquant si le disjoncteur divisionnaire ne se réarme pas", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "dj-q1", "divisionnaire");
    session = answerQuestion(scenario, session, "dj-q2", "non");

    expect(getCurrentResult(scenario, session)?.id).toBe("dj-r-bloque");
  });
});

describe("navigation dans une session", () => {
  const scenario = getScenario("prise-simple")!;

  it("goBack retire la dernière étape et permet de rejouer une nouvelle réponse", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "ps-q1", "oui");
    session = answerQuestion(scenario, session, "ps-q2", "oui");
    expect(getCurrentQuestion(scenario, session)?.id).toBe("ps-q3");

    session = goBack(session);
    expect(getCurrentQuestion(scenario, session)?.id).toBe("ps-q2");

    session = answerQuestion(scenario, session, "ps-q2", "non");
    expect(getCurrentQuestion(scenario, session)?.id).toBe("ps-q4");
  });

  it("goToStep supprime les réponses devenues incompatibles avec la nouvelle branche", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "ps-q1", "oui");
    session = answerQuestion(scenario, session, "ps-q2", "oui");
    session = answerQuestion(scenario, session, "ps-q3", "oui");
    expect(session.steps).toHaveLength(3);

    session = goToStep(session, 1);
    expect(session.steps).toHaveLength(1);
    expect(getCurrentQuestion(scenario, session)?.id).toBe("ps-q2");
  });

  it("répondre deux fois à la même question en cours remplace la réponse plutôt que de la dupliquer", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "ps-q1", "oui");
    session = answerQuestion(scenario, session, "ps-q2", "oui");
    session = answerQuestion(scenario, session, "ps-q2", "non");

    expect(session.steps).toHaveLength(2);
    expect(session.steps[1]).toEqual({ questionId: "ps-q2", answerValue: "non" });
  });

  it("resetDiagnostic repart d'une session vide", () => {
    let session = resetDiagnostic(scenario.id);
    session = answerQuestion(scenario, session, "ps-q1", "oui");
    session = resetDiagnostic(scenario.id);

    expect(session.steps).toHaveLength(0);
    expect(getCurrentQuestion(scenario, session)?.id).toBe(scenario.startQuestionId);
  });
});
