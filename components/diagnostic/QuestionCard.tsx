"use client";

import { useState } from "react";
import type { DiagnosticQuestion } from "@/types/diagnostic";
import AnswerButton from "./AnswerButton";
import SafetyWarning from "./SafetyWarning";

type QuestionCardProps = {
  question: DiagnosticQuestion;
  onAnswer: (value: string) => void;
};

function answerVariant(label: string): "affirmative" | "negative" | "default" {
  const normalized = label.trim().toLowerCase();
  if (normalized.startsWith("oui")) return "affirmative";
  if (normalized.startsWith("non") && !normalized.startsWith("non vérifié")) return "negative";
  return "default";
}

export default function QuestionCard({ question, onAnswer }: QuestionCardProps) {
  const [showWhy, setShowWhy] = useState(false);

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      {question.severity && question.severity !== "info" ? (
        <div className="mb-4">
          <SafetyWarning severity={question.severity} />
        </div>
      ) : null}

      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">{question.text}</h2>

      {question.help ? <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{question.help}</p> : null}

      {question.why ? (
        <div className="mt-2">
          <button
            type="button"
            onClick={() => setShowWhy((value) => !value)}
            className="text-sm font-medium text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
          >
            Pourquoi cette question ?
          </button>
          {showWhy ? (
            <p className="mt-1 rounded-lg bg-zinc-50 p-3 text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {question.why}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="mt-6 flex flex-col gap-3">
        {question.answers.map((answer) => (
          <AnswerButton
            key={answer.value}
            label={answer.label}
            variant={answerVariant(answer.label)}
            onClick={() => onAnswer(answer.value)}
          />
        ))}
      </div>
    </div>
  );
}
