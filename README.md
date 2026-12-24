# Happy New Year 2027

Expérience web statique en quatre chapitres : compte à rebours jusqu’au 1er janvier 2027 à minuit, heure de référence Abidjan (`Africa/Abidjan`, UTC+00:00), parallaxe multi-plans, variantes mobiles portrait et prise en charge de `prefers-reduced-motion`.

> Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00).

## Lancer localement

```bash
python3 -m http.server 3000
```

Puis ouvrir `http://localhost:3000`.

Les assets visuels actuels sont des illustrations SVG conçues par code, séparées en plans lointain, intermédiaire et proche. Nano Banana 3 n’a pas pu créer d’images dans cette exécution, la limite mensuelle gratuite étant atteinte.

## Chargement, compatibilité et cache

- La première scène est prioritaire : ses trois plans sont demandés immédiatement (`fetchpriority="high"`, `decoding="async"`), avec leurs variantes mobiles par `<picture>`.
- Les scènes 2 à 4 sont différées : la page contient un pixel de remplacement puis `app.js` remplace `data-src` / `data-srcset` par les vraies ressources et retire `loading="lazy"` dès que la scène approche. Sans JavaScript, seul le premier chapitre reste lisible.
- Les polices Google sont chargées par `<link>` avec `display=swap` et préconnexions ; `styles.css` ne contient plus d’`@import` bloquant.
- Les hauteurs combinent fallback `vh` puis `svh` pour les barres d’outils mobiles.
- Le site est servi par Netlify en fichiers statiques. Aucun Service Worker ni configuration de cache personnalisée n’est versionné (`netlify.toml` et `_headers` absents) : les ressources versionnées dans Git suivent le cache HTTP par défaut de la plateforme. Toute règle de cache personnalisée devra faire l’objet d’une décision de déploiement distincte.

## Tests et contrôles

Les contrôles sont reproductibles sans dépendance externe avec Node.js 20 ou supérieur :

```bash
npm test
npm run check
```

La matrice détaillée, les limites connues et la conservation des résultats sont documentées dans [`docs/TESTING.md`](docs/TESTING.md).

## Documentation de livraison

- [`docs/sprints/sprint_1/SPRINT_REPORT.md`](docs/sprints/sprint_1/SPRINT_REPORT.md) — rapport de livraison du Sprint 1 (périmètre, commits, tests, réserves).
- [`docs/sprint_reports/DOSSIER_AUDIT_FINAL_SPRINT_1_2026-12-24.md`](docs/sprint_reports/DOSSIER_AUDIT_FINAL_SPRINT_1_2026-12-24.md) — dossier consolidé remis à l’audit indépendant final.
- [`docs/PROJECT_CHECKLIST.md`](docs/PROJECT_CHECKLIST.md) — état courant, réserves et reprise.
- [`docs/DECISION_REGISTER.md`](docs/DECISION_REGISTER.md) — décisions du Validator et suivi des réserves.
- [`docs/PROJECT_GOVERNANCE.md`](docs/PROJECT_GOVERNANCE.md) — protocole d’exécution, rôles et cycle de tâche.
- [`docs/evidence/EVIDENCE_INDEX.md`](docs/evidence/EVIDENCE_INDEX.md) — inventaire des preuves et archive Lot A (D-08 préservée).
- [`docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt`](docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt) — journal brut des contrôles consolidés du Sprint 1.

L’audit indépendant final et la décision du Validator restent à réaliser : le Builder ne clôture aucune réserve et ne valide pas le Sprint 1.
