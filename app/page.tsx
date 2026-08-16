import SafetyWarning from "@/components/diagnostic/SafetyWarning";
import SymptomSelector from "@/components/diagnostic/SymptomSelector";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10">
      <header>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50">Recherche de panne électrique</h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Sélectionnez le symptôme constaté pour commencer le diagnostic.
        </p>
      </header>

      <SymptomSelector />

      <SafetyWarning />
    </div>
  );
}
