# Archive pérenne des preuves — Lot A du Sprint 1

**Identifiant documentaire :** EVD-20261223-001-LOTA
**Version :** 1.0
**Date d’archivage :** 23 décembre 2026
**Projet :** Countdown2027 — `sieni7/countdown2027`
**Branche :** `dev_sprint_1`
**Référence de départ :** `072b96cb3482d2272c186e6d32f219ed9ad764a6`

> **Provenance et limites.** Les fichiers de ce dossier sont des copies octet pour octet d’artefacts existants observés dans `C:\Users\AFTER WORK\AppData\Local\Temp\opencode\`. Aucun contenu n’a été retraité, renommé ni antidaté. Les empreintes SHA-256 avant et après copie sont identiques pour les 21 fichiers archivés. Les preuves originales du Builder déclarées le 22 décembre 2026 restent **introuvables** et ne sont ni reconstituées ni remplacées par une reproduction. Cet archivage ne clôture pas D-08 : la vérification indépendante et la décision du Validator restent requises.

## 1. Périmètre et décompte

L’inventaire source contient **21 fichiers** :

- **17 artefacts originaux de l’Auditor indépendant** : 9 scripts, 4 captures et 4 copies de vérification ;
- **4 reproductions indépendantes du Builder** : 3 scripts et 1 capture ;
- **0 preuve originale du Builder** : les 5 éléments déclarés restent introuvables.

Ces 21 fichiers portent **21 empreintes SHA-256 calculées avant et après copie (17 valeurs distinctes)** : les 4 copies `verify/` de l’Auditor sont octet pour octet identiques aux 4 captures `shots/` correspondantes. L’annonce antérieure de 14 artefacts et 7 empreintes ne correspond pas au périmètre exhaustif : le contrôle du dossier source et de `docs/evidence/EVIDENCE_INDEX.md` établit 21 fichiers et 21 empreintes (17 distinctes). Les 21 empreintes (17 valeurs distinctes) ont toutes été recalculées avant et après archivage.

## 2. Arborescence archivée

```text
docs/evidence/lot-a/
├── README.md
├── auditor-originals/
│   ├── scripts/     # 9 scripts CDP / vérification / serveur statique de l'Auditor
│   ├── shots/       # 4 captures Chrome headless de l'Auditor
│   └── verify/      # 4 copies de vérification de l'Auditor
└── reproductions/
    ├── countdown-check.js
    ├── smoke.js
    ├── static-server.js
    └── countdown-smoke/
        └── desktop.png
```

`builder-originals/` n’est pas créé : aucune preuve originale du Builder n’est disponible et aucun substitut n’est fabriqué.

## 3. Artefacts originaux de l’Auditor indépendant

Origine : audit indépendant en lecture seule du Lot A, artefacts produits par l’Auditor le 22-23 décembre 2026. Source temporaire : `C:\Users\AFTER WORK\AppData\Local\Temp\opencode\`. Date de copie : 23 décembre 2026.

| Chemin archivé | Nature et contenu | Source temporaire | Taille (octets) | Date source observée (UTC) | SHA-256 avant | SHA-256 après |
|---|---|---|---|---|---|---|
| `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp.mjs` | Harnais Chrome headless/CDP v1 ; contrôles C1 à C10 (styles, sélecteur final, états temporels, fuseaux, mobile, navigation, réduction du mouvement) | `audit-cdp.mjs` | 11 775 | 2026-12-22T21:36:52.310Z | `c0b9e53dca6c59f131dfbdafae8ede35bda2b38391a4c759ab0e80033b044433` | `c0b9e53dca6c59f131dfbdafae8ede35bda2b38391a4c759ab0e80033b044433` |
| `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp2.mjs` | Harnais CDP v2 ; horloge injectée avant `app.js`, fuseaux à horloge figée, échantillonnage immédiat de `AT`, contrôles D1 à D11 | `audit-cdp2.mjs` | 14 408 | 2026-12-23T01:23:57.351Z | `3e19dbe3e503f664f4dbbc214d755ebc5cc10f445e610713eb4bd68212f3bfed` | `3e19dbe3e503f664f4dbbc214d755ebc5cc10f445e610713eb4bd68212f3bfed` |
| `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp3.mjs` | Re-tests ciblés E1 à E4 : continuité `AT`, suspension/reprise, fin de défilement, focus du lien d’évitement | `audit-cdp3.mjs` | 8 327 | 2026-12-23T01:48:20.699Z | `496ffa6ad34dd2582a5481d60d4c8976ac266043172983864ef12d75755e023a` | `496ffa6ad34dd2582a5481d60d4c8976ac266043172983864ef12d75755e023a` |
| `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp4.mjs` | Re-tests F1 à F3 : santé `requestAnimationFrame`, lien d’évitement, activation clavier des puces de chapitre | `audit-cdp4.mjs` | 7 570 | 2026-12-23T02:02:54.996Z | `8006c7a9ca0d40deddb05dd041a45efc9066f57b5d7fef3f38f6e02a1e87a4fd` | `8006c7a9ca0d40deddb05dd041a45efc9066f57b5d7fef3f38f6e02a1e87a4fd` |
| `docs/evidence/lot-a/auditor-originals/scripts/audit-cdp5.mjs` | Re-tests G1 à G3 : défilement fluide, clic réel sur puce de chapitre, convergence en fin de page | `audit-cdp5.mjs` | 5 543 | 2026-12-23T02:23:13.128Z | `461c67ae564e3fcb3914d9a842fc98e61ebfb1944039454739b8b11517eeec05` | `461c67ae564e3fcb3914d9a842fc98e61ebfb1944039454739b8b11517eeec05` |
| `docs/evidence/lot-a/auditor-originals/scripts/audit-final.mjs` | Exécution finale consolidée : serveur statique et Chrome headless/CDP dans un même processus ; contrôles G1 à G3 | `audit-final.mjs` | 6 828 | 2026-12-23T02:42:29.841Z | `1df0a54601ee83ab912fbb498cdb805db3f9eb516b1c18412278f6c06d66478a` | `1df0a54601ee83ab912fbb498cdb805db3f9eb516b1c18412278f6c06d66478a` |
| `docs/evidence/lot-a/auditor-originals/scripts/audit-final2.mjs` | Diagnostics G4/G5 : instrumentation de `scrollTo`, livraison du clic et santé `requestAnimationFrame` | `audit-final2.mjs` | 6 937 | 2026-12-23T02:47:02.621Z | `4e9ebb8107c104add380e8aff51a9eea2b6a248329be2a35d9a6eb2af23117c4` | `4e9ebb8107c104add380e8aff51a9eea2b6a248329be2a35d9a6eb2af23117c4` |
| `docs/evidence/lot-a/auditor-originals/scripts/audit-final3.mjs` | Contrôle G6 : navigation de chapitre sous `prefers-reduced-motion` et état final | `audit-final3.mjs` | 6 694 | 2026-12-23T02:54:17.869Z | `89e508acbb834e3655572ef20d6ce65d2a2e3234396b628459f40c04879542c8` | `89e508acbb834e3655572ef20d6ce65d2a2e3234396b628459f40c04879542c8` |
| `docs/evidence/lot-a/auditor-originals/scripts/audit-server.mjs` | Serveur statique local en lecture seule pour `C:\countdown2k27` | `audit-server.mjs` | 1 106 | 2026-12-22T21:36:41.174Z | `e7f3157fa602c15a5dc2f8c554abaf3a3157ed9111aa549aaf51d440cb7543af` | `e7f3157fa602c15a5dc2f8c554abaf3a3157ed9111aa549aaf51d440cb7543af` |
| `docs/evidence/lot-a/auditor-originals/shots/scene1-desktop.png` | Capture réelle Chrome headless, scène 1, desktop 1440×900 | `shots/scene1-desktop.png` | 723 952 | 2026-12-23T01:27:08.901Z | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` |
| `docs/evidence/lot-a/auditor-originals/shots/scene1-mobile.png` | Capture réelle Chrome headless, scène 1, mobile (image 780×1688 ; viewport CSS 390×844) | `shots/scene1-mobile.png` | 613 349 | 2026-12-23T01:35:18.844Z | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` |
| `docs/evidence/lot-a/auditor-originals/shots/scene4-desktop.png` | Capture réelle Chrome headless, scène 4, desktop 1440×900 | `shots/scene4-desktop.png` | 620 240 | 2026-12-23T01:27:35.849Z | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` |
| `docs/evidence/lot-a/auditor-originals/shots/scene4-mobile.png` | Capture réelle Chrome headless, scène 4, mobile (image 780×1688 ; viewport CSS 390×844) | `shots/scene4-mobile.png` | 341 618 | 2026-12-23T01:35:43.356Z | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` |
| `docs/evidence/lot-a/auditor-originals/verify/audit-desktop-cover-20261223.png` | Copie de vérification de `shots/scene1-desktop.png` ; octets identiques à la source | `verify/audit-desktop-cover-20261223.png` | 723 952 | 2026-12-23T01:27:08.901Z | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` |
| `docs/evidence/lot-a/auditor-originals/verify/audit-mobile-cover-20261223.png` | Copie de vérification de `shots/scene1-mobile.png` ; octets identiques à la source | `verify/audit-mobile-cover-20261223.png` | 613 349 | 2026-12-23T01:35:18.844Z | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` |
| `docs/evidence/lot-a/auditor-originals/verify/audit-desktop-finale-20261223.png` | Copie de vérification de `shots/scene4-desktop.png` ; octets identiques à la source | `verify/audit-desktop-finale-20261223.png` | 620 240 | 2026-12-23T01:27:35.849Z | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` |
| `docs/evidence/lot-a/auditor-originals/verify/audit-mobile-finale-20261223.png` | Copie de vérification de `shots/scene4-mobile.png` ; octets identiques à la source | `verify/audit-mobile-finale-20261223.png` | 341 618 | 2026-12-23T01:35:43.356Z | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` |

## 4. Reproductions indépendantes du Builder

Origine : reprise du Builder du 22 décembre 2026. Ces fichiers sont des **reproductions indépendantes**, pas les preuves originales déclarées dans le rapport initial. Date de copie : 23 décembre 2026.

| Chemin archivé | Nature et contenu | Source temporaire | Taille (octets) | Date source observée (UTC) | SHA-256 avant | SHA-256 après |
|---|---|---|---|---|---|---|
| `docs/evidence/lot-a/reproductions/countdown-check.js` | Harnais Node avec DOM simulé et horloge contrôlée sur `app.js` réel ; transitions `BEFORE`/`AT`/`AFTER`, frontières et 5 fuseaux | `countdown-check.js` | 3 426 | 2026-12-22T20:31:49.616Z | `8f43bb3acb0e081cdac88e30a77687c9edcba3db8f7f1fa8ae7ca018aff3a3ac` | `8f43bb3acb0e081cdac88e30a77687c9edcba3db8f7f1fa8ae7ca018aff3a3ac` |
| `docs/evidence/lot-a/reproductions/smoke.js` | Script de lancement Chrome headless et de capture | `smoke.js` | 1 976 | 2026-12-22T20:40:33.075Z | `9e0489820b638ee802d7639fbf3f7c72a0a31c85ff0711dec619f980a0f72ca0` | `9e0489820b638ee802d7639fbf3f7c72a0a31c85ff0711dec619f980a0f72ca0` |
| `docs/evidence/lot-a/reproductions/static-server.js` | Serveur statique local minimal | `static-server.js` | 895 | 2026-12-22T20:34:02.926Z | `35de3433d6de1bd6aee770b7698c31009dc7a3c16d9298fcfd4ae215b67bb0ed` | `35de3433d6de1bd6aee770b7698c31009dc7a3c16d9298fcfd4ae215b67bb0ed` |
| `docs/evidence/lot-a/reproductions/countdown-smoke/desktop.png` | Capture Chrome headless 1440×900 (`?p=0&screenshot=1`) : titre stylé, compteur et note `Africa/Abidjan` | `countdown-smoke/desktop.png` | 723 558 | 2026-12-22T20:36:57.459Z | `aa583dc3178ab502bb785b012320cc8a72eab61247cc5b357f2065f24ad5e307` | `aa583dc3178ab502bb785b012320cc8a72eab61247cc5b357f2065f24ad5e307` |

**Anomalie corrigée :** l’empreinte SHA-256 de `smoke.js` portée par la version 1.0 de l’index était incomplète (63 caractères, dernier `0` manquant) ; le recalcul direct du fichier source donne l’empreinte à 64 caractères consignée ci-dessus (`9e0489820b638ee802d7639fbf3f7c72a0a31c85ff0711dec619f980a0f72ca0`). Les 20 autres empreintes de la version 1.0 correspondaient aux fichiers sources.

Note d’exécution conservée : le navigateur headless de cette reproduction a dû être arrêté par le timeout du harnais après l’écriture de la capture ; cette limite n’est pas masquée.

## 5. Preuves originales du Builder toujours manquantes

| Élément déclaré | Emplacement déclaré | Contrôle concerné | État |
|---|---|---|---|
| `scene-1-desktop.png` | `/tmp/countdown-lot-a-shots/scene-1-desktop.png` | S1-T01, rendu desktop | **Introuvable** — absent de `C:\tmp\countdown-lot-a-shots`, `%TEMP%\countdown-lot-a-shots` et emplacements équivalents inspectés |
| `scene-1-mobile.png` | `/tmp/countdown-lot-a-shots/scene-1-mobile.png` | S1-T01, rendu mobile | **Introuvable** |
| `scene-4-desktop.png` | `/tmp/countdown-lot-a-shots/scene-4-desktop.png` | S1-T02, rendu desktop | **Introuvable** |
| `scene-4-mobile.png` | `/tmp/countdown-lot-a-shots/scene-4-mobile.png` | S1-T02, rendu mobile | **Introuvable** |
| Harnais Node de simulation temporelle | Non précisé dans le rapport initial | S1-T03, R-01, R-02 | **Introuvable** — aucun script ou résultat d’origine identifié |

Aucun fichier n’est placé dans un dossier `builder-originals/` et aucune reproduction n’est requalifiée en preuve originale.

## 6. Statut de D-08

**Archivage pérenne effectué dans le dépôt Git ; D-08 n’est pas clôturée par le Builder.** La réserve reste soumise à vérification indépendante et à décision du Validator, notamment sur le statut des preuves originales du Builder introuvables. Les décisions R-03/R-04 et les réserves R-01/R-02 ne sont pas modifiées par cet archivage.

---

*Identifiant documentaire : EVD-20261223-001-LOTA — archive pérenne des preuves du Lot A, 23 décembre 2026.*
