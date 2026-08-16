import type { DiagnosticScenario } from "@/types/diagnostic";

export const priseSimpleScenario: DiagnosticScenario = {
  id: "prise-simple",
  category: "Prises",
  title: "Une prise ne fonctionne plus",
  description: "Une seule prise de courant ne fonctionne plus.",
  startQuestionId: "ps-q1",
  questions: [
    {
      id: "ps-q1",
      text: "Les autres prises du même circuit fonctionnent-elles ?",
      help: "Testez une lampe ou un appareil sur une autre prise alimentée par le même disjoncteur.",
      why: "Cela permet de déterminer rapidement si le défaut est local à cette prise ou s'il concerne l'ensemble du circuit.",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "ps-q2" },
        { label: "Non, d'autres prises sont également hors service", value: "non", resultId: "ps-r-multiple" },
        { label: "Je ne sais pas", value: "inconnu", nextQuestionId: "ps-q2" },
      ],
    },
    {
      id: "ps-q2",
      text: "La tension est-elle présente sur la prise défectueuse ?",
      help: "Mesurez entre phase et neutre avec un appareil adapté, en respectant les procédures de sécurité.",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "ps-q3" },
        { label: "Non", value: "non", nextQuestionId: "ps-q4" },
        { label: "Non vérifié", value: "non-verifie", resultId: "ps-r-non-verifie-tension" },
      ],
    },
    {
      id: "ps-q3",
      text: "Avez-vous testé cette prise avec un autre appareil ou une lampe témoin dont le bon fonctionnement est certain ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ps-r-prise-defectueuse" },
        { label: "Non", value: "non", resultId: "ps-r-tester-appareil" },
      ],
    },
    {
      id: "ps-q4",
      text: "La tension est-elle présente sur la prise ou boîte de dérivation située immédiatement en amont ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ps-r-defaut-local" },
        { label: "Non", value: "non", nextQuestionId: "ps-q5" },
        { label: "Non vérifié", value: "non-verifie", resultId: "ps-r-non-verifie-amont" },
      ],
    },
    {
      id: "ps-q5",
      text: "La tension est-elle présente en sortie du disjoncteur du circuit, au tableau ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ps-r-defaut-cablage-principal" },
        { label: "Non", value: "non", nextQuestionId: "ps-q6" },
      ],
    },
    {
      id: "ps-q6",
      text: "Le disjoncteur du circuit est-il enclenché ?",
      answers: [
        { label: "Non", value: "non", resultId: "ps-r-disjoncteur-declenche" },
        { label: "Oui", value: "oui", resultId: "ps-r-defaut-amont-disjoncteur" },
      ],
    },
  ],
  results: [
    {
      id: "ps-r-multiple",
      title: "Plusieurs prises sont concernées",
      description:
        "Le symptôme ne se limite pas à une seule prise : il s'agit probablement d'une panne affectant tout le circuit.",
      probableCauses: [{ label: "Défaut ou déclenchement affectant le circuit complet", probability: 70 }],
      checks: ["Vérifier l'état du disjoncteur du circuit avant de continuer"],
      recommendation:
        "Reprenez l'investigation avec le diagnostic \"Plusieurs prises ne fonctionnent plus\", plus adapté à ce symptôme.",
      severity: "info",
    },
    {
      id: "ps-r-non-verifie-tension",
      title: "Mesure de tension nécessaire",
      description: "Le diagnostic ne peut pas se poursuivre sans connaître l'état de la tension sur cette prise.",
      probableCauses: [],
      checks: [
        "Mesurer la tension entre phase et neutre sur la prise avec un appareil adapté",
        "Respecter les procédures de sécurité lors de la mesure",
      ],
      recommendation: "Reprenez le diagnostic une fois la mesure effectuée.",
      severity: "info",
    },
    {
      id: "ps-r-prise-defectueuse",
      title: "Prise ou mécanisme défectueux",
      description: "La tension est présente sur la prise mais celle-ci ne fonctionne pas avec un appareil fiable.",
      probableCauses: [
        { label: "Contacts de la prise usés ou desserrés", probability: 50 },
        { label: "Mécanisme de la prise cassé", probability: 30 },
        { label: "Borne de raccordement interne desserrée", probability: 20 },
      ],
      checks: [
        "Couper le disjoncteur du circuit avant toute intervention",
        "Contrôler visuellement l'état de la prise et de ses bornes",
        "Remplacer la prise si nécessaire",
      ],
      recommendation: "Remplacez ou réparez la prise après mise hors tension du circuit.",
      priorityZone: "La prise elle-même",
      severity: "medium",
    },
    {
      id: "ps-r-tester-appareil",
      title: "Contrôle non concluant",
      description: "Le fonctionnement de la prise n'a pas encore été vérifié avec un appareil fiable.",
      probableCauses: [],
      checks: ["Tester la prise avec un appareil ou une lampe témoin dont le bon fonctionnement est certain"],
      recommendation:
        "Le contrôle n'est pas concluant tant qu'un appareil fonctionnel connu n'a pas été testé sur cette prise.",
      severity: "info",
    },
    {
      id: "ps-r-defaut-local",
      title: "Défaut local entre les deux points",
      description:
        "La tension est présente en amont mais absente sur la prise défectueuse : le défaut se situe entre les deux.",
      probableCauses: [
        { label: "Conducteur desserré", probability: 35 },
        { label: "Conducteur coupé", probability: 20 },
        { label: "Mauvaise connexion", probability: 20 },
        { label: "Borne endommagée", probability: 15 },
        { label: "Repiquage défectueux", probability: 10 },
      ],
      checks: [
        "Couper le disjoncteur du circuit avant toute intervention",
        "Inspecter visuellement la liaison entre les deux points",
        "Contrôler les connexions et resserrer si nécessaire",
        "Contrôler la continuité hors tension si les conditions le permettent",
      ],
      recommendation: "Contrôlez et reprenez la connexion entre la dernière prise alimentée et cette prise.",
      priorityZone: "Liaison entre la prise/boîte en amont et la prise défectueuse",
      severity: "medium",
    },
    {
      id: "ps-r-non-verifie-amont",
      title: "Mesure en amont nécessaire",
      description: "Le diagnostic ne peut pas se poursuivre sans connaître l'état de la tension en amont.",
      probableCauses: [],
      checks: ["Mesurer la tension sur la prise ou boîte immédiatement en amont avec un appareil adapté"],
      recommendation: "Reprenez le diagnostic une fois cette mesure effectuée.",
      severity: "info",
    },
    {
      id: "ps-r-defaut-cablage-principal",
      title: "Défaut de câblage entre le tableau et la prise",
      description: "La tension est présente en sortie de disjoncteur mais absente en amont immédiat de la prise.",
      probableCauses: [
        { label: "Conducteur sectionné entre le tableau et l'amont de la prise", probability: 40 },
        { label: "Boîte de dérivation défectueuse en amont", probability: 35 },
        { label: "Connexion desserrée dans le circuit", probability: 25 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Suivre le tracé du circuit et contrôler les boîtes de dérivation intermédiaires",
        "Contrôler la continuité hors tension",
      ],
      recommendation: "Recherchez la coupure entre la sortie du disjoncteur et la première prise du circuit.",
      priorityZone: "Câblage entre le tableau et les prises en amont",
      severity: "medium",
    },
    {
      id: "ps-r-disjoncteur-declenche",
      title: "Disjoncteur déclenché",
      description: "Le disjoncteur du circuit n'est pas enclenché, ce qui explique l'absence de tension.",
      probableCauses: [
        { label: "Déclenchement ponctuel", probability: 60 },
        { label: "Surcharge passagère", probability: 40 },
      ],
      checks: ["Réarmer le disjoncteur", "Vérifier qu'il ne redéclenche pas immédiatement"],
      recommendation:
        "Réarmez le disjoncteur et surveillez. S'il redéclenche, utilisez le diagnostic \"Un disjoncteur déclenche\".",
      priorityZone: "Tableau électrique",
      severity: "low",
    },
    {
      id: "ps-r-defaut-amont-disjoncteur",
      title: "Défaut sur le disjoncteur ou son raccordement",
      description: "Le disjoncteur est enclenché mais aucune tension n'est présente en sortie.",
      probableCauses: [
        { label: "Disjoncteur défectueux", probability: 50 },
        { label: "Connexion en amont du disjoncteur desserrée", probability: 50 },
      ],
      checks: ["Ne pas insister si le défaut persiste", "Faire contrôler le disjoncteur et son raccordement par un professionnel"],
      recommendation:
        "Le défaut se situe entre l'arrivée et la sortie du disjoncteur : faites contrôler l'installation par un professionnel.",
      priorityZone: "Disjoncteur et son raccordement",
      severity: "medium",
    },
  ],
};

export const prisesMultiplesScenario: DiagnosticScenario = {
  id: "prises-multiples",
  category: "Prises",
  title: "Plusieurs prises ne fonctionnent plus",
  description: "Plusieurs prises d'un même circuit ne fonctionnent plus.",
  startQuestionId: "pm-q1",
  questions: [
    {
      id: "pm-q1",
      text: "Le disjoncteur correspondant à ce circuit est-il enclenché ?",
      why: "Un disjoncteur déclenché explique une absence de tension sur tout un groupe de prises sans qu'il y ait forcément un défaut de câblage.",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "pm-q5" },
        { label: "Non", value: "non", nextQuestionId: "pm-q2" },
        { label: "Je ne sais pas", value: "inconnu", nextQuestionId: "pm-q2" },
      ],
    },
    {
      id: "pm-q2",
      text: "Pouvez-vous réarmer le disjoncteur ?",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "pm-q3" },
        { label: "Non, il refuse de rester enclenché", value: "non", resultId: "pm-r-bloque" },
      ],
    },
    {
      id: "pm-q3",
      text: "Le disjoncteur redéclenche-t-il, même après avoir attendu et rebranché les appareils ?",
      answers: [
        { label: "Non, il tient", value: "non", resultId: "pm-r-ponctuel" },
        { label: "Oui, il redéclenche", value: "oui", nextQuestionId: "pm-q4" },
      ],
    },
    {
      id: "pm-q4",
      text: "Quand le disjoncteur déclenche-t-il ?",
      answers: [
        { label: "Immédiatement", value: "immediat", resultId: "pm-r-court-circuit" },
        { label: "Après quelques secondes ou minutes", value: "differe", resultId: "pm-r-surcharge" },
        { label: "De façon aléatoire", value: "aleatoire", resultId: "pm-r-intermittent" },
      ],
    },
    {
      id: "pm-q5",
      text: "La tension est-elle présente en sortie du disjoncteur (côté aval) ?",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "pm-q6" },
        { label: "Non", value: "non", resultId: "pm-r-defaut-disjoncteur" },
        { label: "Non vérifié", value: "non-verifie", resultId: "pm-r-non-verifie-sortie" },
      ],
    },
    {
      id: "pm-q6",
      text: "La première prise du circuit, la plus proche du tableau, est-elle alimentée ?",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "pm-q7" },
        { label: "Non", value: "non", resultId: "pm-r-defaut-avant-premiere" },
        { label: "Non vérifié", value: "non-verifie", resultId: "pm-r-non-verifie-premiere" },
      ],
    },
    {
      id: "pm-q7",
      text: "La deuxième prise, immédiatement en aval de la première, est-elle alimentée ?",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "pm-q8" },
        { label: "Non", value: "non", resultId: "pm-r-defaut-1-2" },
        { label: "Non vérifié", value: "non-verifie", resultId: "pm-r-non-verifie-deuxieme" },
      ],
    },
    {
      id: "pm-q8",
      text: "La troisième prise, immédiatement en aval de la deuxième, est-elle alimentée ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "pm-r-continuer" },
        { label: "Non", value: "non", resultId: "pm-r-defaut-2-3" },
        { label: "Non vérifié", value: "non-verifie", resultId: "pm-r-non-verifie-troisieme" },
      ],
    },
  ],
  results: [
    {
      id: "pm-r-bloque",
      title: "Disjoncteur bloqué ou défaut franc maintenu",
      description: "Le disjoncteur refuse de rester enclenché : un défaut franc est probable.",
      probableCauses: [
        { label: "Défaut franc persistant (court-circuit)", probability: 50 },
        { label: "Disjoncteur défectueux ou bloqué", probability: 30 },
        { label: "Défaut grave en amont", probability: 20 },
      ],
      checks: [
        "Ne pas forcer le réarmement",
        "Couper le disjoncteur général si la situation semble anormale (échauffement, odeur)",
        "Faire contrôler l'installation par un professionnel",
      ],
      recommendation:
        "N'insistez pas : faites contrôler le circuit et le disjoncteur par un professionnel avant toute remise en service.",
      priorityZone: "Disjoncteur et circuit concerné",
      severity: "high",
    },
    {
      id: "pm-r-ponctuel",
      title: "Déclenchement ponctuel ou surcharge possible",
      description: "Le disjoncteur a pu être réarmé et tient : le déclenchement semble ponctuel.",
      probableCauses: [
        { label: "Déclenchement ponctuel", probability: 60 },
        { label: "Surcharge momentanée", probability: 40 },
      ],
      checks: ["Rebrancher progressivement les appareils", "Surveiller un éventuel nouveau déclenchement"],
      recommendation:
        "Le déclenchement semble ponctuel. Surveillez le circuit ; s'il redéclenche, reprenez ce diagnostic.",
      severity: "low",
    },
    {
      id: "pm-r-court-circuit",
      title: "Court-circuit probable",
      description: "Le disjoncteur redéclenche immédiatement, y compris sans appareil rebranché.",
      probableCauses: [
        { label: "Court-circuit franc", probability: 45 },
        { label: "Appareil défectueux en court-circuit", probability: 35 },
        { label: "Défaut de câblage", probability: 20 },
      ],
      checks: [
        "Débrancher tous les appareils du circuit",
        "Réarmer le disjoncteur seul, sans rien de branché",
        "Si le déclenchement persiste sans rien de branché, le défaut est dans le câblage fixe : ne pas insister",
        "Faire contrôler l'installation par un professionnel",
      ],
      recommendation:
        "Ne réarmez pas plusieurs fois. Isolez le circuit et faites contrôler l'installation par un professionnel.",
      priorityZone: "Câblage du circuit et appareils branchés",
      severity: "danger",
    },
    {
      id: "pm-r-surcharge",
      title: "Surcharge du circuit",
      description: "Le déclenchement survient après un certain temps de fonctionnement.",
      probableCauses: [
        { label: "Surcharge du circuit", probability: 50 },
        { label: "Appareil consommant trop de courant", probability: 30 },
        { label: "Échauffement anormal", probability: 20 },
      ],
      checks: [
        "Identifier les appareils de forte puissance sur ce circuit",
        "Répartir les charges sur plusieurs circuits",
        "Contrôler l'échauffement des câbles et connexions",
      ],
      recommendation: "Réduisez la charge simultanée sur ce circuit et contrôlez l'échauffement des connexions.",
      priorityZone: "Répartition des charges sur le circuit",
      severity: "medium",
    },
    {
      id: "pm-r-intermittent",
      title: "Déclenchement intermittent",
      description: "Le déclenchement survient de façon aléatoire, sans schéma évident.",
      probableCauses: [
        { label: "Faux contact", probability: 35 },
        { label: "Mauvaise connexion", probability: 30 },
        { label: "Disjoncteur fatigué", probability: 20 },
        { label: "Humidité", probability: 15 },
      ],
      checks: [
        "Inspecter les connexions du circuit hors tension",
        "Contrôler l'état du disjoncteur",
        "Noter les circonstances du déclenchement (météo, appareil en cours, heure)",
      ],
      recommendation: "Surveillez les circonstances des déclenchements et contrôlez les connexions ainsi que l'état du disjoncteur.",
      priorityZone: "Connexions du circuit et disjoncteur",
      severity: "medium",
    },
    {
      id: "pm-r-defaut-disjoncteur",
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
      id: "pm-r-non-verifie-sortie",
      title: "Mesure en sortie de disjoncteur nécessaire",
      description: "Le diagnostic ne peut pas se poursuivre sans connaître l'état de la tension en sortie du disjoncteur.",
      probableCauses: [],
      checks: ["Mesurer la tension en sortie du disjoncteur avec un appareil adapté"],
      recommendation: "Reprenez le diagnostic une fois cette mesure effectuée.",
      severity: "info",
    },
    {
      id: "pm-r-defaut-avant-premiere",
      title: "Défaut entre le disjoncteur et la première prise",
      description: "La tension est présente en sortie de disjoncteur mais absente dès la première prise du circuit.",
      probableCauses: [
        { label: "Conducteur coupé entre le disjoncteur et la première prise", probability: 40 },
        { label: "Connexion desserrée au premier point", probability: 35 },
        { label: "Borne du disjoncteur mal serrée", probability: 25 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Contrôler le câblage entre la sortie du disjoncteur et la première prise",
        "Contrôler le serrage des bornes",
      ],
      recommendation: "Recherchez le défaut entre la sortie du disjoncteur et la première prise du circuit.",
      priorityZone: "Câblage entre le disjoncteur et la première prise",
      severity: "medium",
    },
    {
      id: "pm-r-non-verifie-premiere",
      title: "Mesure sur la première prise nécessaire",
      description: "Le diagnostic ne peut pas se poursuivre sans connaître l'état de la tension sur la première prise.",
      probableCauses: [],
      checks: ["Mesurer la tension sur la première prise du circuit"],
      recommendation: "Reprenez le diagnostic une fois cette mesure effectuée.",
      severity: "info",
    },
    {
      id: "pm-r-defaut-1-2",
      title: "Défaut probable entre la première et la deuxième prise",
      description: "La première prise est alimentée mais pas la deuxième : le défaut se situe entre les deux.",
      probableCauses: [
        { label: "Connexion desserrée", probability: 35 },
        { label: "Conducteur coupé", probability: 25 },
        { label: "Repiquage défectueux", probability: 25 },
        { label: "Borne endommagée", probability: 15 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Inspecter la boîte de dérivation ou le repiquage entre ces deux prises",
        "Contrôler la continuité hors tension",
      ],
      recommendation: "Contrôlez la liaison entre la première et la deuxième prise du circuit.",
      priorityZone: "Entre la première et la deuxième prise",
      severity: "medium",
    },
    {
      id: "pm-r-non-verifie-deuxieme",
      title: "Mesure sur la deuxième prise nécessaire",
      description: "Le diagnostic ne peut pas se poursuivre sans connaître l'état de la tension sur la deuxième prise.",
      probableCauses: [],
      checks: ["Mesurer la tension sur la deuxième prise du circuit"],
      recommendation: "Reprenez le diagnostic une fois cette mesure effectuée.",
      severity: "info",
    },
    {
      id: "pm-r-defaut-2-3",
      title: "Défaut probable entre la deuxième et la troisième prise",
      description: "La deuxième prise est alimentée mais pas la troisième : le défaut se situe entre les deux.",
      probableCauses: [
        { label: "Connexion desserrée", probability: 35 },
        { label: "Conducteur coupé", probability: 25 },
        { label: "Repiquage défectueux", probability: 25 },
        { label: "Borne endommagée", probability: 15 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Inspecter la boîte de dérivation ou le repiquage entre ces deux prises",
        "Contrôler la continuité hors tension",
      ],
      recommendation: "Contrôlez la liaison entre la deuxième et la troisième prise du circuit.",
      priorityZone: "Entre la deuxième et la troisième prise",
      severity: "medium",
    },
    {
      id: "pm-r-non-verifie-troisieme",
      title: "Mesure sur la troisième prise nécessaire",
      description: "Le diagnostic ne peut pas se poursuivre sans connaître l'état de la tension sur la troisième prise.",
      probableCauses: [],
      checks: ["Mesurer la tension sur la troisième prise du circuit"],
      recommendation: "Reprenez le diagnostic une fois cette mesure effectuée.",
      severity: "info",
    },
    {
      id: "pm-r-continuer",
      title: "Défaut situé plus en aval sur le circuit",
      description: "Les trois premières prises testées sont alimentées : le défaut se situe plus loin sur le circuit.",
      probableCauses: [],
      checks: [
        "Poursuivre le contrôle prise par prise en descendant le circuit, de l'amont vers l'aval",
        "Rechercher la première prise non alimentée",
      ],
      recommendation:
        "Continuez la méthode de contrôle progressif jusqu'à localiser la prise à partir de laquelle la tension n'est plus présente.",
      priorityZone: "Au-delà de la troisième prise du circuit",
      severity: "info",
    },
  ],
};

export const priseIntermittenteScenario: DiagnosticScenario = {
  id: "prise-intermittente",
  category: "Prises",
  title: "Une prise fonctionne par intermittence",
  description: "Une prise fonctionne de façon intermittente, avec des coupures ou des reprises inexpliquées.",
  startQuestionId: "pi-q1",
  questions: [
    {
      id: "pi-q1",
      text: "Le problème apparaît-il si vous bougez la fiche ou le câble de l'appareil branché ?",
      why: "Cela permet de savoir si le défaut vient de l'appareil et de son câble, ou de la prise murale elle-même.",
      answers: [
        { label: "Oui", value: "oui", resultId: "pi-r-fiche-appareil" },
        { label: "Non", value: "non", nextQuestionId: "pi-q2" },
      ],
    },
    {
      id: "pi-q2",
      text: "Le problème apparaît-il si vous bougez ou appuyez légèrement sur la prise murale elle-même ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "pi-r-connexion-desserree" },
        { label: "Non", value: "non", nextQuestionId: "pi-q3" },
      ],
    },
    {
      id: "pi-q3",
      text: "Le phénomène est-il lié à la chaleur, par exemple après un certain temps de fonctionnement ou lorsque l'appareil branché chauffe ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "pi-r-echauffement-contact" },
        { label: "Non", value: "non", nextQuestionId: "pi-q4" },
      ],
    },
    {
      id: "pi-q4",
      text: "Le problème touche-t-il aussi d'autres prises du même circuit, en même temps ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "pi-r-connexion-commune" },
        { label: "Non", value: "non", resultId: "pi-r-prise-a-remplacer" },
      ],
    },
  ],
  results: [
    {
      id: "pi-r-fiche-appareil",
      title: "Défaut sur la fiche ou le câble de l'appareil branché",
      description: "Le problème apparaît en bougeant la fiche ou le câble de l'appareil : la prise murale n'est probablement pas en cause.",
      probableCauses: [
        { label: "Fiche mal insérée ou endommagée", probability: 50 },
        { label: "Câble d'alimentation de l'appareil endommagé", probability: 50 },
      ],
      checks: ["Contrôler visuellement la fiche et le câble de l'appareil", "Tester l'appareil sur une autre prise fiable"],
      recommendation: "Contrôlez ou remplacez la fiche ou le câble de l'appareil concerné.",
      priorityZone: "Appareil et son câble d'alimentation",
      severity: "low",
    },
    {
      id: "pi-r-connexion-desserree",
      title: "Connexion desserrée dans la prise",
      description: "Le problème apparaît en sollicitant légèrement la prise murale : un faux contact interne est probable.",
      probableCauses: [
        { label: "Borne de raccordement desserrée dans la prise", probability: 55 },
        { label: "Contact interne usé", probability: 45 },
      ],
      checks: ["Couper le disjoncteur avant toute intervention", "Contrôler et resserrer les connexions internes de la prise"],
      recommendation: "Contrôlez et resserrez les connexions de la prise après mise hors tension, ou remplacez-la si nécessaire.",
      priorityZone: "La prise elle-même",
      severity: "medium",
    },
    {
      id: "pi-r-echauffement-contact",
      title: "Échauffement d'un mauvais contact",
      description: "Le phénomène est lié à la chaleur : un contact de mauvaise qualité peut s'échauffer et se dilater, provoquant une coupure.",
      probableCauses: [
        { label: "Connexion desserrée s'échauffant sous charge", probability: 60 },
        { label: "Prise sous-dimensionnée pour la puissance de l'appareil branché", probability: 40 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Contrôler l'absence de traces de chaleur ou de noircissement sur la prise",
        "Contrôler la puissance de l'appareil branché par rapport à la prise",
      ],
      recommendation: "Ne réutilisez pas cette prise avant contrôle : un échauffement de contact est un point de vigilance à traiter rapidement.",
      priorityZone: "La prise elle-même",
      severity: "high",
    },
    {
      id: "pi-r-connexion-commune",
      title: "Connexion commune en amont en cause",
      description: "Plusieurs prises du même circuit sont affectées en même temps par le phénomène.",
      probableCauses: [
        { label: "Connexion desserrée dans une boîte de dérivation commune", probability: 60 },
        { label: "Borne commune mal serrée au tableau", probability: 40 },
      ],
      checks: ["Couper le disjoncteur avant toute intervention", "Contrôler les boîtes de dérivation communes à ces prises"],
      recommendation: "Recherchez une connexion desserrée en amont, commune aux prises concernées.",
      priorityZone: "Câblage commun du circuit",
      severity: "medium",
    },
    {
      id: "pi-r-prise-a-remplacer",
      title: "Prise à remplacer par précaution",
      description: "Aucune cause évidente n'a été identifiée par les contrôles simples effectués.",
      probableCauses: [
        { label: "Contact interne usé de façon non détectable manuellement", probability: 60 },
        { label: "Mécanisme de la prise fatigué", probability: 40 },
      ],
      checks: ["Couper le disjoncteur avant toute intervention", "Remplacer la prise par précaution"],
      recommendation: "Remplacez la prise après mise hors tension du circuit, même en l'absence de cause visible.",
      priorityZone: "La prise elle-même",
      severity: "medium",
    },
  ],
};

export const tensionAnormaleScenario: DiagnosticScenario = {
  id: "tension-anormale",
  category: "Prises",
  title: "Présence de tension anormale",
  description: "Une tension anormale est mesurée sur une prise ou un point de l'installation.",
  startQuestionId: "ta-q1",
  questions: [
    {
      id: "ta-q1",
      text: "S'agit-il d'une tension présente à un endroit où elle ne devrait pas l'être (par exemple sur un conducteur censé être hors tension, ou sur la terre), ou d'une tension trop haute ou trop basse par rapport à la normale (environ 230V) ?",
      why: "Ces deux situations ont des causes très différentes : l'une évoque un défaut d'isolement, l'autre un problème de distribution ou de connexion générale.",
      answers: [
        { label: "Tension présente à un endroit inattendu", value: "inattendue", nextQuestionId: "ta-q2" },
        { label: "Tension trop haute ou trop basse", value: "hors-plage", nextQuestionId: "ta-q3" },
      ],
    },
    {
      id: "ta-q2",
      text: "Cette tension mesurée est-elle faible et instable (quelques volts), plutôt que proche de 230V ?",
      answers: [
        { label: "Oui, faible et instable", value: "oui", resultId: "ta-r-tension-induite" },
        { label: "Non, proche de 230V", value: "non", resultId: "ta-r-defaut-isolement" },
      ],
    },
    {
      id: "ta-q3",
      text: "La tension anormale touche-t-elle toute l'installation ou seulement une partie (un circuit, une pièce) ?",
      answers: [
        { label: "Toute l'installation", value: "toute", resultId: "ta-r-defaut-reseau-neutre" },
        { label: "Seulement une partie", value: "partie", resultId: "ta-r-connexion-locale" },
      ],
    },
  ],
  results: [
    {
      id: "ta-r-tension-induite",
      title: "Tension induite ou de fuite capacitive probable",
      description: "Une tension faible et instable mesurée sur un conducteur inactif est souvent une tension induite, sans danger immédiat, mais à vérifier.",
      probableCauses: [
        { label: "Tension induite par un conducteur voisin sous tension", probability: 60 },
        { label: "Fuite capacitive détectée par un multimètre à haute impédance", probability: 40 },
      ],
      checks: ["Confirmer la mesure avec un appareil adapté", "Écarter un défaut d'isolement réel avant de conclure"],
      recommendation: "Ce phénomène est généralement sans danger, mais faites confirmer la mesure si un doute persiste.",
      severity: "low",
    },
    {
      id: "ta-r-defaut-isolement",
      title: "Défaut d'isolement probable",
      description: "Une tension proche de 230V est mesurée à un endroit qui ne devrait pas être sous tension.",
      probableCauses: [
        { label: "Contact accidentel entre un conducteur actif et l'élément mesuré", probability: 70 },
        { label: "Défaut d'isolement sur un câble ou un appareil", probability: 30 },
      ],
      checks: ["Ne pas toucher l'élément concerné", "Couper le circuit suspecté", "Faire contrôler l'installation avant toute intervention"],
      recommendation: "Ne touchez pas l'élément concerné et faites contrôler l'installation par un professionnel avant toute intervention.",
      severity: "danger",
    },
    {
      id: "ta-r-defaut-reseau-neutre",
      title: "Défaut probable du réseau de distribution ou du neutre général",
      description: "Une tension anormale touchant toute l'installation évoque un défaut en amont du tableau.",
      probableCauses: [
        { label: "Neutre coupé ou mal connecté en amont", probability: 50 },
        { label: "Défaut du réseau de distribution", probability: 50 },
      ],
      checks: [
        "Ne pas intervenir sur le raccordement principal soi-même",
        "Contacter le gestionnaire de réseau ou un professionnel en urgence",
      ],
      recommendation:
        "Faites contrôler en urgence : un neutre coupé en amont peut provoquer des surtensions dangereuses pour les appareils et les personnes.",
      priorityZone: "Raccordement général et neutre",
      severity: "danger",
    },
    {
      id: "ta-r-connexion-locale",
      title: "Connexion locale desserrée",
      description: "La tension anormale ne touche qu'une partie de l'installation.",
      probableCauses: [
        { label: "Connexion desserrée localement, provoquant une chute ou variation de tension", probability: 70 },
        { label: "Section de câble insuffisante pour la charge sur cette portion", probability: 30 },
      ],
      checks: ["Couper le disjoncteur avant toute intervention", "Contrôler les connexions du circuit concerné"],
      recommendation: "Contrôlez les connexions du circuit concerné pour localiser la connexion en cause.",
      priorityZone: "Circuit concerné",
      severity: "medium",
    },
  ],
};
