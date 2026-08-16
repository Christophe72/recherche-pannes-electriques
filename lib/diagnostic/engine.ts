import type {
  DiagnosticQuestion,
  DiagnosticResult,
  DiagnosticScenario,
  DiagnosticSession,
  DiagnosticStep,
} from "@/types/diagnostic";
import { scenarios } from "@/data/diagnostics";

export function getScenario(scenarioId: string): DiagnosticScenario | undefined {
  return scenarios[scenarioId];
}

export function getQuestion(scenario: DiagnosticScenario, questionId: string): DiagnosticQuestion | undefined {
  return scenario.questions.find((question) => question.id === questionId);
}

export function getResult(scenario: DiagnosticScenario, resultId: string): DiagnosticResult | undefined {
  return scenario.results.find((result) => result.id === resultId);
}

export function getNextQuestion(
  scenario: DiagnosticScenario,
  questionId: string,
  answerValue: string
): DiagnosticQuestion | undefined {
  const question = getQuestion(scenario, questionId);
  const answer = question?.answers.find((candidate) => candidate.value === answerValue);
  if (!answer?.nextQuestionId) return undefined;
  return getQuestion(scenario, answer.nextQuestionId);
}

export function resetDiagnostic(scenarioId: string): DiagnosticSession {
  return { scenarioId, steps: [] };
}

export function answerQuestion(
  scenario: DiagnosticScenario,
  session: DiagnosticSession,
  questionId: string,
  answerValue: string
): DiagnosticSession {
  const existingIndex = session.steps.findIndex((step) => step.questionId === questionId);
  const priorSteps = existingIndex === -1 ? session.steps : session.steps.slice(0, existingIndex);
  const step: DiagnosticStep = { questionId, answerValue };
  return { ...session, steps: [...priorSteps, step] };
}

export function goBack(session: DiagnosticSession): DiagnosticSession {
  if (session.steps.length === 0) return session;
  return { ...session, steps: session.steps.slice(0, -1) };
}

export function goToStep(session: DiagnosticSession, index: number): DiagnosticSession {
  if (index <= 0) return { ...session, steps: [] };
  return { ...session, steps: session.steps.slice(0, index) };
}

function getLastAnswer(scenario: DiagnosticScenario, session: DiagnosticSession) {
  if (session.steps.length === 0) return undefined;
  const lastStep = session.steps[session.steps.length - 1];
  const question = getQuestion(scenario, lastStep.questionId);
  return question?.answers.find((answer) => answer.value === lastStep.answerValue);
}

export function getCurrentQuestion(
  scenario: DiagnosticScenario,
  session: DiagnosticSession
): DiagnosticQuestion | undefined {
  if (session.steps.length === 0) return getQuestion(scenario, scenario.startQuestionId);
  const answer = getLastAnswer(scenario, session);
  if (!answer?.nextQuestionId) return undefined;
  return getQuestion(scenario, answer.nextQuestionId);
}

export function getCurrentResult(
  scenario: DiagnosticScenario,
  session: DiagnosticSession
): DiagnosticResult | undefined {
  const answer = getLastAnswer(scenario, session);
  if (!answer?.resultId) return undefined;
  return getResult(scenario, answer.resultId);
}

export function isComplete(scenario: DiagnosticScenario, session: DiagnosticSession): boolean {
  return getCurrentResult(scenario, session) !== undefined;
}

export type StepSummary = {
  questionId: string;
  questionText: string;
  answerValue: string;
  answerLabel: string;
};

export function getStepSummaries(scenario: DiagnosticScenario, session: DiagnosticSession): StepSummary[] {
  return session.steps.map((step) => {
    const question = getQuestion(scenario, step.questionId);
    const answer = question?.answers.find((candidate) => candidate.value === step.answerValue);
    return {
      questionId: step.questionId,
      questionText: question?.text ?? step.questionId,
      answerValue: step.answerValue,
      answerLabel: answer?.label ?? step.answerValue,
    };
  });
}

const MAX_SCENARIO_DEPTH = 30;

export function estimateTotalQuestions(scenario: DiagnosticScenario): number {
  const pathLengths: number[] = [];

  function walk(questionId: string, depth: number, visited: Set<string>) {
    if (depth > MAX_SCENARIO_DEPTH || visited.has(questionId)) return;
    const question = getQuestion(scenario, questionId);
    if (!question) return;
    const nextVisited = new Set(visited).add(questionId);
    for (const answer of question.answers) {
      if (answer.resultId) {
        pathLengths.push(depth + 1);
      } else if (answer.nextQuestionId) {
        walk(answer.nextQuestionId, depth + 1, nextVisited);
      }
    }
  }

  walk(scenario.startQuestionId, 0, new Set());
  if (pathLengths.length === 0) return 1;
  const average = pathLengths.reduce((sum, length) => sum + length, 0) / pathLengths.length;
  return Math.max(1, Math.round(average));
}

export type DiagnosticProgress = {
  current: number;
  estimatedTotal: number;
};

export function getProgress(scenario: DiagnosticScenario, session: DiagnosticSession): DiagnosticProgress {
  const current = session.steps.length + 1;
  const estimatedTotal = estimateTotalQuestions(scenario);
  return { current, estimatedTotal: Math.max(current, estimatedTotal) };
}

export function validateScenario(scenario: DiagnosticScenario): string[] {
  const errors: string[] = [];
  const questionIds = new Set(scenario.questions.map((question) => question.id));
  const resultIds = new Set(scenario.results.map((result) => result.id));

  if (!questionIds.has(scenario.startQuestionId)) {
    errors.push(`startQuestionId "${scenario.startQuestionId}" introuvable parmi les questions`);
  }

  const reachableQuestions = new Set<string>();
  const reachableResults = new Set<string>();

  function visit(questionId: string) {
    if (reachableQuestions.has(questionId)) return;
    reachableQuestions.add(questionId);
    const question = scenario.questions.find((candidate) => candidate.id === questionId);
    if (!question) return;
    for (const answer of question.answers) {
      if (answer.nextQuestionId) visit(answer.nextQuestionId);
      if (answer.resultId) reachableResults.add(answer.resultId);
    }
  }
  if (questionIds.has(scenario.startQuestionId)) visit(scenario.startQuestionId);

  for (const question of scenario.questions) {
    if (question.answers.length === 0) {
      errors.push(`La question "${question.id}" n'a aucune réponse`);
    }
    for (const answer of question.answers) {
      const hasNext = Boolean(answer.nextQuestionId);
      const hasResult = Boolean(answer.resultId);
      if (hasNext === hasResult) {
        errors.push(
          `La réponse "${answer.label}" de la question "${question.id}" doit mener soit à une question, soit à un résultat`
        );
      }
      if (hasNext && !questionIds.has(answer.nextQuestionId as string)) {
        errors.push(`La question "${question.id}" pointe vers une question inconnue "${answer.nextQuestionId}"`);
      }
      if (hasResult && !resultIds.has(answer.resultId as string)) {
        errors.push(`La question "${question.id}" pointe vers un résultat inconnu "${answer.resultId}"`);
      }
    }
    if (!reachableQuestions.has(question.id)) {
      errors.push(`La question "${question.id}" n'est jamais atteinte depuis la question de départ`);
    }
  }

  for (const result of scenario.results) {
    if (!reachableResults.has(result.id)) {
      errors.push(`Le résultat "${result.id}" n'est jamais atteint`);
    }
  }

  return errors;
}
