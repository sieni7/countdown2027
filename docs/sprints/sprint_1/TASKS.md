# Sprint 1 — tâches

**Identifiant documentaire :** S1-TASKS-20261222-001
**Version :** 1.1 — révision documentaire du 23 décembre 2026
**Statut :** Lot A (S1-T01 à S1-T03) exécuté, audité et accepté par le Validator avec réserves (`GO WITH RESERVES`) ; S1-T04 à S1-T10 non démarrées et non autorisées ; Sprint 1 global non validé
**Branche :** `dev_sprint_1`

> **Convention de statut.** Une case cochée signifie que la tâche a été **exécutée**. L’audit et l’acceptation par le Validator sont distincts et précisés pour chaque tâche. Une case cochée ne vaut ni validation globale du Sprint 1, ni autorisation des tâches suivantes.

## Travaux réalisés et validés

### S1-T01 — Corriger la classe CSS du titre principal

- **Fichiers prévus :** `index.html`, `styles.css`.
- **Objectif :** appliquer les règles `.cover-title` au `<h1>` et vérifier le rendu.
- **Critères :** titre correct sur desktop et mobile ; aucun débordement ; aucune scène régressée.
- **Tests :** inspection HTML/CSS, vérification visuelle aux résolutions prévues.
- **État :** [x] exécutée dans le Lot A (commit d’implémentation `e5a995359891fd73dfed5c73ebaf6a47f90c5961`) ; auditée (C-01 PASS au commit `9e3816aa21c329dbfbf5ce377c236ce467aa498e`) ; acceptée par le Validator avec réserves dans le cadre du `GO WITH RESERVES` du Lot A uniquement.

### S1-T02 — Corriger le sélecteur du texte final

- **Fichiers prévus :** `styles.css` ou `index.html` selon la structure retenue.
- **Objectif :** appliquer effectivement le centrage et les dimensions du texte final.
- **Critères :** texte lisible et correctement positionné sur les quatre formats ciblés.
- **Tests :** vérification visuelle et contrôle du diff limité au périmètre.
- **État :** [x] exécutée dans le Lot A (`e5a9953`) ; auditée (C-02 PASS au commit `9e3816a`) ; acceptée par le Validator avec réserves dans le cadre du `GO WITH RESERVES` du Lot A uniquement.

### S1-T03 — Formaliser le contrat temporel `Africa/Abidjan`

- **Fichiers prévus :** `app.js`, `index.html`, documentation de test.
- **Objectif :** isoler le calcul de l’échéance dans le fuseau de référence.
- **Critères :** le fuseau du navigateur ne modifie jamais le moment cible ; le fuseau de référence est visible dans l’interface.
- **Tests :** simulations de plusieurs fuseaux et tests de frontière.
- **État :** [x] exécutée dans le Lot A (`e5a9953`) ; auditée (C-03, C-08, C-09 PASS au commit `9e3816a`) ; acceptée par le Validator avec réserves dans le cadre du `GO WITH RESERVES` du Lot A uniquement.
- **Réserve liée :** la formulation officielle du fuseau (R-04) est arrêtée ; sa mise en œuvre visible exacte reste à autoriser dans un lot fonctionnel.

## Travaux non démarrés et non autorisés

### S1-T04 — Gérer les états avant, pendant et après l’échéance

- **Fichiers prévus :** `app.js`, textes HTML si nécessaire.
- **Objectif :** définir un comportement reproductible avant minuit, à minuit et après minuit.
- **Critères :** aucun compteur négatif ; état après minuit documenté ; continuité annuelle préparée.
- **Tests :** instants simulés autour de l’échéance.
- **État :** [ ] non démarrée — non autorisée. **Ne pas déclarer S1-T04 terminée ni validée.**

#### Déjà implémenté et observé pendant le Lot A (commit audité `9e3816a`)

Le Lot A a livré dans `app.js` (inchangé depuis `e5a9953`) une première machine d’états, auditée en C-04 à C-07 :

- fonctions `referenceYear`, `targetForYear`, `getTimeState`, `setCountdown` ;
- constante `CELEBRATION_DURATION_MS = 60 000` (60 secondes) ;
- mémoire d’instance `pendingTarget` et `celebrationHandledFor` ;
- état exposé par `document.documentElement.dataset.countdownState` (`BEFORE`, `AT`, `AFTER`) ;
- en `BEFORE`, `pendingTarget` suit la cible effective ; lors d’un tick où la cible événementielle correspond, `AT` est observé une fois ; les ticks suivants de la fenêtre sont en `AFTER` ; une ouverture tardive ne fabrique pas d’`AT` ; après `eventTarget + 60 s`, retour à `BEFORE` vers l’année suivante ;
- observations de l’audit : un onglet caché peut manquer `AT` (R-02) ; la confirmation temps réel au 1er janvier 2027 reste à effectuer (R-01 / limite L-1).

#### Périmètre complet restant de S1-T04

- Mettre en œuvre la règle normative R-03 ci-dessous dans un lot fonctionnel expressément autorisé.
- Couvrir la maintenance de `AT` pendant 60 secondes puis le passage à `AFTER` à l’issue des 60 secondes, l’ouverture tardive sans simulation d’`AT` et la reprise après suspension selon l’instant réel.
- Traiter les observations R-02 (onglet caché, reprise) et vérifier l’ensemble par des tests de frontière et, le moment venu, une confirmation en conditions réelles.
- Aucune modification du code du compteur n’est autorisée dans la régularisation documentaire du 23 décembre 2026.

#### Règle normative du Validator (R-03, 23 décembre 2026)

- Durée normative : **60 secondes** à compter de l’instant cible.
- L’instant cible déclenche l’état `AT`.
- `AT` est maintenu pendant 60 secondes.
- À l’issue des 60 secondes, passage à l’état `AFTER`.
- Une ouverture tardive de la page ne doit jamais simuler artificiellement l’état `AT`.
- La reprise après suspension d’onglet doit respecter l’instant réel.

#### Écart constaté à traiter dans un lot autorisé

Le comportement actuellement audité ne réalise pas toute la sémantique normative R-03 : `AT` a été observé sur le tick de franchissement puis `AFTER` sur les ticks suivants de la fenêtre, et le code revient à `BEFORE` vers l’année suivante à `eventTarget + 60 s` (au lieu de maintenir `AT` 60 secondes puis passer à `AFTER`). Cet écart est consigné sans modification fonctionnelle et reste ouvert.

### S1-T05 — Renforcer clavier, focus, contrastes et zones tactiles

- **Fichiers prévus :** `index.html`, `styles.css`, `app.js` si nécessaire.
- **Objectif :** traiter les réserves d’accessibilité confirmées.
- **Critères :** focus visible ; navigation clavier complète ; zones interactives d’au moins 44 × 44 px ; contraste vérifié.
- **Tests :** clavier, axe-core ou contrôle équivalent, tests `prefers-reduced-motion`.
- **État :** [ ] non démarrée — non autorisée.

### S1-T06 — Fournir un fonctionnement dégradé sans JavaScript

- **Fichiers prévus :** `index.html`, `styles.css`.
- **Objectif :** afficher un contenu initial honnête et utile sans script.
- **Critères :** aucun compteur à zéro présenté comme valeur réelle ; premier chapitre lisible ; `<noscript>` pertinent.
- **Tests :** désactivation de JavaScript et contrôle de la structure HTML.
- **État :** [ ] non démarrée — non autorisée.

### S1-T07 — Ajouter identité technique et métadonnées

- **Fichiers prévus :** `index.html`, `favicon*`, image sociale, `robots.txt`, sitemap si retenu.
- **Objectif :** rendre le site partageable et correctement identifié.
- **Critères :** favicon, URL canonique, Open Graph, Twitter Card et fichiers référencés présents.
- **Tests :** validation HTML, inspection des URLs et aperçu social.
- **État :** [ ] non démarrée — non autorisée.

### S1-T08 — Optimiser le chargement et la compatibilité

- **Fichiers prévus :** `index.html`, `styles.css`, `app.js`, assets et configuration de déploiement si autorisée.
- **Objectif :** prioriser la première scène et limiter les ressources inutiles.
- **Critères :** pas de ressource cassée ; scènes inactives chargées de façon différée ; fallback de hauteur mobile ; cache documenté.
- **Tests :** mobile, réseau limité, Lighthouse ou contrôle équivalent.
- **État :** [ ] non démarrée — non autorisée.

### S1-T09 — Préparer navigation accessible et accès direct

- **Fichiers prévus :** `index.html`, `app.js`, `styles.css`.
- **Objectif :** synchroniser navigation, chapitre actif et URL.
- **Critères :** accès direct à chaque chapitre ; statut actif annoncé ; navigation cohérente avec le scroll.
- **Tests :** clavier, URL, lecteur d’écran et réduction du mouvement.
- **État :** [ ] non démarrée — non autorisée.

### S1-T10 — Mettre en place les tests et la documentation de livraison

- **Fichiers prévus :** configuration de test, `README.md`, rapports du sprint.
- **Objectif :** rendre les contrôles reproductibles et transmissibles.
- **Critères :** tests temporels, responsive, accessibilité et non-régression documentés.
- **Tests :** exécution complète et conservation des résultats.
- **État :** [ ] non démarrée — non autorisée.

## Règle de clôture

Aucune tâche ne peut être déclarée terminée sans modification contrôlée, tests, inspection du diff, commit, preuve et audit indépendant. L’intégration dans `main` reste soumise au Validator. Le Lot A est accepté avec réserves (`GO WITH RESERVES`) ; le Sprint 1 global n’est pas validé.

---

*Identifiant documentaire : S1-TASKS-20261222-001 — version 1.1 du 23 décembre 2026 ; révision documentaire sans modification fonctionnelle.*
