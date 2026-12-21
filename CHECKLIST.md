# Countdown2027 — Checklist de suivi et reprise de session

> **Fichier de continuité du projet.** Ce document est le point d'entrée obligatoire pour reprendre le travail après une interruption, une perte de contexte, un changement de session, d'outil ou d'agent.
>
> Toute personne ou tout outil prenant la relève doit lire ce fichier avant d'agir, puis vérifier l'état réel du dépôt et des branches. Ce fichier résume l'état connu; il ne remplace jamais les preuves Git, les tests, les rapports d'audit ni les décisions du Validator.

## 1. Règles de mise à jour et de reprise

- Mettre à jour cette checklist **à chaque tâche terminée**, après son commit, et à chaque changement de statut, décision, réserve, blocage ou autorisation.
- Avant toute fin de session prévisible, consigner le dernier état vérifié, les travaux en cours, les commandes/tests exécutés, les résultats, les commits et la prochaine action exacte.
- Ne jamais cocher une tâche sur la seule base d'une intention ou d'une modification non vérifiée.
- Pour toute tâche terminée, renseigner le SHA complet du commit, les contrôles exécutés et leurs résultats.
- Pour toute tâche en cours ou bloquée, préciser les fichiers concernés, le travail restant, le blocage et la prochaine action sûre.
- Ne jamais déduire qu'une opération a réussi à partir d'un message d'intention. Vérifier le dépôt, le résultat de l'outil et l'état Git.
- En cas de divergence entre ce fichier et l'état réel du dépôt, **l'état Git vérifié prévaut**. Corriger ensuite cette checklist en indiquant la divergence.
- Ne jamais lancer une tâche, fusion, tag ou publication sans autorisation explicite correspondante du Validator.
- Ne jamais réécrire l'historique partagé ni effectuer de push forcé sans autorisation explicite.

### Légende des statuts

- `[ ]` À faire — pas commencée.
- `[~]` En cours — travail commencé, non terminé.
- `[x]` Terminée — critères vérifiés et commit identifié.
- `[!]` Bloquée — dépendance, décision ou anomalie empêchant de poursuivre.
- `[?]` À arbitrer — décision du Validator requise.

## 2. État général du projet

- **Dépôt :** `sieni7/countdown2027`
- **Branche principale :** `main`
- **Application :** site statique HTML, CSS et JavaScript natifs.
- **Périmètre :** évolution progressive de l'expérience Countdown2027, sans réécriture ni framework.
- **État du plan :** GO WITH RESERVES — base de travail retenue après revue et ajustements.
- **État d'implémentation :** non démarrée selon les informations consignées ici; à revérifier dans Git à chaque reprise.
- **Autorisation du Lot 0 :** NON ACCORDÉE à la dernière décision consignée. Une autorisation explicite du Validator est requise avant son démarrage.
- **Publication / déploiement :** non autorisés par l'acceptation du plan ou par la création de cette checklist.

### Décisions produit confirmées

- **Fuseau de référence de l'événement :** Abidjan, identifiant IANA `Africa/Abidjan`.
- **Fuseau d'affichage initial :** Abidjan, modifiable indépendamment du fuseau de référence.
- **Audio initial :** une seule musique instrumentale facultative; silence par défaut; lecture/pause et volume. Aucune lecture automatique, y compris lors d'une visite ultérieure.
- **Direction artistique :** définir les quatre directions, produire une scène pilote en trois plans, valider son intégration desktop/mobile avant de généraliser. Les SVG actuels restent le repli.
- **Stack :** conserver HTML/CSS/JavaScript natifs; pas de réécriture ni de framework sans décision distincte.

## 3. Gouvernance obligatoire

### Rôles

| Rôle | Responsabilité |
|---|---|
| Validator (humain) | Décisions finales, arbitrages, acceptation des lots et autorisation explicite de fusion/publication. |
| Supervisor | Cohérence, risques, respect du périmètre et des décisions. |
| Orchestrator | Organisation des tâches et suivi de l'état; aucune décision autonome du Validator. |
| Builder | Réalisation du seul périmètre autorisé, tests et commits. |
| Auditor | Audit indépendant du lot complet sur un état Git figé. |

### Cycle de livraison d'un lot

1. Obtenir l'autorisation explicite du Validator pour démarrer le lot.
2. Vérifier `main`, son SHA, l'absence d'opération Git en cours et l'état propre du dépôt.
3. Créer la branche dédiée du lot depuis le dernier `main` accepté.
4. Pour chaque tâche : périmètre et critères connus → réalisation → tests/contrôles → commit dédié.
5. Utiliser Conventional Commits : `type(scope): description` (par exemple `fix(html): apply cover-title class`).
6. Mettre à jour cette checklist après chaque tâche/commit.
7. Quand toutes les tâches sont terminées, geler la branche et lancer **un audit indépendant du lot complet**, sur SHA précis. Pas d'audit indépendant systématique après chaque tâche.
8. Aucun commit pendant l'audit. Si une correction est autorisée, documenter son périmètre, créer un nouveau commit, exécuter les contrôles et faire actualiser l'audit sur le nouvel état.
9. Verdict : GO / GO WITH RESERVES / NO GO. GO WITH RESERVES n'est acceptable que si toutes les réserves sont non bloquantes, explicites et acceptées par le Validator.
10. Fusion vers `main) uniquement après audit favorable **et** autorisation explicite du Validator.
11. Après fusion : vérifier le SHA de fusion, les contrôles de non-régression sur `main), puis produire le rapport de livraison.
12. Clôturer le lot avant de commencer le suivant, sauf dérogation explicite du Validator.

### Convention de branches

- Lot 0 : `dev/lot-0-foundations`
- Lot 1 : `dev/lot-1-experience`
- Lot 2 : `dev/lot-2-art-direction`
- Lot 3 : `dev/lot-3-celebration`

### Registre des commits

Pour chaque tâche terminée, ajouter une entrée contenant au minimum :

| ID tâche | Branche | Commit (SHA complet) | Message Conventional Commit | Tests/contrôles et résultats |
|---|---|---|---|---|
| — | — | — | — | Aucun commit de tâche enregistré à ce stade. |

## 4. Progression des lots et tâches

**Tous les éléments ci-dessous sont initialisés à « À faire ».** Leur présence dans la checklist ne constitue pas une autorisation de démarrage.

### Lot 0 — Fondations

- **Branche prévue :** `dev/lot-0-foundations`
- **Autorisation :** [ ] À obtenir explicitement auprès du Validator.
- **Audit final :** [ ] Non effectué.
- **Fusion :** [ ] Non autorisée / non effectuée.
- [ ] **L0-T01 — Socle temporel (point 06, partie technique)** : fuseau IANA de référence, conversion robuste vers un instant absolu et séparation entre référence événementielle et affichage.
- [ ] **L0-T02 — H1 (point 11)** : appliquer `.cover-title` au H1 et vérifier les styles calculés.
- [ ] **L0-T03 — Chapitre final (point 12)** : corriger le sélecteur CSS selon le DOM réel; vérifier paragraphe, introduction et lien.
- [ ] **L0-T04 — Mesure initiale de paint() (point 13)** : établir un protocole reproductible et les mesures avant optimisation.
- [ ] **L0-T05 — Optimisation mesurée de paint() (point 13)** : ne conserver que les changements apportant un bénéfice démontré; sinon garder le code simple.
- [ ] **L0-T06 — Centralisation des paramètres (point 15)** : regrouper les constantes et établir les sources de vérité.
- [ ] **L0-T07 — Fiabilité temporelle (point 16)** : échéance, zéro, état post-événement, reprise d'onglet et tests automatisés.
- [ ] **L0-T08 — Accessibilité de base (point 18)** : focus, contrastes, clavier, annonces utiles et reduced motion.
- [ ] **L0-T09 — Vérification intégrée du lot 0** : tests, revue du diff, captures/contrôles visuels et non-régression.
- [ ] **L0-AUDIT — Audit indépendant final du lot 0.**
- [ ] **L0-MERGE — Autorisation Validator, fusion, contrôles post-fusion et rapport de clôture.**

### Lot 1 — Expérience utilisateur

- **Branche prévue :** `dev/lot-1-experience`
- **Dépendance :** Lot 0 clôturé, sauf dérogation explicite.
- [ ] **L1-T01 — Accueil (point 01)** : hiérarchie typographique et composition responsive.
- [ ] **L1-T02 — Compte à rebours (point 03)** : quatre unités, chiffres tabulaires, stabilité de mise en page et reduced motion.
- [ ] **L1-T03 — Navigation des chapitres (point 04)** : progression, étape active et prochaine étape.
- [ ] **L1-T04 — Signature NY/27 (point 05)** : identité cohérente dans les scènes et la finale.
- [ ] **L1-T05 — Sélecteurs de fuseaux (point 06, interface)** : fuseau de référence et fuseau d'affichage modifiables indépendamment; partage et validation IANA.
- [ ] **L1-T06 — Plein écran (point 07)** : commandes, état accessible, sortie Échap et repli.
- [ ] **L1-T07 — Audio (point 08)** : une piste instrumentale facultative, silencieuse par défaut, lecture/pause et volume; droits vérifiés.
- [ ] **L1-T08 — Navigation alternative (point 09)** : précédent/suivant et raccourcis clavier non intrusifs.
- [ ] **L1-T09 — Partage (point 10)** : chapitre, fuseaux, message encodé et solution de repli presse-papiers.
- [ ] **L1-T10 — Vérification intégrée du lot 1.**
- [ ] **L1-AUDIT — Audit indépendant final du lot 1.**
- [ ] **L1-MERGE — Autorisation Validator, fusion, contrôles post-fusion et rapport de clôture.**

### Lot 2 — Direction artistique et performances

- **Branche prévue :** `dev/lot-2-art-direction`
- **Dépendance :** Lot 1 clôturé, sauf dérogation explicite.
- [ ] **L2-T01 — Directions artistiques (point 02)** : définir les quatre scènes et leurs zones de composition.
- [ ] **L2-T02 — Scène pilote (point 02)** : générer trois plans cohérents, intégrer à la parallaxe, vérifier desktop/mobile et obtenir acceptation avant généralisation.
- [ ] **L2-T03 — Scènes restantes (point 02)** : produire et valider les trois scènes restantes après acceptation du pilote; conserver les SVG en repli.
- [ ] **L2-T04 — Optimisation SVG (point 14)** : mesures avant/après, budgets de poids et contrôle de rendu.
- [ ] **L2-T05 — Chargement progressif (point 17)** : chargement selon besoins, suspension en arrière-plan et absence de flash.
- [ ] **L2-T06 — Matrice appareils (point 19)** : captures aux résolutions prévues, tactile réel si disponible et corrections.
- [ ] **L2-T07 — Vérification intégrée du lot 2.**
- [ ] **L2-AUDIT — Audit indépendant final du lot 2.**
- [ ] **L2-MERGE — Autorisation Validator, fusion, contrôles post-fusion et rapport de clôture.**

### Lot 3 — Passage à minuit

- **Branche prévue :** `dev/lot-3-celebration`
- **Dépendance :** Lots précédents clôturés, sauf dérogation explicite.
- [ ] **L3-T01 — Déclenchement (point 20)** : transition unique à l'instant cible du fuseau de référence.
- [ ] **L3-T02 — Finale** : révélation de 2027, message, animation légère et respect de reduced motion.
- [ ] **L3-T03 — Revoir et partager** : retour à l'expérience et partage du moment.
- [ ] **L3-T04 — Scénarios temporels** : horloge simulée avant, à l'instant exact, après, ouverture tardive et reprise d'onglet.
- [ ] **L3-T05 — Vérification intégrée du lot 3.**
- [ ] **L3-AUDIT — Audit indépendant final du lot 3.**
- [ ] **L3-MERGE — Autorisation Validator, fusion, contrôles post-fusion et rapport de clôture.**

## 5. Journal de session — à compléter à chaque passation

> Remplacer cette entrée par un nouvel état daté à chaque passation. Conserver les entrées précédentes si elles apportent une traçabilité utile.

### Dernière passation vérifiée

- **Date/heure UTC :** 2026-12-21 — initialisation de la checklist.
- **Session / outil :** initialisation documentaire via GitHub.
- **Lot actif :** aucun.
- **Tâche active :** aucune.
- **Branche active vérifiée :** `docs/session-continuity-checklist` (branche de documentation créée pour cette checklist).
- **Commits de création/correction de la checklist :** `7042883d28a52c601923d49ff90d8d46bc5a0fe8` (création), puis `81625fe81329c40b3e15b00d45e965c6cc2b52bf` (correction de la consigne `git status`).
- **Dernier commit de tâche :** aucun.
- **Tests exécutés :** aucun test applicatif; seule la création de ce document est visée.
- **Résultats :** checklist créée; aucun code applicatif, merge, tag ou déploiement effectué par cette opération.
- **Décisions en attente :** autorisation explicite du Validator pour démarrer le Lot 0.
- **Blocages :** aucun blocage technique d'implémentation évalué; l'autorisation de démarrage reste requise.
- **Prochaine action sûre :** faire examiner cette checklist et décider de son intégration dans `main`; ne pas démarrer le Lot 0 sans autorisation explicite.

### Modèle obligatoire pour les prochaines passations

- **Date/heure UTC :**
- **Session / outil / agent sortant :**
- **Lot / tâche actifs :**
- **Branche active :**
- **HEAD exact (SHA complet) :**
- **État du dépôt :** propre / modifié / conflit / opération Git en cours.
- **Dernier commit créé :** SHA + message Conventional Commit.
- **Fichiers modifiés non commités :**
- **Commandes et tests exécutés :**
- **Résultats exacts :** succès, échecs, avertissements.
- **Critères d'acceptation satisfaits / restant à vérifier :**
- **Décisions Validator et autorisations en vigueur :**
- **Réserves / risques / blocages :**
- **Prochaine action unique et sûre :**
- **Actions explicitement interdites à ce stade :**

## 6. Contrôle obligatoire au début de chaque reprise

Avant de reprendre le travail :

1. Lire intégralement `CHECKLIST.md`.
2. Vérifier la branche courante, le HEAD, `git status`, les branches distantes et les éventuelles opérations Git en cours.
3. Vérifier que le commit et les tests rapportés existent réellement.
4. Comparer l'état Git avec la dernière passation; signaler toute divergence.
5. Relire les décisions et autorisations du Validator; une autorisation ancienne ne s'étend pas automatiquement à un nouveau périmètre.
6. Identifier une seule prochaine action sûre et rester dans le périmètre autorisé.
7. Mettre à jour ce fichier avant toute passation ou interruption.

**Principe de continuité :** un nouvel outil ou agent doit pouvoir reprendre le projet à partir de ce fichier et des preuves Git, sans dépendre de la mémoire de la session précédente et sans inventer l'état manquant.
