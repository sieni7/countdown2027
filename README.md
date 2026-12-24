# Happy New Year 2027

Expérience web statique en quatre chapitres : compte à rebours jusqu’au 1er janvier 2027 à minuit, heure de référence Abidjan (`Africa/Abidjan`, UTC+00:00), parallaxe multi-plans, variantes mobiles portrait et prise en charge de `prefers-reduced-motion`.

> Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00).

## Lancer localement

```bash
python3 -m http.server 3000
```

Puis ouvrir `http://localhost:3000`.

Les assets visuels actuels sont des illustrations SVG conçues par code, séparées en plans lointain, intermédiaire et proche. Nano Banana 3 n’a pas pu créer d’images dans cette exécution, la limite mensuelle gratuite étant atteinte.

## Chargement, compatibilité et cache

- La première scène est prioritaire : ses trois plans sont demandés immédiatement (`fetchpriority="high"`, `decoding="async"`), avec leurs variantes mobiles par `<picture>`.
- Les scènes 2 à 4 sont différées : la page contient un pixel de remplacement puis `app.js` remplace `data-src` / `data-srcset` par les vraies ressources et retire `loading="lazy"` dès que la scène approche. Sans JavaScript, seul le premier chapitre reste lisible.
- Les polices Google sont chargées par `<link>` avec `display=swap` et préconnexions ; `styles.css` ne contient plus d’`@import` bloquant.
- Les hauteurs combinent fallback `vh` puis `svh` pour les barres d’outils mobiles.
- Le site est servi par Netlify en fichiers statiques. Aucun Service Worker ni configuration de cache personnalisée n’est versionné (`netlify.toml` et `_headers` absents) : les ressources versionnées dans Git suivent le cache HTTP par défaut de la plateforme. Toute règle de cache personnalisée devra faire l’objet d’une décision de déploiement distincte.
