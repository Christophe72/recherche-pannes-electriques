import type { DiagnosticScenario } from "@/types/diagnostic";

export const appareilNonAlimenteScenario: DiagnosticScenario = {
  id: "appareil-non-alimente",
  category: "Appareils",
  title: "Un appareil n'est plus alimenté",
  description: "Un appareil branché ne reçoit plus de courant, sans que le disjoncteur ou le différentiel n'ait déclenché.",
  startQuestionId: "an-q1",
  questions: [
    {
      id: "an-q1",
      text: "La prise ou le point d'alimentation de cet appareil est-il alimenté, testé avec un autre appareil ou une lampe témoin ?",
      why: "Cela permet de savoir si le problème vient de l'installation électrique ou de l'appareil lui-même.",
      answers: [
        { label: "Non, la prise n'est pas alimentée", value: "non", resultId: "an-r-prise-en-cause" },
        { label: "Oui, la prise est alimentée", value: "oui", nextQuestionId: "an-q2" },
      ],
    },
    {
      id: "an-q2",
      text: "Le câble d'alimentation de l'appareil est-il en bon état visuellement (pas de coupure, écrasement, traces de chaleur) ?",
      answers: [
        { label: "Non", value: "non", resultId: "an-r-cable-endommage" },
        { label: "Oui", value: "oui", nextQuestionId: "an-q3" },
      ],
    },
    {
      id: "an-q3",
      text: "L'appareil dispose-t-il d'un fusible interne ou d'une protection accessible (prise avec fusible, multiprise avec interrupteur ou fusible) ?",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "an-q4" },
        { label: "Non", value: "non", nextQuestionId: "an-q5" },
      ],
    },
    {
      id: "an-q4",
      text: "Ce fusible ou cette protection est-il en bon état ou correctement réarmé ?",
      answers: [
        { label: "Non", value: "non", resultId: "an-r-fusible-a-remplacer" },
        { label: "Oui", value: "oui", nextQuestionId: "an-q5" },
      ],
    },
    {
      id: "an-q5",
      text: "Un voyant, un écran ou un bruit indique-t-il que l'appareil reçoit du courant, même partiellement ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "an-r-panne-interne" },
        { label: "Non, aucun signe de vie", value: "non", resultId: "an-r-panne-complete" },
      ],
    },
  ],
  results: [
    {
      id: "an-r-prise-en-cause",
      title: "Le point d'alimentation n'est pas fonctionnel",
      description: "La prise ou le point d'alimentation testé n'est pas alimenté : le défaut se situe côté installation.",
      probableCauses: [],
      checks: ["Utiliser le diagnostic correspondant à la prise ou au circuit concerné"],
      recommendation: "Reprenez avec le diagnostic \"Une prise ne fonctionne plus\" (ou le diagnostic du circuit concerné).",
      severity: "info",
    },
    {
      id: "an-r-cable-endommage",
      title: "Câble d'alimentation endommagé",
      description: "Le câble d'alimentation de l'appareil présente des signes de détérioration visibles.",
      probableCauses: [
        { label: "Câble percé, écrasé ou rongé", probability: 60 },
        { label: "Câble endommagé par la chaleur", probability: 40 },
      ],
      checks: ["Ne pas utiliser l'appareil dans cet état", "Faire remplacer le câble par un professionnel ou un réparateur qualifié"],
      recommendation: "N'utilisez pas l'appareil tant que le câble n'a pas été remplacé.",
      priorityZone: "Câble d'alimentation de l'appareil",
      severity: "danger",
    },
    {
      id: "an-r-fusible-a-remplacer",
      title: "Fusible ou protection interne à remplacer ou réarmer",
      description: "Le fusible ou la protection accessible de l'appareil n'est pas en bon état.",
      probableCauses: [
        { label: "Fusible grillé", probability: 70 },
        { label: "Protection interne déclenchée", probability: 30 },
      ],
      checks: ["Remplacer le fusible par un modèle de calibre identique", "Réarmer la protection si elle en dispose"],
      recommendation: "Remplacez le fusible ou réarmez la protection, puis retestez l'appareil.",
      priorityZone: "Fusible ou protection de l'appareil",
      severity: "low",
    },
    {
      id: "an-r-panne-interne",
      title: "Panne interne de l'appareil",
      description: "L'appareil est alimenté et donne des signes de vie, mais ne fonctionne pas correctement.",
      probableCauses: [{ label: "Composant interne défaillant", probability: 80 }, { label: "Panne électronique interne", probability: 20 }],
      checks: ["Consulter la documentation de l'appareil", "Faire contrôler l'appareil par un réparateur qualifié pour ce type d'équipement"],
      recommendation: "Le défaut est interne à l'appareil, en dehors du périmètre électrique du bâtiment : faites-le contrôler par un réparateur spécialisé.",
      severity: "info",
    },
    {
      id: "an-r-panne-complete",
      title: "Panne complète probable de l'appareil",
      description: "L'appareil est correctement alimenté mais ne montre aucun signe de fonctionnement.",
      probableCauses: [
        { label: "Alimentation interne de l'appareil défaillante", probability: 55 },
        { label: "Composant majeur défaillant", probability: 45 },
      ],
      checks: ["Faire contrôler l'appareil par un professionnel qualifié pour ce type d'équipement"],
      recommendation: "Faites contrôler l'appareil par un réparateur qualifié : le problème est probablement interne à l'appareil.",
      severity: "info",
    },
  ],
};
