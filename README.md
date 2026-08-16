# Diagnostic Élec

Application d'aide à la recherche méthodique de panne électrique, destinée aux électriciens et techniciens sur chantier. Plutôt qu'une simple liste de causes possibles, l'outil fait progresser le technicien dans un **arbre de diagnostic** : chaque réponse détermine la question suivante, jusqu'à isoler la panne et proposer les contrôles à effectuer.

```text
Symptôme → question → réponse → nouvelle question → isolement progressif → diagnostic probable → rapport
```

## Démarrer

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — démarre le serveur de développement
- `npm run build` — build de production (vérifie aussi les types)
- `npm run start` — démarre le serveur en mode production
- `npm run lint` — lint ESLint
- `npm run test` — exécute les tests du moteur de diagnostic (Vitest)

## Diagnostics disponibles

Tous les symptômes listés sur la page d'accueil sont couverts par un arbre de diagnostic complet (19 scénarios au total). Certains symptômes équivalents (ex. « le disjoncteur éclairage déclenche » et « le disjoncteur du circuit prises déclenche ») pointent volontairement vers le même scénario générique plutôt que de dupliquer la logique.

- **Éclairage** : une lampe, plusieurs lampes, éclairage qui clignote, interrupteur, télérupteur
- **Prises** : une prise, plusieurs prises, prise intermittente, tension anormale
- **Tableau électrique** : disjoncteur qui déclenche, différentiel qui déclenche, coupure complète de l'installation, circuit non alimenté
- **Appareils** : appareil non alimenté (+ réutilisation des diagnostics disjoncteur/différentiel)
- **Autres** : panne intermittente, odeur de brûlé, échauffement, bruit inhabituel, tension instable

## Architecture

```
app/
  page.tsx                      Sélection du symptôme (page d'accueil)
  diagnostic/
    page.tsx                    Redirige vers la sélection des symptômes
    [scenarioId]/page.tsx       Déroulement du questionnaire pour un scénario

components/diagnostic/          Composants UI (QuestionCard, AnswerButton,
                                 DiagnosticHistory, DiagnosticResult,
                                 ProgressIndicator, SafetyWarning, ...)

data/
  categories.ts                 Catégories et symptômes affichés sur l'accueil
  diagnostics/                  Un fichier de données par famille de panne
    prises.ts
    eclairage.ts
    disjoncteur.ts
    differentiel.ts
    tableau.ts
    appareils.ts
    autres.ts
    index.ts                    Registre de tous les scénarios

lib/diagnostic/
  engine.ts                     Moteur de diagnostic, indépendant de React
  storage.ts                    Persistance de la session en localStorage
  report.ts                     Génération du rapport de diagnostic
  useDiagnosticSession.ts       Hook React qui relie le moteur à l'UI

types/diagnostic.ts             Types du domaine (scénario, question, résultat...)

__tests__/                      Tests du moteur (chemins de diagnostic, intégrité des données)
```

Les données (questions, réponses, résultats) sont entièrement séparées du moteur et de l'interface : ajouter un diagnostic ne nécessite normalement que d'ajouter un fichier de données dans `data/diagnostics/`, sans toucher aux composants.

## Ajouter un diagnostic

1. Créer un objet `DiagnosticScenario` (voir `types/diagnostic.ts`) dans `data/diagnostics/`.
2. L'enregistrer dans `data/diagnostics/index.ts`.
3. Ajouter le symptôme correspondant dans `data/categories.ts` avec son `scenarioId`.
4. Ajouter des tests de chemin dans `__tests__/diagnostic-engine.test.ts` — `validateScenario` vérifie automatiquement qu'il n'y a pas de référence cassée ni de nœud inatteignable.

## Sécurité

Cet outil est une aide au diagnostic destinée à des personnes compétentes en électricité. Il rappelle systématiquement (via le composant `SafetyWarning`) que les mesures doivent être réalisées avec un appareil adapté, en respectant les procédures de sécurité, et qu'aucun dispositif de sécurité (différentiel, protection) ne doit jamais être neutralisé.

## Prochaines étapes envisagées

Sauvegarde en base de données (PostgreSQL / Prisma), authentification, gestion clients/interventions, export PDF du rapport, interface d'administration des questionnaires — voir `AGENTS.md` pour le cahier des charges complet.
