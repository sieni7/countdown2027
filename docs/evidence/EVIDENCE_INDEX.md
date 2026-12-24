# Inventaire des preuves — Lot A du Sprint 1

**Identifiant documentaire :** EVD-20261223-001
**Version :** 1.1 — archivage pérenne du 23 décembre 2026
**Date de création :** 23 décembre 2026
**Projet :** Countdown2027 — `sieni7/countdown2027`
**Branche :** `dev_sprint_1`
**Référence de départ :** `072b96cb3482d2272c186e6d32f219ed9ad764a6`
**Objet :** inventaire, provenance et archivage pérenne des preuves (réserve D-08).

> **Avertissement de provenance.** Les copies archivées sont octet pour octet identiques aux sources temporaires : aucune altération, aucun retraitement, aucun renommage trompeur et aucun antidatage. Les preuves originales du Builder déclarées le 22 décembre 2026 restent **introuvables** et ne sont ni reconstituées ni remplacées par une reproduction. Les reproductions indépendantes sont explicitement distinguées des originaux. Cet archivage ne clôture pas D-08.

## 1. Source et destination

- **Source temporaire :** `C:\Users\AFTER WORK\AppData\Local\Temp\opencode\` (répertoire volatil, hors dépôt).
- **Destination pérenne :** `docs/evidence/lot-a/` (versionnée dans Git).
- **Manifeste détaillé :** `docs/evidence/lot-a/README.md` (`EVD-20261223-001-LOTA`).
- **Date de copie :** 23 décembre 2026.

## 2. Périmètre archivé

L’inventaire source contient **21 fichiers** : **17 artefacts originaux de l’Auditor** et **4 reproductions indépendantes du Builder**. Chaque fichier porte une empreinte SHA-256 calculée avant et après copie, soit **21 empreintes (17 distinctes)** : les 4 copies `verify/` de l’Auditor sont en effet identiques aux 4 captures `shots/` correspondantes. Une mention antérieure de « 14 artefacts et 7 empreintes » ne correspond pas au périmètre exhaustif : le contrôle du dossier source établit 21 fichiers et 21 empreintes (17 distinctes). Les 21 fichiers ont été vérifiés avant et après copie : **SHA-256 source = SHA-256 archive pour chaque fichier**. L’empreinte SHA-256 de `smoke.js` figurant dans la version 1.0 de l’index était incomplète (63 caractères, dernier `0` manquant) ; elle a été recalculée directement sur le fichier source et corrigée en `9e0489820b638ee802d7639fbf3f7c72a0a31c85ff0711dec619f980a0f72ca0`. Les 20 autres empreintes de la version 1.0 correspondaient aux fichiers sources.

### 2.1 Preuves originales déclarées par le Builder (22 décembre 2026) — introuvables

| Élément | Nature | Origine | Emplacement déclaré | Contrôle concerné | Type | État |
|---|---|---|---|---|---|---|
| `countdown-lot-a-shots/scene-1-desktop.png` | Capture Chromium headless 1440×900 | Builder, rapport du 22 décembre 2026 | `/tmp/countdown-lot-a-shots/scene-1-desktop.png` | S1-T01, rendu desktop | Preuve originale déclarée | **Introuvable** : absent de `C:\tmp\countdown-lot-a-shots`, `%TEMP%\countdown-lot-a-shots` et emplacements équivalents inspectés |
| `countdown-lot-a-shots/scene-1-mobile.png` | Capture Chromium headless 390×844 | Builder, rapport du 22 décembre 2026 | `/tmp/countdown-lot-a-shots/scene-1-mobile.png` | S1-T01, rendu mobile | Preuve originale déclarée | **Introuvable** |
| `countdown-lot-a-shots/scene-4-desktop.png` | Capture Chromium headless 1440×900 | Builder, rapport du 22 décembre 2026 | `/tmp/countdown-lot-a-shots/scene-4-desktop.png` | S1-T02, rendu desktop | Preuve originale déclarée | **Introuvable** |
| `countdown-lot-a-shots/scene-4-mobile.png` | Capture Chromium headless 390×844 | Builder, rapport du 22 décembre 2026 | `/tmp/countdown-lot-a-shots/scene-4-mobile.png` | S1-T02, rendu mobile | Preuve originale déclarée | **Introuvable** |
| Harnais Node de simulation temporelle | Script et résultats de tests `BEFORE`/`AT`/`AFTER` et fuseaux | Builder, rapport du 22 décembre 2026 | Non précisé dans le rapport | S1-T03, R-01, R-02 | Preuve originale déclarée | **Introuvable** : aucun script ni résultat d’origine identifié dans le répertoire inspecté |

**Conclusion :** preuves originales du Builder non récupérables ; aucun substitut fabriqué ; aucun dossier `builder-originals/` créé.

### 2.2 Artefacts originaux de l’Auditor indépendant — archivés

Origine : audit indépendant en lecture seule du Lot A, artefacts produits par l’Auditor (22-23 décembre 2026). Source temporaire : `C:\Users\AFTER WORK\AppData\Local\Temp\opencode\`. Destination : `docs/evidence/lot-a/auditor-originals/`. Date de copie : 23 décembre 2026. Ces éléments ne sont pas des preuves originales du Builder.

| Source temporaire | Chemin archivé | Nature et contenu | Contrôle concerné | Taille (octets) | SHA-256 avant | SHA-256 après |
|---|---|---|---|---|---|---|
| `audit-cdp.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp.mjs` | Harnais Chrome headless/CDP v1 ; contrôles C1 à C10 | C-01 à C-10 | 11 775 | `c0b9e53dca6c59f131dfbdafae8ede35bda2b38391a4c759ab0e80033b044433` | `c0b9e53dca6c59f131dfbdafae8ede35bda2b38391a4c759ab0e80033b044433` |
| `audit-cdp2.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp2.mjs` | Harnais CDP v2 ; horloge injectée avant `app.js`, fuseaux figés, `AT` immédiat, contrôles D1 à D11 | C-01 à C-10 | 14 408 | `3e19dbe3e503f664f4dbbc214d755ebc5cc10f445e610713eb4bd68212f3bfed` | `3e19dbe3e503f664f4dbbc214d755ebc5cc10f445e610713eb4bd68212f3bfed` |
| `audit-cdp3.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp3.mjs` | Re-tests ciblés E1 à E4 : continuité `AT`, suspension/reprise, fin de défilement, focus du lien d’évitement | C-04 à C-07, C-10 | 8 327 | `496ffa6ad34dd2582a5481d60d4c8976ac266043172983864ef12d75755e023a` | `496ffa6ad34dd2582a5481d60d4c8976ac266043172983864ef12d75755e023a` |
| `audit-cdp4.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp4.mjs` | Re-tests F1 à F3 : santé `requestAnimationFrame`, lien d’évitement, clavier des puces de chapitre | C-10 | 7 570 | `8006c7a9ca0d40deddb05dd041a45efc9066f57b5d7fef3f38f6e02a1e87a4fd` | `8006c7a9ca0d40deddb05dd041a45efc9066f57b5d7fef3f38f6e02a1e87a4fd` |
| `audit-cdp5.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp5.mjs` | Re-tests G1 à G3 : défilement fluide, clic de puce, convergence en fin de page | C-10 | 5 543 | `461c67ae564e3fcb3914d9a842fc98e61ebfb1944039454739b8b11517eeec05` | `461c67ae564e3fcb3914d9a842fc98e61ebfb1944039454739b8b11517eeec05` |
| `audit-final.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-final.mjs` | Exécution finale consolidée : serveur statique et Chrome headless/CDP ; G1 à G3 | C-01 à C-10 | 6 828 | `1df0a54601ee83ab912fbb498cdb805db3f9eb516b1c18412278f6c06d66478a` | `1df0a54601ee83ab912fbb498cdb805db3f9eb516b1c18412278f6c06d66478a` |
| `audit-final2.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-final2.mjs` | Diagnostics G4/G5 : instrumentation de `scrollTo`, livraison du clic et `requestAnimationFrame` | C-10 | 6 937 | `4e9ebb8107c104add380e8aff51a9eea2b6a248329be2a35d9a6eb2af23117c4` | `4e9ebb8107c104add380e8aff51a9eea2b6a248329be2a35d9a6eb2af23117c4` |
| `audit-final3.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-final3.mjs` | Contrôle G6 : navigation sous `prefers-reduced-motion` et état final | C-10 | 6 694 | `89e508acbb834e3655572ef20d6ce65d2a2e3234396b628459f40c04879542c8` | `89e508acbb834e3655572ef20d6ce65d2a2e3234396b628459f40c04879542c8` |
| `audit-server.mjs` | `docs/evidence/lot-a/auditor-originals/scripts/audit-server.mjs` | Serveur statique local en lecture seule | Service local | 1 106 | `e7f3157fa602c15a5dc2f8c554abaf3a3157ed9111aa549aaf51d440cb7543af` | `e7f3157fa602c15a5dc2f8c554abaf3a3157ed9111aa549aaf51d440cb7543af` |
| `shots/scene1-desktop.png` | `docs/evidence/lot-a/auditor-originals/shots/scene1-desktop.png` | Capture Chrome headless, scène 1, desktop 1440×900 | C-01, C-10 | 723 952 | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` |
| `shots/scene1-mobile.png` | `docs/evidence/lot-a/auditor-originals/shots/scene1-mobile.png` | Capture Chrome headless, scène 1, mobile (image 780×1688 ; viewport CSS 390×844) | C-01, C-10 | 613 349 | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` |
| `shots/scene4-desktop.png` | `docs/evidence/lot-a/auditor-originals/shots/scene4-desktop.png` | Capture Chrome headless, scène 4, desktop 1440×900 | C-02, C-10 | 620 240 | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` |
| `shots/scene4-mobile.png` | `docs/evidence/lot-a/auditor-originals/shots/scene4-mobile.png` | Capture Chrome headless, scène 4, mobile (image 780×1688 ; viewport CSS 390×844) | C-02, C-10 | 341 618 | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` |
| `verify/audit-desktop-cover-20261223.png` | `docs/evidence/lot-a/auditor-originals/verify/audit-desktop-cover-20261223.png` | Copie de vérification de `shots/scene1-desktop.png` ; octets identiques | C-01 | 723 952 | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` |
| `verify/audit-mobile-cover-20261223.png` | `docs/evidence/lot-a/auditor-originals/verify/audit-mobile-cover-20261223.png` | Copie de vérification de `shots/scene1-mobile.png` ; octets identiques | C-01 | 613 349 | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` |
| `verify/audit-desktop-finale-20261223.png` | `docs/evidence/lot-a/auditor-originals/verify/audit-desktop-finale-20261223.png` | Copie de vérification de `shots/scene4-desktop.png` ; octets identiques | C-02 | 620 240 | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` |
| `verify/audit-mobile-finale-20261223.png` | `docs/evidence/lot-a/auditor-originals/verify/audit-mobile-finale-20261223.png` | Copie de vérification de `shots/scene4-mobile.png` ; octets identiques | C-02 | 341 618 | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` |

### 2.3 Reproductions indépendantes complémentaires du Builder — archivées

Origine : reprise du Builder du 22 décembre 2026. Ces fichiers sont des **reproductions indépendantes** et non les preuves originales déclarées. Destination : `docs/evidence/lot-a/reproductions/`. Date de copie : 23 décembre 2026.

| Source temporaire | Chemin archivé | Nature et contenu | Contrôle concerné | Taille (octets) | SHA-256 avant | SHA-256 après |
|---|---|---|---|---|---|---|
| `countdown-check.js` | `docs/evidence/lot-a/reproductions/countdown-check.js` | Harnais Node avec DOM simulé et horloge contrôlée sur `app.js` réel ; transitions, frontières et 5 fuseaux | S1-T03, R-01/R-02 | 3 426 | `8f43bb3acb0e081cdac88e30a77687c9edcba3db8f7f1fa8ae7ca018aff3a3ac` | `8f43bb3acb0e081cdac88e30a77687c9edcba3db8f7f1fa8ae7ca018aff3a3ac` |
| `smoke.js` | `docs/evidence/lot-a/reproductions/smoke.js` | Script de lancement Chrome headless et capture | Vérification locale | 1 976 | `9e0489820b638ee802d7639fbf3f7c72a0a31c85ff0711dec619f980a0f72ca0` | `9e0489820b638ee802d7639fbf3f7c72a0a31c85ff0711dec619f980a0f72ca0` |
| `static-server.js` | `docs/evidence/lot-a/reproductions/static-server.js` | Serveur statique local minimal | Service local | 895 | `35de3433d6de1bd6aee770b7698c31009dc7a3c16d9298fcfd4ae215b67bb0ed` | `35de3433d6de1bd6aee770b7698c31009dc7a3c16d9298fcfd4ae215b67bb0ed` |
| `countdown-smoke/desktop.png` | `docs/evidence/lot-a/reproductions/countdown-smoke/desktop.png` | Capture Chrome headless 1440×900 (`?p=0&screenshot=1`) : titre stylé, compteur et note `Africa/Abidjan` | S1-T01, S1-T03 | 723 558 | `aa583dc3178ab502bb785b012320cc8a72eab61247cc5b357f2065f24ad5e307` | `aa583dc3178ab502bb785b012320cc8a72eab61247cc5b357f2065f24ad5e307` |

Note d’exécution conservée : le navigateur headless de cette reproduction a dû être arrêté par le timeout du harnais après l’écriture de la capture ; cette limite n’est pas masquée.

### 2.4 Preuves persistantes dans le dépôt Git

| Élément | Nature | Origine | Emplacement | Contrôle concerné | Type | Vérifiable |
|---|---|---|---|---|---|---|
| `docs/sprint_reports/AUDIT_INDEPENDANT_LOT_A_2026-12-23.md` | Rapport d’audit indépendant consolidé et décision `GO WITH RESERVES` | Auditor / Validator, commits `440e1a0` puis `16cef60` | Dépôt Git, `dev_sprint_1` | C-01 à C-10, D-01 à D-09, R-01 à R-04 | Document persistant | Oui — Git |
| `docs/sprint_reports/AUDIT_REGULARISATION_LOTA_2026-12-23.md` | Rapport d’audit indépendant de la régularisation documentaire du commit `072b96c` | Auditor, ajouté sans altération | Dépôt Git, `dev_sprint_1` | Régularisation D-01 à D-09, R-03/R-04 | Document persistant | Oui — Git ; SHA-256 `f451a544c0dfe5f825f16fffaeabd5025a25898d1a91cc8827482f93a5e86bf5`, 18 458 octets |
| `docs/evidence/lot-a/README.md` | Manifeste de l’archive pérenne des preuves | Builder, mission D-08 | Dépôt Git, `dev_sprint_1` | D-08, archivage des 21 fichiers | Document persistant | Oui — Git |
| `docs/sprints/sprint_1/LOT_A_REPORT.md` | Rapport initial du 22 décembre 2026 et addenda de traçabilité | Builder | Dépôt Git, `dev_sprint_1` | S1-T01 à S1-T03, D-08, D-09 | Document persistant | Oui — Git |
| `docs/DECISION_REGISTER.md` | Registre des décisions R-03/R-04 et régularisations D-01 à D-09 | Builder, sur décisions du Validator | Dépôt Git, `dev_sprint_1` | D-01 à D-09, R-03, R-04 | Document persistant | Oui — Git |
| Historique Git (`e5a9953`, `a6ef29f`, `df88425`, `9e3816a`, `440e1a0`, `16cef60`, `072b96c`, commit d’archivage D-08) | Commits, diffs et SHA | Auteurs respectifs | Dépôt Git, `dev_sprint_1` | Périmètre, chronologie, intégrité | Preuve de versionnement | Oui — Git |

## 3. Dossier pérenne — état après archivage

Le dossier `docs/evidence/lot-a/` est créé et contient **21 fichiers de preuve** (17 artefacts originaux de l’Auditor et 4 reproductions indépendantes du Builder) ainsi que son manifeste `README.md`. Aucun dossier `builder-originals/` n’est créé et aucune preuve originale du Builder n’est simulée.

Règles d’archivage appliquées :

1. Copie octet pour octet, sans retraitement ni renommage trompeur.
2. Enregistrement de l’origine, de la date source observée, de la date de copie, de la nature et des SHA-256 avant/après.
3. Aucune antidatation ni modification d’horodatage pour simuler une production antérieure.
4. Aucun placement dans un dossier `builder-originals/` tant que les preuves originales ne sont pas retrouvées et authentifiées ; aucun substitut fabriqué.
5. Aucune capture ou répertoire sans rapport avec Countdown2027 archivé.

**Statut D-08 : archivage pérenne réalisé ; réserve non clôturée par le Builder.** Les preuves originales du Builder restent introuvables et le statut de ces preuves manquantes reste à arbitrer. La vérification indépendante de l’archive et la décision du Validator sont requises avant toute clôture.

## 4. Preuves du Sprint 1 — exécution S1-T04 à S1-T10 (24 décembre 2026)

Cette section complète l’inventaire sans modifier l’archive Lot A ci-dessus (21 fichiers, D-08 non clôturée).

| Élément | Nature | Emplacement | Contrôle concerné |
|---|---|---|---|
| Journal consolidé des tests et contrôles | Sortie brute de `npm test`, `node --check app.js` et `git diff --check` | `docs/evidence/SPRINT_1_TEST_RESULTS_2026-12-24.txt` | S1-T04 à S1-T10 — 50/50 PASS |
| Rapport de sprint | Périmètre, commits, tests, réserves, décision de fin de sprint | `docs/sprints/sprint_1/SPRINT_REPORT.md` | S1-T01 à S1-T10 |
| Dossier d’audit final consolidé | Dossier remis à l’Auditor/Validator | `docs/sprint_reports/DOSSIER_AUDIT_FINAL_SPRINT_1_2026-12-24.md` | Audit final |
| Matrice et limites des tests | Commandes reproductibles, couverture et limites | `docs/TESTING.md` | S1-T10 |
| Tests automatisés | 8 fichiers Node (`node --test`) | `tests/*.test.js`, `package.json` | S1-T04 à S1-T10 |
| Commits d’exécution | `2d54ac8`, `e363394`, `97b6389`, `1390199`, `0a9952e`, `b44d22c`, `4b01d69`, S1-T10 `0fd64b01386bafdd7048ec5051e7a1c15cbef404` | Historique Git de `dev_sprint_1` | Traçabilité |
| Rapport d’audit D-08 | Rapport de l’Auditor présent dans la copie de travail, non suivi et non modifié par le Builder | `docs/sprint_reports/AUDIT_ARCHIVAGE_D08_2026-12-23.md` | D-08 — non clôturée |

Les preuves de cette section documentent l’exécution et les contrôles du Builder ; elles ne constituent ni un audit indépendant, ni une clôture de D-08, ni une validation du Sprint 1.

---

*Identifiant documentaire : EVD-20261223-001 — version 1.1 (archive Lot A) complétée le 24 décembre 2026 par la section 4 relative au Sprint 1 ; D-08 non clôturée par le Builder.*
