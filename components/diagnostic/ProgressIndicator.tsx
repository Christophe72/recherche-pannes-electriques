type ProgressIndicatorProps = {
  current: number;
  estimatedTotal: number;
};

export default function ProgressIndicator({ current, estimatedTotal }: ProgressIndicatorProps) {
  const percent = Math.min(100, Math.round((current / estimatedTotal) * 100));

  return (
    <div className="w-full">
      <p className="mb-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
        Question {current} sur environ {estimatedTotal}
      </p>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
