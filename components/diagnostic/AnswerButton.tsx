type AnswerVariant = "default" | "affirmative" | "negative";

type AnswerButtonProps = {
  label: string;
  onClick: () => void;
  variant?: AnswerVariant;
};

const VARIANT_STYLES: Record<AnswerVariant, string> = {
  default:
    "border-zinc-300 bg-white text-zinc-900 hover:border-blue-500 hover:bg-blue-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-blue-500 dark:hover:bg-blue-950",
  affirmative:
    "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-100",
  negative:
    "border-red-300 bg-red-50 text-red-900 hover:bg-red-100 dark:border-red-800 dark:bg-red-950 dark:text-red-100",
};

export default function AnswerButton({ label, onClick, variant = "default" }: AnswerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl border-2 px-6 py-4 text-left text-lg font-semibold shadow-sm transition-colors active:scale-[0.99] ${VARIANT_STYLES[variant]}`}
    >
      {label}
    </button>
  );
}
