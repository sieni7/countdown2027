# Countdown2027 — checklist projet

**Identifiant documentaire :** CHK-20261222-001
**Version :** 1.3 — correction fonctionnelle ciblée R-03 du 24 décembre 2026
**Date de création :** 22 décembre 2026
**Document de référence :** Cahier des charges général et protocole d’exécution v1.0

## État général

| Élément | Valeur |
|---|---|
| Phase active | Phase 1 — finalisation et stabilisation |
| Statut général | Lot A (S1-T01 à S1-T03) exécuté, audité et accepté par le Validator avec réserves (`GO WITH RESERVES`) ; **Sprint 1 global non validé** ; régularisation documentaire D-01 à D-09 soumise à vérification indépendante |
| Dernier GO du Validator | `GO WITH RESERVES` — Lot A uniquement (S1-T01 à S1-T03), commit audité `9e3816aa21c329dbfbf5ce377c236ce467aa498e` |
| Branche de référence / production | `main` |
| SHA de `main` / `origin/main` | `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615` |
| Branche de travail | `dev_sprint_1` |
| Commit d’implémentation du Lot A | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` |
| **Commit audité** | `9e3816aa21c329dbfbf5ce377c236ce467aa498e` |
| Commit de consignation du rapport d’audit | `440e1a0602445eec551ee6dd53541470c7546a2d` |
| **Commit de réconciliation documentaire** | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` |
| **HEAD courant (base de la régularisation)** | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` avant le commit de régularisation ; le SHA exact du commit de régularisation est consigné dans le rapport de mission et l’historique Git |
| Dernier déploiement de production | Non vérifié et non déclenché dans cette opération |
| Fuseau de référence | `Africa/Abidjan` (UTC+00:00) |
| Formulation officielle du fuseau (R-04) | « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). » |
| Phase 2 | Bloquée jusqu’au GO formel de la Phase 1 ; backlog : `docs/PHASE2_BACKLOG.md` |

## Sprint actif

| Élément | Valeur |
|---|---|
| Sprint | Sprint 1 — Lot A exécuté et accepté avec réserves ; S1-T04 à S1-T10 non autorisées |
| Objectif autorisé | Lot A uniquement : S1-T01, S1-T02 et S1-T03 |
| Branche | `dev_sprint_1` |
| SHA initial (depuis `main`) | `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615` |
| Commit d’implémentation Lot A | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` |
| Commit audité | `9e3816aa21c329dbfbf5ce377c236ce467aa498e` |
| Commit de réconciliation documentaire | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` |
| HEAD courant de référence | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` avant le commit de régularisation ; voir l’historique Git pour le HEAD courant |
| Dernier SHA distant vérifié avant régularisation | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` (`origin/dev_sprint_1`) |
| Dernière tâche exécutée et auditée | S1-T01 à S1-T03 — Lot A, `GO WITH RESERVES` |
| Tâche en cours | Correction fonctionnelle ciblée R-03 livrée sur `dev_sprint_1` (états `BEFORE`/`AT`/`AFTER` et tests à horloge simulée) ; audit indépendant en attente ; R-03 non clôturée ; D-08 non clôturée |
| Prochaine action | Audit indépendant de la correction R-03 et vérification de l’archive D-08, puis décision du Validator ; aucune autre action fonctionnelle autorisée |
| Tâches non autorisées | S1-T04 à S1-T10 (hors correction ciblée R-03), Lot B/C/D, fusion vers `main`, tag, déploiement |
| État Netlify | Aucun Deploy Preview demandé, vérifié ou autorisé dans cette opération |

## Suivi historique de l’opération documentaire initiale (22 décembre 2026)

> Archive des constats initiaux, conservée pour traçabilité. Depuis, `main`/`origin/main` pointe `fdf3cc0…` (référentiel documentaire intégré) et `dev_sprint_1` a été créée depuis `fdf3cc0…`. Les mentions de push/merge ci-dessous reflètent l’ordre de mission initial et ne décrivent pas l’état courant.

- [x] Dépôt cloné dans une copie de travail indépendante.
- [x] Branche `docs/project-governance` créée depuis `main`.
- [x] SHA de départ consigné.
- [x] `docs/PROJECT_CHECKLIST.md` créé.
- [x] `docs/PROJECT_GOVERNANCE.md` créé.
- [x] Dossier `docs/sprints/` créé avec le plan préparatoire du Sprint 1.
- [x] Cohérence documentaire contrôlée.
- [x] Diff contrôlé sans fichier fonctionnel modifié.
- [x] Commit documentaire créé localement sur `docs/project-governance`.
- [ ] Push effectué : interdit par l’ordre de mission initial de cette opération ; la règle de sauvegarde distante systématique (`9e3816a`) s’applique désormais aux commits de `dev_sprint_1`.
- [ ] Merge vers `main` effectué : interdit par l’ordre de mission (toujours interdit sans décision du Validator).

## Réserves et décisions

Statuts : **corrigée** = correction documentaire réalisée, vérification indépendante en attente ; **vérifiée et clôturée** = réservé à l’Auditor/Validator ; **acceptée comme non bloquante par le Validator** = décision réservée au Validator ; **ouverte** = non clôturée.

| ID | Description | Origine | Gravité | Bloquante | Décision / traitement | Statut | Preuve |
|---|---|---|---|---|---|---|---|
| D-01 | `requirements.md` mentionnait « minuit selon l’heure locale du visiteur » | Audit Lot A | moyenne | non | Référence `Africa/Abidjan` (UTC+00:00) rétablie ; formulation officielle R-04 rappelée | Corrigée — vérification indépendante en attente | `requirements.md` ; `docs/DECISION_REGISTER.md` |
| D-02 | `README.md` mentionnait « minuit local » | Audit Lot A | moyenne | non | Remplacé par minuit, heure de référence Abidjan (`Africa/Abidjan`, UTC+00:00) ; formulation officielle ajoutée | Corrigée — vérification indépendante en attente | `README.md` |
| D-03 | Checklist : SHA, pushes, statut et production obsolètes | Audit Lot A | faible | non | Distinction commit audité `9e3816a` / réconciliation `16cef60` / HEAD / `main` `fdf3cc0` ; statut Lot A avec réserves ; Sprint 1 global non validé ; historique conservé | Corrigée — vérification indépendante en attente | `docs/PROJECT_CHECKLIST.md` (ce document) |
| D-04 | `docs/sprints/sprint_1/README.md` indiquait « non démarré » | Audit Lot A | faible | non | Statut actualisé : Lot A exécuté et accepté avec réserves ; Sprint 1 global non validé ; S1-T04 à S1-T10 et Lot B non autorisés ; aucune fusion vers `main` | Corrigée — vérification indépendante en attente | `docs/sprints/sprint_1/README.md` |
| D-05 | `TASKS.md` : contradiction en-tête/pied et confusion exécuté/validé | Audit Lot A | faible | non | Statuts distincts exécution / audit / acceptation avec réserves ; pied harmonisé ; une case cochée ne vaut pas validation globale | Corrigée — vérification indépendante en attente | `docs/sprints/sprint_1/TASKS.md` |
| D-06 | `TASKS.md` S1-T04 : recouvrement et sémantique 60 s non spécifiée | Audit Lot A | moyenne | non | Séparation explicite entre comportements déjà implémentés/observés au Lot A, périmètre restant de S1-T04 et règle normative R-03 ; S1-T04 non terminée ni validée | Corrigée — vérification indépendante en attente ; écart fonctionnel R-03 ouvert | `docs/sprints/sprint_1/TASKS.md` (S1-T04) |
| D-07 | `PHASE2_BACKLOG.md` P2-24 encore « À arbitrer » | Audit Lot A | faible | non | P2-24 actualisé : référence déjà affichée et formulation officielle arrêtée par R-04 ; seules de futures améliorations de présentation restent à arbitrer | Corrigée — vérification indépendante en attente | `docs/PHASE2_BACKLOG.md` |
| D-08 | Preuves originales du rapport Lot A introuvables ; traçabilité insuffisante | Audit Lot A | moyenne (traçabilité) | non | Archivage pérenne de 21 fichiers disponibles sous `docs/evidence/lot-a/` (17 originaux Auditor, 4 reproductions Builder) avec provenance, nature, source, taille et SHA-256 avant/après identiques ; preuves originales Builder toujours introuvables ; `builder-originals/` non créé | **Archivage réalisé — D-08 non clôturée** ; vérification indépendante et décision du Validator requises ; preuves originales Builder introuvables | `docs/evidence/EVIDENCE_INDEX.md` ; `docs/evidence/lot-a/README.md` ; complément `LOT_A_REPORT.md` |
| D-09 | Commit de gouvernance `9e3816a` hors liste du rapport Lot A | Audit Lot A | faible | non | Périmètre vérifié : `9e3816a` modifie uniquement `docs/PROJECT_GOVERNANCE.md` ; précision ajoutée en addendum sans réécrire le rapport ni l’audit | Corrigée — vérification indépendante en attente | Addendum dans `docs/sprints/sprint_1/LOT_A_REPORT.md` |
| R-01 | Continuité de `AT` et confirmation temps réel | Audit Lot A | faible (résiduel) | non | Audit C-04 à C-06 PASS avec horloge simulée dans navigateur réel ; confirmation réelle au 1er janvier 2027 à effectuer | Ouverte (non bloquante) | Rapport d’audit, section 5 |
| R-02 | Suspension/reprise d’onglet ; perte possible d’`AT` sur onglet caché | Audit Lot A | faible | non | Audit C-07 PASS avec observations ; à traiter avec la règle R-03 dans S1-T04 (non autorisée) | Ouverte (non bloquante) | Rapport d’audit C-07 ; `TASKS.md` S1-T04 |
| R-03 | Durée normative de l’état `AT` | Décision Validator du 23 décembre 2026 | — | non | Décision enregistrée : 60 s à compter de l’instant cible ; `AT` déclenché à l’instant cible et maintenu 60 s ; puis `AFTER` ; ouverture tardive sans `AT` simulé ; reprise selon l’instant réel | Décision enregistrée ; mise en conformité ouverte (S1-T04 non autorisée) | `docs/DECISION_REGISTER.md` ; `docs/PROJECT_GOVERNANCE.md` ; `TASKS.md` S1-T04 |
| R-04 | Formulation visible du fuseau | Décision Validator du 23 décembre 2026 | — | non | Formulation officielle : « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). » Référence `Africa/Abidjan` inchangée ; interface non modifiée dans cette mission documentaire | Décision enregistrée ; mise en œuvre visible ouverte (lot fonctionnel à autoriser) | `docs/DECISION_REGISTER.md` ; `requirements.md` ; `README.md` ; `PHASE2_BACKLOG.md` |
| DOC-20261222-001 | Déploiement Netlify et configuration non vérifiés | Opération documentaire initiale | faible | non | À vérifier dans un lot autorisé ou lors du contrôle de livraison ; aucun déploiement dans cette mission | Ouverte (non bloquante) | `docs/PROJECT_CHECKLIST.md` |
| S1-R-002 | Le Lot B reste interdit sans nouvelle décision du Validator | Audit / gouvernance | information | non | Respecter l’acceptation indépendante des lots ; aucun Lot B démarré | Ouverte (information) | `docs/PROJECT_CHECKLIST.md` ; `docs/DECISION_REGISTER.md` |

## Reprise

- **Dernière opération effectuée :** correction fonctionnelle ciblée R-03 sur `dev_sprint_1` : `AT` maintenu pendant 60 secondes à partir de l’instant cible réel, passage à `AFTER` à l’expiration, maintien de `AFTER` pour l’événement concerné, aucune simulation d’`AT` lors d’une ouverture tardive ni lors d’une reprise après expiration ; tests automatisés à horloge simulée ajoutés ; R-03 non clôturée, S1-T04 non terminée ni validée, D-08 non clôturée.
- **Dernière opération confirmée :** audit indépendant du Lot A au commit `9e3816aa21c329dbfbf5ce377c236ce467aa498e` (`GO WITH RESERVES`, Lot A uniquement) ; réconciliation documentaire `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` ; audit documentaire de la régularisation `072b96cb3482d2272c186e6d32f219ed9ad764a6` ajouté sans altération ; archivage D-08 de 21 fichiers disponibles sous `docs/evidence/lot-a/` (D-08 non clôturée).
- **Prochaine action précise :** audit indépendant de la correction R-03 et vérification de l’archive D-08, puis décision du Validator ; aucun merge vers `main`, aucun Lot B, aucune tâche S1-T04 à S1-T10.
- **Difficultés connues :** preuves originales du Builder toujours introuvables (D-08 non clôturée, vérification de l’archive en attente) ; correction R-03 livrée mais non auditée et réserve R-03 non clôturée ; mise en œuvre visible R-04 en attente d’un lot autorisé ; Netlify non vérifié.
- **Fichiers de référence :** `docs/PROJECT_GOVERNANCE.md`, `docs/DECISION_REGISTER.md`, `docs/PHASE2_BACKLOG.md`, `docs/evidence/EVIDENCE_INDEX.md`, `docs/evidence/lot-a/README.md`, `docs/sprints/sprint_1/README.md`, `docs/sprints/sprint_1/TASKS.md`, `docs/sprints/sprint_1/LOT_A_REPORT.md`, `docs/sprint_reports/AUDIT_INDEPENDANT_LOT_A_2026-12-23.md`, `docs/sprint_reports/AUDIT_REGULARISATION_LOTA_2026-12-23.md`.
- **Consigne indispensable :** ne pas fusionner vers `main`, ne pas pousser vers `origin/main`, ne pas déployer, ne pas démarrer S1-T04 à S1-T10 ni le Lot B, ne pas modifier le code ou les assets sans autorisation distincte.

---

*Identifiant documentaire : CHK-20261222-001 — version 1.3 du 24 décembre 2026 ; correction fonctionnelle ciblée R-03 livrée sans clôture de réserve par le Builder.*
