import { notFound } from "next/navigation";
import { getScenario } from "@/lib/diagnostic/engine";
import DiagnosticRunner from "@/components/diagnostic/DiagnosticRunner";

export default async function DiagnosticScenarioPage(props: PageProps<"/diagnostic/[scenarioId]">) {
  const { scenarioId } = await props.params;
  const scenario = getScenario(scenarioId);

  if (!scenario) {
    notFound();
  }

  return <DiagnosticRunner scenario={scenario} />;
}
