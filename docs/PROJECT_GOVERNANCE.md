# Countdown2027 — gouvernance du projet

**Identifiant documentaire :** GOV-20261222-001
**Version :** 1.2 — archivage documentaire D-08 du 23 décembre 2026
**Date de création :** 22 décembre 2026
**Dépôt :** `sieni7/countdown2027`
**Application :** https://countdown2k27.netlify.app/

## Objet

Ce document définit le protocole d’exécution de Countdown2027. Il s’applique à la finalisation de la version existante et aux évolutions futures. L’architecture reste composée de HTML, CSS et JavaScript natifs, avec un hébergement statique Netlify.

Le travail est divisé en deux phases :

- **Phase 1 — finalisation et stabilisation :** corriger les défauts, fiabiliser le temps, renforcer l’accessibilité, la performance, les tests et la documentation.
- **Phase 2 — évolution :** réaliser progressivement les 30 améliorations après validation formelle de la Phase 1.

La Phase 2 reste bloquée jusqu’au GO explicite du Validator.

## Contraintes permanentes

- Préserver les quatre scènes, la logique narrative et la navigation existante.
- Préserver la compatibilité mobile et `prefers-reduced-motion`.
- Ne pas introduire de framework, de backend ou de réécriture générale sans accord préalable.
- Privilégier les modifications ciblées, réversibles et testables.
- Utiliser exclusivement `Africa/Abidjan` comme fuseau de référence du compte à rebours.
- Ne jamais laisser le fuseau du navigateur modifier le moment cible.
- Ne pas ajouter de sélecteur de fuseau ni d’horloge indépendante par ville.

## Rôles et séparation des responsabilités

| Rôle | Responsabilité | Limite |
|---|---|---|
| Validator | Décisions humaines, arbitrages et autorisations | Seul rôle autorisant l’intégration dans `main` |
| Supervisor | Cadrage, cohérence et contrôle du périmètre | Ne remplace pas la décision du Validator |
| Orchestrator | Coordination et état du chantier | Ne valide pas les résultats techniques |
| Builder | Modifications autorisées, tests et documentation | Ne prononce pas son propre audit final |
| Auditor | Audit indépendant en lecture seule | Ne modifie jamais le dépôt |

Les verdicts possibles sont `GO`, `GO WITH RESERVES` et `NO GO`. Une réserve bloquante empêche l’intégration.

## Branches et commits

La branche `main` représente la production. Chaque sprint de développement utilise une branche dédiée selon la convention `dev_sprint_X`. La branche documentaire initiale est `docs/project-governance`.

Une branche de sprint part du dernier `main` officiellement validé. Un sprint ne doit pas dépendre d’un autre sprint non intégré. Les commits suivent Conventional Commits et correspondent à une unité cohérente.

Le commit documentaire initial doit utiliser exactement le message suivant :

```text
docs(project): establish execution governance and continuity checklist
```

### Sauvegarde distante systématique

Tout commit de travail doit être suivi immédiatement d’un push vérifié vers la branche distante GitHub correspondante. Cette règle s’applique à tous les sprints, lots, branches de développement et travaux correctifs.

La séquence obligatoire est la suivante :

1. effectuer les modifications autorisées ;
2. vérifier les modifications et les contrôles applicables ;
3. créer le commit ;
4. pousser immédiatement ce commit vers la branche distante correspondante ;
5. vérifier que le SHA distant correspond exactement au SHA local ;
6. poursuivre le travail uniquement après confirmation de la sauvegarde distante.

Un commit local non poussé constitue un état de travail local, et non une sauvegarde sécurisée.

En cas d’expiration de token, d’échec d’authentification, d’indisponibilité réseau ou d’incident de l’environnement d’exécution, conserver le dépôt local, les modifications et les commits existants. Ne jamais supprimer ni réinitialiser le travail pour tenter de résoudre l’incident. Signaler le blocage et le dernier SHA local, rétablir l’accès distant avant de poursuivre, puis pousser les commits existants sans les recréer ni modifier leur historique. La reprise doit rester possible depuis une autre machine à partir du dépôt GitHub.

Les interdictions de fusion dans `main`, de push vers `origin/main` et de démarrage d’un lot non autorisé restent applicables selon la décision du Validator en vigueur.

## Cycle obligatoire d’une tâche

Chaque tâche doit suivre cet ordre :

1. Lire sa spécification et confirmer son périmètre.
2. Modifier uniquement les fichiers autorisés.
3. Exécuter les tests unitaires pertinents.
4. Exécuter les tests de non-régression.
5. Examiner `git diff` et l’état du dépôt.
6. Mettre à jour la checklist et les rapports.
7. Créer un commit cohérent.
8. Vérifier le Deploy Preview lorsque le sprint sera autorisé et poussé.
9. Faire réaliser un audit indépendant.
10. Présenter le verdict au Validator.

Une tâche ne peut pas être déclarée terminée sans preuve. Un échec doit être documenté.

## Phase 1 et critères de sortie

La Phase 1 comprend les lots suivants :

1. Corrections CSS et cohérence visuelle.
2. Fiabilité du compte à rebours et référence `Africa/Abidjan`.
3. Accessibilité et ergonomie.
4. Robustesse et fonctionnement sans JavaScript.
5. Identité technique et métadonnées.
6. Performance et chargement.
7. Navigation et structure accessible.
8. Tests et documentation.

La Phase 1 est terminée uniquement lorsque les lots ont été traités ou arbitrés, les réserves consignées, les tests exécutés, les quatre scènes vérifiées, le fuseau vérifié et l’audit indépendant produit. Le Validator doit alors prononcer explicitement le GO.

## Réserves

Chaque réserve reçoit un identifiant de la forme `SPRINT-X-RNN`. Elle précise la description, l’origine, la gravité, le caractère bloquant, la preuve, la décision du Validator, le sprint responsable et le statut.

Une réserve ne disparaît qu’après preuve de résolution ou arbitrage explicite. Une réserve contestée est soumise au Validator.

## Déploiement et intégration

Les branches de sprint peuvent déclencher un Deploy Preview si Netlify le permet. Le Builder doit vérifier le commit associé, l’accessibilité et le fonctionnement essentiel de la page. Un déploiement réussi ne vaut pas validation fonctionnelle.

L’intégration dans `main` est une décision humaine. Après audit, le Builder présente le verdict, le SHA, les tests, les réserves et la proposition d’intégration. Seul le Validator peut ordonner le merge et le push vers `origin/main`.

## Registre des décisions et régularisations (révision du 23 décembre 2026)

Les décisions du Validator et le suivi des réserves sont consignés dans `docs/DECISION_REGISTER.md` (`REG-20261223-001`). L’inventaire des preuves est consigné dans `docs/evidence/EVIDENCE_INDEX.md` (`EVD-20261223-001`). Cette révision est exclusivement documentaire et contractuelle : elle ne modifie aucun fichier applicatif, aucun asset, aucune configuration Netlify, aucun test applicatif et aucune branche `main`.

### Décisions du Validator enregistrées

- **R-03 — Durée de l’état AT.** Durée normative : **60 secondes** à compter de l’instant cible. L’instant cible déclenche l’état `AT` ; `AT` est maintenu pendant 60 secondes ; à l’issue des 60 secondes, passage à l’état `AFTER`. Une ouverture tardive de la page ne doit jamais simuler artificiellement l’état `AT`. La reprise après suspension d’onglet doit respecter l’instant réel.
- **R-04 — Fuseau horaire.** Formulation officielle à utiliser exactement : « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). » Le fuseau de référence du compte à rebours reste `Africa/Abidjan` et n’est jamais remplacé par le fuseau local du visiteur. Le comportement technique déjà audité ne doit pas être modifié sans autorisation distincte.

### Portée de la révision

- La décision du Validator sur le Lot A reste **`GO WITH RESERVES`**, limitée au Lot A (S1-T01 à S1-T03) et au commit audité `9e3816aa21c329dbfbf5ce377c236ce467aa498e`. Elle ne constitue pas un `GO` global et ne valide pas le Sprint 1.
- Les réserves documentaires D-01 à D-09 ont été traitées documentairement lorsque cela était possible ; elles restent soumises à vérification indépendante. **D-08 n’est pas clôturée** : l’archivage pérenne de 21 fichiers disponibles est réalisé sous `docs/evidence/lot-a/` (`docs/evidence/lot-a/README.md`), mais les preuves originales du Builder restent introuvables et la vérification indépendante ainsi que la décision du Validator restent requises.
- Les décisions R-03 et R-04 sont enregistrées. Leur mise en œuvre complète dans le code ou l’interface n’est pas autorisée dans la révision documentaire et reste ouverte pour un lot fonctionnel autorisé.
- `main` / `origin/main` reste au SHA `fdf3cc00823cfcf6db7b81f696df2fd5ba3cc615`. Aucune fusion vers `main`, aucun tag, aucun déploiement, aucun démarrage de S1-T04 à S1-T10 ni du Lot B n’est autorisé.
- Tout commit de cette révision documentaire doit être immédiatement poussé vers `origin/dev_sprint_1`, puis les SHA local et distant doivent être vérifiés égaux.

## Continuité et reprise

Toute reprise commence par la lecture de `docs/PROJECT_CHECKLIST.md`, du rapport du sprint actif, du registre `docs/DECISION_REGISTER.md` et de la spécification de la tâche. L’état réel de Git et le SHA distant vérifié priment sur les déclarations documentaires en cas de divergence.

La checklist doit rester à jour après chaque tâche, commit, push, audit, décision ou intégration.

---

*Identifiant documentaire : GOV-20261222-001 — version 1.2 du 23 décembre 2026 ; archivage documentaire D-08 réalisé sans clôture de réserve.*
