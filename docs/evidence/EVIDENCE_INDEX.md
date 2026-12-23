# Inventaire des preuves — Lot A du Sprint 1

**Identifiant documentaire :** EVD-20261223-001
**Version :** 1.0
**Date :** 23 décembre 2026
**Projet :** Countdown2027 — `sieni7/countdown2027`
**Branche :** `dev_sprint_1`
**Objet :** traçabilité des preuves (réserve D-08) et proposition de dossier pérenne.

> **Avertissement de provenance.** Cet inventaire ne fabrique aucune preuve et ne présente aucune reproduction indépendante comme une preuve originale. Les dates et empreintes sont celles observées sur les fichiers au moment de l’inventaire. Les fichiers temporaires sont volatils et peuvent disparaître ; ils sont indiqués « récupérables actuellement », et non « archivés ».

## 1. Répertoire temporaire inspecté

Les artefacts ci-dessous ont été observés dans :

```text
C:\Users\AFTER WORK\AppData\Local\Temp\opencode\
```

Ce répertoire est un répertoire temporaire d’exécution. Il contient aussi des fichiers sans rapport avec Countdown2027 (autres projets, profils de navigateur, captures du 2 décembre 2026). Seuls les éléments liés au Lot A sont inventoriés ci-dessous.

## 2. Inventaire

### 2.1 Preuves originales déclarées par le Builder (22 décembre 2026) — introuvables

| Élément | Nature | Origine | Emplacement déclaré | Contrôle concerné | Type | Récupérable / vérifiable |
|---|---|---|---|---|---|---|
| `countdown-lot-a-shots/scene-1-desktop.png` | Capture Chromium headless 1440×900 | Builder, rapport du 22 décembre 2026 | `/tmp/countdown-lot-a-shots/scene-1-desktop.png` | S1-T01, rendu desktop | Preuve originale déclarée | **Introuvable** : absent de `C:\tmp`, de `%TEMP%\countdown-lot-a-shots` et des emplacements équivalents inspectés le 23 décembre 2026 |
| `countdown-lot-a-shots/scene-1-mobile.png` | Capture Chromium headless 390×844 | Builder, rapport du 22 décembre 2026 | `/tmp/countdown-lot-a-shots/scene-1-mobile.png` | S1-T01, rendu mobile | Preuve originale déclarée | **Introuvable** |
| `countdown-lot-a-shots/scene-4-desktop.png` | Capture Chromium headless 1440×900 | Builder, rapport du 22 décembre 2026 | `/tmp/countdown-lot-a-shots/scene-4-desktop.png` | S1-T02, rendu desktop | Preuve originale déclarée | **Introuvable** |
| `countdown-lot-a-shots/scene-4-mobile.png` | Capture Chromium headless 390×844 | Builder, rapport du 22 décembre 2026 | `/tmp/countdown-lot-a-shots/scene-4-mobile.png` | S1-T02, rendu mobile | Preuve originale déclarée | **Introuvable** |
| Harnais Node de simulation temporelle | Script et résultats de tests `BEFORE`/`AT`/`AFTER` et fuseaux | Builder, rapport du 22 décembre 2026 | Non précisé dans le rapport | S1-T03, R-01, R-02 | Preuve originale déclarée | **Introuvable** : aucun script ni fichier de résultat d’origine identifié dans le répertoire temporaire inspecté |

**Conclusion :** les preuves originales du Builder ne sont pas récupérables en l’état. Elles ne doivent pas être reconstituées ni antidatées.

### 2.2 Artefacts originaux de l’Auditor indépendant (23 décembre 2026) — disponibles temporairement

Origine : audit indépendant en lecture seule consigné dans `docs/sprint_reports/AUDIT_INDEPENDANT_LOT_A_2026-12-23.md`. Ces éléments sont des mesures et productions propres à l’Auditor ; ils ne sont pas des preuves originales du Builder.

| Élément | Nature | Origine | Emplacement temporaire | Contrôle concerné | Type | Récupérable / vérifiable | Taille (octets) | SHA-256 |
|---|---|---|---|---|---|---|---|---|
| `audit-cdp.mjs` | Script de pilotage Chrome DevTools Protocol | Auditor | `...\Temp\opencode\audit-cdp.mjs` | C-01 à C-10 (série initiale) | Preuve originale de l’Auditor | Récupérable actuellement | 11 775 | `c0b9e53dca6c59f131dfbdafae8ede35bda2b38391a4c759ab0e80033b044433` |
| `audit-cdp2.mjs` | Script CDP | Auditor | `...\Temp\opencode\audit-cdp2.mjs` | C-01 à C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 14 408 | `3e19dbe3e503f664f4dbbc214d755ebc5cc10f445e610713eb4bd68212f3bfed` |
| `audit-cdp3.mjs` | Script CDP | Auditor | `...\Temp\opencode\audit-cdp3.mjs` | C-01 à C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 8 327 | `496ffa6ad34dd2582a5481d60d4c8976ac266043172983864ef12d75755e023a` |
| `audit-cdp4.mjs` | Script CDP | Auditor | `...\Temp\opencode\audit-cdp4.mjs` | C-01 à C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 7 570 | `8006c7a9ca0d40deddb05dd041a45efc9066f57b5d7fef3f38f6e02a1e87a4fd` |
| `audit-cdp5.mjs` | Script CDP | Auditor | `...\Temp\opencode\audit-cdp5.mjs` | C-01 à C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 5 543 | `461c67ae564e3fcb3914d9a842fc98e61ebfb1944039454739b8b11517eeec05` |
| `audit-final.mjs` | Script de vérification finale | Auditor | `...\Temp\opencode\audit-final.mjs` | C-01 à C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 6 828 | `1df0a54601ee83ab912fbb498cdb805db3f9eb516b1c18412278f6c06d66478a` |
| `audit-final2.mjs` | Script de vérification finale | Auditor | `...\Temp\opencode\audit-final2.mjs` | C-01 à C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 6 937 | `4e9ebb8107c104add380e8aff51a9eea2b6a248329be2a35d9a6eb2af23117c4` |
| `audit-final3.mjs` | Script de vérification finale | Auditor | `...\Temp\opencode\audit-final3.mjs` | C-01 à C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 6 694 | `89e508acbb834e3655572ef20d6ce65d2a2e3234396b628459f40c04879542c8` |
| `audit-server.mjs` | Serveur statique local en lecture | Auditor | `...\Temp\opencode\audit-server.mjs` | Service local des fichiers | Preuve originale de l’Auditor | Récupérable actuellement | 1 106 | `e7f3157fa602c15a5dc2f8c554abaf3a3157ed9111aa549aaf51d440cb7543af` |
| `shots/scene1-desktop.png` | Capture réelle Chrome headless, desktop | Auditor | `...\Temp\opencode\shots\scene1-desktop.png` | C-01, C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 723 952 | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` |
| `shots/scene1-mobile.png` | Capture réelle Chrome headless, mobile | Auditor | `...\Temp\opencode\shots\scene1-mobile.png` | C-01, C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 613 349 | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` |
| `shots/scene4-desktop.png` | Capture réelle Chrome headless, desktop | Auditor | `...\Temp\opencode\shots\scene4-desktop.png` | C-02, C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 620 240 | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` |
| `shots/scene4-mobile.png` | Capture réelle Chrome headless, mobile | Auditor | `...\Temp\opencode\shots\scene4-mobile.png` | C-02, C-10 | Preuve originale de l’Auditor | Récupérable actuellement | 341 618 | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` |
| `verify/audit-desktop-cover-20261223.png` | Copie de vérification de `shots/scene1-desktop.png` | Auditor | `...\Temp\opencode\verify\audit-desktop-cover-20261223.png` | C-01 | Preuve originale de l’Auditor (copie) | Récupérable actuellement ; octets identiques à `shots/scene1-desktop.png` | 723 952 | `cb9026c930bd0dea61b3ab2b59ca9bd01df37e1e96d132134b599ec8a1d7fcce` |
| `verify/audit-mobile-cover-20261223.png` | Copie de vérification de `shots/scene1-mobile.png` | Auditor | `...\Temp\opencode\verify\audit-mobile-cover-20261223.png` | C-01 | Preuve originale de l’Auditor (copie) | Récupérable actuellement ; octets identiques à `shots/scene1-mobile.png` | 613 349 | `7870ae11c5c49ffdc99a6a87a04132dbec7e027a8e9942f506f81f31d228ecb5` |
| `verify/audit-desktop-finale-20261223.png` | Copie de vérification de `shots/scene4-desktop.png` | Auditor | `...\Temp\opencode\verify\audit-desktop-finale-20261223.png` | C-02 | Preuve originale de l’Auditor (copie) | Récupérable actuellement ; octets identiques à `shots/scene4-desktop.png` | 620 240 | `509c44552721cdadfab5adbd3bc0d718f9e4bd4073b19f226c0056f48ad10311` |
| `verify/audit-mobile-finale-20261223.png` | Copie de vérification de `shots/scene4-mobile.png` | Auditor | `...\Temp\opencode\verify\audit-mobile-finale-20261223.png` | C-02 | Preuve originale de l’Auditor (copie) | Récupérable actuellement ; octets identiques à `shots/scene4-mobile.png` | 341 618 | `f715d489bf9874beb2522c7aa4f626dd394f7c0d790603667996cfa1324c5322` |

### 2.3 Reproductions indépendantes complémentaires du Builder (22 décembre 2026) — disponibles temporairement

Ces éléments ont été produits par le Builder lors de la reprise du 22 décembre 2026, après le rapport initial. Ils constituent une reproduction indépendante et non les preuves originales déclarées le 22 décembre 2026.

| Élément | Nature | Origine | Emplacement temporaire | Contrôle concerné | Type | Récupérable / vérifiable | Taille (octets) | SHA-256 |
|---|---|---|---|---|---|---|---|---|
| `countdown-check.js` | Harnais Node avec DOM simulé et horloge contrôlée sur `app.js` réel | Builder, reprise du 22 décembre 2026 | `...\Temp\opencode\countdown-check.js` | S1-T03, R-01/R-02 : transitions `BEFORE`/`AT`/`AFTER`, frontières, 5 fuseaux | Reproduction indépendante | Récupérable actuellement | 3 426 | `8f43bb3acb0e081cdac88e30a77687c9edcba3db8f7f1fa8ae7ca018aff3a3ac` |
| `smoke.js` | Script de lancement Chrome headless et capture | Builder, reprise du 22 décembre 2026 | `...\Temp\opencode\smoke.js` | Vérification d’exécution locale | Reproduction indépendante | Récupérable actuellement | 1 976 | `9e0489820b638ee802d7639fbf3f7c72a0a31c85ff0711dec619f980a0f72ca` |
| `static-server.js` | Serveur statique local minimal | Builder, reprise du 22 décembre 2026 | `...\Temp\opencode\static-server.js` | Service local des fichiers | Reproduction indépendante | Récupérable actuellement | 895 | `35de3433d6de1bd6aee770b7698c31009dc7a3c16d9298fcfd4ae215b67bb0ed` |
| `countdown-smoke/desktop.png` | Capture Chrome headless 1440×900 (`?p=0&screenshot=1`) | Builder, reprise du 22 décembre 2026 | `...\Temp\opencode\countdown-smoke\desktop.png` | S1-T01, S1-T03 : titre stylé, compteur et note `Africa/Abidjan` | Reproduction indépendante | Récupérable actuellement | 723 558 | `aa583dc3178ab502bb785b012320cc8a72eab61247cc5b357f2065f24ad5e307` |

Note d’exécution : le navigateur headless de cette reproduction a dû être arrêté par le timeout du harnais après l’écriture de la capture ; cette limite est consignée dans le rapport de reprise et n’est pas masquée.

### 2.4 Preuves persistantes dans le dépôt Git

| Élément | Nature | Origine | Emplacement | Contrôle concerné | Type | Récupérable / vérifiable |
|---|---|---|---|---|---|---|
| `docs/sprint_reports/AUDIT_INDEPENDANT_LOT_A_2026-12-23.md` | Rapport d’audit indépendant consolidé et décision `GO WITH RESERVES` | Auditor / Validator, consigné aux commits `440e1a0` puis `16cef60` | Dépôt Git, `dev_sprint_1` | C-01 à C-10, D-01 à D-09, R-01 à R-04 | Document persistant | Vérifiable par Git |
| `docs/sprints/sprint_1/LOT_A_REPORT.md` | Rapport initial du 22 décembre 2026 et addendum de traçabilité | Builder | Dépôt Git, `dev_sprint_1` | S1-T01 à S1-T03, D-08, D-09 | Document persistant | Vérifiable par Git |
| `docs/DECISION_REGISTER.md` | Registre des décisions R-03/R-04 et régularisations D-01 à D-09 | Builder, sur décisions du Validator | Dépôt Git, `dev_sprint_1` | D-01 à D-09, R-03, R-04 | Document persistant | Vérifiable par Git |
| Historique Git (`e5a9953`, `a6ef29f`, `df88425`, `9e3816a`, `440e1a0`, `16cef60`, commit de régularisation) | Commits, diffs et SHA | Auteurs respectifs | Dépôt Git, `dev_sprint_1` | Périmètre, chronologie, intégrité | Preuve de versionnement | Vérifiable par Git |

## 3. Dossier pérenne proposé

Emplacement proposé :

```text
docs/evidence/lot-a/
├── README.md                 # index et règles de provenance
├── auditor-originals/        # copies exactes des artefacts de l'Auditor
│   ├── scripts/              # audit-cdp*.mjs, audit-final*.mjs, audit-server.mjs
│   ├── shots/                # scene1-desktop.png, scene1-mobile.png, scene4-*.png
│   └── verify/               # copies de vérification de l'Auditor
├── builder-originals/        # déclaré vide : preuves originales du Builder introuvables
└── reproductions/            # countdown-check.js, smoke.js, static-server.js, capture
```

**Règles d’archivage proposées :**

1. Copier les fichiers octet pour octet, sans retraitement ni renommage trompeur.
2. Enregistrer pour chaque fichier l’origine, la date de production, la date de copie, la nature (originale ou reproduction indépendante) et le SHA-256.
3. Ne jamais antidater un fichier ni modifier ses horodatages pour simuler une production antérieure ; conserver la date de copie séparément.
4. Ne rien placer dans `builder-originals/` tant que les preuves originales ne sont pas retrouvées et authentifiées ; ne pas fabriquer de substitut.
5. Ne pas archiver les captures ou répertoires sans rapport avec Countdown2027.

**État :** le dossier pérenne n’est pas encore créé ni peuplé dans cette mission documentaire ; les artefacts restent dans le répertoire temporaire volatil. La réserve **D-08 reste ouverte** tant que l’archivage pérenne n’est pas réalisé et vérifié et que le statut des preuves originales introuvables n’a pas été arbitré par le Validator.

---

*Identifiant documentaire : EVD-20261223-001 — inventaire des preuves du Lot A et proposition de dossier pérenne, 23 décembre 2026.*
