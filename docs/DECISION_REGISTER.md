# Countdown2027 — registre des décisions et des régularisations

**Identifiant documentaire :** REG-20261223-001
**Version :** 1.2 — mise à jour d’exécution du Sprint 1 (S1-T04 à S1-T10) du 24 décembre 2026
**Date :** 23 décembre 2026 (version 1.1) ; mise à jour du 24 décembre 2026 (version 1.2)
**Projet :** Countdown2027 — `sieni7/countdown2027`
**Branche :** `dev_sprint_1`
**Portée historique (version 1.1) :** documentaire et contractuelle uniquement. La version 1.2 consigne l’exécution fonctionnelle et documentaire de S1-T04 à S1-T10 ; elle ne clôture aucune réserve et ne vaut pas validation du Sprint 1.

## 1. Objet et autorité

Ce registre consigne les décisions prises par le Validator le 23 décembre 2026 (R-03 et R-04), le traitement documentaire des réserves D-01 à D-09, les réserves résiduelles et les références de commits.

Le Builder consigne les décisions du Validator et l’état des corrections documentaires. Il ne prononce ni l’acceptation d’une réserve, ni la clôture du Lot A, ni la validation globale du Sprint 1. Seul le Validator peut accepter ou clôturer une réserve ; l’Auditor indépendant vérifie les corrections en lecture seule.

## 2. Références Git

| Élément | SHA | Rôle |
|---|---|---|
| `main` / `origin/main` | `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615` | Production ; inchangée |
| Commit d’implémentation du Lot A | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` | `feat(sprint-1): stabilize visual and temporal contract` |
| Rapport initial du Lot A | `a6ef29f5d25d21a55b9dd1bdff1441d734f0a43b` | Ajout de `LOT_A_REPORT.md` |
| Mise à jour de la checklist | `df884258ca33b42677f79f2f1db737834a0c8323` | `PROJECT_CHECKLIST.md` |
| Commit audité du Lot A | `9e3816aa21c329dbfbf5ce377c236ce467aa498e` | Unique commit audité et référence du `GO WITH RESERVES` |
| Consignation du rapport d’audit | `440e1a0602445eec551ee6dd53541470c7546a2d` | Archivage, hors périmètre audité |
| Réconciliation documentaire | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` | Rapport d’audit déplacé dans `docs/sprint_reports/` ; HEAD de départ de la présente régularisation |
| Régularisation documentaire | Commit qui introduit ce registre | Voir l’historique Git de `dev_sprint_1` et le rapport de mission pour le SHA exact |

## 3. Décisions du Validator du 23 décembre 2026

### R-03 — Durée de l’état AT

**Durée normative : 60 secondes à compter de l’instant cible.**

Le contrat doit préciser que :

- l’instant cible déclenche l’état `AT` ;
- `AT` est maintenu pendant 60 secondes ;
- à l’issue des 60 secondes, passage à l’état `AFTER` ;
- une ouverture tardive de la page ne doit jamais simuler artificiellement l’état `AT` ;
- la reprise après suspension d’onglet doit respecter l’instant réel.

**Statut d’intégration :** décision consignée dans les documents. Aucune modification du code du compteur n’est autorisée dans cette mission documentaire. Le comportement actuellement audité (commit `9e3816a`) ne réalise pas toute la sémantique normative : `AT` a été observé sur un tick de franchissement puis `AFTER` sur les ticks suivants de la fenêtre, et le code revient à `BEFORE` vers l’année suivante à `eventTarget + 60 s`. L’écart est documenté dans `docs/sprints/sprint_1/TASKS.md` (S1-T04) et reste **ouvert** pour un lot fonctionnel autorisé.

### R-04 — Fuseau horaire

**Formulation officielle à utiliser exactement :**

> Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00).

Le fuseau de référence du compte à rebours est `Africa/Abidjan`. Il n’est jamais remplacé par le fuseau local du visiteur. Le comportement technique déjà audité ne doit pas être modifié sans autorisation distincte.

**Statut d’intégration :** décision consignée dans les documents de référence. L’interface (`index.html`, `app.js`) conserve la mention antérieure `Africa/Abidjan` car aucune modification fonctionnelle n’est autorisée dans cette mission. La mise en œuvre visible de la formulation officielle dans l’interface reste **ouverte** et devra être planifiée dans un lot fonctionnel autorisé, sans changement du fuseau de référence.

## 4. Traitement documentaire des réserves D-01 à D-09

| ID | Document / constat | Traitement réalisé | Preuve | Statut |
|---|---|---|---|---|
| D-01 | `requirements.md` — « minuit selon l’heure locale du visiteur » | Référence `Africa/Abidjan` (UTC+00:00) rétablie ; formulation officielle R-04 rappelée ; le fuseau local ne modifie jamais la cible | `requirements.md` | Corrigée — vérification indépendante en attente |
| D-02 | `README.md` — « minuit local » | Remplacé par « minuit, heure de référence Abidjan (Africa/Abidjan, UTC+00:00) » ; formulation officielle R-04 ajoutée | `README.md` | Corrigée — vérification indépendante en attente |
| D-03 | `docs/PROJECT_CHECKLIST.md` — SHA, pushes, statut et production obsolètes | Distinction explicite entre commit audité `9e3816a`, commit de réconciliation `16cef60`, HEAD de départ `16cef60`, `main`/`origin/main` `fdf3cc0` ; statut Lot A `GO WITH RESERVES` ; Sprint 1 global non validé ; historique initial conservé et annoté | `docs/PROJECT_CHECKLIST.md` | Corrigée — vérification indépendante en attente |
| D-04 | `docs/sprints/sprint_1/README.md` — statut « non démarré » | Statut mis à jour : Lot A exécuté et accepté avec réserves ; Sprint 1 global non validé ; S1-T04 à S1-T10 et Lot B non autorisés ; aucune fusion vers `main` autorisée ; historique conservé | `docs/sprints/sprint_1/README.md` | Corrigée — vérification indépendante en attente |
| D-05 | `docs/sprints/sprint_1/TASKS.md` — contradiction en-tête/pied | Statuts différenciant exécution, audit et acceptation par le Validator ; pied et en-tête harmonisés ; une case cochée ne vaut pas validation globale | `docs/sprints/sprint_1/TASKS.md` | Corrigée — vérification indépendante en attente |
| D-06 | `TASKS.md` S1-T04 — recouvrement et sémantique non spécifiée | Distinction entre comportements déjà implémentés/observés pendant le Lot A, périmètre complet restant de S1-T04 et règle normative R-03 des 60 secondes ; S1-T04 non déclarée terminée ni validée | `docs/sprints/sprint_1/TASKS.md` (S1-T04) | Corrigée — vérification indépendante en attente ; écart fonctionnel R-03 ouvert |
| D-07 | `docs/PHASE2_BACKLOG.md` P2-24 — affichage encore « à arbitrer » | P2-24 actualisé : référence déjà affichée en Phase 1 et formulation officielle arrêtée par R-04 ; seules d’éventuelles améliorations de présentation restent à arbitrer, sans changement de référence ni sélecteur de fuseau | `docs/PHASE2_BACKLOG.md` | Corrigée — vérification indépendante en attente |
| D-08 | `LOT_A_REPORT.md` — preuves originales introuvables et traçabilité insuffisante | Archivage pérenne de 21 fichiers disponibles dans `docs/evidence/lot-a/` (17 artefacts originaux de l’Auditor et 4 reproductions indépendantes du Builder) avec provenance, nature, source, taille et SHA-256 avant/après identiques ; preuves originales Builder toujours introuvables et non fabriquées ; dossier `builder-originals/` non créé | `docs/evidence/EVIDENCE_INDEX.md` ; `docs/evidence/lot-a/README.md` ; complément D-08 dans `LOT_A_REPORT.md` | **Archivage réalisé — D-08 non clôturée** ; vérification indépendante et décision du Validator requises ; preuves originales Builder introuvables |
| D-09 | Périmètre du commit de gouvernance `9e3816a` | Constat vérifié via `git show --name-status` : `9e3816a` ne modifie que `docs/PROJECT_GOVERNANCE.md` (règle de sauvegarde distante), hors des 5 fichiers du commit d’implémentation `e5a9953` ; précision ajoutée dans un addendum traçable sans réécrire le rapport initial ni les constats de l’Auditor | Addendum dans `docs/sprints/sprint_1/LOT_A_REPORT.md` | Corrigée — vérification indépendante en attente |

## 5. Réserves résiduelles

| ID | Objet | Statut | Justification |
|---|---|---|---|
| R-01 | Continuité de `AT` et confirmation temps réel | Ouverte (non bloquante) | Audit C-04 à C-06 PASS avec horloge simulée dans navigateur réel ; confirmation réelle au 1er janvier 2027 encore à effectuer (limite L-1) |
| R-02 | Suspension/reprise d’onglet | Ouverte (non bloquante) — reprise traitée par `2d54ac8` | Audit C-07 PASS avec observations ; reprise selon l’instant réel mise en œuvre et couverte par tests simulés dans `2d54ac8` ; vérification réelle/indépendante en attente |
| R-03 | Durée normative de l’état `AT` | Décision enregistrée ; **mise en conformité livrée — non clôturée** | Décision Validator du 23 décembre 2026 ; mise en œuvre par `2d54ac8ac87f907334dd8006ae9e06ea9002299f` et `tests/countdown-r03.test.js` (15 tests) ; audit indépendant en attente |
| R-04 | Formulation officielle du fuseau | Décision enregistrée ; **mise en œuvre visible livrée — non clôturée** | Formulation officielle : « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). » rendue visible par `e363394692d3b9965ad7829866bc87de9dc7748d` ; fuseau `Africa/Abidjan` inchangé ; audit indépendant en attente |
| D-08 | Traçabilité des preuves | **Archivage réalisé — non clôturée** | 21 fichiers disponibles archivés sous `docs/evidence/lot-a/` (17 originaux Auditor, 4 reproductions Builder), SHA-256 avant/après identiques ; preuves originales Builder toujours introuvables ; vérification indépendante et décision du Validator en attente |
| DOC-20261222-001 | Configuration et déploiement Netlify non vérifiés | Ouverte (non bloquante) | Aucun déploiement ni vérification Netlify dans cette mission |
| S1-R-002 | Lot B interdit sans nouvelle décision du Validator | Ouverte (information) | Aucun démarrage du Lot B |

## 6. Limites de la présente régularisation

- Aucune modification de `app.js`, `index.html`, `styles.css`, des assets, de la configuration Netlify, des tests applicatifs ou de `main`.
- L’archivage D-08 copie uniquement des artefacts existants, sans altération ni fabrication ; les preuves originales du Builder restent introuvables et D-08 n’est pas clôturée par le Builder.
- Aucune fusion, aucun tag, aucun déploiement, aucun force push, aucune réécriture d’historique.
- Aucune tâche S1-T04 à S1-T10 ni aucun Lot B/C/D n’est démarré.
- Aucune clôture du Lot A ni validation globale du Sprint 1 n’est prononcée.
- Le commit de régularisation documentaire doit être poussé immédiatement sur `origin/dev_sprint_1` et les SHA local/distant vérifiés égaux.

## 7. Mise à jour du 24 décembre 2026 — exécution du Sprint 1

L’ordre de mission global du Builder autorise le développement continu, les contrôles consolidés, le rapport de sprint et le merge de fin de sprint dans `main` ; cette autorisation ne vaut ni validation fonctionnelle, ni clôture de réserve, ni GO Phase 1. Les restrictions historiques de la version 1.1 (« aucune fusion vers `main` », « S1-T04 à S1-T10 non autorisées ») sont conservées ci-dessus comme archive de la mission documentaire du 23 décembre 2026.

### 7.1 Commits d’exécution S1-T04 à S1-T10

| Tâche | Commit | Sujet / portée |
|---|---|---|
| S1-T04 / R-03 | `2d54ac8ac87f907334dd8006ae9e06ea9002299f` | `fix(countdown): enforce R-03 sixty-second AT state` |
| S1-T04 / R-04 | `e363394692d3b9965ad7829866bc87de9dc7748d` | `feat(sprint-1): finalize temporal contract and reference label` |
| S1-T05 | `97b63896c8867bebd80b53c6f8833d0642846d72` | `feat(a11y): harden focus, touch targets and contrast` |
| S1-T06 | `139019943b185d76d471a4459286b1bc1b0c1d3d` | `feat(no-js): provide honest degraded experience` |
| S1-T07 | `0a9952e1454505a5a5b34672540ad84267e9ad5a` | `feat(identity): add metadata, favicon and social card` |
| S1-T08 | `b44d22cf80506a1ceb2df11a50a47ae85aa4b1fb` | `feat(perf): defer inactive scenes and harden loading` |
| S1-T09 | `4b01d6952e3224384b7058d527374813cbe2bd56` | `feat(navigation): add deep links and synchronized chapter state` |
| S1-T10 | `test(sprint-1): add reproducible delivery checks and documentation` | SHA exact reporté dans `docs/PROJECT_CHECKLIST.md`, `SPRINT_REPORT.md` et le dossier consolidé après commit |

### 7.2 Réserves et décisions — état au 24 décembre 2026

- **D-01 à D-07 et D-09 :** corrections documentaires/historiques conservées ; vérification indépendante en attente ; non clôturées par le Builder.
- **D-08 :** archivage pérenne des 21 fichiers disponibles conservé sous `docs/evidence/lot-a/` ; preuves originales du Builder toujours introuvables ; **D-08 non clôturée**.
- **R-01 :** confirmation réelle du 1er janvier 2027 toujours impossible avant échéance ; **ouverte**.
- **R-02 :** reprise selon l’instant réel implémentée et testée à horloge simulée ; vérification réelle/indépendante en attente ; **ouverte**.
- **R-03 :** mise en conformité 60 s / `AFTER` livrée par `2d54ac8` ; tests simulés 15/15 PASS ; **non clôturée**.
- **R-04 :** formulation officielle visible livrée par `e363394` ; **non clôturée**.
- **DOC-20261222-001 :** déploiement Netlify et configuration toujours non vérifiés ; aucune configuration de cache ou Service Worker ajouté ; **ouverte**.
- **S1-R-002 / Phase 2 :** bloquée jusqu’au GO formel de la Phase 1 ; aucun item Phase 2 exécuté ; **verrou conservé**.
- **Audit indépendant final et Validator :** non encore réalisés ; aucune tâche S1-T04 à S1-T10 n’est déclarée validée par le Builder.

---

*Identifiant documentaire : REG-20261223-001 — version 1.2 du 24 décembre 2026 ; registre des décisions, régularisations et exécution du Sprint 1, aucune réserve clôturée par le Builder.*
