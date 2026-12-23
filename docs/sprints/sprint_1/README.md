# Sprint 1 — stabilisation de Countdown2027

**Identifiant documentaire :** S1-PLAN-20261222-001
**Version :** 1.1 — révision documentaire du 23 décembre 2026
**Statut :** Lot A (S1-T01 à S1-T03) exécuté, audité et accepté par le Validator avec réserves (`GO WITH RESERVES`) ; **Sprint 1 global non validé** ; S1-T04 à S1-T10 non démarrées et non autorisées ; Lot B non autorisé
**Phase :** Phase 1 — finalisation et stabilisation
**Branche de développement :** `dev_sprint_1`

## Objectif

Traiter les réserves confirmées de l’audit initial et rendre la version publiée techniquement fiable, accessible, performante et vérifiable, sans modifier la direction narrative des quatre scènes.

## Périmètre et autorisations en vigueur

- **Lot A uniquement :** S1-T01, S1-T02 et S1-T03 exécutées dans le commit d’implémentation `e5a995359891fd73dfed5c73ebaf6a47f90c5961`, auditées au commit `9e3816aa21c329dbfbf5ce377c236ce467aa498e` et acceptées par le Validator avec le verdict **`GO WITH RESERVES`** (23 décembre 2026).
- **Sprint 1 global : non validé.** Le `GO WITH RESERVES` du Lot A n’est pas un `GO` et ne vaut pas validation du Sprint 1.
- **S1-T04 à S1-T10 : non démarrées, non autorisées.** Les comportements déjà présents dans le code du Lot A sont documentés dans `TASKS.md` sans transformer S1-T04 en tâche terminée ou validée.
- **Lot B : non autorisé** sans nouvelle décision du Validator.
- **Aucune fusion vers `main` n’est autorisée.** Aucun tag, aucun déploiement, aucun force push.
- La régularisation documentaire du 23 décembre 2026 (D-01 à D-09, décisions R-03/R-04) ne modifie aucun fichier fonctionnel, asset, configuration ou test applicatif.

## Historique des décisions

| Date | Décision / état | Portée |
|---|---|---|
| 22 décembre 2026 | Référentiel documentaire initial ; Sprint 1 en préparation, aucune tâche exécutée à cette date | Documentaire uniquement |
| 22 décembre 2026 | Exécution du Lot A (S1-T01 à S1-T03) sur `dev_sprint_1` | Commit d’implémentation `e5a9953` |
| 23 décembre 2026 | Audit indépendant consolidé et décision du Validator : **`GO WITH RESERVES`** | Lot A uniquement, commit audité `9e3816a` ; Sprint 1 global non validé |
| 23 décembre 2026 | Décisions du Validator R-03 (durée normative de `AT` : 60 s) et R-04 (formulation officielle du fuseau) ; régularisation documentaire D-01 à D-09 | Documentaire et contractuel uniquement ; mise en œuvre fonctionnelle non autorisée |

## Périmètre prévu (cadrage initial conservé)

Le sprint regroupe les lots de stabilisation suivants :

1. Corrections CSS et cohérence visuelle. *(Lot A : S1-T01, S1-T02 exécutées et auditées)*
2. Fiabilité temporelle avec `Africa/Abidjan`. *(Lot A : S1-T03 exécutée et auditée ; S1-T04 non autorisée)*
3. Accessibilité et ergonomie. *(S1-T05 non autorisée)*
4. Robustesse sans JavaScript. *(S1-T06 non autorisée)*
5. Métadonnées et identité technique. *(S1-T07 non autorisée)*
6. Performance et chargement. *(S1-T08 non autorisée)*
7. Navigation accessible. *(S1-T09 non autorisée)*
8. Tests et documentation de livraison. *(S1-T10 non autorisée)*

Le découpage exact de la suite reste soumis à autorisation du Validator. Chaque tâche doit être réalisée avec des critères d’acceptation indépendants.

## Résultats attendus

- Les défauts confirmés sont corrigés sans régression.
- Le compte à rebours utilise exclusivement `Africa/Abidjan` (UTC+00:00) ; le fuseau local du visiteur ne modifie jamais le moment cible.
- Formulation officielle du fuseau arrêtée par le Validator (R-04) : « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). » Sa mise en œuvre visible dans l’interface reste à autoriser dans un lot fonctionnel.
- Les quatre scènes restent utilisables sur mobile et desktop.
- Le clavier, les lecteurs d’écran et la réduction du mouvement sont pris en charge.
- Le contenu essentiel reste lisible sans JavaScript.
- Les métadonnées, icônes et ressources référencées sont cohérentes.
- Les tests et preuves d’exécution sont conservés et traçables (`docs/evidence/EVIDENCE_INDEX.md`).
- Un audit indépendant produit un verdict `GO`, `GO WITH RESERVES` ou `NO GO`.

## Sorties attendues du sprint

- Rapport de sprint : `SPRINT_REPORT.md` *(non produit à ce stade)*.
- Rapport d’audit indépendant : `docs/sprint_reports/AUDIT_INDEPENDANT_LOT_A_2026-12-23.md` *(produit pour le Lot A)*.
- Checklist mise à jour : `docs/PROJECT_CHECKLIST.md`.
- Registre des décisions : `docs/DECISION_REGISTER.md`.
- Inventaire des preuves : `docs/evidence/EVIDENCE_INDEX.md`.
- Liste des commits et SHA.
- Résultats des tests.
- État du Deploy Preview, si le sprint est autorisé et poussé.
- Registre des réserves restantes.

## Hors périmètre

- Toute fonctionnalité de Phase 2.
- Audio et effets sonores.
- Cartes de vœux et partage enrichi.
- Internationalisation complète.
- Remplacement artistique final des assets temporaires, sauf décision explicite de l’intégrer à un lot de Phase 1.
- Toute modification directe de `main`.

## Décision attendue

**État actuel :** Lot A exécuté, audité et accepté avec réserves ; les corrections documentaires D-01 à D-09 et les décisions R-03/R-04 sont soumises à vérification indépendante ; le Sprint 1 global n’est pas validé.

**Prochaine action autorisée :** aucune action fonctionnelle. L’Auditor vérifie en lecture seule les corrections documentaires et leur traçabilité ; le Validator décide ensuite de la suite. Aucune fusion vers `main`, aucun Lot B et aucune tâche S1-T04 à S1-T10 ne sont autorisés.

---

*Identifiant documentaire : S1-PLAN-20261222-001 — version 1.1 du 23 décembre 2026 ; Lot A accepté avec réserves, Sprint 1 global non validé.*
