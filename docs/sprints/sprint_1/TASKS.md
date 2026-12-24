# Sprint 1 — tâches

**Identifiant documentaire :** S1-TASKS-20261222-001
**Version :** 1.2 — exécution de S1-T04 à S1-T10 du 24 décembre 2026
**Statut :** Lot A (S1-T01 à S1-T03) exécuté, audité et accepté par le Validator avec réserves (`GO WITH RESERVES`) ; S1-T04 à S1-T10 exécutées sur `dev_sprint_1`, audit indépendant et acceptation du Validator en attente ; Sprint 1 global non validé
**Branche :** `dev_sprint_1`

> **Convention de statut.** Une case cochée signifie que la tâche a été **exécutée**. L’audit et l’acceptation par le Validator sont distincts et précisés pour chaque tâche. Une case cochée ne vaut ni validation globale du Sprint 1, ni clôture d’une réserve.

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
- **Réserve liée :** la formulation officielle du fuseau (R-04) a été mise en œuvre visiblement par `e363394` ; elle reste soumise à vérification indépendante et n’est pas clôturée par le Builder.

## Travaux exécutés, en attente d’audit indépendant

### S1-T04 — Gérer les états avant, pendant et après l’échéance

- **Fichiers prévus :** `app.js`, textes HTML si nécessaire.
- **Objectif :** définir un comportement reproductible avant minuit, à minuit et après minuit.
- **Critères :** aucun compteur négatif ; état après minuit documenté ; continuité annuelle préparée.
- **Tests :** instants simulés autour de l’échéance.
- **État :** [x] exécutée sur `dev_sprint_1` — R-03 mis en œuvre par `2d54ac8ac87f907334dd8006ae9e06ea9002299f` (`tests/countdown-r03.test.js`, 15 tests) et R-04 rendu visible par `e363394692d3b9965ad7829866bc87de9dc7748d` (`tests/temporal-contract.test.js`, 3 tests) ; **audit indépendant et acceptation du Validator en attente ; réserves R-01, R-02, R-03 et R-04 non clôturées.**

#### Comportement audité pendant le Lot A (commit `9e3816a`)

Le Lot A a livré dans `app.js` (inchangé depuis `e5a9953`) une première machine d’états, auditée en C-04 à C-07 :

- fonctions `referenceYear`, `targetForYear`, `getTimeState`, `setCountdown` ;
- constante `CELEBRATION_DURATION_MS = 60 000` (60 secondes) ;
- état exposé par `document.documentElement.dataset.countdownState` (`BEFORE`, `AT`, `AFTER`) ;
- observations de l’audit : un onglet caché pouvait manquer `AT` (R-02) ; la confirmation temps réel au 1er janvier 2027 reste à effectuer (R-01 / limite L-1).

#### Règle normative du Validator (R-03, 23 décembre 2026) et mise en œuvre

- Durée normative : **60 secondes** à compter de l’instant cible.
- L’instant cible déclenche l’état `AT`, maintenu pendant 60 secondes, puis passage à `AFTER`.
- Une ouverture tardive de la page ne simule jamais artificiellement `AT`.
- La reprise après suspension d’onglet respecte l’instant réel.

La mise en œuvre `2d54ac8` corrige l’écart historique : `getTimeState` distingue `BEFORE`, `AT` (seulement si la page a été ouverte au plus tard à la cible), `AFTER` durable sinon ; `getTimeState` dépend uniquement de `now` et de l’heure d’ouverture, jamais du nombre de ticks. Les tests à horloge simulée couvrent les frontières et la suspension/reprise. Ils ne valent pas confirmation réelle du 1er janvier 2027 (R-01/R-02 restent ouvertes).

La formulation officielle R-04 « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). » est visible dans `index.html` depuis `e363394`, sans changement du fuseau `Africa/Abidjan` ni de la construction UTC de la cible.

### S1-T05 — Renforcer clavier, focus, contrastes et zones tactiles

- **Fichiers prévus :** `index.html`, `styles.css`, `app.js` si nécessaire.
- **Objectif :** traiter les réserves d’accessibilité confirmées.
- **Critères :** focus visible ; navigation clavier complète ; zones interactives d’au moins 44 × 44 px ; contraste vérifié.
- **Tests :** clavier, axe-core ou contrôle équivalent, tests `prefers-reduced-motion`.
- **État :** [x] exécutée par `97b63896c8867bebd80b53c6f8833d0642846d72` (`tests/accessibility.test.js`, 6 tests : noms accessibles, lien d’évitement, focus, cibles ≥ 44 px, contrastes WCAG AA calculés, mouvement réduit) ; audit indépendant en attente.

### S1-T06 — Fournir un fonctionnement dégradé sans JavaScript

- **Fichiers prévus :** `index.html`, `styles.css`.
- **Objectif :** afficher un contenu initial honnête et utile sans script.
- **Critères :** aucun compteur à zéro présenté comme valeur réelle ; premier chapitre lisible ; `<noscript>` pertinent.
- **Tests :** désactivation de JavaScript et contrôle de la structure HTML.
- **État :** [x] exécutée par `139019943b185d76d471a4459286b1bc1b0c1d3d` (`tests/no-js.test.js`, 5 tests : compteur initial en tirets, `<noscript>` honnête, repli visuel, premier chapitre lisible) ; audit indépendant en attente.

### S1-T07 — Ajouter identité technique et métadonnées

- **Fichiers prévus :** `index.html`, `favicon*`, image sociale, `robots.txt`, sitemap si retenu.
- **Objectif :** rendre le site partageable et correctement identifié.
- **Critères :** favicon, URL canonique, Open Graph, Twitter Card et fichiers référencés présents.
- **Tests :** validation HTML, inspection des URLs et aperçu social.
- **État :** [x] exécutée par `0a9952e1454505a5a5b34672540ad84267e9ad5a` (`favicon.svg`, `apple-touch-icon.png`, `assets/social-card.png`, `robots.txt`, `sitemap.xml`, script `scripts/generate-identity-assets.py`, `tests/metadata.test.js`, 5 tests) ; aperçu social externe non interrogé ; audit indépendant en attente.

### S1-T08 — Optimiser le chargement et la compatibilité

- **Fichiers prévus :** `index.html`, `styles.css`, `app.js`, assets et configuration de déploiement si autorisée.
- **Objectif :** prioriser la première scène et limiter les ressources inutiles.
- **Critères :** pas de ressource cassée ; scènes inactives chargées de façon différée ; fallback de hauteur mobile ; cache documenté.
- **Tests :** mobile, réseau limité, Lighthouse ou contrôle équivalent.
- **État :** [x] exécutée par `b44d22cf80506a1ceb2df11a50a47ae85aa4b1fb` (scène 1 prioritaire, scènes 2–4 en placeholder + `data-src`/`data-srcset` chargées à l’approche, polices `display=swap`, fallback `vh`/`svh`, cache Netlify documenté sans configuration inventée ; `tests/performance.test.js`, 6 tests) ; Lighthouse et réseau réel non mesurés ; audit indépendant en attente.

### S1-T09 — Préparer navigation accessible et accès direct

- **Fichiers prévus :** `index.html`, `app.js`, `styles.css`.
- **Objectif :** synchroniser navigation, chapitre actif et URL.
- **Critères :** accès direct à chaque chapitre ; statut actif annoncé ; navigation cohérente avec le scroll.
- **Tests :** clavier, URL, lecteur d’écran et réduction du mouvement.
- **État :** [x] exécutée par `4b01d6952e3224384b7058d527374813cbe2bd56` (ancres `#chapitre-1..4`, liens de chapitre natifs, synchronisation URL `history.replaceState`, `hashchange`, annonce `aria-live`, `aria-current="step"`, inertie des scènes inactives, mouvement réduit ; `tests/navigation.test.js`, 6 tests) ; lecteur d’écran réel non testé ; audit indépendant en attente.

### S1-T10 — Mettre en place les tests et la documentation de livraison

- **Fichiers prévus :** configuration de test, `README.md`, rapports du sprint.
- **Objectif :** rendre les contrôles reproductibles et transmissibles.
- **Critères :** tests temporels, responsive, accessibilité et non-régression documentés.
- **Tests :** exécution complète et conservation des résultats.
- **État :** [x] exécutée par le commit dédié `test(sprint-1): add reproducible delivery checks and documentation` (SHA exact consigné dans `docs/PROJECT_CHECKLIST.md`, `docs/sprints/sprint_1/SPRINT_REPORT.md` et le dossier final) : `package.json` sans dépendance, `tests/responsive.test.js` (4 tests), `docs/TESTING.md`, README de livraison, rapport de sprint, journal `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt` ; suite complète 50/50 PASS ; audit indépendant en attente.

## Règle de clôture

Aucune tâche ne peut être déclarée terminée sans modification contrôlée, tests, inspection du diff, commit, preuve et audit indépendant. Le Lot A est accepté avec réserves (`GO WITH RESERVES`) ; S1-T04 à S1-T10 sont exécutées mais non auditées/acceptées ; le Sprint 1 global n’est pas validé. Le merge de fin de sprint dans `main`, réalisé conformément à l’ordre de mission global du Builder après contrôles consolidés, ne vaut pas validation fonctionnelle et ne clôture aucune réserve.

---

*Identifiant documentaire : S1-TASKS-20261222-001 — version 1.2 du 24 décembre 2026 ; exécution S1-T04 à S1-T10 consignée sans clôture de réserve ni validation du Sprint 1 par le Builder.*
