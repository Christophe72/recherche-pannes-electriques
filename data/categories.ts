export type SymptomLink = {
  label: string;
  scenarioId?: string;
};

export type DiagnosticCategory = {
  id: string;
  title: string;
  symptoms: SymptomLink[];
};

export const categories: DiagnosticCategory[] = [
  {
    id: "eclairage",
    title: "Éclairage",
    symptoms: [
      { label: "Une lampe ne fonctionne plus", scenarioId: "lampe-simple" },
      { label: "Plusieurs lampes ne fonctionnent plus" },
      { label: "L'éclairage clignote" },
      { label: "Le disjoncteur éclairage déclenche", scenarioId: "disjoncteur-declenche" },
      { label: "Un interrupteur ne commande plus la lampe" },
      { label: "Un télérupteur ne fonctionne plus" },
    ],
  },
  {
    id: "prises",
    title: "Prises",
    symptoms: [
      { label: "Une prise ne fonctionne plus", scenarioId: "prise-simple" },
      { label: "Plusieurs prises ne fonctionnent plus", scenarioId: "prises-multiples" },
      { label: "Une prise fonctionne par intermittence" },
      { label: "Le disjoncteur du circuit prises déclenche", scenarioId: "disjoncteur-declenche" },
      { label: "Présence de tension anormale" },
    ],
  },
  {
    id: "tableau",
    title: "Tableau électrique",
    symptoms: [
      { label: "Un disjoncteur déclenche", scenarioId: "disjoncteur-declenche" },
      { label: "Le différentiel déclenche", scenarioId: "differentiel-declenche" },
      { label: "Impossible de réarmer un disjoncteur" },
      { label: "Coupure complète de l'installation" },
      { label: "Un circuit n'est plus alimenté" },
    ],
  },
  {
    id: "appareils",
    title: "Appareils",
    symptoms: [
      { label: "Un appareil fait déclencher le disjoncteur", scenarioId: "disjoncteur-declenche" },
      { label: "Un appareil fait déclencher le différentiel", scenarioId: "differentiel-declenche" },
      { label: "Un appareil n'est plus alimenté" },
    ],
  },
  {
    id: "autres",
    title: "Autres",
    symptoms: [
      { label: "Panne intermittente" },
      { label: "Odeur de brûlé" },
      { label: "Échauffement" },
      { label: "Bruit inhabituel" },
      { label: "Tension instable" },
    ],
  },
];
