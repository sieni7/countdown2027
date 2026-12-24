# Tests et contrôles — Countdown2027

**Projet :** Countdown2027 — `sieni7/countdown2027`  
**Branche de développement :** `dev_sprint_1`  
**Date de mise à jour :** 24 décembre 2026

## Prérequis et commandes

Les contrôles utilisent uniquement Node.js (version 20 ou supérieure, testés avec Node `v26.13.1`). Aucune dépendance externe et aucune installation `npm install` ne sont nécessaires.

```bash
npm test
npm run check
```

- `npm test` exécute `node --test tests` (suite complète, sans navigateur).
- `npm run check` vérifie la syntaxe de `app.js`, puis exécute la suite complète.
- Contrôles complémentaires recommandés avant livraison : `git diff --check`, `node --check tests/*.test.js` (ou contrôle équivalent) et vérification des ressources via un serveur statique local.

## Matrice des tests

| Fichier | Tâches couvertes | Ce qui est vérifié | Limite connue |
|---|---|---|---|
| `tests/countdown-r03.test.js` | S1-T04 / R-03 | 15 scénarios à horloge simulée : `BEFORE`, `AT` maintenu 60 s, `AFTER` durable, ouverture tardive sans `AT`, suspension/reprise selon l’instant réel, indépendance à la fréquence des ticks, compteur non négatif, `Africa/Abidjan`. | Simulation uniquement ; ne remplace pas la confirmation réelle du 1er janvier 2027 (R-01 / R-02). |
| `tests/temporal-contract.test.js` | S1-T04 / R-03 / R-04 | Formulation officielle visible, fuseau `Africa/Abidjan`, cible construite en UTC, absence de compteur négatif dans le rendu. | Contrôles statiques de contrat. |
| `tests/accessibility.test.js` | S1-T05 | Noms accessibles, lien d’évitement, focus visible, zones tactiles ≥ 44 px, contrastes WCAG AA calculés, `prefers-reduced-motion`. | Contrôles statiques ; pas d’exécution axe-core ni de test lecteur d’écran réel. |
| `tests/no-js.test.js` | S1-T06 | Premier chapitre lisible sans script, compteur à zéro factice absent, `<noscript>` honnête, style de repli. | Contrôle statique de structure HTML/CSS. |
| `tests/metadata.test.js` | S1-T07 | Canonique, titre, favicon, icône Apple, Open Graph, Twitter Card, carte sociale PNG, `robots.txt`, `sitemap.xml`. | Aperçu social externe non interrogé. |
| `tests/performance.test.js` | S1-T08 | Ressources locales existantes, priorité scène 1, différé scènes 2–4, runtime VM de chargement à l’approche, polices `display=swap`, fallback `100vh`/`100svh`, politique de cache documentée. | Pas de Lighthouse ni de mesure réseau réelle. |
| `tests/navigation.test.js` | S1-T09 | Ancres directes `#chapitre-1..4`, nav native, `aria-controls`, ouverture directe, synchronisation URL sur scroll, `hashchange`, annonce active, mouvement réduit. | Pas de test lecteur d’écran réel. |
| `tests/responsive.test.js` | S1-T10 | Viewport, absence de débordement horizontal, 12 `<picture>` desktop/mobile, dimensions des 24 SVG (1600×900 / 900×1600), media queries mobile et basse hauteur, zones sûres. | Vérification statique des feuilles et assets ; captures navigateur non automatisées dans cette suite. |

## Non-régression et conservation des résultats

- La suite complète est exécutée avant chaque commit de tâche et une dernière fois avant le rapport de sprint.
- Les résultats du Sprint 1 sont conservés dans `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt` et synthétisés dans `docs/sprints/sprint_1/SPRINT_REPORT.md`.
- Toute anomalie ou limite non résolue doit rester ouverte dans `docs/PROJECT_CHECKLIST.md` et `docs/DECISION_REGISTER.md` ; un test simulé ne clôture jamais une réserve nécessitant une vérification indépendante ou une observation réelle.
- Les preuves du Lot A restent archivées sous `docs/evidence/lot-a/` ; D-08 n’est pas clôturée par ce dispositif de test.
