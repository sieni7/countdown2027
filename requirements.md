# Exigences produit

1. La page affiche exactement le message « Happy New Year 2027 ! » et un compte à rebours actualisé à la seconde jusqu’au 1er janvier 2027 à minuit, heure de référence Abidjan (`Africa/Abidjan`, UTC+00:00). Le fuseau local du visiteur ne modifie jamais le moment cible.
2. L’expérience contient quatre chapitres visuels de célébration nocturne liés par le défilement.
3. Les visuels utilisent Nano Banana 3 et comprennent un arrière-plan opaque ainsi que des plans intermédiaire et proche en PNG transparents alignés pour un parallaxe multi-couches.
4. La parallaxe est pilotée par la position de défilement avec une séparation perceptible des plans; le parallaxe de pointeur ne s’active que sur les dispositifs à pointeur fin.
5. La page reste utilisable sur téléphone et clavier; si `prefers-reduced-motion` est activé, les zooms et mouvements parallaxes sont supprimés tout en conservant la navigation entre chapitres, le texte et le compte à rebours.
6. Le site est statique, sans authentification, serveur applicatif ni base de données.
7. Aucun audio, inscription, partage social ou traitement externe n’est requis.


> État de cette exécution : la limite mensuelle gratuite Nano Banana 3 (3/3 images) était atteinte. Aucun fichier Nano Banana n’a été créé et l’exigence 3 n’est donc satisfaite que pour la séparation des plans/transparence, pas pour leur provenance. Une version temporaire en SVG vectoriels dessinés par code est intégrée pour conserver un site utilisable.

## Contrat temporel de référence

- Fuseau de référence exclusif du compte à rebours : `Africa/Abidjan` (UTC+00:00).
- Formulation officielle arrêtée par le Validator (R-04, 23 décembre 2026) : « Heure de référence : Abidjan (Africa/Abidjan, UTC+00:00). »
- La mise en œuvre visible de cette formulation officielle dans l’interface relève d’un lot fonctionnel autorisé ; elle n’est pas modifiée par la régularisation documentaire du 23 décembre 2026.
