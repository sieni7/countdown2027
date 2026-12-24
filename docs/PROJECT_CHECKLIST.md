# Countdown2027 — checklist projet

**Identifiant documentaire :** CHK-20261222-001
**Version :** 1.5 — exécution du Sprint 1 (S1-T04 à S1-T10), dossier d’audit final et état avant merge du 24 décembre 2026
**Date de création :** 22 décembre 2026
**Document de référence :** Cahier des charges général et protocole d’exécution v1.0

## État général

| Élément | Valeur |
|---|---|
| Phase active | Phase 1 — finalisation et stabilisation |
| Statut général | Lot A (S1-T01 à S1-T03) audité et accepté par le Validator avec réserves (`GO WITH RESERVES`) ; **S1-T04 à S1-T10 exécutées sur `dev_sprint_1`**, audit indépendant et décision du Validator en attente ; **Sprint 1 global non validé** ; réserves non clôturées par le Builder |
| Dernier GO du Validator | `GO WITH RESERVES` — Lot A uniquement (S1-T01 à S1-T03), commit audité `9e3816aa21c329dbfbf5ce377c236ce467aa498e` |
| Branche de référence / production | `main` |
| SHA de `main` / `origin/main` | `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615` |
| Branche de travail | `dev_sprint_1` |
| Commit d’implémentation du Lot A | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` |
| **Commit audité du Lot A** | `9e3816aa21c329dbfbf5ce377c236ce467aa498e` |
| Commit de consignation du rapport d’audit | `440e1a0602445eec551ee6dd53541470c7546a2d` |
| **Commit de réconciliation documentaire** | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` |
| Base de l’exécution S1-T04 à S1-T10 | `2d54ac8ac87f907334dd8006ae9e06ea9002299f` (correction R-03) puis commits `e363394`, `97b6389`, `1390199`, `0a9952e`, `b44d22c`, `4b01d69`, `0fd64b01386bafdd7048ec5051e7a1c15cbef404` (S1-T10) |
| Dernier déploiement de production | Non vérifié et non déclenché dans cette opération |
| Fuseau de référence | `Africa/Abidjan` (UTC+00:00) |
| Formulation officielle du fuseau (R-04) | « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). » |
| Phase 2 | Bloquée jusqu’au GO formel de la Phase 1 par le Validator ; backlog `docs/PHASE2_BACKLOG.md` non exécuté |

## Sprint actif

| Élément | Valeur |
|---|---|
| Sprint | Sprint 1 — S1-T01 à S1-T10 exécutées ; audit indépendant et validation du Validator en attente |
| Objectif de l’ordre de mission global | Finaliser la Phase 1 : fiabilité temporelle, accessibilité, repli sans JavaScript, identité/métadonnées, performance, navigation accessible, tests et documentation de livraison |
| Branche | `dev_sprint_1` |
| SHA initial (depuis `main`) | `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615` |
| Commit d’implémentation Lot A | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` |
| Commit audité Lot A | `9e3816aa21c329dbfbf5ce377c236ce467aa498e` |
| Commit de réconciliation documentaire | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` |
| Dernier commit de tâche poussé (S1-T10) | `0fd64b01386bafdd7048ec5051e7a1c15cbef404` (`origin/dev_sprint_1`) |
| Dernière tâche exécutée et auditée | S1-T01 à S1-T03 — Lot A, `GO WITH RESERVES` uniquement |
| Tâches exécutées, audit en attente | S1-T04 (R-03 + R-04), S1-T05, S1-T06, S1-T07, S1-T08, S1-T09, S1-T10 |
| Prochaine action | Audit indépendant consolidé du Sprint 1 et décision du Validator ; conformément à l’ordre de mission global, le merge de fin de sprint vers `main` est réalisé après contrôles sans valoir validation fonctionnelle ; Phase 2 non démarrée |
| Tâches non autorisées | Phase 2 / Lot B sans GO formel de la Phase 1 ; force push et réécriture d’historique |
| État Netlify | Aucun Deploy Preview demandé, vérifié ou autorisé dans cette opération ; configuration de cache personnalisée non ajoutée |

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
- [ ] Merge vers `main` effectué : interdit par l’ordre de mission initial ; le merge de fin de Sprint 1 relève de l’ordre de mission global et ne vaut pas validation du Validator.

## Réserves et décisions

Statuts : **corrigée** = correction documentaire réalisée, vérification indépendante en attente ; **vérifiée et clôturée** = réservé à l’Auditor/Validator ; **acceptée comme non bloquante par le Validator** = décision réservée au Validator ; **ouverte** = non clôturée. Le Builder ne clôture aucune réserve.

| ID | Description | Origine | Gravité | Bloquante | Décision / traitement | Statut | Preuve |
|---|---|---|---|---|---|---|---|
| D-01 | `requirements.md` mentionnait « minuit selon l’heure locale du visiteur » | Audit Lot A | moyenne | non | Référence `Africa/Abidjan` (UTC+00:00) rétablie ; formulation officielle R-04 rappelée | Corrigée — vérification indépendante en attente | `requirements.md` ; `docs/DECISION_REGISTER.md` |
| D-02 | `README.md` mentionnait « minuit local » | Audit Lot A | moyenne | non | Remplacé par minuit, heure de référence Abidjan (`Africa/Abidjan`, UTC+00:00) ; formulation officielle ajoutée | Corrigée — vérification indépendante en attente | `README.md` |
| D-03 | Checklist : SHA, pushes, statut et production obsolètes | Audit Lot A | faible | non | Distinction commit audité `9e3816a` / réconciliation `16cef60` / HEAD / `main` `fdf3cc0` ; statut Lot A avec réserves ; Sprint 1 global non validé ; historique conservé | Corrigée — vérification indépendante en attente | `docs/PROJECT_CHECKLIST.md` (ce document) |
| D-04 | `docs/sprints/sprint_1/README.md` indiquait « non démarré » | Audit Lot A | faible | non | Statut actualisé au fur et à mesure : Lot A exécuté et accepté avec réserves ; S1-T04 à S1-T10 exécutées ; Sprint 1 global non validé ; audit en attente | Corrigée — vérification indépendante en attente | `docs/sprints/sprint_1/README.md` |
| D-05 | `TASKS.md` : contradiction en-tête/pied et confusion exécuté/validé | Audit Lot A | faible | non | Statuts distincts exécution / audit / acceptation avec réserves ; pied harmonisé ; une case cochée ne vaut pas validation globale | Corrigée — vérification indépendante en attente | `docs/sprints/sprint_1/TASKS.md` |
| D-06 | `TASKS.md` S1-T04 : recouvrement et sémantique 60 s non spécifiée | Audit Lot A | moyenne | non | Séparation historique entre comportements Lot A, périmètre restant et règle normative R-03 ; écart historique conservé et correction livrée en `2d54ac8` | Corrigée — vérification indépendante en attente ; R-03 non clôturée | `docs/sprints/sprint_1/TASKS.md` (S1-T04) |
| D-07 | `PHASE2_BACKLOG.md` P2-24 encore « À arbitrer » | Audit Lot A | faible | non | P2-24 actualisé : référence déjà affichée et formulation officielle arrêtée par R-04 ; seules de futures améliorations de présentation restent à arbitrer | Corrigée — vérification indépendante en attente | `docs/PHASE2_BACKLOG.md` |
| D-08 | Preuves originales du rapport Lot A introuvables ; traçabilité insuffisante | Audit Lot A | moyenne (traçabilité) | non | Archivage pérenne de 21 fichiers disponibles sous `docs/evidence/lot-a/` (17 originaux Auditor, 4 reproductions Builder) avec provenance, nature, source, taille et SHA-256 avant/après identiques ; preuves originales Builder toujours introuvables ; `builder-originals/` non créé | **Archivage réalisé — D-08 non clôturée** ; vérification indépendante et décision du Validator requises ; preuves originales Builder introuvables | `docs/evidence/EVIDENCE_INDEX.md` ; `docs/evidence/lot-a/README.md` ; complément `LOT_A_REPORT.md` |
| D-09 | Commit de gouvernance `9e3816a` hors liste du rapport Lot A | Audit Lot A | faible | non | Périmètre vérifié : `9e3816a` modifie uniquement `docs/PROJECT_GOVERNANCE.md` ; précision ajoutée en addendum sans réécrire le rapport ni l’audit | Corrigée — vérification indépendante en attente | Addendum dans `docs/sprints/sprint_1/LOT_A_REPORT.md` |
| R-01 | Continuité de `AT` et confirmation temps réel | Audit Lot A | faible (résiduel) | non | Comportement implémenté et couvert par tests à horloge simulée ; confirmation réelle au 1er janvier 2027 toujours à effectuer | Ouverte (non bloquante) — non clôturée | `tests/countdown-r03.test.js` ; rapport d’audit, section 5 |
| R-02 | Suspension/reprise d’onglet ; perte possible d’`AT` sur onglet caché | Audit Lot A | faible (résiduel) | non | Reprise selon l’instant réel traitée par `2d54ac8` et couverte par tests simulés (onglet suspendu avant/après expiration) ; vérification réelle/indépendante en attente | Ouverte (non bloquante) — non clôturée | `tests/countdown-r03.test.js` ; `TASKS.md` S1-T04 |
| R-03 | Durée normative de l’état `AT` | Décision Validator du 23 décembre 2026 | — | non | Décision enregistrée : 60 s à compter de l’instant cible ; `AT` déclenché à l’instant cible et maintenu 60 s ; puis `AFTER` ; ouverture tardive sans `AT` simulé ; reprise selon l’instant réel. Mise en conformité livrée par `2d54ac8ac87f907334dd8006ae9e06ea9002299f` et tests associés ; audit indépendant en attente | Décision enregistrée ; **mise en conformité livrée — non clôturée** | `docs/DECISION_REGISTER.md` ; `tests/countdown-r03.test.js` ; `docs/sprints/sprint_1/SPRINT_REPORT.md` |
| R-04 | Formulation visible du fuseau | Décision Validator du 23 décembre 2026 | — | non | Formulation officielle « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). » rendue visible dans l’interface par `e363394692d3b9965ad7829866bc87de9dc7748d`, fuseau `Africa/Abidjan` inchangé ; audit indépendant en attente | Décision enregistrée ; **mise en œuvre visible livrée — non clôturée** | `index.html` ; `docs/DECISION_REGISTER.md` ; `tests/temporal-contract.test.js` |
| DOC-20261222-001 | Déploiement Netlify et configuration non vérifiés | Opération documentaire initiale | faible | non | Non vérifié dans cette opération ; aucun `netlify.toml`, `_headers`, Service Worker ou déploiement ajouté | Ouverte (non bloquante) | `README.md` ; `docs/PROJECT_CHECKLIST.md` |
| S1-R-002 | Lot B / Phase 2 restent soumis au GO formel de la Phase 1 | Audit / gouvernance | information | non | Aucun Lot B ni item Phase 2 démarré ; backlog P2 non exécuté | Ouverte (information) | `docs/PHASE2_BACKLOG.md` ; `docs/PROJECT_CHECKLIST.md` |

## Reprise

- **Dernière opération effectuée :** S1-T10 (`0fd64b01386bafdd7048ec5051e7a1c15cbef404`) — configuration de test `package.json`, tests responsive, documentation `docs/TESTING.md`, rapport de sprint, journal de résultats et dossier consolidé `docs/sprint_reports/DOSSIER_AUDIT_FINAL_SPRINT_1_2026-12-24.md` ; S1-T01 à S1-T10 exécutées sur `dev_sprint_1` ; audit indépendant et décision du Validator en attente ; aucune réserve clôturée.
- **Dernière opération confirmée :** audit indépendant du Lot A au commit `9e3816aa21c329dbfbf5ce377c236ce467aa498e` (`GO WITH RESERVES`, Lot A uniquement) ; réconciliation documentaire `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` ; régularisation documentaire `072b96cb3482d2272c186e6d32f219ed9ad764a6` ; archivage D-08 de 21 fichiers disponibles sous `docs/evidence/lot-a/` (D-08 non clôturée).
- **Prochaine action précise :** merge de fin de Sprint 1 dans `main` (`--no-ff`) et push `main` conformément à l’ordre de mission global, après contrôles consolidés et rapport de sprint ; audit indépendant final du dossier consolidé et décision du Validator restent requis avant toute clôture de sprint ou ouverture de la Phase 2.
- **Difficultés connues :** confirmation réelle du 1er janvier 2027 non encore possible (R-01) ; vérification réelle d’onglet suspendu et de lecteur d’écran non automatisée dans cette suite (R-02) ; preuves originales du Builder introuvables (D-08 non clôturée) ; Lighthouse et déploiement Netlify non exécutés/vérifiés — le site publié interrogé le 24 décembre 2026 montre encore une version antérieure au Sprint 1 (DOC-20261222-001 ouverte) ; Phase 2 bloquée sans GO Phase 1 et sans découpage de sprint autorisé.
- **Fichiers de référence :** `docs/PROJECT_GOVERNANCE.md`, `docs/DECISION_REGISTER.md`, `docs/PHASE2_BACKLOG.md`, `docs/TESTING.md`, `docs/evidence/EVIDENCE_INDEX.md`, `docs/evidence/lot-a/README.md`, `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt`, `docs/sprints/sprint_1/README.md`, `docs/sprints/sprint_1/TASKS.md`, `docs/sprints/sprint_1/LOT_A_REPORT.md`, `docs/sprints/sprint_1/SPRINT_REPORT.md`, `docs/sprint_reports/AUDIT_INDEPENDANT_LOT_A_2026-12-23.md`, `docs/sprint_reports/AUDIT_REGULARISATION_LOTA_2026-12-23.md`, `docs/sprint_reports/AUDIT_ARCHIVAGE_D08_2026-12-23.md` (non suivi, préservé), `docs/sprint_reports/DOSSIER_AUDIT_FINAL_SPRINT_1_2026-12-24.md`.
- **Consigne indispensable :** préserver les décisions R-03/R-04 et toutes les réserves ouvertes ; ne clôturer aucune réserve sans audit/Validator ; ne pas démarrer la Phase 2 sans GO formel de la Phase 1 ; ne jamais utiliser de force push ni réécrire l’historique.

---

*Identifiant documentaire : CHK-20261222-001 — version 1.5 du 24 décembre 2026 ; exécution S1-T04 à S1-T10 et dossier d’audit final consignés sans clôture de réserve ni validation du Sprint 1 par le Builder.*
