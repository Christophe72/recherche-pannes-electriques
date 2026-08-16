import type { Severity } from "@/types/diagnostic";

const SEVERITY_STYLES: Record<Severity, string> = {
  info: "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-100",
  low: "border-sky-300 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-100",
  medium:
    "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100",
  high: "border-orange-300 bg-orange-50 text-orange-900 dark:border-orange-800 dark:bg-orange-950 dark:text-orange-100",
  danger: "border-red-400 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950 dark:text-red-100",
};

const SEVERITY_LABELS: Record<Severity, string> = {
  info: "Information",
  low: "Attention",
  medium: "Important",
  high: "Important",
  danger: "Danger",
};

type SafetyWarningProps = {
  severity?: Severity;
  message?: string;
};

export default function SafetyWarning({ severity = "info", message }: SafetyWarningProps) {
  return (
    <div role="alert" className={`rounded-lg border p-4 text-sm leading-relaxed ${SEVERITY_STYLES[severity]}`}>
      <p className="font-semibold">{SEVERITY_LABELS[severity]}</p>
      <p className="mt-1">
        {message ??
          "Cet outil est une aide au diagnostic destinée à des personnes compétentes en électricité. Toute mesure doit être réalisée avec un appareil adapté et dans le respect des procédures de sécurité. Privilégiez les contrôles hors tension. Ne contournez jamais une protection et ne neutralisez jamais un différentiel ou un dispositif de sécurité."}
      </p>
    </div>
  );
}
