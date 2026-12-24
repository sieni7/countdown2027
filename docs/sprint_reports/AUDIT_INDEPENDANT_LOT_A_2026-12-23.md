# Rapport d'audit indépendant consolidé — Lot A (Sprint 1)

**Projet :** Countdown2027 — `sieni7/countdown2027`
**Branche :** `dev_sprint_1`
**Commit audité :** `9e3816aa21c329dbfbf5ce377c236ce467aa498e`
**Rôle :** Auditor indépendant (lecture seule)

> **Distinction des SHA :** `9e3816aa21c329dbfbf5ce377c236ce467aa498e` est l'unique commit audité et l'unique référence de la décision. Tout commit documentaire ultérieur de consignation ou de réconciliation de ce rapport (identifiable dans l'historique Git de `dev_sprint_1`) est un simple acte d'archivage : il ne fait pas partie du périmètre audité, ne modifie ni le verdict, ni les réserves, ni la portée de la décision.
**Date du rapport :** 23 décembre 2026
**Décision du Validator :** **GO WITH RESERVES**
**Périmètre :** Lot A uniquement — tâches S1-T01, S1-T02 et S1-T03 ; réserves R-01, R-02, R-04 ; R-03 identifié comme arbitrage réservé au Validator.

> **Portée de la décision :** la décision **GO WITH RESERVES** concerne **uniquement le Lot A (S1-T01 à S1-T03) et le commit audité `9e3816aa21c329dbfbf5ce377c236ce467aa498e`**. Elle n'est pas un `GO` : elle n'autorise ni l'intégration à `main`, ni le Lot B, ni aucun autre lot ou tâche du Sprint 1, ni déploiement, ni fusion, ni tag. Toute extension relève d'une décision ultérieure et explicite du Validator.

---

## Méthode générale

- Revue statique de `index.html`, `styles.css`, `app.js`, documentation `docs/` + `README.md`, `requirements.md`, `architecture.md`, `PHASE2_BACKLOG.md`.
- Revue Git : historique, états, SHA local/distant, contenu des diffs `fdf3cc0 → 9e3816a`.
- **Vérification dans un vrai navigateur :** Chrome 159.0.8154.110 headless piloté via DevTools Protocol (calculs de style réels, `Intl` réel, override réel de fuseau, entrées souris/clavier réelles, captures réelles). Le dépôt n'a servi qu'en lecture via un serveur statique local intégré à l'harnais (aucun déploiement, aucune écriture dans le dépôt). Artefacts d'audit : `C:\Users\AFTER WORK\AppData\Local\Temp\opencode\` (`audit-cdp*.mjs`, `audit-final*.mjs`, `shots\`, `verify\`).
- **Distinction honnête des preuves :** horloge réelle uniquement pour l'état `BEFORE` courant ; les instants de minuit ont été rejoués avec une **horloge simulée dans un navigateur réel** (injection `Date` avant `app.js`). Conformément à l'ordre du mission, un test simulé n'est **pas** présenté comme équivalent à une vérification temps réel au 1er janvier 2027 (impossible avant la date).

---

## 1. Contrôles techniques

### C-01 — Classe `.cover-title` et application effective
- **Constat :** Le `<h1 id="cover-title">` porte `class="cover-title"` (index.html:24) ; la règle existe (styles.css:45) et s'applique effectivement.
- **Méthode :** Revue du diff `e5a9953` + `getComputedStyle` dans Chrome réel + capture.
- **Preuve :** `font-family: Manrope, "Avenir Next", sans-serif` ; `font-weight: 500` ; `letter-spacing: -2.4px` (=-0.075em) ; `line-height: 29.76px` (=0.93×32px) ; `margin-bottom: 0` ; `.cover-words` en `display:block`, `white-space:nowrap` ; capture `shots\scene1-desktop.png` (zone titre : 40 % de pixels dorés) et `verify\audit-mobile-cover-*.png` (33 %).
- **Résultat : PASS** — Gravité : aucune — Bloquant : non — Recommandation : conserver tel quel.

### C-02 — Sélecteur du texte final et comportement réel
- **Constat :** L'ancien sélecteur `.copy-finale .scene-copy > p` ne pouvait **jamais** matcher (`.copy-finale` est elle-même `.scene-copy`, sans descendant `.scene-copy`) : centrage inerte avant correction. Le nouveau `.copy-finale > p:not(.eyebrow)` (styles.css:60) s'applique.
- **Méthode :** Revue du diff + géométrie réelle dans Chrome (`?p=1`, scène 4 affichée).
- **Preuve :** `text-align: center` sur le conteneur (720px) ; paragraphe `max-width: 480px`, `margin: 0 120px`, centre du paragraphe = centre du conteneur (delta 0px) ; `p.eyebrow` marges `0px` (non impactée) ; bouton `.text-link` centré (delta 0px) ; capture `shots\scene4-desktop.png`.
- **Résultat : PASS** — Gravité : aucune — Bloquant : non — Recommandation : conserver.

### C-03 — Construction de la cible temporelle
- **Constat :** `targetForYear(year)` = `Date.UTC(year, 0, 1, 0,0,0,0)` (app.js:45) ; l'année de référence est obtenue par `Intl.DateTimeFormat(..., {timeZone:'Africa/Abidjan'})` (app.js:38). `Africa/Abidjan` étant UTC+0, la cible absolue = 1er janvier 00:00 à Abidjan, indépendante du fuseau local. L'ancien `new Date(2027,0,1,…)` local a bien été supprimé (diff `e5a9953`).
- **Méthode :** Revue de code + vérification arithmétique dans le navigateur.
- **Preuve :** Rejet à `00:01:15` du 01/01/2027 → compteur exact `364j 23h 58m 45s` vers le 01/01/2028 (écart exact à la seconde).
- **Résultat : PASS** — Gravité : aucune — Bloquant : non — Recommandation : conserver.

### C-04 — États BEFORE, AT et AFTER
- **Constat :** Machine d'états conforme : `BEFORE` (réel : horloge actuelle, `008j 02h…`), séquence de franchissement `BEFORE|02 → BEFORE|01 → BEFORE|00 → AT|00 → AFTER|01` (AT observé une seule fois, conformément à `celebrationHandledFor`), état exposé via `data-countdown-state` sur `<html>`.
- **Méthode :** Navigateur réel, échantillonnage à 100–150 ms autour du franchissement, horloge simulée (voir limite L-1).
- **Preuve :** Transitions `E1-crossing-transitions` ; reproduction indépendante ; aucun compteur négatif (`Math.max(0,…)`).
- **Résultat : PASS (navigateur réel, horloge simulée)** ; **vérification temps réel du 1er janvier 2027 : NON VÉRIFIÉ (impossible avant la date)** — Gravité : faible (résiduel) — Bloquant : non — Recommandation : confirmer le jour J, puis traiter via S1-T04.

### C-05 — Transition annuelle vers le prochain événement
- **Constat :** Après `eventTarget + 60 s`, l'état revient à `BEFORE` vers l'année suivante : note, `aria-label` et millésime basculent tous en `2028` ; le compte est recalculé depuis le nouveau 1er janvier.
- **Méthode :** Navigateur réel, horloge simulée à `00:01:01` et `00:05:00` du 01/01/2027.
- **Preuve :** `note = "Jusqu'au 1er janvier 2028 · minuit · Africa/Abidjan"` ; `aria-label` identique ; compteur `364j 23h 58m 45s` / `364j 23h 54m 27s` cohérents.
- **Résultat : PASS** — Gravité : aucune — Bloquant : non — Recommandation : conserver.

### C-06 — Comportement après ouverture tardive de la page
- **Constat :** Ouverture « fraîche » (horloge déjà postérieure au franchissement au premier tick de `app.js`) à `00:00:00`, `00:00:30` → état `AFTER` **sans fabriquer d'`AT`** (`pendingTarget` null). Ouverture à `00:05:00` → `BEFORE` vers 2028.
- **Méthode :** Navigateur réel, horloge initiale injectée **avant** l'exécution de `app.js`.
- **Preuve :** `D3-late-open-00:00:00/00:00:30 → state AFTER` ; `D3-late-open-00:05:00 → BEFORE / 2028`.
- **Résultat : PASS** — Gravité : aucune — Bloquant : non — Recommandation : conserver (conforme à la règle documentée au LOT_A_REPORT:32).

### C-07 — Reprise après suspension et retour d'onglet
- **Constat :** (a) Onglet ouvert avant minuit, gelé, repris à `00:00:30` → `AT` observé une fois puis `AFTER` : la reprise ne perd pas la continuité dans la fenêtre de célébration. (b) Reprise au-delà de 60 s → `BEFORE` direct vers 2028, **le message de vœux n'est jamais affiché** (fenêtre de célébration = 60 s, `CELEBRATION_DURATION_MS`, documentée LOT_A_REPORT:33 ; l'ancien code affichait « 2027 est là » en permanence après l'échéance — changement de comportement produit). (c) La détection d'`AT` exige au moins un tick dans la fenêtre de 60 s ; un onglet caché (throttle Chrome ~1 tick/min) peut manquer `AT`.
- **Méthode :** Navigateur réel, horloge simulée (saut de gel/reprise), échantillonnage serré.
- **Preuve :** `E2-suspend-resume : BEFORE|01 → AT|30 (×5) → AFTER|31` ; `D8-late-resume : BEFORE, 364j 14h59m59s, note 2028`.
- **Résultat : PASS avec observations** — Gravité : faible (durée de fenêtre et perte d'`AT` prolongée : arbitrages produit/non spécifiés) — Bloquant : non — Recommandation : spécifier dans S1-T04 ; soumettre la durée de 60 s au Validator.

### C-08 — Indépendance vis-à-vis du fuseau horaire de la machine
- **Constat :** Sorties strictement identiques pour un instant absolu unique sous `UTC`, `Asia/Tokyo`, `America/New_York`, `Europe/Paris`, `Africa/Abidjan` (override de fuseau réel du navigateur, horloge figée, `Intl` réel).
- **Méthode :** `Emulation.setTimezoneOverride` + horloge figée, comparaison des 6 champs affichés.
- **Preuve :** `D6-timezone-equal → ALL_EQUAL=true` (5 fuseaux : `009j 05h 14m 27s`, note et aria identiques).
- **Résultat : PASS** — Gravité : aucune — Bloquant : non — Recommandation : conserver.

### C-09 — Cohérence de l'affichage avec `Africa/Abidjan`
- **Constat :** La mention figure dans le HTML initial (index.html:26 `aria-label`, index.html:32 note) et est réécrite par le JS en `BEFORE` (« Jusqu'au 1er janvier AAAA · minuit · Africa/Abidjan ») comme en `AFTER` (« … est là … · Africa/Abidjan » + `aria-label` de vœux), pour l'année courante comme pour l'année suivante.
- **Méthode :** Lecture des DOM réels à différents instants simulés + captures.
- **Preuve :** `D1`, `D3`, `D5` (`note` et `aria` conformes) ; captures desktop/mobile.
- **Résultat : PASS** — Gravité : aucune — Bloquant : non — Recommandation : formulation finale = **arbitrage Validator (R-04)**.

### C-10 — Régressions visuelles et fonctionnelles
- **Constat :** Aucune régression détectée dans le périmètre :
  - pas de débordement horizontal : desktop `scrollWidth 1425 ≤ 1440` ; mobile 390px → `390/390`, aucun élément hors cadre sur les scènes 1 et 4 ;
  - navigation complète vérifiée (clic réel souris sur le point de chapitre 4, puis wordmark) : `scrollY 0 → 2415 → 0`, point courant 0→3→0, `aria-hidden`/`inert` corrects sur les 4 scènes, annonce vocale `« Chapitre 4 sur 4 : 2027. »` puis `« Chapitre 1 sur 4 : Minuit. »`, en-tête visible, indice de défilement masqué, fill 100 %/0 % ;
  - `prefers-reduced-motion` : respecté (chemin instantané, styles réduits actifs) ;
  - skip-link : focusable, visible au clavier (`:focus-visible`, `top:16px`, `transform: translateY(0)`), `Entrée` → `#story-start` ;
  - aucune erreur JS (`error`/`unhandledrejection` vides pendant les tests) ; `node --check app.js` OK ; `git diff --check` OK.
- **Méthode :** Navigateur réel (souris/clavier CDP), contrôles géométriques, captures, analyse de pixels.
- **Preuve :** `H1-after-dot4`, `H1-after-wordmark`, `F1/F2-focus`, `G4` (`errs: []`), captures `shots\*.png`.
- **Résultat : PASS avec réserves d'environnement** — Gravité : faible — Bloquant : non — Recommandations : (i) l'environnement headless asservit `rAF` (~1 image/4,5 s) et les défilements animés : le comportement de défilement fluide n'a **pas** été jugeable ici, la logique ayant été validée par le chemin instantané réduit-mouvement ; (ii) sans JavaScript, le compteur affiche `000 00 00 00` (connu, S1-T06 non démarré, hors Lot A).

**Bilan des contrôles techniques : C-01 à C-10 = PASS** (C-04, C-06, C-07 avec horloge simulée dans un navigateur réel ; C-07 et C-10 avec observations non bloquantes).

---

## 2. Réserves documentaires D-01 à D-09

| ID | Document / constat | Nature | Gravité | Bloquant |
|---|---|---|---|---|
| D-01 | `requirements.md:3` — « minuit selon l'heure **locale du visiteur** » contredit GOV (Africa/Abidjan exclusif) et l'implémentation | **Erreur normative obsolète** | moyenne | non |
| D-02 | `README.md:3` — « jusqu'au 1er janvier 2027 à **minuit local** » | **Information obsolète** | moyenne | non |
| D-03 | `PROJECT_CHECKLIST.md` — « Dernier SHA local `a6ef29f` » (réel : `9e3816a`) ; « Dernier SHA distant : **Aucun push effectué** » (faux : distant vérifié = `9e3816a`) ; « aucun push n'est autorisé » (contredit la règle de push ajoutée par `9e3816a`) ; « SHA de production connu `35d82d0` » (tip réel de `main`/`origin/main` = `fdf3cc0`) | **Informations obsolètes + contradiction interne** (GOV:119 : l'état Git réel prime) | faible | non |
| D-04 | `sprints/sprint_1/README.md` — statut « préparation uniquement — non démarré », « Aucune tâche exécutée », « en attente d'un GO » alors que Lot A exécuté | **Information obsolète** | faible | non |
| D-05 | `TASKS.md` — pied « liste préparatoire **non exécutée** » vs en-tête « Lot A exécuté » et cases cochées | **Imprécision rédactionnelle** interne | faible | non |
| D-06 | `TASKS.md` — S1-T04 « non démarrée » alors que le Lot A a livré la machine d'états `BEFORE/AT/AFTER` couvrant son objectif (« état après minuit documenté, continuité annuelle préparée ») ; inversement, la sémantique produit (fenêtre 60 s) reste non spécifiée normativement | **Imprécision de périmètre / recouvrement** | moyenne | non |
| D-07 | `PHASE2_BACKLOG.md` P2-24 « Affichage du fuseau `Africa/Abidjan` — À arbitrer » alors que la mention est déjà visible (Phase 1, R-04) | **Information obsolète** | faible | non |
| D-08 | `LOT_A_REPORT.md` — preuves déclarées (`/tmp/countdown-lot-a-shots/*.png`, harnais Node) **absentes du dépôt et de la machine** : non transmissibles à l'Auditor (contre GOV:88 « pas de tâche terminée sans preuve ») ; section « Fichiers modifiés » et « aucun push… » antérieures aux commits `df88425`/`9e3816a` (la gouvernance elle-même a été modifiée après le rapport) | **Preuve non conservée + périmètre documentaire daté** | moyenne (traçabilité) | non — l'audit a **reproduit indépendamment** tous les résultats techniques |
| D-09 | Commit `9e3816a` modifie `docs/PROJECT_GOVERNANCE.md` (règle de push systématique) hors des 5 fichiers listés par le rapport de Lot A | **Extension documentaire post-rapport** à acter par le Validator | faible | non |

**Aucune réserve D-01 à D-09 n'a été corrigée dans le cadre de la présente consignation.** Toutes sont non bloquantes ; leur correction revient au Builder, jamais à l'Auditor.

---

## 3. Réserves du Lot A et arbitrages en attente

### R-01 — Continuité de `AT` au passage du 31 décembre au 1er janvier
- **Statut : PASS** en navigateur réel (horloge simulée) — séquence `BEFORE → AT → AFTER` observée une seule fois.
- **Sous réserve :** confirmation **temps réel le 1er janvier 2027** (voir section 5).

### R-02 — Suspension/reprise d'onglet
- **Statut : PASS avec observations** (détail en C-07) : reprise dans la fenêtre de 60 s → `AT` préservé ; reprise au-delà de 60 s → salut non affiché ; `AT` dépend d'au moins un tick dans la fenêtre de 60 s (onglets cachés throttlés : risque de manquer `AT`).

### R-03 — Contenu éditorial des vœux — **ARBITRAGE VALIDATEUR EN ATTENTE**
- Aucun constat technique. Message concerné : « 2027 est là — très belle année à vous », et accessoirement sa durée d'affichage (60 s). **Décision réservée au Validator.**

### R-04 — Formulation visible du fuseau — **ARBITRAGE VALIDATEUR EN ATTENTE**
- Mention `Africa/Abidjan` conforme et cohérente dans l'interface (C-09). **Formulation finale réservée au Validator.**

---

## 4. Limites de vérification de l'Auditor

- **L-1 :** les instants de minuit ont été rejoués avec une horloge simulée **dans un navigateur réel** ; la vérification temps réel au 1er janvier 2027 reste **NON VÉRIFIÉE** (impossible avant la date).
- **L-2 :** environnement headless fortement asservi (frames et défilements animés) : le défilement fluide « en conditions réelles » n'est pas jugeable ici (logique validée par le chemin réduit-mouvement).
- **L-3 :** l'outil de lecture d'images de la session a renvoyé une image en cache : l'inspection visuelle des captures a été complétée par analyse de pixels et contrôles géométriques (les captures elles-mêmes sont conservées dans les chemins d'artefacts).
- **L-4 :** preuves d'origine du Builder non accessibles (D-08) — non réutilisées, l'audit s'appuyant uniquement sur ses propres mesures.
- **Conformité de l'audit :** accès strictement en lecture ; `git status` propre ; **aucune modification, aucun commit, aucun push, aucune correction, aucun Lot B, aucun déploiement** pendant l'audit ; un seul audit consolidé ; serveur statique local utilisé uniquement pour servir les fichiers en lecture.

---

## 5. Confirmation réelle du passage à minuit — **ENCORE À EFFECTUER**

La transition complète `BEFORE → AT → AFTER` n'a été observée qu'avec une horloge simulée dans un navigateur réel. **Une confirmation temps réel reste à effectuer le 1er janvier 2027** (vers 00:00:00, heure `Africa/Abidjan`) pour lever définitivement la limite L-1 et confirmer les contrôles C-04 et C-05 en conditions réelles. Cette confirmation est une **condition de clôture recommandée**, non bloquante pour la présente décision.

---

## 6. Décision du Validator

### **GO WITH RESERVES — Lot A uniquement (S1-T01 à S1-T03), commit audité `9e3816aa21c329dbfbf5ce377c236ce467aa498e`**

**Justification :** les 10 contrôles techniques du Lot A sont **PASS** dans un navigateur réel, sans régression fonctionnelle ou visuelle détectée, sans erreur d'exécution, avec une indépendance de fuseau démontrée. Les réserves R-01 et R-02 sont levées techniquement sous les limites énoncées ; R-03 et R-04 relèvent de l'arbitrage du Validator. Toutes les réserves documentaires (D-01 à D-09) sont **non bloquantes**.

**Portée et limites de cette décision :**
- La décision du Validator est **`GO WITH RESERVES`** et ne doit **pas** être transformée en `GO`.
- Elle concerne **uniquement le Lot A (S1-T01 à S1-T03) et le commit audité `9e3816aa21c329dbfbf5ce377c236ce467aa498e`**.
- Elle n'autorise **ni** l'intégration à `main`, **ni** le Lot B, **ni** aucun autre lot ou tâche du Sprint 1, **ni** déploiement, **ni** fusion, **ni** tag.
- Les réserves D-01 à D-09 restent **ouvertes** ; elles ne sont pas corrigées par la présente consignation.
- Les arbitrages **R-03 et R-04 restent en attente** de décision du Validator.
- La confirmation temps réel du passage à minuit (section 5) reste **à effectuer le 1er janvier 2027**.
- Le verdict de l'Auditor ci-dessus reste une **recommandation technique** ; la décision finale appartient exclusivement au Validator.

---

*Identifiant documentaire : S1-AUDIT-LOTA-20261223-002 — consignation locale du rapport d'audit indépendant du Lot A et de la décision du Validator `GO WITH RESERVES`, pour le commit audité `9e3816aa21c329dbfbf5ce377c236ce467aa498e` sur la branche `dev_sprint_1`.*
