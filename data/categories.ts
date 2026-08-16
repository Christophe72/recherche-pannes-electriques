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
      { label: "Plusieurs lampes ne fonctionnent plus", scenarioId: "lampes-multiples" },
      { label: "L'éclairage clignote", scenarioId: "eclairage-clignote" },
      { label: "Le disjoncteur éclairage déclenche", scenarioId: "disjoncteur-declenche" },
      { label: "Un interrupteur ne commande plus la lampe", scenarioId: "interrupteur-simple" },
      { label: "Un télérupteur ne fonctionne plus", scenarioId: "telerupteur-simple" },
    ],
  },
  {
    id: "prises",
    title: "Prises",
    symptoms: [
      { label: "Une prise ne fonctionne plus", scenarioId: "prise-simple" },
      { label: "Plusieurs prises ne fonctionnent plus", scenarioId: "prises-multiples" },
      { label: "Une prise fonctionne par intermittence", scenarioId: "prise-intermittente" },
      { label: "Le disjoncteur du circuit prises déclenche", scenarioId: "disjoncteur-declenche" },
      { label: "Présence de tension anormale", scenarioId: "tension-anormale" },
    ],
  },
  {
    id: "tableau",
    title: "Tableau électrique",
    symptoms: [
      { label: "Un disjoncteur déclenche", scenarioId: "disjoncteur-declenche" },
      { label: "Le différentiel déclenche", scenarioId: "differentiel-declenche" },
      { label: "Impossible de réarmer un disjoncteur", scenarioId: "disjoncteur-declenche" },
      { label: "Coupure complète de l'installation", scenarioId: "coupure-generale" },
      { label: "Un circuit n'est plus alimenté", scenarioId: "circuit-non-alimente" },
    ],
  },
  {
    id: "appareils",
    title: "Appareils",
    symptoms: [
      { label: "Un appareil fait déclencher le disjoncteur", scenarioId: "disjoncteur-declenche" },
      { label: "Un appareil fait déclencher le différentiel", scenarioId: "differentiel-declenche" },
      { label: "Un appareil n'est plus alimenté", scenarioId: "appareil-non-alimente" },
    ],
  },
  {
    id: "autres",
    title: "Autres",
    symptoms: [
      { label: "Panne intermittente", scenarioId: "panne-intermittente" },
      { label: "Odeur de brûlé", scenarioId: "odeur-brule" },
      { label: "Échauffement", scenarioId: "echauffement" },
      { label: "Bruit inhabituel", scenarioId: "bruit-inhabituel" },
      { label: "Tension instable", scenarioId: "tension-instable" },
    ],
  },
];
