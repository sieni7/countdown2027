# Countdown2027 — checklist projet

**Identifiant documentaire :** CHK-20261222-001
**Version :** 1.0
**Date de création :** 22 décembre 2026
**Document de référence :** Cahier des charges général et protocole d’exécution v1.0

## État général

| Élément | Valeur |
|---|---|
| Phase active | Phase 1 — finalisation et stabilisation |
| Statut général | Lot A exécuté sur `dev_sprint_1` ; audit indépendant et intégration en attente |
| Dernier GO du Validator | GO WITH RESERVES — Lot A uniquement, S1-T01 à S1-T03 |
| Branche de référence | `main` |
| SHA de référence | `35d82d0eacf5d3b7fb756586f47c28471c81a898` |
| Branche de travail | `dev_sprint_1` |
| Branche de production | `main` |
| Dernier SHA de production connu | `35d82d0eacf5d3b7fb756586f47c28471c81a898` |
| Dernier déploiement de production | Non vérifié dans cette opération |
| Fuseau de référence | `Africa/Abidjan` |
| Phase 2 | Bloquée jusqu’au GO formel de la Phase 1 ; backlog : `docs/PHASE2_BACKLOG.md` |

## Sprint actif

| Élément | Valeur |
|---|---|
| Sprint | Sprint 1 — Lot A exécuté, audit en attente |
| Objectif | S1-T01, S1-T02 et S1-T03 uniquement |
| Branche | `dev_sprint_1` |
| SHA initial | `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615` |
| Dernier SHA local | Commit documentaire à créer dans cette branche |
| Dernier SHA distant | Aucun push effectué |
| Dernière tâche terminée | S1-T03 — contrat temporel `Africa/Abidjan` |
| Tâche en cours | Rapport et contrôle final du Lot A |
| Prochaine action | Audit indépendant puis décision du Validator |
| État Netlify | Aucun Deploy Preview demandé |

## Suivi de l’opération documentaire initiale

- [x] Dépôt cloné dans une copie de travail indépendante.
- [x] Branche `docs/project-governance` créée depuis `main`.
- [x] SHA de départ consigné.
- [x] `docs/PROJECT_CHECKLIST.md` créé.
- [x] `docs/PROJECT_GOVERNANCE.md` créé.
- [x] Dossier `docs/sprints/` créé avec le plan préparatoire du Sprint 1.
- [x] Cohérence documentaire contrôlée.
- [x] Diff contrôlé sans fichier fonctionnel modifié.
- [x] Commit documentaire créé localement sur `docs/project-governance`.
- [ ] Push effectué : interdit par l’ordre de mission.
- [ ] Merge vers `main` effectué : interdit par l’ordre de mission.

## Réserves et décisions

| ID | Description | Gravité | Bloquante | Décision | Statut |
|---|---|---|---|---|---|
| DOC-20261222-001 | Le déploiement Netlify et sa configuration n’ont pas été vérifiés pendant l’opération documentaire. | faible | non | À vérifier dans un sprint autorisé ou lors du contrôle de livraison. | ouverte |
| DOC-20261222-002 | Aucun développement fonctionnel n’est autorisé avant une nouvelle décision du Validator. | information | non | Respecter le périmètre documentaire. | ouverte |

## Reprise

- **Dernière opération effectuée :** exécution contrôlée de S1-T01 à S1-T03 sur `dev_sprint_1`.
- **Dernière opération confirmée :** tests temporels et contrôles visuels du Lot A passés ; rapport à finaliser.
- **Prochaine action précise :** contrôle final, commit du Lot A, puis audit indépendant ; aucun merge, push vers `main` ou Lot B.
- **Difficultés connues :** le Deploy Preview n’a pas été demandé et aucun push n’est autorisé.
- **Fichiers de référence :** `docs/PROJECT_GOVERNANCE.md`, `docs/PHASE2_BACKLOG.md`, `docs/sprints/sprint_1/README.md`, `docs/sprints/sprint_1/TASKS.md`.
- **Consigne indispensable :** ne pas fusionner, ne pas pousser vers `origin/main`, ne pas déployer et ne pas démarrer le Lot B sans nouveau GO.

---

*Identifiant documentaire : CHK-20261222-001 — dernière mise à jour prévue après le contrôle de commit.*
