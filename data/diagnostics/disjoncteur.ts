import type { DiagnosticScenario } from "@/types/diagnostic";

export const disjoncteurDeclencheScenario: DiagnosticScenario = {
  id: "disjoncteur-declenche",
  category: "Tableau électrique",
  title: "Un disjoncteur déclenche",
  description: "Un disjoncteur du tableau se déclenche ou refuse de rester enclenché.",
  startQuestionId: "dj-q1",
  questions: [
    {
      id: "dj-q1",
      text: "S'agit-il du disjoncteur général (en tête de tableau) ou d'un disjoncteur divisionnaire (circuit spécifique) ?",
      help: "Le disjoncteur général coupe l'ensemble de l'installation ; un disjoncteur divisionnaire ne coupe qu'un circuit particulier.",
      why: "La méthode de recherche diffère selon qu'il s'agit du disjoncteur général ou d'un disjoncteur divisionnaire.",
      answers: [
        { label: "Disjoncteur divisionnaire", value: "divisionnaire", nextQuestionId: "dj-q2" },
        { label: "Disjoncteur général", value: "general", nextQuestionId: "dj-q6" },
      ],
    },
    {
      id: "dj-q2",
      text: "Pouvez-vous réarmer ce disjoncteur ?",
      answers: [
        { label: "Non, il refuse de rester enclenché", value: "non", resultId: "dj-r-bloque" },
        { label: "Oui", value: "oui", nextQuestionId: "dj-q3" },
      ],
    },
    {
      id: "dj-q3",
      text: "Le disjoncteur redéclenche-t-il immédiatement en le réarmant, avant même d'avoir rebranché un appareil ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "dj-r-court-circuit" },
        { label: "Non", value: "non", nextQuestionId: "dj-q4" },
      ],
    },
    {
      id: "dj-q4",
      text: "En rebranchant les appareils un par un, le déclenchement survient-il en branchant un appareil particulier ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "dj-r-appareil" },
        { label: "Non", value: "non", nextQuestionId: "dj-q5" },
      ],
    },
    {
      id: "dj-q5",
      text: "Le déclenchement survient-il plutôt après un certain temps de fonctionnement qu'immédiatement ?",
      answers: [
        { label: "Oui, après un certain temps", value: "oui", resultId: "dj-r-surcharge-thermique" },
        { label: "Non, sans schéma évident", value: "non", resultId: "dj-r-intermittent" },
      ],
    },
    {
      id: "dj-q6",
      text: "Avez-vous coupé tous les disjoncteurs divisionnaires puis réarmé le disjoncteur général seul ?",
      answers: [
        { label: "Non", value: "non", resultId: "dj-r-procedure" },
        { label: "Oui", value: "oui", nextQuestionId: "dj-q7" },
      ],
    },
    {
      id: "dj-q7",
      text: "Le disjoncteur général tient-il lorsque tous les divisionnaires sont coupés ?",
      answers: [
        { label: "Non", value: "non", resultId: "dj-r-defaut-general" },
        { label: "Oui", value: "oui", resultId: "dj-r-defaut-divisionnaire" },
      ],
    },
  ],
  results: [
    {
      id: "dj-r-bloque",
      title: "Disjoncteur bloqué ou défaut franc persistant",
      description: "Le disjoncteur refuse de rester enclenché.",
      probableCauses: [
        { label: "Défaut franc persistant (court-circuit)", probability: 50 },
        { label: "Disjoncteur défectueux", probability: 30 },
        { label: "Défaut grave en amont", probability: 20 },
      ],
      checks: [
        "Ne pas forcer le réarmement",
        "Couper le disjoncteur général si nécessaire",
        "Faire contrôler l'installation par un professionnel",
      ],
      recommendation: "N'insistez pas et faites contrôler l'installation par un professionnel.",
      priorityZone: "Disjoncteur et circuit concerné",
      severity: "high",
    },
    {
      id: "dj-r-court-circuit",
      title: "Court-circuit probable",
      description: "Le disjoncteur redéclenche immédiatement, même sans appareil rebranché.",
      probableCauses: [
        { label: "Court-circuit franc", probability: 45 },
        { label: "Câble endommagé", probability: 30 },
        { label: "Défaut d'isolement grave", probability: 25 },
      ],
      checks: [
        "Débrancher tous les appareils du circuit avant tout nouveau réarmement",
        "Ne pas réarmer plusieurs fois de suite",
        "Faire contrôler l'installation par un professionnel",
      ],
      recommendation: "Isolez le circuit et faites contrôler l'installation par un professionnel avant toute remise en service.",
      priorityZone: "Câblage du circuit",
      severity: "danger",
    },
    {
      id: "dj-r-appareil",
      title: "Appareil défectueux ou consommation excessive",
      description: "Le déclenchement survient précisément lors du branchement d'un appareil particulier.",
      probableCauses: [
        { label: "Appareil défectueux", probability: 45 },
        { label: "Appareil trop puissant pour le circuit", probability: 30 },
        { label: "Cumul de charges", probability: 25 },
      ],
      checks: [
        "Tester l'appareil isolément sur un autre circuit",
        "Vérifier sa puissance par rapport au calibre du disjoncteur",
        "Répartir les charges si nécessaire",
      ],
      recommendation: "Faites contrôler ou remplacer l'appareil identifié comme responsable.",
      priorityZone: "Appareil branché sur le circuit",
      severity: "medium",
    },
    {
      id: "dj-r-surcharge-thermique",
      title: "Surcharge thermique du circuit",
      description: "Le déclenchement survient après un certain temps de fonctionnement.",
      probableCauses: [
        { label: "Surcharge cumulée du circuit", probability: 45 },
        { label: "Échauffement d'un câble ou d'une connexion", probability: 30 },
        { label: "Disjoncteur sensible à la chaleur ambiante", probability: 25 },
      ],
      checks: [
        "Réduire le nombre d'appareils utilisés simultanément",
        "Vérifier la section des câbles par rapport à la charge",
        "Contrôler l'échauffement des connexions",
      ],
      recommendation: "Réduisez la charge simultanée et contrôlez l'échauffement des connexions du circuit.",
      priorityZone: "Répartition des charges et connexions du circuit",
      severity: "medium",
    },
    {
      id: "dj-r-intermittent",
      title: "Déclenchement intermittent",
      description: "Le déclenchement ne suit pas de schéma évident.",
      probableCauses: [
        { label: "Faux contact", probability: 35 },
        { label: "Disjoncteur fatigué", probability: 30 },
        { label: "Humidité", probability: 20 },
        { label: "Cause non reproduite lors du contrôle", probability: 15 },
      ],
      checks: [
        "Noter les circonstances du déclenchement (météo, appareil en cours, heure)",
        "Contrôler les connexions du circuit",
        "Envisager le remplacement du disjoncteur en cas de récidive",
      ],
      recommendation: "Surveillez les circonstances des déclenchements et contrôlez les connexions ainsi que l'état du disjoncteur.",
      priorityZone: "Connexions du circuit et disjoncteur",
      severity: "medium",
    },
    {
      id: "dj-r-procedure",
      title: "Procédure de test à suivre",
      description: "Le disjoncteur général n'a pas encore été testé isolément des divisionnaires.",
      probableCauses: [],
      checks: [
        "Couper tous les disjoncteurs divisionnaires",
        "Réarmer le disjoncteur général seul",
        "Réenclencher ensuite les divisionnaires un par un en observant",
      ],
      recommendation: "Suivez cette procédure avant de poursuivre le diagnostic.",
      priorityZone: "Tableau électrique",
      severity: "info",
    },
    {
      id: "dj-r-defaut-general",
      title: "Défaut sur le disjoncteur général ou l'arrivée",
      description: "Le disjoncteur général ne tient pas, même sans aucun divisionnaire réenclenché.",
      probableCauses: [
        { label: "Défaut sur le disjoncteur général", probability: 35 },
        { label: "Défaut sur l'arrivée ou le raccordement principal", probability: 35 },
        { label: "Défaut sur le tableau lui-même", probability: 30 },
      ],
      checks: [
        "Ne pas insister",
        "Vérifier le raccordement principal si vous en avez la compétence",
        "Faire appel à un professionnel ou au gestionnaire du réseau",
      ],
      recommendation: "Faites contrôler l'arrivée et le disjoncteur général par un professionnel.",
      priorityZone: "Disjoncteur général et arrivée",
      severity: "danger",
    },
    {
      id: "dj-r-defaut-divisionnaire",
      title: "Défaut sur l'un des circuits divisionnaires",
      description: "Le disjoncteur général tient seul : le défaut se situe sur l'un des circuits divisionnaires.",
      probableCauses: [],
      checks: ["Réenclencher les disjoncteurs divisionnaires un par un en observant lequel provoque le déclenchement"],
      recommendation: "Une fois le circuit fautif identifié, reprenez ce diagnostic sur son disjoncteur divisionnaire.",
      priorityZone: "Circuits divisionnaires",
      severity: "info",
    },
  ],
};
