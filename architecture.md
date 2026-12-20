# Architecture & direction artistique

## Direction artistique

Trois pistes visuelles considérées : **cinéma éditorial nocturne** (0,08), **cartographie astrale néon** (0,06), **carte postale de fête rétro** (0,04). Choix : cinéma éditorial nocturne, en accord avec le récit de minuit et les plans de profondeur.

Le mouvement retenu évoque une affiche de cinéma contemporaine transformée en récit scroll immersif. Il associe profondeur tangible, quatre cadrages et températures distincts, typographie/compte à rebours réels et mouvement progressif réversible. La palette passe de l’encre et l’indigo à l’or champagne, au turquoise et au magenta. La mise en page est un décor plein écran à plans superposés au-dessus d’une piste de défilement verticale; titres et textes changent d’ancrage selon les chapitres. Les motifs sont des halos de feux lointains, des éclats proches de l’objectif et une ligne graduée rappelant les dernières secondes. Le défilement fait travelling, les indicateurs de chapitre sont utilisables au clavier et au toucher, et la préférence de réduction des mouvements supprime zooms et parallaxe. Typographie éditoriale sans-serif système avec capitales compactes, chiffres tabulaires, voix brève et chaleureuse. Monogramme « NY / 27 » en petites capitales; couleur-signature or champagne `#F2C982`. Exemples de voix : « Chaque seconde nous rapproche. » et « Rendez-vous à minuit. »

## Architecture

Site statique sans serveur ni base de données. HTML, CSS et JavaScript natifs, servi sur le port 3000. La direction visuelle prévoit Nano Banana 3, avec fond distant et plans transparents `z-mid` et `z-near`. La limite de génération d’images gratuite était déjà atteinte pendant cette exécution; en conséquence, la livraison de cette session emploie des illustrations SVG conçues par code, elles aussi séparées en plans et en versions paysage/portrait. Ce remplacement maintient l’expérience fonctionnelle et ne constitue pas une génération Nano Banana 3.

Une scène fixe plein écran et un espace vertical de quatre hauteurs pilotent le défilement; le scroll et le pointeur sont des entrées de transformations déterministes, normalisées et réversibles. Le texte et les commandes restent en HTML pour l’accessibilité. Les visuels SVG conservent leur transparence native; ils sont servis depuis les assets du projet.