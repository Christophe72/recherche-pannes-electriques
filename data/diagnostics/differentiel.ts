import type { DiagnosticScenario } from "@/types/diagnostic";

export const differentielDeclencheScenario: DiagnosticScenario = {
  id: "differentiel-declenche",
  category: "Tableau électrique",
  title: "Le différentiel déclenche",
  description: "Le dispositif différentiel du tableau se déclenche.",
  startQuestionId: "df-q1",
  questions: [
    {
      id: "df-q1",
      text: "Le différentiel peut-il être réarmé lorsque tous les disjoncteurs divisionnaires sont coupés ?",
      why: "Si le différentiel ne peut pas être réarmé même sans aucun circuit branché, le défaut se situe sur le différentiel lui-même ou en amont, et non sur l'un des circuits.",
      answers: [
        { label: "Non", value: "non", resultId: "df-r-defaut-differentiel" },
        { label: "Oui", value: "oui", nextQuestionId: "df-q2" },
      ],
    },
    {
      id: "df-q2",
      text: "En réenclenchant les circuits un par un, le différentiel déclenche-t-il lorsqu'un circuit particulier est remis en service ?",
      answers: [
        { label: "Non, il tient avec tous les circuits", value: "non", resultId: "df-r-cumul-fuites" },
        { label: "Oui", value: "oui", nextQuestionId: "df-q3" },
      ],
    },
    {
      id: "df-q3",
      text: "Quel type de circuit provoque le déclenchement ?",
      answers: [
        { label: "Prises ou éclairage", value: "prises-eclairage", nextQuestionId: "df-q4" },
        { label: "Appareil fixe (chauffe-eau, plaque, four...)", value: "appareil-fixe", nextQuestionId: "df-q5" },
        { label: "Circuit extérieur ou zone humide", value: "exterieur", nextQuestionId: "df-q6" },
        { label: "Je ne sais pas", value: "inconnu", resultId: "df-r-methode" },
      ],
    },
    {
      id: "df-q4",
      text: "Débranchez tous les appareils connectés à ce circuit puis réarmez le différentiel. Tient-il ?",
      answers: [
        { label: "Oui, il tient", value: "oui", resultId: "df-r-appareil-branche" },
        { label: "Non, il redéclenche", value: "non", resultId: "df-r-cablage-fixe" },
      ],
    },
    {
      id: "df-q5",
      text: "Le déclenchement survient-il uniquement lorsque cet appareil fixe fonctionne ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "df-r-appareil-fixe" },
        { label: "Non", value: "non", resultId: "df-r-continuer-circuit" },
      ],
    },
    {
      id: "df-q6",
      text: "Le déclenchement est-il plus fréquent par temps humide ou pluvieux ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "df-r-humidite" },
        { label: "Non", value: "non", resultId: "df-r-isolement-exterieur" },
      ],
    },
  ],
  results: [
    {
      id: "df-r-defaut-differentiel",
      title: "Défaut sur le différentiel ou en amont",
      description: "Le différentiel ne peut pas être réarmé même lorsque tous les circuits sont coupés.",
      probableCauses: [
        { label: "Différentiel défectueux", probability: 30 },
        { label: "Défaut en amont du différentiel", probability: 30 },
        { label: "Problème de câblage", probability: 20 },
        { label: "Défaut neutre/terre nécessitant investigation", probability: 20 },
      ],
      checks: ["Ne jamais neutraliser ou shunter le différentiel", "Faire contrôler l'installation par un professionnel"],
      recommendation: "Faites contrôler le différentiel et le raccordement en amont par un professionnel.",
      priorityZone: "Différentiel et raccordement amont",
      severity: "danger",
    },
    {
      id: "df-r-cumul-fuites",
      title: "Cumul de courants de fuite ou faux contact",
      description: "Le différentiel tient lorsque les circuits sont réenclenchés un par un, mais avait déclenché avec tous les circuits en service.",
      probableCauses: [
        { label: "Cumul de petits courants de fuite sur plusieurs circuits", probability: 50 },
        { label: "Faux contact temporaire", probability: 30 },
        { label: "Cause non reproduite lors du contrôle", probability: 20 },
      ],
      checks: [
        "Surveiller une éventuelle récidive",
        "Réenclencher progressivement en espaçant les circuits dans le temps si le déclenchement réapparaît",
      ],
      recommendation: "Surveillez l'installation ; si le déclenchement se reproduit, reprenez ce diagnostic circuit par circuit.",
      severity: "medium",
    },
    {
      id: "df-r-methode",
      title: "Identification du circuit à poursuivre",
      description: "Le circuit responsable du déclenchement n'a pas encore été identifié précisément.",
      probableCauses: [],
      checks: ["Réenclencher les circuits un par un méthodiquement, en observant lequel provoque le déclenchement"],
      recommendation: "Identifiez précisément le circuit en cause avant de poursuivre.",
      priorityZone: "Tableau électrique",
      severity: "info",
    },
    {
      id: "df-r-appareil-branche",
      title: "Appareil branché en défaut d'isolement",
      description: "Le différentiel tient lorsque tous les appareils du circuit sont débranchés.",
      probableCauses: [
        { label: "Appareil défectueux ou humide", probability: 45 },
        { label: "Câble d'alimentation de l'appareil endommagé", probability: 30 },
        { label: "Chargeur ou multiprise défectueux", probability: 25 },
      ],
      checks: [
        "Rebrancher les appareils un par un pour identifier le responsable",
        "Faire contrôler ou remplacer l'appareil suspect",
      ],
      recommendation: "Identifiez l'appareil en défaut en le rebranchant isolément, puis faites-le contrôler ou remplacer.",
      priorityZone: "Appareils branchés sur le circuit",
      severity: "medium",
    },
    {
      id: "df-r-cablage-fixe",
      title: "Défaut d'isolement sur le câblage fixe",
      description: "Le différentiel redéclenche même avec tous les appareils débranchés du circuit.",
      probableCauses: [
        { label: "Câble endommagé (percé, rongé, écrasé)", probability: 35 },
        { label: "Connexion humide", probability: 25 },
        { label: "Boîte de dérivation détériorée", probability: 20 },
        { label: "Conducteur en contact avec une partie métallique", probability: 20 },
      ],
      checks: [
        "Ne pas réutiliser le circuit avant contrôle",
        "Inspecter visuellement le parcours du câble si accessible",
        "Faire réaliser un contrôle d'isolement par un professionnel",
      ],
      recommendation: "Faites contrôler le câblage fixe du circuit par un professionnel avant toute remise en service.",
      priorityZone: "Câblage fixe du circuit",
      severity: "danger",
    },
    {
      id: "df-r-appareil-fixe",
      title: "Appareil fixe en défaut d'isolement",
      description: "Le déclenchement ne survient que lorsque cet appareil fixe fonctionne.",
      probableCauses: [
        { label: "Résistance ou élément chauffant défectueux", probability: 40 },
        { label: "Moteur humide ou défectueux", probability: 35 },
        { label: "Câble d'alimentation endommagé", probability: 25 },
      ],
      checks: [
        "Débrancher ou couper l'appareil et tester le circuit seul",
        "Faire contrôler ou remplacer l'appareil",
        "Ne jamais forcer le réarmement avec l'appareil branché",
      ],
      recommendation: "Faites contrôler ou remplacer l'appareil fixe identifié comme responsable.",
      priorityZone: "Appareil fixe concerné",
      severity: "high",
    },
    {
      id: "df-r-continuer-circuit",
      title: "Défaut à isoler plus précisément sur ce circuit",
      description: "Le déclenchement ne semble pas limité au fonctionnement de cet appareil fixe.",
      probableCauses: [],
      checks: ["Poursuivre l'isolement circuit par circuit sur ce départ"],
      recommendation: "Poursuivez la méthode d'isolement pour identifier précisément la cause.",
      severity: "info",
    },
    {
      id: "df-r-humidite",
      title: "Défaut d'isolement lié à l'humidité",
      description: "Le déclenchement est plus fréquent par temps humide ou pluvieux.",
      probableCauses: [
        { label: "Infiltration d'eau dans un boîtier extérieur", probability: 40 },
        { label: "Câble endommagé exposé à l'humidité", probability: 35 },
        { label: "Prise ou luminaire extérieur non étanche", probability: 25 },
      ],
      checks: [
        "Inspecter les équipements extérieurs hors tension",
        "Contrôler l'étanchéité des boîtiers et prises",
        "Faire réaliser un contrôle d'isolement par un professionnel",
      ],
      recommendation: "Faites contrôler l'étanchéité et l'isolement des équipements extérieurs par un professionnel.",
      priorityZone: "Installations extérieures",
      severity: "high",
    },
    {
      id: "df-r-isolement-exterieur",
      title: "Défaut d'isolement sur le circuit extérieur",
      description: "Le circuit extérieur ou de zone humide est en cause, sans lien évident avec l'humidité ambiante.",
      probableCauses: [
        { label: "Défaut d'isolement sur le circuit extérieur", probability: 60 },
        { label: "Câble ou équipement détérioré", probability: 40 },
      ],
      checks: ["Inspecter les équipements extérieurs hors tension", "Faire réaliser un contrôle d'isolement par un professionnel"],
      recommendation: "Faites contrôler le circuit extérieur par un professionnel.",
      priorityZone: "Installations extérieures",
      severity: "medium",
    },
  ],
};
