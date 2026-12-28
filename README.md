# Loup-Garou · V29

Jeu de village pour 5 à 20 joueurs et un narrateur. 27 rôles, 7 illustrations de jour et une interface de nuit pour le narrateur. Les choix se font autour de la table. Le narrateur les saisit sur son appareil.

## À la table · V29

- Voleur : touche un prénom pour voir sa carte sur l’écran du narrateur, comme avec la Voyante. Changer de cible actualise cet aperçu. Seule la validation échange les cartes.
- Touche la carte pour la retourner. La lecture est confirmée dès cette ouverture, même si tu coupes la vidéo. Un second appui permet de revoir le portrait après avoir refermé la carte.
- Dans Rôles, ajoute le Comédien. Confirme ou modifie les trois cartes proposées, ou active Choix libre. Le panneau se retrouve dans Réglages tant que la carte est choisie. Seuls les sept pouvoirs compatibles, débloqués et non distribués peuvent être proposés. Un pouvoir utilisé disparaît.
- En cas de veille, rouvre le jeu dans le même navigateur et attends le retour du réseau. Si ta place n’est pas proposée, rejoins la même salle avec le même pseudo. Si tes données ont été effacées ou si tu changes d’appareil, demande au narrateur d’autoriser la reconnexion avant de rejoindre à nouveau.

## Tester sans serveur

Décompresse le projet puis ouvre **apercu/index.html** dans un navigateur. La barre Démo permet de changer de point de vue. Les participants sont fictifs et la partie disparaît au rechargement. Crée une salle, confirme les places, choisis les rôles puis distribue. « Démo · Simuler les cartes vues » permet de lancer la première nuit. La simulation n’utilise ni comptes, ni base, ni codes secrets réels.

## Lancer le jeu à plusieurs

Avec Node.js 24 installé, ouvre un terminal dans le dossier contenant ce fichier et lance :

    node demarrer.mjs

Sur cet ordinateur, ouvre http://localhost:3000. Arrête le serveur avec Ctrl+C. Aucune installation npm n’est nécessaire pour jouer. Pour un accès depuis des téléphones et pour le déploiement, lis HEBERGEMENT.md.

Conserve bien les **12 caractères secrets du narrateur**. Seul le code public de six caractères est destiné aux autres joueurs. Pour changer de téléphone, choisis « Reprendre la narration » puis entre les deux codes. La réussite invalide l’ancienne session du narrateur. Les salles inactives expirent au bout de sept jours.

Avant de distribuer, dans **Joueurs**, compare le numéro de connexion affiché sur le téléphone au numéro sous le pseudo. L’icône rouge (personne avec un signe moins) libère cette place après confirmation. Le crayon autorise plutôt le transfert du même pseudo pendant cinq minutes. Un retrait ne bannit pas le joueur.

**Mise à jour :** termine les parties de la version précédente avant de basculer. Les anciens codes secrets à quatre chiffres ne permettent plus la reprise. Installe la nouvelle version dans un dossier vide ; conserve séparément et sauvegarde les bases antérieures. Le programme ne supprime pas les anciennes tables d’une base existante.

## Modifier et reconstruire

1. Installer les dépendances depuis le verrou : `npm ci`.
2. Vérifier les types avec `npm run check` et le moteur avec `npm test`.
3. Recompiler le serveur et son interface avec `npm run build`.
4. Pour reconstruire la démo : `npm run preview:build`. Ce script produit apercu/index.html avec ses ressources et un HTML autonome dans le dossier parent.

- app/loup-garou, components/werewolf : affichage, préparation et déroulement.
- app/styles, app/home.css, app/narrateur-nuit.css : styles par thème ; app/village.css fixe leur ordre.
- lib/werewolf : règles, composition, moteur, accès aux salles et données envoyées à chacun.
- selfhost : sources du serveur Node, du Worker et de l’interface publique. Les fichiers de standalone sont générés.
- cloudflare : version temps réel (worker.ts, room.ts) et relais vers un serveur Docker (relay.ts).
- drizzle : migration SQL du jeu. public/media : images et vidéos. docs : règles et composition.

Les tests du serveur utilisent une base temporaire en mémoire. Ne partage jamais un dossier data/ contenant tes parties.
