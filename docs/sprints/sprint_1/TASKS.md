# Sprint 1 — tâches préparatoires

**Identifiant documentaire :** S1-TASKS-20261222-001
**Statut :** Lot A exécuté pour S1-T01 à S1-T03 ; audit indépendant et intégration encore en attente
**Branche prévue :** `dev_sprint_1`

Les tâches sont listées pour cadrage uniquement. Aucune case ne doit être cochée avant l’autorisation de lancement du Sprint 1.

## Tâches proposées

### S1-T01 — Corriger la classe CSS du titre principal

- **Fichiers prévus :** `index.html`, `styles.css`.
- **Objectif :** appliquer les règles `.cover-title` au `<h1>` et vérifier le rendu.
- **Critères :** titre correct sur desktop et mobile ; aucun débordement ; aucune scène régressée.
- **Tests :** inspection HTML/CSS, vérification visuelle aux résolutions prévues.
- **État :** [x] exécutée dans le Lot A.

### S1-T02 — Corriger le sélecteur du texte final

- **Fichiers prévus :** `styles.css` ou `index.html` selon la structure retenue.
- **Objectif :** appliquer effectivement le centrage et les dimensions du texte final.
- **Critères :** texte lisible et correctement positionné sur les quatre formats ciblés.
- **Tests :** vérification visuelle et contrôle du diff limité au périmètre.
- **État :** [x] exécutée dans le Lot A.

### S1-T03 — Formaliser le contrat temporel `Africa/Abidjan`

- **Fichiers prévus :** `app.js`, `index.html`, documentation de test.
- **Objectif :** isoler le calcul de l’échéance dans le fuseau de référence.
- **Critères :** le fuseau du navigateur ne modifie jamais le moment cible ; le fuseau de référence est visible dans l’interface.
- **Tests :** simulations de plusieurs fuseaux et tests de frontière.
- **État :** [x] exécutée dans le Lot A.

### S1-T04 — Gérer les états avant, pendant et après l’échéance

- **Fichiers prévus :** `app.js`, textes HTML si nécessaire.
- **Objectif :** définir un comportement reproductible avant minuit, à minuit et après minuit.
- **Critères :** aucun compteur négatif ; état après minuit documenté ; continuité annuelle préparée.
- **Tests :** instants simulés autour de l’échéance.
- **État :** [ ] non démarrée.

### S1-T05 — Renforcer clavier, focus, contrastes et zones tactiles

- **Fichiers prévus :** `index.html`, `styles.css`, `app.js` si nécessaire.
- **Objectif :** traiter les réserves d’accessibilité confirmées.
- **Critères :** focus visible ; navigation clavier complète ; zones interactives d’au moins 44 × 44 px ; contraste vérifié.
- **Tests :** clavier, axe-core ou contrôle équivalent, tests `prefers-reduced-motion`.
- **État :** [ ] non démarrée.

### S1-T06 — Fournir un fonctionnement dégradé sans JavaScript

- **Fichiers prévus :** `index.html`, `styles.css`.
- **Objectif :** afficher un contenu initial honnête et utile sans script.
- **Critères :** aucun compteur à zéro présenté comme valeur réelle ; premier chapitre lisible ; `<noscript>` pertinent.
- **Tests :** désactivation de JavaScript et contrôle de la structure HTML.
- **État :** [ ] non démarrée.

### S1-T07 — Ajouter identité technique et métadonnées

- **Fichiers prévus :** `index.html`, `favicon*`, image sociale, `robots.txt`, sitemap si retenu.
- **Objectif :** rendre le site partageable et correctement identifié.
- **Critères :** favicon, URL canonique, Open Graph, Twitter Card et fichiers référencés présents.
- **Tests :** validation HTML, inspection des URLs et aperçu social.
- **État :** [ ] non démarrée.

### S1-T08 — Optimiser le chargement et la compatibilité

- **Fichiers prévus :** `index.html`, `styles.css`, `app.js`, assets et configuration de déploiement si autorisée.
- **Objectif :** prioriser la première scène et limiter les ressources inutiles.
- **Critères :** pas de ressource cassée ; scènes inactives chargées de façon différée ; fallback de hauteur mobile ; cache documenté.
- **Tests :** mobile, réseau limité, Lighthouse ou contrôle équivalent.
- **État :** [ ] non démarrée.

### S1-T09 — Préparer navigation accessible et accès direct

- **Fichiers prévus :** `index.html`, `app.js`, `styles.css`.
- **Objectif :** synchroniser navigation, chapitre actif et URL.
- **Critères :** accès direct à chaque chapitre ; statut actif annoncé ; navigation cohérente avec le scroll.
- **Tests :** clavier, URL, lecteur d’écran et réduction du mouvement.
- **État :** [ ] non démarrée.

### S1-T10 — Mettre en place les tests et la documentation de livraison

- **Fichiers prévus :** configuration de test, `README.md`, rapports du sprint.
- **Objectif :** rendre les contrôles reproductibles et transmissibles.
- **Critères :** tests temporels, responsive, accessibilité et non-régression documentés.
- **Tests :** exécution complète et conservation des résultats.
- **État :** [ ] non démarrée.

## Règle de clôture

Aucune tâche ne peut être déclarée terminée sans modification contrôlée, tests, inspection du diff, commit, preuve et audit indépendant. L’intégration dans `main` reste soumise au Validator.

---

*Identifiant documentaire : S1-TASKS-20261222-001 — liste préparatoire non exécutée.*
