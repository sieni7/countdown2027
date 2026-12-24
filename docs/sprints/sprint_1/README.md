# Sprint 1 — stabilisation de Countdown2027

**Identifiant documentaire :** S1-PLAN-20261222-001
**Version :** 1.2 — exécution de S1-T04 à S1-T10 du 24 décembre 2026
**Statut :** Lot A (S1-T01 à S1-T03) exécuté, audité et accepté par le Validator avec réserves (`GO WITH RESERVES`) ; **S1-T04 à S1-T10 exécutées sur `dev_sprint_1`, audit indépendant et décision du Validator en attente** ; **Sprint 1 global non validé** ; réserves non clôturées par le Builder
**Phase :** Phase 1 — finalisation et stabilisation
**Branche de développement :** `dev_sprint_1`

## Objectif

Traiter les réserves confirmées de l’audit initial et rendre la version publiée techniquement fiable, accessible, performante et vérifiable, sans modifier la direction narrative des quatre scènes.

## Périmètre et autorisations en vigueur

- **Lot A (S1-T01 à S1-T03) :** exécuté dans le commit d’implémentation `e5a995359891fd73dfed5c73ebaf6a47f90c5961`, audité au commit `9e3816aa21c329dbfbf5ce377c236ce467aa498e` et accepté par le Validator avec le verdict **`GO WITH RESERVES`** (23 décembre 2026) ; ce verdict reste limité au Lot A.
- **Sprint 1 global : non validé.** Le `GO WITH RESERVES` du Lot A n’est pas un `GO` et ne vaut pas validation du Sprint 1.
- **S1-T04 à S1-T10 : exécutées sur `dev_sprint_1`** conformément à l’ordre de mission global du Builder (développement continu, contrôles consolidés, rapport de sprint et merge de fin de sprint autorisés). Leur audit indépendant et leur acceptation par le Validator restent à venir ; aucune n’est déclarée validée par le Builder.
- **Lot B / Phase 2 : non autorisés** sans GO formel de la Phase 1 par le Validator ; le backlog `docs/PHASE2_BACKLOG.md` reste non exécuté.
- **Merge de fin de Sprint 1 dans `main` :** autorisé par l’ordre de mission global après contrôles consolidés et rapport de sprint ; il ne constitue pas une validation fonctionnelle. Aucun tag, aucun déploiement et aucun force push.
- La règle historique « aucune fusion vers `main` » (version 1.1, avant l’ordre de mission global) est conservée dans l’historique des décisions ci-dessous et ne s’applique plus à la clôture de ce sprint.

## Historique des décisions

| Date | Décision / état | Portée |
|---|---|---|
| 22 décembre 2026 | Référentiel documentaire initial ; Sprint 1 en préparation, aucune tâche exécutée à cette date | Documentaire uniquement |
| 22 décembre 2026 | Exécution du Lot A (S1-T01 à S1-T03) sur `dev_sprint_1` | Commit d’implémentation `e5a9953` |
| 23 décembre 2026 | Audit indépendant consolidé et décision du Validator : **`GO WITH RESERVES`** | Lot A uniquement, commit audité `9e3816a` ; Sprint 1 global non validé |
| 23 décembre 2026 | Décisions du Validator R-03 (durée normative de `AT` : 60 s) et R-04 (formulation officielle du fuseau) ; régularisation documentaire D-01 à D-09 ; archivage D-08 de 21 preuves | Documentaire et contractuel ; D-08 non clôturée |
| 24 décembre 2026 | Exécution de S1-T04 à S1-T10 sur `dev_sprint_1` ; contrôle R-03 livré par `2d54ac8`, puis commits dédiés par tâche ; suite complète 50/50 PASS ; rapport de sprint et dossier d’audit final produits | Fonctionnel, tests et documentation ; audit indépendant et Validator en attente |

## Périmètre prévu (cadrage initial conservé)

Le sprint regroupe les lots de stabilisation suivants :

1. Corrections CSS et cohérence visuelle. *(Lot A : S1-T01, S1-T02 auditées avec réserves)*
2. Fiabilité temporelle avec `Africa/Abidjan`. *(S1-T03 audité avec réserves ; S1-T04 exécutée : R-03 et R-04)*
3. Accessibilité et ergonomie. *(S1-T05 exécutée)*
4. Robustesse sans JavaScript. *(S1-T06 exécutée)*
5. Métadonnées et identité technique. *(S1-T07 exécutée)*
6. Performance et chargement. *(S1-T08 exécutée)*
7. Navigation accessible. *(S1-T09 exécutée)*
8. Tests et documentation de livraison. *(S1-T10 exécutée)*

Le découpage exact de la suite reste soumis à audit et décision du Validator. Chaque tâche a été réalisée avec des critères d’acceptation indépendants et un commit dédié.

## Résultats attendus

- Les défauts confirmés sont corrigés sans régression (suite complète 50/50 PASS, journal conservé).
- Le compte à rebours utilise exclusivement `Africa/Abidjan` (UTC+00:00) ; le fuseau local du visiteur ne modifie jamais le moment cible.
- Formulation officielle du fuseau (R-04) visible : « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). »
- Les quatre scènes restent utilisables sur mobile et desktop (variantes `<picture>` et media queries contrôlées).
- Le clavier, les lecteurs d’écran et la réduction du mouvement sont pris en charge (contrôles statiques et tests VM ; lecteur d’écran réel non testé).
- Le contenu essentiel reste lisible sans JavaScript.
- Les métadonnées, icônes et ressources référencées sont cohérentes.
- Les tests et preuves d’exécution sont conservés et traçables (`docs/TESTING.md`, `docs/evidence/EVIDENCE_INDEX.md`, `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt`).
- Un audit indépendant produit un verdict `GO`, `GO WITH RESERVES` ou `NO GO`.

## Sorties du sprint

- Rapport de sprint : `docs/sprints/sprint_1/SPRINT_REPORT.md`.
- Dossier consolidé d’audit final : `docs/sprint_reports/DOSSIER_AUDIT_FINAL_SPRINT_1_2026-12-24.md`.
- Rapports d’audit indépendants existants : `docs/sprint_reports/AUDIT_INDEPENDANT_LOT_A_2026-12-23.md`, `docs/sprint_reports/AUDIT_REGULARISATION_LOTA_2026-12-23.md` ; rapport d’audit D-08 présent dans la copie de travail (`docs/sprint_reports/AUDIT_ARCHIVAGE_D08_2026-12-23.md`, non suivi et non modifié par le Builder).
- Checklist mise à jour : `docs/PROJECT_CHECKLIST.md`.
- Registre des décisions : `docs/DECISION_REGISTER.md`.
- Inventaire des preuves : `docs/evidence/EVIDENCE_INDEX.md`.
- Tests et contrôles : `docs/TESTING.md`, `package.json`, `tests/*.test.js`.
- Liste des commits et SHA : `docs/sprints/sprint_1/SPRINT_REPORT.md` et dossier consolidé.
- Résultats des tests : `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt`.
- État Netlify / Deploy Preview : non vérifié, aucun déploiement déclenché par le Builder.
- Registre des réserves restantes : `docs/PROJECT_CHECKLIST.md`, `docs/DECISION_REGISTER.md`, `SPRINT_REPORT.md`.

## Hors périmètre

- Toute fonctionnalité de Phase 2.
- Audio et effets sonores.
- Cartes de vœux et partage enrichi.
- Internationalisation complète.
- Remplacement artistique final des assets temporaires, sauf décision explicite de l’intégrer à un lot de Phase 1.
- Toute écriture directe sur `main` hors merge de fin de sprint autorisé.

## Décision attendue

**État actuel :** Lot A accepté avec réserves ; S1-T04 à S1-T10 exécutées sur `dev_sprint_1`, contrôles consolidés et rapport produits ; réserves R-01, R-02, R-03, R-04, D-08 et DOC-20261222-001 non clôturées ; Sprint 1 global non validé.

**Prochaine action :** audit indépendant final du dossier consolidé, puis décision du Validator (`GO`, `GO WITH RESERVES` ou `NO GO`). Aucune tâche Phase 2 n’est autorisée avant ce GO formel.

---

*Identifiant documentaire : S1-PLAN-20261222-001 — version 1.2 du 24 décembre 2026 ; S1-T04 à S1-T10 exécutées, audit indépendant et décision du Validator en attente.*
