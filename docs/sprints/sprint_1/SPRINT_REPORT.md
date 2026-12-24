# Rapport de livraison — Sprint 1

**Projet :** Countdown2027 — `sieni7/countdown2027`  
**Site de production :** https://countdown2k27.netlify.app/  
**Phase :** Phase 1 — finalisation et stabilisation  
**Sprint :** Sprint 1 (S1-T01 à S1-T10)  
**Branche :** `dev_sprint_1`  
**Base depuis `main` :** `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615`  
**Date :** 24 décembre 2026  
**Fuseau contractuel :** `Africa/Abidjan` (UTC+00:00)  
**Formulation officielle (R-04) :** « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). »

> **Statut.** Lot A (S1-T01 à S1-T03) audité et accepté avec réserves (`GO WITH RESERVES`) au commit `9e3816aa21c329dbfbf5ce377c236ce467aa498e`. S1-T04 à S1-T10 sont **exécutées** sur `dev_sprint_1` ; l’audit indépendant final et la décision du Validator restent à venir. Le Builder ne clôture aucune réserve et ne prononce aucune validation du Sprint 1.

## 1. Périmètre exécuté

| Tâche | Exécution | Commit | Résultat |
|---|---|---|---|
| S1-T01 | Lot A | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` | Classe `.cover-title` appliquée au `<h1>` ; audité C-01 PASS |
| S1-T02 | Lot A | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` | Sélecteur `.copy-finale > p:not(.eyebrow)` corrigé ; audité C-02 PASS |
| S1-T03 | Lot A | `e5a995359891fd73dfed5c73ebaf6a47f90c5961` | Cible construite en UTC avec `Africa/Abidjan` ; audité C-03/C-08/C-09 PASS |
| S1-T04 (R-03) | 24 décembre 2026 | `2d54ac8ac87f907334dd8006ae9e06ea9002299f` | `AT` déclenché à la cible, maintenu exactement 60 s, puis `AFTER` durable ; ouverture tardive sans `AT` ; reprise selon l’instant réel |
| S1-T04 (R-04) | 24 décembre 2026 | `e363394692d3b9965ad7829866bc87de9dc7748d` | Formulation officielle visible ; fuseau `Africa/Abidjan` inchangé |
| S1-T05 | 24 décembre 2026 | `97b63896c8867bebd80b53c6f8833d0642846d72` | Focus visible, lien d’évitement, cibles ≥ 44 px, contrastes WCAG AA, mouvement réduit |
| S1-T06 | 24 décembre 2026 | `139019943b185d76d471a4459286b1bc1b0c1d3d` | Repli sans JavaScript honnête : compteur en tirets, `<noscript>`, premier chapitre lisible |
| S1-T07 | 24 décembre 2026 | `0a9952e1454505a5a5b34672540ad84267e9ad5a` | Favicon SVG, icône Apple, carte sociale, Open Graph/Twitter, canonique, `robots.txt`, `sitemap.xml` |
| S1-T08 | 24 décembre 2026 | `b44d22cf80506a1ceb2df11a50a47ae85aa4b1fb` | Scène 1 prioritaire ; scènes 2–4 différées ; polices `display=swap` ; fallback `vh`/`svh` ; cache documenté |
| S1-T09 | 24 décembre 2026 | `4b01d6952e3224384b7058d527374813cbe2bd56` | Accès direct `#chapitre-1..4`, URL synchronisée, `hashchange`, `aria-current`, annonce live, inertie, mouvement réduit |
| S1-T10 | 24 décembre 2026 | `0fd64b01386bafdd7048ec5051e7a1c15cbef404` — `test(sprint-1): add reproducible delivery checks and documentation` | `package.json`, tests responsive, `docs/TESTING.md`, README, rapport, journal de résultats et dossier d’audit |

Commits documentaires antérieurs conservés : `a6ef29f` (rapport Lot A), `df88425` (checklist), `9e3816a` (gouvernance push vérifié, commit audité), `440e1a0` / `16cef60` (consignation et réconciliation du rapport d’audit), `072b96c` (régularisation D-01 à D-09 et R-03/R-04), `ca6771c` (archivage D-08 de 21 fichiers).

## 2. Effets fonctionnels et fichiers

- **`app.js`** : machine temporelle `BEFORE`/`AT`/`AFTER` (R-03), `openedAt` pour distinguer ouverture tardive, calculs en `Africa/Abidjan`/UTC, chargement différé des scènes (`loadSceneAssets`), accès direct par hash, synchronisation d’URL (`history.replaceState`), `hashchange`, `aria-current`, inertie et annonce de chapitre. Les modes `?p=` / `?screenshot=1` / `?reducedMotion=1` restent disponibles pour les contrôles reproductibles.
- **`index.html`** : ancres de chapitres `#chapitre-1..4`, liens de navigation natifs, `<picture>` desktop/mobile, scènes 2–4 en placeholder différé, métadonnées sociales et favicon, `<noscript>` et formulation R-04.
- **`styles.css`** : focus et zones tactiles, contrastes, `prefers-reduced-motion`, fallback `100vh`/`100svh`, variables de zones sûres, suppression de l’`@import` bloquant, styles de navigation/repli.
- **Assets et identité** : `favicon.svg`, `apple-touch-icon.png`, `assets/social-card.png`, `robots.txt`, `sitemap.xml`, `scripts/generate-identity-assets.py` ; 24 SVG de scènes (12 desktop 1600×900, 12 mobiles 900×1600) inchangés dans leur direction artistique.
- **Tests et documentation** : `package.json`, `tests/*.test.js` (8 fichiers), `docs/TESTING.md`, README, `docs/PROJECT_CHECKLIST.md`, `docs/DECISION_REGISTER.md`, `docs/evidence/EVIDENCE_INDEX.md`, `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt`, dossier consolidé `docs/sprint_reports/DOSSIER_AUDIT_FINAL_SPRINT_1_2026-12-24.md`.
- **Hors périmètre** : aucun `netlify.toml`, `_headers`, Service Worker, backend, framework, dépendance npm, tag, déploiement ou tâche Phase 2.

## 3. Tests et contrôles consolidés

Commandes reproductibles sans installation (Node.js ≥ 20, testé avec Node `v26.13.1`) :

```bash
npm test
npm run check
git diff --check
```

**Résultat final : 50/50 tests PASS, 0 échec, 0 test ignoré.**

| Fichier de test | Nombre | Couverture |
|---|---|---|
| `tests/countdown-r03.test.js` | 15 | Frontières `BEFORE`/`AT`/`AFTER`, maintien 60 s, `AFTER` durable, ouverture tardive sans `AT`, suspension/reprise selon l’instant réel, indépendance aux ticks, compteur non négatif, `Africa/Abidjan` |
| `tests/temporal-contract.test.js` | 3 | Formulation R-04 visible, fuseau de référence et cible UTC, absence de compteur négatif |
| `tests/accessibility.test.js` | 6 | Noms accessibles, lien d’évitement, focus visible, cibles ≥ 44 px, contrastes WCAG AA calculés, `prefers-reduced-motion` |
| `tests/no-js.test.js` | 5 | Compteur initial en tirets, `<noscript>`, styles de repli, premier chapitre lisible |
| `tests/metadata.test.js` | 5 | Canonique, titre, favicon, icône Apple, Open Graph/Twitter, carte PNG, `robots.txt`, `sitemap.xml` |
| `tests/performance.test.js` | 6 | Ressources locales, priorité scène 1, différé scènes 2–4, runtime VM de chargement, polices et fallback hauteurs, cache documenté |
| `tests/navigation.test.js` | 6 | Ancres directes, navigation native, `aria-controls`, ouverture directe, synchronisation URL, `hashchange`, annonce active, mouvement réduit |
| `tests/responsive.test.js` | 4 | Viewport/langue/overflow, 12 `<picture>`, dimensions des 24 SVG, media queries mobile/basse hauteur, typographie fluide, zones sûres |

Contrôles complémentaires : `node --check app.js` PASS, `git diff --check` PASS, journal brut conservé dans `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt`.

**Limites de vérification :** les tests sont statiques, Node/VM ou à horloge simulée. Aucun navigateur headless n’a été exécuté pour ce sprint ; Lighthouse, mesure réseau réelle, axe-core, lecteur d’écran réel et aperçu social externe ne sont pas automatisés dans la suite. Ces limites sont consignées et ne sont pas masquées.

## 4. Non-régression, accessibilité, responsive et performance

- **Non-régression :** les 50 tests couvrent le contrat temporel, le repli sans JS, l’accessibilité, l’identité, le chargement, la navigation et le responsive ; le Lot A (titres, texte final, référence temporelle) reste couvert par les assertions actuelles et l’audit initial.
- **Accessibilité :** ordre de lecture par scènes avec `aria-hidden`/`inert`, lien d’évitement, focus visible, cibles tactiles ≥ 44 px, contrastes calculés, `aria-current="step"`, annonce politeness, respect de `prefers-reduced-motion`.
- **Responsive :** viewport `width=device-width`, `overflow-x: hidden`, `min-width: 320px`, 12 `<picture>` avec variantes mobiles 900×1600 et desktop 1600×900, points de rupture 760 px et basse hauteur desktop, zones sûres `env(safe-area-inset-*)`, typographie fluide.
- **Performance :** scène 1 en `fetchpriority="high"`, scènes 2–4 en placeholder différé chargées à l’approche, `decoding="async"`, polices Google en `display=swap` avec preconnect, suppression de l’`@import`, fallback de hauteurs mobiles.

## 5. Sécurité, configuration et déploiement

- Site statique sans backend, sans dépendance npm, sans stockage de secrets.
- Aucun `netlify.toml`, `_headers` ou Service Worker ajouté ; le cache HTTP par défaut de Netlify est documenté sans règle inventée.
- Aucun Deploy Preview ni déploiement déclenché dans cette opération. Une lecture publique en lecture seule du site le 24 décembre 2026 montre encore la version antérieure au Sprint 1 (sans métadonnées S1-T07, avec « heure locale », compteur initial `000/00/00/00`, boutons de chapitres sans ancres et sans `<noscript>`) : **le site publié n’est pas aligné sur le code fusionné**. Réserve **DOC-20261222-001** ouverte.
- Les métadonnées pointent vers `https://countdown2k27.netlify.app/` ; la cohérence après un futur déploiement reste à vérifier par l’Auditor/Validator.

## 6. Réserves et décisions — aucune clôture par le Builder

| ID | Sujet | État au 24 décembre 2026 |
|---|---|---|
| D-01 à D-07, D-09 | Régularisations documentaires du 23 décembre 2026 | Corrigées — vérification indépendante en attente |
| D-08 | Traçabilité des preuves Lot A | Archivage de 21 fichiers réalisé ; preuves originales Builder introuvables ; **non clôturée** |
| R-01 | Confirmation réelle du 1er janvier 2027 | **Ouverte** — non vérifiable avant l’échéance réelle ; les tests simulés ne suffisent pas |
| R-02 | Suspension/reprise d’onglet en conditions réelles | **Ouverte** — traitement par `2d54ac8` et tests simulés ; vérification réelle/indépendante en attente |
| R-03 | Durée normative de `AT` (60 s puis `AFTER`) | Décision enregistrée ; **mise en conformité livrée — non clôturée** |
| R-04 | Formulation officielle du fuseau | Décision enregistrée ; **mise en œuvre visible livrée — non clôturée** |
| DOC-20261222-001 | Déploiement et configuration Netlify | **Ouverte** — non vérifiés |
| S1-R-002 | Phase 2 / Lot B | **Verrou ouvert** — aucun démarrage sans GO formel Phase 1 |

## 7. Décision de fin de sprint et suite

- **Contrôles consolidés :** PASS (50/50, syntaxe et diff propres).
- **Rapport de sprint :** produit.
- **Dossier consolidé d’audit final :** produit.
- **Merge de fin de sprint dans `main` :** réalisé conformément à l’ordre de mission global du Builder après contrôles, sans valoir validation fonctionnelle ; SHA du merge vérifiable dans l’historique Git et `git ls-remote origin refs/heads/main`.
- **Audit indépendant final :** à réaliser par l’Auditor en lecture seule ; décision attendue du Validator (`GO`, `GO WITH RESERVES` ou `NO GO`).
- **Phase 2 :** **bloquée**. Le backlog `docs/PHASE2_BACKLOG.md` (P2-01 à P2-30) reste « À arbitrer » ; aucun sprint Phase 2 n’est défini dans le dépôt et aucun périmètre n’est inventé par le Builder.

---

*Rapport de sprint du 24 décembre 2026 — exécution S1-T04 à S1-T10, 50/50 tests PASS, réserves non clôturées, audit indépendant final en attente.*
