import type { DiagnosticScenario } from "@/types/diagnostic";

export const lampeSimpleScenario: DiagnosticScenario = {
  id: "lampe-simple",
  category: "Éclairage",
  title: "Une lampe ne fonctionne plus",
  description: "Un point lumineux ne s'allume plus.",
  startQuestionId: "lp-q1",
  questions: [
    {
      id: "lp-q1",
      text: "Les autres éclairages du même circuit fonctionnent-ils ?",
      why: "Cela permet de savoir si la panne est isolée à ce point lumineux ou si elle concerne l'ensemble du circuit d'éclairage.",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "lp-q2" },
        { label: "Non", value: "non", resultId: "lp-r-panne-generale" },
        { label: "Je ne sais pas", value: "inconnu", nextQuestionId: "lp-q2" },
      ],
    },
    {
      id: "lp-q2",
      text: "Avez-vous déjà essayé de remplacer la source lumineuse (ampoule, tube, LED) par une neuve ou testée en état de marche ?",
      answers: [
        { label: "Non", value: "non", resultId: "lp-r-tester-ampoule" },
        { label: "Oui", value: "oui", nextQuestionId: "lp-q3" },
      ],
    },
    {
      id: "lp-q3",
      text: "Après remplacement, la lampe fonctionne-t-elle ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "lp-r-source-defectueuse" },
        { label: "Non", value: "non", nextQuestionId: "lp-q4" },
      ],
    },
    {
      id: "lp-q4",
      text: "L'interrupteur commande-t-il normalement, avec un clic franc et sans jeu anormal ?",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "lp-q6" },
        { label: "Non", value: "non", nextQuestionId: "lp-q5" },
        { label: "Non vérifié", value: "non-verifie", resultId: "lp-r-verifier-interrupteur" },
      ],
    },
    {
      id: "lp-q5",
      text: "Y a-t-il un télérupteur ou une minuterie associé à ce point lumineux ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "lp-r-telerupteur" },
        { label: "Non", value: "non", resultId: "lp-r-interrupteur-defectueux" },
        { label: "Je ne sais pas", value: "inconnu", resultId: "lp-r-interrupteur-defectueux" },
      ],
    },
    {
      id: "lp-q6",
      text: "La tension est-elle présente au niveau du luminaire lorsque l'interrupteur est en position allumée ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "lp-r-douille-defectueuse" },
        { label: "Non", value: "non", nextQuestionId: "lp-q7" },
        { label: "Non vérifié", value: "non-verifie", resultId: "lp-r-mesurer-luminaire" },
      ],
    },
    {
      id: "lp-q7",
      text: "La tension est-elle présente en amont, à la boîte de dérivation ou au départ du circuit d'éclairage ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "lp-r-defaut-cablage-eclairage" },
        { label: "Non", value: "non", nextQuestionId: "lp-q8" },
      ],
    },
    {
      id: "lp-q8",
      text: "Le disjoncteur du circuit d'éclairage est-il enclenché ?",
      answers: [
        { label: "Non", value: "non", resultId: "lp-r-disjoncteur-eclairage" },
        { label: "Oui", value: "oui", resultId: "lp-r-amont-disjoncteur-eclairage" },
      ],
    },
  ],
  results: [
    {
      id: "lp-r-panne-generale",
      title: "Panne générale du circuit d'éclairage",
      description: "Le symptôme concerne l'ensemble du circuit et non ce seul point lumineux.",
      probableCauses: [
        { label: "Déclenchement du disjoncteur du circuit d'éclairage", probability: 50 },
        { label: "Coupure générale du circuit", probability: 30 },
        { label: "Défaut sur une ligne commune", probability: 20 },
      ],
      checks: ["Vérifier l'état du disjoncteur du circuit d'éclairage au tableau"],
      recommendation:
        "Ce symptôme concerne l'ensemble du circuit : utilisez le diagnostic \"Un disjoncteur déclenche\" si le disjoncteur a coupé, ou poursuivez la recherche en amont.",
      priorityZone: "Tableau électrique - circuit éclairage",
      severity: "medium",
    },
    {
      id: "lp-r-tester-ampoule",
      title: "Contrôle simple à réaliser en premier",
      description: "Le remplacement de la source lumineuse est le contrôle le plus simple et n'a pas encore été fait.",
      probableCauses: [],
      checks: [
        "Remplacer la source lumineuse par une neuve ou une source dont le bon fonctionnement est certain",
        "Vérifier la compatibilité (culot, puissance, type)",
      ],
      recommendation: "Commencez par ce contrôle simple avant d'aller plus loin.",
      severity: "info",
    },
    {
      id: "lp-r-source-defectueuse",
      title: "Source lumineuse défectueuse",
      description: "Le remplacement de l'ampoule, du tube ou de la LED a résolu le problème.",
      probableCauses: [
        { label: "Source lumineuse en fin de vie", probability: 80 },
        { label: "Source lumineuse incompatible avec l'installation", probability: 20 },
      ],
      checks: ["Vérifier la compatibilité pour éviter une récidive (culot, puissance, dimmable ou non)"],
      recommendation: "Le remplacement a résolu le problème, aucun autre contrôle n'est nécessaire.",
      severity: "low",
    },
    {
      id: "lp-r-verifier-interrupteur",
      title: "Contrôle de l'interrupteur nécessaire",
      description: "L'état de l'interrupteur n'a pas été vérifié.",
      probableCauses: [],
      checks: ["Contrôler l'interrupteur hors tension avant de poursuivre"],
      recommendation: "Reprenez le diagnostic une fois l'interrupteur contrôlé.",
      severity: "info",
    },
    {
      id: "lp-r-telerupteur",
      title: "Télérupteur ou minuterie défectueux",
      description: "Un télérupteur ou une minuterie commande ce point lumineux et l'interrupteur ne fonctionne pas normalement.",
      probableCauses: [
        { label: "Bobine du télérupteur hors service", probability: 40 },
        { label: "Contact soudé ou bloqué", probability: 30 },
        { label: "Alimentation de la bobine absente", probability: 30 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Contrôler visuellement le télérupteur",
        "Vérifier l'alimentation de la bobine de commande",
        "Tester la commande manuelle si le télérupteur en dispose",
      ],
      recommendation: "Contrôlez le télérupteur et son alimentation.",
      priorityZone: "Télérupteur / minuterie",
      severity: "medium",
    },
    {
      id: "lp-r-interrupteur-defectueux",
      title: "Interrupteur défectueux",
      description: "L'interrupteur ne commande pas normalement et aucun télérupteur n'est en cause.",
      probableCauses: [
        { label: "Contact usé", probability: 45 },
        { label: "Mécanisme cassé", probability: 30 },
        { label: "Mauvais câblage", probability: 25 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Contrôler la continuité de l'interrupteur hors tension",
        "Remplacer l'interrupteur si nécessaire",
      ],
      recommendation: "Contrôlez et remplacez l'interrupteur si nécessaire.",
      priorityZone: "Interrupteur",
      severity: "medium",
    },
    {
      id: "lp-r-mesurer-luminaire",
      title: "Mesure au niveau du luminaire nécessaire",
      description: "L'état de la tension au niveau du luminaire n'a pas été vérifié.",
      probableCauses: [],
      checks: ["Mesurer la tension au niveau du luminaire avec précaution, à l'aide d'un appareil adapté"],
      recommendation: "Reprenez le diagnostic une fois cette mesure effectuée.",
      severity: "info",
    },
    {
      id: "lp-r-douille-defectueuse",
      title: "Douille, luminaire ou connexion interne défectueuse",
      description: "La tension est présente au luminaire, interrupteur allumé, mais la lampe ne s'allume pas.",
      probableCauses: [
        { label: "Douille oxydée ou desserrée", probability: 40 },
        { label: "Fil interne du luminaire coupé", probability: 35 },
        { label: "Luminaire défectueux", probability: 25 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Inspecter la douille et les connexions internes du luminaire",
        "Contrôler le câblage interne du luminaire",
      ],
      recommendation: "Le défaut se situe dans le luminaire lui-même : contrôlez la douille et le câblage interne hors tension.",
      priorityZone: "Luminaire et douille",
      severity: "medium",
    },
    {
      id: "lp-r-defaut-cablage-eclairage",
      title: "Défaut de câblage entre l'alimentation et le luminaire",
      description: "La tension est présente en amont mais absente au niveau du luminaire.",
      probableCauses: [
        { label: "Connexion desserrée dans une boîte de dérivation intermédiaire", probability: 40 },
        { label: "Conducteur coupé", probability: 35 },
        { label: "Repiquage défectueux", probability: 25 },
      ],
      checks: [
        "Couper le disjoncteur avant toute intervention",
        "Inspecter les boîtes de dérivation intermédiaires",
        "Contrôler la continuité hors tension",
      ],
      recommendation: "Recherchez le défaut entre l'alimentation et le luminaire, au niveau des boîtes de dérivation intermédiaires.",
      priorityZone: "Câblage entre l'alimentation et le luminaire",
      severity: "medium",
    },
    {
      id: "lp-r-disjoncteur-eclairage",
      title: "Disjoncteur déclenché",
      description: "Le disjoncteur du circuit d'éclairage n'est pas enclenché.",
      probableCauses: [
        { label: "Déclenchement ponctuel", probability: 60 },
        { label: "Surcharge", probability: 40 },
      ],
      checks: ["Réarmer le disjoncteur", "Surveiller un éventuel nouveau déclenchement"],
      recommendation: "Réarmez le disjoncteur. S'il redéclenche, utilisez le diagnostic \"Un disjoncteur déclenche\".",
      priorityZone: "Tableau électrique",
      severity: "low",
    },
    {
      id: "lp-r-amont-disjoncteur-eclairage",
      title: "Défaut en amont du disjoncteur",
      description: "Le disjoncteur du circuit d'éclairage est enclenché mais aucune tension n'est présente en amont du luminaire.",
      probableCauses: [
        { label: "Disjoncteur défectueux", probability: 50 },
        { label: "Connexion en amont desserrée", probability: 50 },
      ],
      checks: ["Faire contrôler le disjoncteur et son raccordement par un professionnel"],
      recommendation: "Le défaut se situe en amont du disjoncteur : faites contrôler l'installation par un professionnel.",
      priorityZone: "Disjoncteur et raccordement",
      severity: "medium",
    },
  ],
};
