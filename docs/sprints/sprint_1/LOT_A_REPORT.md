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
