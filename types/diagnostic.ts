export type Severity = "info" | "low" | "medium" | "high" | "danger";

export type ProbableCause = {
  label: string;
  probability: number;
};

type DiagnosticAnswerBase = {
  label: string;
  value: string;
};

export type DiagnosticAnswer =
  | (DiagnosticAnswerBase & { nextQuestionId: string; resultId?: never })
  | (DiagnosticAnswerBase & { resultId: string; nextQuestionId?: never });

export type DiagnosticQuestion = {
  id: string;
  text: string;
  help?: string;
  why?: string;
  severity?: Severity;
  answers: DiagnosticAnswer[];
};

export type DiagnosticResult = {
  id: string;
  title: string;
  description: string;
  probableCauses: ProbableCause[];
  checks: string[];
  priorityZone?: string;
  recommendation: string;
  severity: Severity;
};

export type DiagnosticScenario = {
  id: string;
  category: string;
  title: string;
  description?: string;
  startQuestionId: string;
  questions: DiagnosticQuestion[];
  results: DiagnosticResult[];
};

export type DiagnosticStep = {
  questionId: string;
  answerValue: string;
};

export type DiagnosticSession = {
  scenarioId: string;
  steps: DiagnosticStep[];
};
