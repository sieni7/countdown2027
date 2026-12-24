# Dossier consolidé — audit indépendant final du Sprint 1

**Projet :** Countdown2027 — `sieni7/countdown2027`  
**Site de production déclaré :** https://countdown2k27.netlify.app/  
**Phase :** Phase 1 — finalisation et stabilisation  
**Sprint :** Sprint 1 (S1-T01 à S1-T10)  
**Branche auditée :** `dev_sprint_1`  
**Base `main` avant sprint :** `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615`  
**Dernier commit de tâche (S1-T10) :** `0fd64b01386bafdd7048ec5051e7a1c15cbef404` — `test(sprint-1): add reproducible delivery checks and documentation`  
**Date :** 24 décembre 2026  
**Rôle du rédacteur :** Builder — ce dossier prépare l’audit indépendant ; il ne prononce ni verdict, ni clôture de réserve, ni validation du Sprint 1 ou de la Phase 1.

> **Portée et précaution.** Ce dossier consolide les faits vérifiables du dépôt et les limites connues. Les preuves R-01/R-02 restent simulées et ne fabriquent aucune observation réelle avant le 1er janvier 2027. Le rapport d’audit D-08 non suivi `docs/sprint_reports/AUDIT_ARCHIVAGE_D08_2026-12-23.md` est conservé sans modification ; l’archive `docs/evidence/lot-a/` n’est pas altérée. Le merge de fin de Sprint 1 dans `main`, autorisé par l’ordre de mission global, intervient après ce dossier et ne vaut pas validation fonctionnelle.

## 1. Synthèse pour l’Auditor / Validator

- **Périmètre exécuté :** S1-T01 à S1-T03 (Lot A, déjà audité avec `GO WITH RESERVES`) et S1-T04 à S1-T10 (exécutées sur `dev_sprint_1`, audit indépendant en attente).
- **Contrôles automatisés :** **50/50 tests PASS**, 0 échec, 0 ignoré ; `node --check app.js` PASS ; `git diff --check` PASS. Journal brut : `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt`.
- **Décisions R-03/R-04 :** mises en œuvre (respectivement `2d54ac8` et `e363394`) sans être clôturées par le Builder.
- **Réserves :** R-01, R-02, R-03, R-04, D-08 et DOC-20261222-001 restent ouvertes ou non clôturées ; aucune réserve n’est déclarée acceptée ou terminée par le Builder.
- **Écart code / site publié :** une lecture publique en lecture seule du site Netlify le 24 décembre 2026 montre encore la version antérieure au sprint (absence des métadonnées S1-T07, mention « heure locale » au lieu de R-04, compteur initial `000/00/00/00`, boutons de chapitres sans ancres, absence de `<noscript>`). **Aucun déploiement n’a été déclenché ni vérifié par le Builder** ; la cohérence avec le code fusionné n’est donc pas établie (DOC-20261222-001 ouverte).
- **Phase 2 :** verrouillée ; aucun sprint ni périmètre Phase 2 n’est défini ou exécuté.

## 2. Inventaire exhaustif des commits depuis la base `main` (`fdf3cc0..0fd64b0`)

| # | SHA | Sujet | Effets principaux |
|---|---|---|---|
| 1 | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` | `feat(sprint-1): stabilize visual and temporal contract` | Lot A : classe `.cover-title` (S1-T01), sélecteur `.copy-finale > p:not(.eyebrow)` (S1-T02), première machine temporelle `Africa/Abidjan` (S1-T03) ; checklist et `TASKS.md` |
| 2 | `a6ef29f5d25d21a55b9dd1bdff1441d734f0a43b` | `docs(sprint-1): report Lot A verification` | Ajout du rapport `LOT_A_REPORT.md` |
| 3 | `df884258ca33b42677f79f2f1db737834a0c8323` | `docs(sprint-1): record Lot A handoff state` | Mise à jour checklist de passation Lot A |
| 4 | `9e3816aa21c329dbfbf5ce377c236ce467aa498e` | `docs(governance): require verified remote push after every commit` | Règle de sauvegarde distante ; **commit audité du Lot A** (`GO WITH RESERVES`) |
| 5 | `440e1a0602445eec551ee6dd53541470c7546a2d` | `docs(sprint-report): consigner l'audit independant du Lot A` | Consignation du rapport d’audit indépendant |
| 6 | `16cef6005b8c1c0c35208db29c7c2ce3cd9825c4` | `docs(audit): reconcile Lot A report in official directory` | Réconciliation dans `docs/sprint_reports/` |
| 7 | `072b96cb3482d2272c186e6d32f219ed9ad764a6` | `docs(governance): regularize Lot A reserves and record decisions` | Régularisation D-01 à D-09, décisions R-03/R-04, registre des décisions |
| 8 | `ca6771c48dfc957890b38f93f41188b5c657c053` | `docs(evidence): archive Lot A audit evidence for D-08` | Archive de 21 preuves sous `docs/evidence/lot-a/` ; D-08 non clôturée |
| 9 | `2d54ac8ac87f907334dd8006ae9e06ea9002299f` | `fix(countdown): enforce R-03 sixty-second AT state` | S1-T04/R-03 : `AT` 60 s puis `AFTER`, ouverture tardive et reprise selon l’instant réel ; `tests/countdown-r03.test.js` (15 tests) |
| 10 | `e363394692d3b9965ad7829866bc87de9dc7748d` | `feat(sprint-1): finalize temporal contract and reference label` | S1-T04/R-04 : formulation officielle visible ; `tests/temporal-contract.test.js` (3 tests) |
| 11 | `97b63896c8867bebd80b53c6f8833d0642846d72` | `feat(a11y): harden focus, touch targets and contrast` | S1-T05 : accessibilité ; `tests/accessibility.test.js` (6 tests) |
| 12 | `139019943b185d76d471a4459286b1bc1b0c1d3d` | `feat(no-js): provide honest degraded experience` | S1-T06 : repli sans JS ; `tests/no-js.test.js` (5 tests) |
| 13 | `0a9952e1454505a5a5b34672540ad84267e9ad5a` | `feat(identity): add metadata, favicon and social card` | S1-T07 : favicon, icône Apple, carte sociale, OG/Twitter, `robots.txt`, `sitemap.xml`, script d’assets ; `tests/metadata.test.js` (5 tests) |
| 14 | `b44d22cf80506a1ceb2df11a50a47ae85aa4b1fb` | `feat(perf): defer inactive scenes and harden loading` | S1-T08 : priorité scène 1, différé scènes 2–4, polices `display=swap`, fallback `vh`/`svh`, cache documenté ; `tests/performance.test.js` (6 tests) |
| 15 | `4b01d6952e3224384b7058d527374813cbe2bd56` | `feat(navigation): add deep links and synchronized chapter state` | S1-T09 : ancres `#chapitre-1..4`, URL synchronisée, `hashchange`, `aria-current`, annonce live, inertie ; `tests/navigation.test.js` (6 tests) |
| 16 | `0fd64b01386bafdd7048ec5051e7a1c15cbef404` | `test(sprint-1): add reproducible delivery checks and documentation` | S1-T10 : `package.json`, `tests/responsive.test.js` (4 tests), `docs/TESTING.md`, README de livraison, rapport de sprint, journal de résultats, mise à jour des documents de suivi |

Tous les commits de travail ont été poussés sur `origin/dev_sprint_1` avec SHA local = SHA distant vérifié au moment du push. Le commit de merge de fin de sprint est consigné dans l’historique Git de `main` après ce dossier.

## 3. Diffs et effets cumulés

- **Ampleur cumulée depuis `fdf3cc0` :** 55 fichiers modifiés/ajoutés, **3 997 insertions**, **153 suppressions** (hors comptage binaire des PNG ; `git diff --stat fdf3cc0..0fd64b0`).
- **Fonctionnel applicatif :** `app.js` (+125 lignes nettes environ), `index.html`, `styles.css`.
- **Identité et assets :** `favicon.svg`, `apple-touch-icon.png`, `assets/social-card.png`, `robots.txt`, `sitemap.xml`, `scripts/generate-identity-assets.py` ; les 24 SVG de scènes existants ne sont pas modifiés par le sprint.
- **Tests :** 8 fichiers (`tests/*.test.js`), `package.json`. Aucune dépendance externe.
- **Documentation et preuves :** `README.md`, `docs/TESTING.md`, `docs/PROJECT_CHECKLIST.md`, `docs/PROJECT_GOVERNANCE.md`, `docs/DECISION_REGISTER.md`, `docs/PHASE2_BACKLOG.md`, `requirements.md`, `docs/evidence/*`, `docs/sprints/sprint_1/*`, `docs/sprint_reports/*`.
- **Aucune suppression de fichier de production, aucun framework, backend, `netlify.toml`, `_headers`, Service Worker, tag ou déploiement.**

## 4. Architecture et flux

- **Application statique en trois fichiers natifs :**
  - `index.html` : quatre scènes `<section class="scene" id="chapitre-N">`, `<picture>` par plan (desktop 1600×900, mobile 900×1600), navigation par ancres de chapitres, en-tête, lien d’évitement, annonce `aria-live`, `<noscript>` et métadonnées d’identité.
  - `styles.css` : scènes plein viewport, parallaxe et copies positionnées, media queries 760 px et basse hauteur, focus/contrastes/zones tactiles, `prefers-reduced-motion`, fallback `vh`/`svh`, zones sûres.
  - `app.js` (IIFE) : constante `REFERENCE_TIME_ZONE = 'Africa/Abidjan'`, `CELEBRATION_DURATION_MS = 60 000`, `FIRST_EVENT_YEAR = 2027`, `openedAt` ; `getTimeState(now)` retourne `BEFORE`/`AT`/`AFTER` selon l’instant réel et l’heure d’ouverture ; `setCountdown()` toutes les secondes ; `loadSceneAssets(index)` remplace `data-src`/`data-srcset` à l’approche ; `paint()` pilote opacités, transformations, `aria-hidden`, `inert`, `aria-current`, annonce de chapitre et synchronisation d’URL ; `hashchange` et hash initial scrollent vers le chapitre ; modes `?p=`, `?screenshot=1`, `?reducedMotion=1` pour contrôles reproductibles.
- **Flux temporel :** la cible est `Date.UTC(year, 0, 1)` (Abidjan = UTC+00:00) ; `referenceYear()` utilise `Intl.DateTimeFormat` avec `Africa/Abidjan` ; avant la cible `BEFORE` et décompte positif ; dans la fenêtre `[cible, cible+60 s[`, `AT` uniquement si la page a été ouverte au plus tard à la cible, sinon `AFTER` ; après la fenêtre, `AFTER` durable pour l’année, puis cible de l’année suivante le moment venu.
- **Provenance des visuels :** illustrations SVG générées par code (`scripts/generate-scenes.py`) ; l’identité PNG est générée par `scripts/generate-identity-assets.py`.

## 5. Qualité et couverture des tests

| Fichier | Tests | Type | Axes couverts |
|---|---:|---|---|
| `tests/countdown-r03.test.js` | 15 | Runtime VM/Node, horloge simulée | Frontières `BEFORE`/`AT`/`AFTER`, maintien 60 s, `AFTER` durable, ouverture tardive sans `AT`, reprise d’onglet selon l’instant réel, indépendance à la fréquence des ticks, compteur non négatif, `Africa/Abidjan` |
| `tests/temporal-contract.test.js` | 3 | Statique | Formulation R-04 exacte, fuseau/cible UTC, absence de compteur négatif |
| `tests/accessibility.test.js` | 6 | Statique + calcul de contrastes | Noms accessibles, lien d’évitement, focus visible, zones ≥ 44 px, contrastes WCAG AA, `prefers-reduced-motion` |
| `tests/no-js.test.js` | 5 | Statique | Compteur initial en tirets, `<noscript>` honnête, repli CSS, premier chapitre lisible |
| `tests/metadata.test.js` | 5 | Statique/PNG | Canonique, titre, favicon, icône Apple, Open Graph/Twitter, carte sociale 1200×630, `robots.txt`, `sitemap.xml` |
| `tests/performance.test.js` | 6 | Statique + runtime VM | Ressources locales non cassées, priorité scène 1, différé scènes 2–4, chargement à l’approche, polices `display=swap`, fallback hauteurs, politique de cache documentée |
| `tests/navigation.test.js` | 6 | Statique + runtime VM | Ancres directes, nav native, `aria-controls`, ouverture directe, synchronisation URL, `hashchange`, annonce active, mouvement réduit |
| `tests/responsive.test.js` | 4 | Statique | Viewport/langue/overflow, 12 `<picture>`, dimensions des 24 SVG, media queries, typographie fluide, zones sûres |
| **Total** | **50** | Node `node --test`, sans navigateur | **50 PASS / 0 FAIL / 0 SKIP** |

**Limites explicites :** pas de navigateur headless, pas de Lighthouse, pas de mesure réseau réelle, pas d’axe-core, pas de lecteur d’écran réel, pas d’aperçu social externe, pas de vérification déployée sur Netlify. Les tests à horloge simulée ne constituent pas une preuve réelle du 1er janvier 2027.

## 6. Non-régression et axes transverses

- **Non-régression :** suite complète exécutée après chaque tâche et une dernière fois avant clôture ; 50/50 PASS. Les contrats Lot A restent présents dans le code (titre `.cover-title`, sélecteur final, fuseau `Africa/Abidjan`) et couverts par les tests statiques/contrat ; aucun asset de scène n’a été remplacé.
- **Accessibilité :** lien d’évitement, `aria-label` complets, `aria-controls`, `aria-current="step"`, `aria-live="polite"`, focus visible, cibles ≥ 44 px, contrastes WCAG AA vérifiés par calcul, scènes inactives `aria-hidden` + `inert`, réduction du mouvement respectée. Limites : audit lecteur d’écran réel et axe-core non exécutés.
- **Responsive :** viewport `width=device-width, initial-scale=1, viewport-fit=cover`, `min-width: 320px`, `overflow-x: hidden`, 12 `<picture>` avec variantes 900×1600, média queries `max-width: 760px` et `max-height: 720px`, `env(safe-area-inset-*)`, typographie `clamp()`. Limites : captures réelles non automatisées dans la suite.
- **Performance :** scène 1 chargée immédiatement (`fetchpriority="high"`, `decoding="async"`), scènes 2–4 en placeholder GIF puis `data-src`/`data-srcset` à l’approche, polices `display=swap` + preconnect, suppression de l’`@import`, fallback `100vh`/`100svh`. Limites : pas de budget chiffré ni mesure Lighthouse/réseau.
- **Sécurité / déploiement :** site statique, aucun backend, aucune dépendance npm, aucun secret. Pas de `netlify.toml`, `_headers` ni Service Worker ; aucune règle de cache inventée. Aucun Deploy Preview ou déploiement déclenché/vérifié.
- **Documentation :** README de lancement et livraison, `docs/TESTING.md`, rapport de sprint, `TASKS.md`, `README.md` de sprint, checklist, registre des décisions, index des preuves, journal brut des résultats, présent dossier ; rapports d’audit antérieurs et archive Lot A conservés.

## 7. Cohérence code / site publié

**Constat de lecture publique (24 décembre 2026, sans authentification ni modification) :**

- `https://countdown2k27.netlify.app/` répond et sert une page statique Netlify.
- Le HTML servi **ne correspond pas** au code du Sprint 1 :
  - absence de `<link rel="canonical">`, favicon, icône Apple, Open Graph/Twitter, `robots.txt`/`sitemap.xml` référencés ;
  - compteur initial `000`, `00`, `00`, `00` et mention « heure locale » au lieu de la formulation R-04 ;
  - `aria-label` du compteur avec « heure locale » ;
  - chapitres sans `id="chapitre-N"` et puces en `<button>` sans `href`/`aria-controls` ;
  - absence de `<noscript>`, des attributs `decoding`/`fetchpriority`, du différé `data-src`, et de l’attribut `tabindex="-1"` sur `main`.
- Conclusion : **la version publiée est antérieure au Sprint 1** ; elle présente encore les défauts corrigés par le Lot A et S1-T04 à S1-T10. Aucun déploiement n’étant autorisé/déclenché dans cette opération, le code fusionné dans `main` ne sera pas nécessairement en ligne avant un déploiement Netlify. Ce point relève de **DOC-20261222-001**, ouverte, et devra être vérifié après tout déploiement futur (SHA/diff du déploiement, cache).

## 8. Réserves, limites et verrous — état à ne pas clôturer par le Builder

| ID | État au 24 décembre 2026 | Preuve / limite |
|---|---|---|
| D-01 à D-07, D-09 | Corrigées — vérification indépendante en attente | Documents de régularisation du 23 décembre 2026 |
| D-08 | **Archivage réalisé — non clôturée** | 21 fichiers sous `docs/evidence/lot-a/` ; preuves originales Builder introuvables ; rapport d’audit `AUDIT_ARCHIVAGE_D08_2026-12-23.md` présent non suivi, non modifié |
| R-01 | **Ouverte** | Confirmation réelle du 1er janvier 2027 impossible avant l’échéance ; aucune preuve fabriquée |
| R-02 | **Ouverte** | Reprise selon l’instant réel traitée et testée en simulation ; vérification réelle/indépendante en attente |
| R-03 | Décision enregistrée ; **mise en conformité livrée — non clôturée** | `2d54ac8` ; 15 tests simulés ; audit indépendant attendu |
| R-04 | Décision enregistrée ; **mise en œuvre visible livrée — non clôturée** | `e363394` ; formulation exacte testée ; audit indépendant attendu |
| DOC-20261222-001 | **Ouverte** | Déploiement/configuration Netlify non vérifiés ; écart code/site publié constaté |
| S1-R-002 | **Verrou Phase 2** | Aucun GO Phase 1, aucun sprint Phase 2 défini, backlog P2-01..P2-30 non exécuté |

## 9. État Git attendu et suite

- **`dev_sprint_1` :** tous les commits ci-dessus poussés et vérifiés sur `origin/dev_sprint_1` avant le merge.
- **`main` :** reçoit le merge de fin de Sprint 1 (`--no-ff`) après contrôles consolidés, puis push sur `origin/main` avec vérification SHA local/distant ; ce merge ne vaut ni validation du sprint ni clôture de réserve.
- **Copie de travail :** le rapport non suivi `docs/sprint_reports/AUDIT_ARCHIVAGE_D08_2026-12-23.md` reste préservé ; aucun force push, aucune réécriture d’historique, aucun tag.
- **Action attendue de l’Auditor :** audit indépendant en lecture seule du présent dossier, des commits, des diffs, des tests et de l’archive ; produire un verdict.
- **Action attendue du Validator :** décision `GO`, `GO WITH RESERVES` ou `NO GO` sur le Sprint 1 / la Phase 1, clôture ou maintien des réserves, puis seulement ensuite arbitrage d’un éventuel GO Phase 2.

---

*Dossier consolidé du 24 décembre 2026 — dernier commit de tâche `0fd64b01386bafdd7048ec5051e7a1c15cbef404` ; 50/50 tests PASS ; réserves non clôturées ; audit indépendant final à réaliser.*
