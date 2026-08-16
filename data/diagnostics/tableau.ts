import type { DiagnosticScenario } from "@/types/diagnostic";

export const coupureGeneraleScenario: DiagnosticScenario = {
  id: "coupure-generale",
  category: "Tableau électrique",
  title: "Coupure complète de l'installation",
  description: "L'ensemble de l'installation électrique est hors tension.",
  startQuestionId: "cg-q1",
  questions: [
    {
      id: "cg-q1",
      text: "Le disjoncteur général du tableau est-il en position basse (coupé) ?",
      why: "Cela permet de distinguer un déclenchement du disjoncteur général d'un déclenchement du différentiel ou d'une coupure du réseau.",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "cg-q2" },
        { label: "Non, il est enclenché", value: "non", nextQuestionId: "cg-q4" },
      ],
    },
    {
      id: "cg-q2",
      text: "Pouvez-vous réarmer le disjoncteur général ?",
      answers: [
        { label: "Non, il refuse de rester enclenché", value: "non", resultId: "cg-r-defaut-franc-general" },
        { label: "Oui", value: "oui", nextQuestionId: "cg-q3" },
      ],
    },
    {
      id: "cg-q3",
      text: "Redéclenche-t-il après réarmement ?",
      answers: [
        { label: "Non, il tient", value: "non", resultId: "cg-r-ponctuel" },
        { label: "Oui, il redéclenche", value: "oui", resultId: "cg-r-defaut-installation" },
      ],
    },
    {
      id: "cg-q4",
      text: "Le différentiel est-il également enclenché ?",
      answers: [
        { label: "Non", value: "non", resultId: "cg-r-differentiel" },
        { label: "Oui", value: "oui", nextQuestionId: "cg-q5" },
      ],
    },
    {
      id: "cg-q5",
      text: "Y a-t-il une coupure de courant chez les voisins ou dans le quartier ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "cg-r-coupure-reseau" },
        { label: "Non ou je ne sais pas", value: "non", resultId: "cg-r-defaut-branchement" },
      ],
    },
  ],
  results: [
    {
      id: "cg-r-defaut-franc-general",
      title: "Défaut franc sur le disjoncteur général ou l'installation",
      description: "Le disjoncteur général refuse de rester enclenché.",
      probableCauses: [
        { label: "Court-circuit franc sur l'installation", probability: 45 },
        { label: "Disjoncteur général défectueux", probability: 30 },
        { label: "Défaut grave en amont", probability: 25 },
      ],
      checks: ["Ne pas forcer le réarmement", "Faire contrôler l'installation en urgence par un professionnel"],
      recommendation: "N'insistez pas : faites contrôler l'installation en urgence par un professionnel.",
      priorityZone: "Disjoncteur général et installation",
      severity: "danger",
    },
    {
      id: "cg-r-ponctuel",
      title: "Déclenchement ponctuel du disjoncteur général",
      description: "Le disjoncteur général a pu être réarmé et tient.",
      probableCauses: [{ label: "Déclenchement ponctuel ou surcharge momentanée", probability: 60 }],
      checks: ["Surveiller un éventuel nouveau déclenchement"],
      recommendation: "Surveillez l'installation ; en cas de récidive, reprenez le diagnostic avec plus d'attention sur les circuits divisionnaires.",
      severity: "low",
    },
    {
      id: "cg-r-defaut-installation",
      title: "Défaut sur l'installation nécessitant une recherche méthodique",
      description: "Le disjoncteur général redéclenche après réarmement.",
      probableCauses: [
        { label: "Court-circuit sur l'un des circuits divisionnaires", probability: 50 },
        { label: "Surcharge globale de l'installation", probability: 30 },
        { label: "Défaut sur le disjoncteur général lui-même", probability: 20 },
      ],
      checks: [
        "Couper tous les disjoncteurs divisionnaires puis réarmer le général seul",
        "Utiliser le diagnostic \"Un disjoncteur déclenche\" en partant du disjoncteur général",
      ],
      recommendation: "Reprenez avec le diagnostic \"Un disjoncteur déclenche\" en partant du disjoncteur général pour isoler le circuit fautif.",
      priorityZone: "Tableau électrique",
      severity: "high",
    },
    {
      id: "cg-r-differentiel",
      title: "Le différentiel semble être en cause",
      description: "Le disjoncteur général est enclenché mais le différentiel est déclenché.",
      probableCauses: [{ label: "Déclenchement du dispositif différentiel", probability: 90 }],
      checks: ["Utiliser le diagnostic \"Le différentiel déclenche\" pour approfondir"],
      recommendation: "Reprenez avec le diagnostic \"Le différentiel déclenche\".",
      priorityZone: "Tableau électrique",
      severity: "info",
    },
    {
      id: "cg-r-coupure-reseau",
      title: "Coupure générale du réseau de distribution",
      description: "Le disjoncteur général et le différentiel sont enclenchés, et une coupure touche également le voisinage.",
      probableCauses: [{ label: "Coupure du réseau de distribution", probability: 90 }],
      checks: ["Contacter le gestionnaire de réseau pour connaître l'origine et la durée estimée de la coupure"],
      recommendation: "Il n'y a rien à contrôler côté installation : la coupure provient du réseau. Contactez le gestionnaire de réseau si besoin.",
      severity: "info",
    },
    {
      id: "cg-r-defaut-branchement",
      title: "Défaut au niveau du compteur ou du raccordement",
      description: "Le disjoncteur général et le différentiel sont enclenchés, sans coupure signalée dans le voisinage.",
      probableCauses: [
        { label: "Défaut sur le disjoncteur de branchement ou le compteur", probability: 55 },
        { label: "Défaut sur le raccordement en amont du tableau", probability: 45 },
      ],
      checks: ["Ne pas intervenir sur le compteur ou le raccordement principal soi-même", "Contacter le fournisseur d'énergie ou un professionnel"],
      recommendation: "Contactez votre fournisseur d'énergie ou un professionnel : le défaut se situe probablement en amont de votre tableau.",
      priorityZone: "Compteur et raccordement",
      severity: "high",
    },
  ],
};

export const circuitNonAlimenteScenario: DiagnosticScenario = {
  id: "circuit-non-alimente",
  category: "Tableau électrique",
  title: "Un circuit n'est plus alimenté",
  description: "Un circuit du tableau (chauffe-eau, four, VMC, etc.) n'est plus alimenté.",
  startQuestionId: "cn-q1",
  questions: [
    {
      id: "cn-q1",
      text: "Le disjoncteur de ce circuit est-il enclenché ?",
      why: "Un disjoncteur déclenché est la cause la plus fréquente et la plus simple à vérifier en premier.",
      answers: [
        { label: "Non", value: "non", nextQuestionId: "cn-q2" },
        { label: "Oui", value: "oui", nextQuestionId: "cn-q4" },
        { label: "Je ne sais pas", value: "inconnu", nextQuestionId: "cn-q2" },
      ],
    },
    {
      id: "cn-q2",
      text: "Pouvez-vous réarmer le disjoncteur ?",
      answers: [
        { label: "Non, il refuse de rester enclenché", value: "non", resultId: "cn-r-bloque" },
        { label: "Oui", value: "oui", nextQuestionId: "cn-q3" },
      ],
    },
    {
      id: "cn-q3",
      text: "Redéclenche-t-il après réarmement ?",
      answers: [
        { label: "Non, il tient", value: "non", resultId: "cn-r-ponctuel" },
        { label: "Oui, il redéclenche", value: "oui", resultId: "cn-r-defaut-circuit" },
      ],
    },
    {
      id: "cn-q4",
      text: "La tension est-elle présente en sortie du disjoncteur ?",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "cn-q5" },
        { label: "Non", value: "non", resultId: "cn-r-defaut-disjoncteur" },
        { label: "Non vérifié", value: "non-verifie", resultId: "cn-r-non-verifie-sortie" },
      ],
    },
    {
      id: "cn-q5",
      text: "La tension est-elle présente au premier point du circuit (première prise, borne de l'appareil, etc.) ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "cn-r-appareil-en-cause" },
        { label: "Non", value: "non", resultId: "cn-r-defaut-cablage" },
      ],
    },
  ],
  results: [
    {
      id: "cn-r-bloque",
      title: "Disjoncteur bloqué ou défaut franc persistant",
      description: "Le disjoncteur de ce circuit refuse de rester enclenché.",
      probableCauses: [
        { label: "Défaut franc persistant (court-circuit)", probability: 50 },
        { label: "Disjoncteur défectueux", probability: 30 },
        { label: "Défaut grave sur le circuit", probability: 20 },
      ],
      checks: ["Ne pas forcer le réarmement", "Faire contrôler le circuit par un professionnel"],
      recommendation: "N'insistez pas : faites contrôler le circuit et le disjoncteur par un professionnel.",
      priorityZone: "Disjoncteur et circuit concerné",
      severity: "high",
    },
    {
      id: "cn-r-ponctuel",
      title: "Déclenchement ponctuel",
      description: "Le disjoncteur a pu être réarmé et tient.",
      probableCauses: [{ label: "Déclenchement ponctuel ou surcharge momentanée", probability: 60 }],
      checks: ["Surveiller un éventuel nouveau déclenchement"],
      recommendation: "Surveillez le circuit ; s'il redéclenche, reprenez ce diagnostic.",
      severity: "low",
    },
    {
      id: "cn-r-defaut-circuit",
      title: "Défaut sur le circuit nécessitant une recherche approfondie",
      description: "Le disjoncteur redéclenche malgré le réarmement.",
      probableCauses: [
        { label: "Court-circuit ou défaut de câblage sur le circuit", probability: 40 },
        { label: "Surcharge du circuit", probability: 30 },
        { label: "Appareil alimenté par ce circuit défectueux", probability: 30 },
      ],
      checks: ["Utiliser le diagnostic \"Un disjoncteur déclenche\" pour approfondir"],
      recommendation: "Approfondissez avec le diagnostic \"Un disjoncteur déclenche\" pour isoler la cause précise.",
      priorityZone: "Circuit concerné",
      severity: "medium",
    },
    {
      id: "cn-r-defaut-disjoncteur",
      title: "Défaut sur le disjoncteur ou son raccordement",
      description: "Le disjoncteur est enclenché mais aucune tension n'est présente en sortie.",
      probableCauses: [
        { label: "Contacts du disjoncteur usés", probability: 50 },
        { label: "Connexion en amont du disjoncteur desserrée", probability: 50 },
      ],
      checks: ["Faire contrôler le disjoncteur et son raccordement par un professionnel"],
      recommendation: "Le défaut se situe au niveau du disjoncteur ou de son raccordement : faites appel à un professionnel.",
      priorityZone: "Disjoncteur",
      severity: "medium",
    },
    {
      id: "cn-r-non-verifie-sortie",
      title: "Mesure en sortie de disjoncteur nécessaire",
      description: "L'état de la tension en sortie du disjoncteur n'a pas été vérifié.",
      probableCauses: [],
      checks: ["Mesurer la tension en sortie du disjoncteur avec un appareil adapté"],
      recommendation: "Reprenez le diagnostic une fois cette mesure effectuée.",
      severity: "info",
    },
    {
      id: "cn-r-appareil-en-cause",
      title: "L'appareil ou l'équipement alimenté est probablement en cause",
      description: "Le circuit est alimenté jusqu'au premier point : le défaut se situe donc au-delà, du côté de l'appareil.",
      probableCauses: [
        { label: "Appareil défectueux (chauffe-eau, four, VMC...)", probability: 60 },
        { label: "Câble de raccordement de l'appareil endommagé", probability: 40 },
      ],
      checks: ["Contrôler l'appareil et son câble de raccordement", "Faire contrôler ou réparer l'appareil par un professionnel qualifié"],
      recommendation: "Le circuit est alimenté jusqu'à l'appareil : faites contrôler l'appareil lui-même.",
      priorityZone: "Appareil alimenté par ce circuit",
      severity: "medium",
    },
    {
      id: "cn-r-defaut-cablage",
      title: "Défaut de câblage entre le disjoncteur et le premier point du circuit",
      description: "La tension est présente en sortie de disjoncteur mais absente au premier point du circuit.",
      probableCauses: [
        { label: "Conducteur coupé", probability: 40 },
        { label: "Connexion desserrée", probability: 35 },
        { label: "Borne mal serrée", probability: 25 },
      ],
      checks: ["Couper le disjoncteur avant toute intervention", "Contrôler le câblage entre le disjoncteur et le premier point du circuit"],
      recommendation: "Recherchez le défaut entre la sortie du disjoncteur et le premier point du circuit.",
      priorityZone: "Câblage entre le disjoncteur et le premier point du circuit",
      severity: "medium",
    },
  ],
};
