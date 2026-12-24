# Rapport de livraison — Lot A du Sprint 1

**Projet :** Countdown2027  
**Autorisation :** Validator — `GO WITH RESERVES`, Lot A uniquement  
**Branche :** `dev_sprint_1`  
**SHA de départ :** `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615`  
**Commit d’implémentation :** `e5a995359891fd73dfed5c73ebaf6a47f90c5961`  
**Date :** 22 décembre 2026  
**Fuseau contractuel :** `Africa/Abidjan`

## Périmètre exécuté

Seules les tâches `S1-T01`, `S1-T02` et `S1-T03` ont été exécutées. Aucun travail de `S1-T04` à `S1-T10`, aucun Lot B/C/D, aucune modification d’asset SVG, aucun déploiement et aucune fusion dans `main` n’ont été effectués.

### S1-T01 — classe CSS du titre principal

Le `<h1 id="cover-title">` applique maintenant explicitement `class="cover-title"`, ce qui active les règles CSS déjà prévues pour le titre. Le titre a été vérifié en desktop 1440×900 et mobile 390×844.

### S1-T02 — sélecteur du texte final

Le sélecteur incorrect `.copy-finale .scene-copy > p` a été remplacé par `.copy-finale > p:not(.eyebrow)`. Le texte descriptif et le lien d’action de la scène finale sont centrés dans la configuration desktop; la configuration mobile conserve son alignement narratif prévu sans débordement.

### S1-T03 — contrat temporel et continuité `AT`

Le calcul local fixe `new Date(2027, 0, 1, ...)` a été supprimé. Le code utilise exclusivement `Africa/Abidjan` via `Intl.DateTimeFormat` pour déterminer l’année de référence et construit les instants cibles avec UTC, cohérent avec le décalage nul de `Africa/Abidjan`.

La mémoire d’instance contient `pendingTarget` et `celebrationHandledFor` :

- `pendingTarget` est mis à jour en `BEFORE`;
- au passage à la nouvelle année, si `pendingTarget` correspond à l’`eventTarget`, `AT` est observé une seule fois;
- `AFTER` calcule sa position avec le temps réellement écoulé depuis `eventTarget`;
- une ouverture tardive ne fabrique pas un franchissement observé;
- à `eventTarget + 60 s`, l’état revient à `BEFORE` vers le `nextTarget`.

L’état observé est également inscrit dans `document.documentElement.dataset.countdownState` (`BEFORE`, `AT` ou `AFTER`) pour rendre la transition vérifiable.

## Vérifications et preuves

### Tests automatisés isolés

Le harnais Node natif a vérifié la séquence suivante sur une même instance :

```text
31/12/2026 23:59:59  → BEFORE
01/01/2027 00:00:00  → AT
01/01/2027 00:00:01  → AFTER, position 1 s
01/01/2027 00:00:59  → AFTER, position 59 s
01/01/2027 00:01:00  → BEFORE, compteur vers 2028
01/01/2027 00:01:01  → BEFORE, compteur vers 2028
```

Résultats :

- transition `BEFORE → AT → AFTER → BEFORE` : **PASS** ;
- frontières `0/1/59/60/61 s` : **PASS** ;
- ouverture à `00:00:30` sans observation préalable : **PASS**, `AFTER` sans replay de `AT` ;
- même instant absolu sous `UTC`, `Europe/Paris`, `America/New_York` et `Asia/Tokyo` : **PASS**, sorties identiques ;
- `node --check app.js` : **PASS** ;
- `git diff --check` : **PASS**.

### Vérifications visuelles

Chromium headless a généré des captures locales, sans déploiement :

- `/tmp/countdown-lot-a-shots/scene-1-desktop.png` — 1440×900 ;
- `/tmp/countdown-lot-a-shots/scene-1-mobile.png` — 390×844 ;
- `/tmp/countdown-lot-a-shots/scene-4-desktop.png` — 1440×900 ;
- `/tmp/countdown-lot-a-shots/scene-4-mobile.png` — 390×844.

Les captures montrent le titre correctement stylé, le compteur avec la mention `Africa/Abidjan`, le centrage du contenu final sur desktop et l’absence de débordement visible sur mobile. Les messages DBus éventuels de Chromium concernant UPower sont des messages d’environnement, pas des erreurs applicatives.

## Contrôle du diff

Fichiers modifiés :

```text
app.js
index.html
styles.css
docs/PROJECT_CHECKLIST.md
docs/sprints/sprint_1/TASKS.md
```

Contrôles effectués :

- aucun fichier sous `assets/` modifié ;
- aucun fichier de `docs/PHASE2_BACKLOG.md` ou du Lot B/C/D modifié ;
- aucune scène, structure narrative ou illustration SVG réécrite ;
- aucun framework, backend ou dépendance de production ajouté ;
- arbre de travail propre après le commit d’implémentation.

## Réserves conservées

- **R-01 :** continuité de `AT` au passage du 31 décembre au 1er janvier — implémentée et testée dans ce Lot A, à confirmer par l’Auditor ;
- **R-02 :** suspension/reprise d’onglet — logique de reprise implémentée selon la règle `pendingTarget`, test de reprise réelle du navigateur encore à confirmer indépendamment ;
- **R-03 :** contenu éditorial des vœux — non arbitré ;
- **R-04 :** formulation visible du fuseau — mention `Africa/Abidjan` ajoutée, formulation finale restant soumise au Validator.

## Conditions d’arrêt et statut

Le Lot A est arrêté après exécution de son périmètre autorisé. Aucun push de `dev_sprint_1`, aucun push vers `origin/main`, aucune fusion, aucun déploiement et aucun démarrage du Lot B ne sont autorisés par cette opération.

Le rapport est remis à l’Auditor pour vérification indépendante. L’intégration dans `main` reste soumise à une décision ultérieure du Validator.

---

## Addendum de traçabilité — régularisation documentaire du 23 décembre 2026

> Cet addendum est ajouté après l’audit indépendant. Il ne réécrit ni le rapport original du 22 décembre 2026, ni les constats de l’Auditor consignés dans `docs/sprint_reports/AUDIT_INDEPENDANT_LOT_A_2026-12-23.md`, ni le périmètre de l’audit. Le commit audité reste `9e3816aa21c329dbfbf5ce377c236ce467aa498e`.

### D-09 — Périmètre réel des modifications documentaires

Vérification effectuée avec `git show --name-status` sur l’historique de `dev_sprint_1` :

- **`e5a995359891fd73dfed5c73ebaf6a47f90c5961`** (implémentation du Lot A) : modifie 5 fichiers — `app.js`, `index.html`, `styles.css`, `docs/PROJECT_CHECKLIST.md`, `docs/sprints/sprint_1/TASKS.md`. Cette liste correspond aux « Fichiers modifiés » du rapport initial.
- **`a6ef29f5d25d21a55b9dd1bdff1441d734f0a43b`** : ajoute le présent rapport (`docs/sprints/sprint_1/LOT_A_REPORT.md`).
- **`df884258ca33b42677f79f2f1db737834a0c8323`** : met à jour `docs/PROJECT_CHECKLIST.md`.
- **`9e3816aa21c329dbfbf5ce377c236ce467aa498e`** (commit audité, commit de gouvernance) : modifie **uniquement** `docs/PROJECT_GOVERNANCE.md` (règle de sauvegarde distante systématique ; 18 ajouts, 1 suppression). Ce fichier n’apparaissait pas dans la liste du rapport initial car il a été modifié après la rédaction du rapport. Il fait partie de l’arbre audité `9e3816a` mais pas du commit d’implémentation `e5a9953`.
- **`440e1a0602445eec551ee6dd53541470c7546a2d`** et **`16cef6005b8c1c0c35208db29c7c2ce3cd9825c4`** : consignation puis réconciliation du rapport d’audit dans `docs/sprint_reports/`. Ces commits sont postérieurs à l’audit, hors périmètre audité, et ne modifient ni la décision ni les réserves.

Les mentions « aucun push … autorisé » figurant dans le corps du rapport initial décrivent l’opération du 22 décembre 2026 avant l’ajout de la règle de sauvegarde distante systématique par `9e3816a`. Depuis, cette règle s’applique à `origin/dev_sprint_1` ; aucun push vers `origin/main`, aucune fusion, aucun tag et aucun déploiement n’ont eu lieu.

### D-08 — Preuves

- Les preuves originales déclarées le 22 décembre 2026 (`/tmp/countdown-lot-a-shots/*.png` et harnais Node) sont **introuvables** lors de l’inventaire du 23 décembre 2026 : les emplacements `C:\tmp\countdown-lot-a-shots` et `%TEMP%\countdown-lot-a-shots` notamment sont absents. Elles ne sont ni recréées ni présentées comme disponibles.
- Les constats techniques du Lot A ont été reproduits indépendamment par l’Auditor dans un navigateur réel ; ses artefacts sont inventoriés dans `docs/evidence/EVIDENCE_INDEX.md`.
- Une reproduction indépendante complémentaire du Builder (harnais Node et capture Chrome headless) est inventoriée dans le même index, avec provenance, taille et empreinte SHA-256 ; elle n’est pas présentée comme une preuve originale.
- Dossier pérenne proposé : `docs/evidence/lot-a/` (structure et règles dans `docs/evidence/EVIDENCE_INDEX.md`). L’archivage effectif des artefacts temporaires n’est pas réalisé dans cette mission documentaire. **D-08 reste ouverte** tant que l’archivage pérenne et le statut des preuves originales introuvables ne sont pas arbitrés.

---

*Addendum de traçabilité du 23 décembre 2026 — réserve documentaire D-08/D-09 ; aucune modification fonctionnelle.*

---

## Complément D-08 — archivage pérenne des preuves (23 décembre 2026)

> Ce complément est ajouté après l’audit indépendant de la régularisation documentaire (`072b96cb3482d2272c186e6d32f219ed9ad764a6`). Il ne modifie ni le rapport initial, ni l’addendum précédent, ni le rapport d’audit canonique, ni les décisions R-03/R-04, ni les réserves R-01/R-02.

- **Archivage effectué :** 21 fichiers ont été copiés octet pour octet dans `docs/evidence/lot-a/` : 17 artefacts originaux de l’Auditor indépendant (`auditor-originals/scripts`, `shots`, `verify`) et 4 reproductions indépendantes du Builder (`reproductions/`). Le manifeste `docs/evidence/lot-a/README.md` consigne pour chacun la nature, l’origine, le contenu, la source temporaire, la taille, la date source observée, le chemin pérenne et les SHA-256 avant/après, identiques.
- **Décompte vérifié :** 21 fichiers et 21 empreintes SHA-256 calculées avant et après copie (17 valeurs distinctes ; les 4 copies `verify/` sont identiques aux 4 captures `shots/`). Toutes les empreintes avant/après sont identiques ; l’empreinte incomplète de `smoke.js` dans l’index v1.0 a été corrigée après recalcul.
- **Preuves originales du Builder :** les 4 captures `/tmp/countdown-lot-a-shots/*.png` et le harnais Node déclarés le 22 décembre 2026 restent **introuvables**. Aucun dossier `builder-originals/` n’est créé et aucune reproduction n’est présentée comme un original.
- **Statut :** l’archivage pérenne est réalisé ; **D-08 n’est pas clôturée par le Builder** et reste soumise à vérification indépendante et à décision du Validator, notamment sur le statut des preuves originales manquantes.

---

*Complément D-08 du 23 décembre 2026 — archivage documentaire des preuves disponibles ; aucune modification fonctionnelle et aucune clôture de réserve prononcée par le Builder.*
