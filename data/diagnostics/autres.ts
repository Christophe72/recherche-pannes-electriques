import type { DiagnosticScenario } from "@/types/diagnostic";

export const panneIntermittenteScenario: DiagnosticScenario = {
  id: "panne-intermittente",
  category: "Autres",
  title: "Panne intermittente",
  description: "Une panne se manifeste de façon intermittente, sans symptôme précis identifié au départ.",
  startQuestionId: "pn-q1",
  questions: [
    {
      id: "pn-q1",
      text: "La panne semble-t-elle liée à un moment ou une circonstance particulière (météo, heure, utilisation d'un appareil précis) ?",
      why: "Identifier une circonstance récurrente permet souvent d'orienter directement vers la bonne cause.",
      answers: [
        { label: "Oui", value: "oui", nextQuestionId: "pn-q2" },
        { label: "Non", value: "non", nextQuestionId: "pn-q3" },
      ],
    },
    {
      id: "pn-q2",
      text: "Ce moment correspond-il à l'usage d'un appareil de forte puissance, ou à des conditions humides ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "pn-r-cause-identifiee" },
        { label: "Non", value: "non", resultId: "pn-r-noter-circonstances" },
      ],
    },
    {
      id: "pn-q3",
      text: "La panne touche-t-elle un point précis (une prise, une lampe) ou l'ensemble d'un circuit ou de l'installation ?",
      answers: [
        { label: "Un point précis", value: "point", resultId: "pn-r-point-precis" },
        { label: "Un circuit ou l'ensemble de l'installation", value: "ensemble", resultId: "pn-r-protection" },
      ],
    },
  ],
  results: [
    {
      id: "pn-r-cause-identifiee",
      title: "Cause probable identifiée par les circonstances",
      description: "La panne coïncide avec l'usage d'un appareil de forte puissance ou des conditions humides.",
      probableCauses: [
        { label: "Surcharge liée à un appareil de forte puissance", probability: 50 },
        { label: "Défaut d'isolement lié à l'humidité", probability: 50 },
      ],
      checks: ["Utiliser le diagnostic du disjoncteur ou du différentiel concerné selon le symptôme observé pendant la panne"],
      recommendation: "Reprenez avec le diagnostic \"Un disjoncteur déclenche\" ou \"Le différentiel déclenche\" selon ce qui se produit pendant la panne.",
      severity: "medium",
    },
    {
      id: "pn-r-noter-circonstances",
      title: "Circonstances à documenter précisément",
      description: "Aucune cause évidente n'est identifiée à ce stade.",
      probableCauses: [],
      checks: ["Noter précisément la date, l'heure, la météo et les appareils en cours d'utilisation lors de chaque occurrence"],
      recommendation: "Documentez précisément les circonstances de chaque occurrence pour orienter la suite du diagnostic.",
      severity: "info",
    },
    {
      id: "pn-r-point-precis",
      title: "Panne localisée à un point précis",
      description: "La panne touche un point précis de l'installation.",
      probableCauses: [],
      checks: ["Reprendre le diagnostic correspondant à ce point (prise ou lampe), en étant attentif au moment où la panne se manifeste"],
      recommendation: "Reprenez le diagnostic correspondant au point précis concerné (prise ou lampe).",
      severity: "info",
    },
    {
      id: "pn-r-protection",
      title: "Cause probable côté protection",
      description: "La panne touche un circuit entier ou l'ensemble de l'installation.",
      probableCauses: [
        { label: "Déclenchement intermittent d'un disjoncteur", probability: 50 },
        { label: "Déclenchement intermittent du différentiel", probability: 50 },
      ],
      checks: ["Observer quelle protection (disjoncteur ou différentiel) est concernée lors de la prochaine occurrence"],
      recommendation: "Reprenez avec le diagnostic correspondant à la protection concernée dès qu'elle est identifiée.",
      severity: "medium",
    },
  ],
};

export const odeurBruleScenario: DiagnosticScenario = {
  id: "odeur-brule",
  category: "Autres",
  title: "Odeur de brûlé",
  description: "Une odeur de brûlé est perçue au niveau de l'installation électrique.",
  startQuestionId: "ob-q1",
  questions: [
    {
      id: "ob-q1",
      text: "L'odeur est-elle actuellement présente et semble-t-elle s'intensifier ?",
      why: "Une odeur de brûlé active et croissante est un signe de danger immédiat qui doit interrompre toute investigation détaillée.",
      severity: "danger",
      answers: [
        { label: "Oui", value: "oui", resultId: "ob-r-danger-immediat" },
        { label: "Non, elle est stable ou en diminution", value: "non", nextQuestionId: "ob-q2" },
      ],
    },
    {
      id: "ob-q2",
      text: "Pouvez-vous identifier approximativement d'où provient ou provenait l'odeur ?",
      answers: [
        { label: "Du tableau électrique", value: "tableau", resultId: "ob-r-tableau" },
        { label: "D'une prise ou d'un point précis", value: "prise", resultId: "ob-r-prise" },
        { label: "D'un appareil", value: "appareil", resultId: "ob-r-appareil" },
        { label: "Je ne sais pas / l'odeur n'est plus retrouvée", value: "inconnu", resultId: "ob-r-vigilance" },
      ],
    },
  ],
  results: [
    {
      id: "ob-r-danger-immediat",
      title: "Danger immédiat : mettez l'installation en sécurité",
      description: "L'odeur de brûlé est actuellement présente et s'intensifie.",
      probableCauses: [],
      checks: [
        "Couper le disjoncteur général immédiatement",
        "Ne pas chercher à localiser précisément la cause vous-même",
        "Évacuer les lieux si nécessaire",
        "Contacter les secours ou un professionnel en urgence",
      ],
      recommendation: "Coupez l'alimentation générale immédiatement et faites intervenir un professionnel ou les secours en urgence.",
      severity: "danger",
    },
    {
      id: "ob-r-tableau",
      title: "Origine probable : le tableau électrique",
      description: "L'odeur provient ou provenait du tableau électrique.",
      probableCauses: [
        { label: "Borne ou connexion surchauffée dans le tableau", probability: 60 },
        { label: "Disjoncteur ou différentiel défaillant", probability: 40 },
      ],
      checks: ["Couper le disjoncteur général", "Ne pas réenclencher", "Faire contrôler le tableau en urgence par un professionnel"],
      recommendation: "Coupez le disjoncteur général, ne le réenclenchez pas, et faites contrôler le tableau en urgence.",
      priorityZone: "Tableau électrique",
      severity: "danger",
    },
    {
      id: "ob-r-prise",
      title: "Origine probable : une prise ou un point précis",
      description: "L'odeur provient ou provenait d'une prise ou d'un point précis de l'installation.",
      probableCauses: [
        { label: "Connexion desserrée ayant surchauffé", probability: 60 },
        { label: "Prise ou câblage endommagé", probability: 40 },
      ],
      checks: [
        "Couper le disjoncteur du circuit concerné",
        "Ne pas réutiliser ce point avant contrôle",
        "Inspection visuelle hors tension uniquement",
      ],
      recommendation: "Coupez le circuit concerné et ne le réutilisez pas avant un contrôle complet hors tension.",
      priorityZone: "Prise ou point concerné",
      severity: "danger",
    },
    {
      id: "ob-r-appareil",
      title: "Origine probable : un appareil",
      description: "L'odeur provient ou provenait d'un appareil branché.",
      probableCauses: [{ label: "Défaut interne de l'appareil", probability: 80 }, { label: "Câble d'alimentation endommagé", probability: 20 }],
      checks: ["Débrancher l'appareil immédiatement si cela peut être fait en sécurité", "Ne plus l'utiliser", "Faire contrôler l'appareil"],
      recommendation: "Débranchez l'appareil, ne l'utilisez plus et faites-le contrôler avant toute réutilisation.",
      priorityZone: "Appareil concerné",
      severity: "high",
    },
    {
      id: "ob-r-vigilance",
      title: "Vigilance à maintenir",
      description: "L'origine précise de l'odeur n'a pas pu être identifiée.",
      probableCauses: [],
      checks: [
        "Couper préventivement les circuits suspectés si possible",
        "Faire contrôler l'installation par un professionnel par précaution",
      ],
      recommendation: "Restez vigilant et faites contrôler l'installation par précaution, même sans cause identifiée avec certitude.",
      severity: "medium",
    },
  ],
};

export const echauffementScenario: DiagnosticScenario = {
  id: "echauffement",
  category: "Autres",
  title: "Échauffement",
  description: "Un échauffement anormal est constaté sur un élément de l'installation électrique.",
  startQuestionId: "ech-q1",
  questions: [
    {
      id: "ech-q1",
      text: "Où constatez-vous l'échauffement ?",
      why: "La conduite à tenir et les causes probables diffèrent selon l'élément concerné.",
      answers: [
        { label: "Un disjoncteur ou le tableau", value: "tableau", nextQuestionId: "ech-q2-tableau" },
        { label: "Une prise ou un interrupteur", value: "prise", nextQuestionId: "ech-q2-prise" },
        { label: "Un câble", value: "cable", nextQuestionId: "ech-q2-cable" },
        { label: "Un appareil", value: "appareil", nextQuestionId: "ech-q2-appareil" },
      ],
    },
    {
      id: "ech-q2-tableau",
      text: "Voyez-vous des traces de noircissement, de fonte, ou sentez-vous une odeur de brûlé ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ech-r-traces-danger" },
        { label: "Non", value: "non", resultId: "ech-r-tableau" },
      ],
    },
    {
      id: "ech-q2-prise",
      text: "Voyez-vous des traces de noircissement, de fonte, ou sentez-vous une odeur de brûlé ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ech-r-traces-danger" },
        { label: "Non", value: "non", resultId: "ech-r-prise" },
      ],
    },
    {
      id: "ech-q2-cable",
      text: "Voyez-vous des traces de noircissement, de fonte, ou sentez-vous une odeur de brûlé ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ech-r-traces-danger" },
        { label: "Non", value: "non", resultId: "ech-r-cable" },
      ],
    },
    {
      id: "ech-q2-appareil",
      text: "Voyez-vous des traces de noircissement, de fonte, ou sentez-vous une odeur de brûlé ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ech-r-traces-danger" },
        { label: "Non", value: "non", resultId: "ech-r-appareil" },
      ],
    },
  ],
  results: [
    {
      id: "ech-r-traces-danger",
      title: "Danger : traces de surchauffe visibles",
      description: "Des traces de noircissement, de fonte ou une odeur de brûlé accompagnent l'échauffement.",
      probableCauses: [],
      checks: [
        "Couper le circuit concerné, ou le disjoncteur général en cas de doute",
        "Ne pas toucher la zone concernée",
        "Faire contrôler en urgence par un professionnel",
      ],
      recommendation: "Coupez l'alimentation concernée et faites contrôler en urgence par un professionnel avant toute remise en service.",
      severity: "danger",
    },
    {
      id: "ech-r-tableau",
      title: "Échauffement au niveau du tableau",
      description: "Un échauffement est constaté sur un disjoncteur ou au tableau, sans trace visible de surchauffe grave.",
      probableCauses: [
        { label: "Borne desserrée", probability: 40 },
        { label: "Calibre du disjoncteur insuffisant pour la charge", probability: 35 },
        { label: "Surcharge du circuit", probability: 25 },
      ],
      checks: [
        "Couper le circuit concerné si possible, ou le général en cas de doute",
        "Ne pas toucher un disjoncteur chaud à mains nues",
        "Faire contrôler en urgence par un professionnel",
      ],
      recommendation: "Faites contrôler le tableau en urgence : une borne desserrée ou un calibre inadapté peut évoluer vers un défaut grave.",
      priorityZone: "Tableau électrique",
      severity: "high",
    },
    {
      id: "ech-r-prise",
      title: "Échauffement sur une prise ou un interrupteur",
      description: "Un échauffement est constaté sur une prise ou un interrupteur, sans trace visible de surchauffe grave.",
      probableCauses: [
        { label: "Connexion desserrée", probability: 55 },
        { label: "Contact de mauvaise qualité", probability: 45 },
      ],
      checks: ["Couper le disjoncteur du circuit concerné", "Ne pas utiliser cette prise ou cet interrupteur avant contrôle"],
      recommendation: "Ne réutilisez pas ce point avant contrôle et resserrage ou remplacement par un professionnel.",
      priorityZone: "Prise ou interrupteur concerné",
      severity: "high",
    },
    {
      id: "ech-r-cable",
      title: "Échauffement d'un câble",
      description: "Un échauffement est constaté sur un câble, sans trace visible de surchauffe grave.",
      probableCauses: [
        { label: "Câble sous-dimensionné pour la charge", probability: 40 },
        { label: "Surcharge du circuit", probability: 35 },
        { label: "Défaut d'isolement débutant", probability: 25 },
      ],
      checks: ["Couper le circuit concerné", "Ne pas toucher le câble", "Faire contrôler par un professionnel avant toute remise en service"],
      recommendation: "Un échauffement de câble est un point de vigilance sérieux : faites contrôler avant toute remise en service.",
      priorityZone: "Câble concerné",
      severity: "high",
    },
    {
      id: "ech-r-appareil",
      title: "Échauffement d'un appareil",
      description: "Un échauffement est constaté sur un appareil, sans trace visible de surchauffe grave.",
      probableCauses: [
        { label: "Défaut interne de l'appareil", probability: 55 },
        { label: "Cordon d'alimentation défectueux", probability: 45 },
      ],
      checks: ["Débrancher l'appareil", "Ne plus l'utiliser", "Faire contrôler ou remplacer l'appareil"],
      recommendation: "Débranchez l'appareil et faites-le contrôler avant toute réutilisation.",
      priorityZone: "Appareil concerné",
      severity: "medium",
    },
  ],
};

export const bruitInhabituelScenario: DiagnosticScenario = {
  id: "bruit-inhabituel",
  category: "Autres",
  title: "Bruit inhabituel",
  description: "Un bruit inhabituel est perçu au niveau de l'installation électrique.",
  startQuestionId: "bi-q1",
  questions: [
    {
      id: "bi-q1",
      text: "Quel type de bruit entendez-vous ?",
      why: "Le type de bruit oriente directement vers des causes très différentes, du phénomène normal au défaut dangereux.",
      answers: [
        { label: "Bourdonnement ou ronflement continu", value: "bourdonnement", nextQuestionId: "bi-q2" },
        { label: "Grésillement ou crépitement", value: "gresillement", resultId: "bi-r-arc-electrique" },
        { label: "Claquement bref et répété", value: "claquement", resultId: "bi-r-dilatation" },
        { label: "Bruit provenant clairement d'un appareil", value: "appareil", resultId: "bi-r-appareil" },
      ],
    },
    {
      id: "bi-q2",
      text: "Ce bourdonnement provient-il du tableau électrique (disjoncteur, télérupteur, transformateur) ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "bi-r-bourdonnement-tableau" },
        { label: "Non, il vient d'ailleurs", value: "non", resultId: "bi-r-bourdonnement-appareil" },
      ],
    },
  ],
  results: [
    {
      id: "bi-r-arc-electrique",
      title: "Danger : signe possible d'arc électrique",
      description: "Un grésillement ou crépitement évoque souvent un arc électrique ou un mauvais contact.",
      probableCauses: [
        { label: "Arc électrique lié à un mauvais contact", probability: 60 },
        { label: "Connexion desserrée provoquant des micro-arcs", probability: 40 },
      ],
      checks: ["Couper le circuit concerné si possible, ou le général en cas de doute", "Ne pas toucher la zone concernée", "Faire contrôler en urgence"],
      recommendation: "Coupez l'alimentation concernée et faites contrôler en urgence par un professionnel.",
      severity: "danger",
    },
    {
      id: "bi-r-dilatation",
      title: "Claquement probablement lié à la dilatation thermique",
      description: "Un claquement bref et répété est souvent lié à la dilatation thermique normale d'un câble ou d'une connexion.",
      probableCauses: [
        { label: "Dilatation thermique normale d'un câble ou d'une gaine", probability: 70 },
        { label: "Connexion se desserrant progressivement sous l'effet de la chaleur", probability: 30 },
      ],
      checks: ["Vérifier l'absence de chaleur excessive ou de répétition anormale au même endroit"],
      recommendation: "Ce phénomène est souvent normal, mais surveillez : s'il s'accompagne de chaleur ou se répète fortement, faites contrôler la connexion concernée.",
      severity: "low",
    },
    {
      id: "bi-r-appareil",
      title: "Bruit lié à un appareil",
      description: "Le bruit provient clairement d'un appareil branché plutôt que de l'installation elle-même.",
      probableCauses: [
        { label: "Moteur ou ventilateur interne de l'appareil", probability: 50 },
        { label: "Transformateur interne de l'appareil", probability: 50 },
      ],
      checks: ["Faire contrôler l'appareil indépendamment de l'installation électrique"],
      recommendation: "Le bruit est probablement lié à l'appareil lui-même : faites-le contrôler par un réparateur qualifié.",
      severity: "info",
    },
    {
      id: "bi-r-bourdonnement-tableau",
      title: "Bourdonnement au niveau du tableau",
      description: "Le bourdonnement provient du tableau électrique.",
      probableCauses: [
        { label: "Bourdonnement normal d'un télérupteur ou transformateur", probability: 50 },
        { label: "Bobine ou contacts en début de défaillance", probability: 50 },
      ],
      checks: ["Comparer avec le niveau sonore habituel", "Faire contrôler si le bruit est nouveau, fort ou s'intensifie"],
      recommendation: "Un léger bourdonnement peut être normal, mais faites contrôler s'il est nouveau, fort ou s'intensifie.",
      priorityZone: "Tableau électrique",
      severity: "low",
    },
    {
      id: "bi-r-bourdonnement-appareil",
      title: "Bourdonnement lié à un appareil",
      description: "Le bourdonnement ne provient pas du tableau électrique.",
      probableCauses: [
        { label: "Ballast ou transformateur d'un appareil", probability: 60 },
        { label: "Moteur d'un équipement en cause", probability: 40 },
      ],
      checks: ["Identifier et vérifier l'appareil en cause"],
      recommendation: "Identifiez l'appareil à l'origine du bourdonnement et faites-le contrôler si besoin.",
      severity: "info",
    },
  ],
};

export const tensionInstableScenario: DiagnosticScenario = {
  id: "tension-instable",
  category: "Autres",
  title: "Tension instable",
  description: "La tension de l'installation varie de façon anormale.",
  startQuestionId: "ti-q1",
  questions: [
    {
      id: "ti-q1",
      text: "La variation de tension touche-t-elle toute l'installation ou seulement une partie (un circuit, une pièce) ?",
      why: "Une variation touchant toute l'installation oriente vers le raccordement général ou le réseau, tandis qu'une variation localisée oriente vers une connexion spécifique.",
      answers: [
        { label: "Toute l'installation", value: "toute", nextQuestionId: "ti-q2" },
        { label: "Seulement une partie", value: "partie", nextQuestionId: "ti-q3" },
      ],
    },
    {
      id: "ti-q2",
      text: "La variation est-elle plus marquée lorsqu'un gros appareil démarre ou s'arrête (chauffage, four, pompe...) ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ti-r-appel-courant" },
        { label: "Non", value: "non", resultId: "ti-r-reseau-neutre" },
      ],
    },
    {
      id: "ti-q3",
      text: "Cette partie de l'installation partage-t-elle une connexion ou une boîte de dérivation commune identifiable ?",
      answers: [
        { label: "Oui", value: "oui", resultId: "ti-r-connexion-commune" },
        { label: "Non", value: "non", resultId: "ti-r-investigation-locale" },
      ],
    },
  ],
  results: [
    {
      id: "ti-r-appel-courant",
      title: "Chute de tension liée à un appel de courant important",
      description: "La variation coïncide avec le démarrage ou l'arrêt d'un appareil de forte puissance.",
      probableCauses: [
        { label: "Appel de courant important au démarrage de l'appareil", probability: 60 },
        { label: "Circuit ou raccordement sous-dimensionné pour cette charge", probability: 40 },
      ],
      checks: ["Vérifier le dimensionnement du circuit alimentant l'appareil", "Vérifier le dimensionnement du raccordement général"],
      recommendation: "Faites vérifier le dimensionnement du circuit de l'appareil et, si besoin, du raccordement général.",
      severity: "medium",
    },
    {
      id: "ti-r-reseau-neutre",
      title: "Variation probablement liée au réseau ou au neutre général",
      description: "La variation touche toute l'installation sans lien avec un appareil particulier.",
      probableCauses: [
        { label: "Tension fournie par le réseau instable", probability: 50 },
        { label: "Neutre mal connecté en amont", probability: 50 },
      ],
      checks: [
        "Contacter le gestionnaire de réseau si le phénomène persiste",
        "Faire contrôler le raccordement et le neutre général par un professionnel",
      ],
      recommendation: "Faites contrôler le raccordement et le neutre général : un neutre mal connecté en amont peut provoquer des variations dangereuses pour les appareils.",
      priorityZone: "Raccordement général et neutre",
      severity: "high",
    },
    {
      id: "ti-r-connexion-commune",
      title: "Connexion commune desserrée",
      description: "La partie affectée partage une connexion ou une boîte de dérivation commune identifiable.",
      probableCauses: [{ label: "Connexion commune desserrée provoquant une chute de tension sous charge", probability: 80 }],
      checks: ["Couper le disjoncteur avant toute intervention", "Contrôler et resserrer la connexion commune identifiée"],
      recommendation: "Contrôlez et resserrez la connexion commune identifiée, hors tension.",
      priorityZone: "Connexion ou boîte de dérivation commune",
      severity: "medium",
    },
    {
      id: "ti-r-investigation-locale",
      title: "Investigation locale à poursuivre",
      description: "Aucune connexion commune évidente n'a été identifiée pour la partie affectée.",
      probableCauses: [],
      checks: ["Reprendre le diagnostic correspondant au symptôme précis observé sur cette partie (prise, lampe, etc.)"],
      recommendation: "Poursuivez l'investigation avec le diagnostic correspondant au symptôme précis observé sur cette partie de l'installation.",
      severity: "info",
    },
  ],
};
