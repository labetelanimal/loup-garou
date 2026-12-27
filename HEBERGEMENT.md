# Héberger Loup-Garou

## Node.js 24 et SQLite

Décompresse le ZIP serveur dans un dossier vide, ou utilise le répertoire standalone du projet complet. Ouvre un terminal dans ce dossier puis exécute :

    node demarrer.mjs

Accès local : http://localhost:3000. Le code est précompilé. Le dossier data/ est créé à côté du lanceur choisi. Garde toujours le même lanceur : celui de la racine du projet complet utilise data/ à la racine ; celui de standalone utilise standalone/data/. Ne rends pas ces dossiers publics. Prévois une seule instance et un disque persistant avec sauvegarde. N’expose pas les sources ou la base comme des fichiers statiques.

### Plusieurs téléphones sur le même Wi-Fi privé

Relève l’adresse IPv4 locale du PC avec `ipconfig`. Par exemple, pour 192.168.1.25, utilise dans PowerShell :

    $env:HOST="192.168.1.25"
    $env:PUBLIC_ORIGIN="http://192.168.1.25:3000"
    node demarrer.mjs

Sur chaque appareil, y compris le PC, ouvre http://192.168.1.25:3000. Adapte les deux valeurs et l’adresse du navigateur à ton réseau. Une autorisation du pare-feu Windows sur réseau privé peut être nécessaire. Pour un accès public, utilise HTTPS.

### Relais HTTPS

Exemple : ton relais écoute sur https://jeu.exemple.fr et est le seul à pouvoir joindre Node sur 127.0.0.1:3000. Variables à définir avant le démarrage :

    HOST=127.0.0.1
    PORT=3000
    PUBLIC_ORIGIN=https://jeu.exemple.fr
    TRUSTED_PROXY_IP=127.0.0.1

Le relais doit remplacer X-Real-IP par l’adresse réelle du client de sa connexion. Ne transmets jamais un X-Real-IP reçu tel quel du navigateur. Exemple nginx pour un relais directement en contact avec les joueurs :

    location / {
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_pass http://127.0.0.1:3000;
    }

Sans TRUSTED_PROXY_IP, le jeu ignore les en-têtes d’adresse et prend l’IP de la connexion. L’option accepte une seule IP exacte, celle du relais direct. Si cette IP est reconnue et que X-Real-IP manque ou est invalide, l’API refuse la demande. Les nouvelles salles ont un secret privé de 12 caractères. La limite de reprise (5 demandes en 15 minutes) est liée à un identifiant local de navigateur, pas à la salle. Cet identifiant est réinitialisable, la sécurité repose sur la longueur du secret. Sans stockage local, ou pour les anciens codes à six chiffres, la limite s’applique par IP.

### Codes de salle

Utilise une base commune à toutes les instances du même site. La clé primaire réserve le code à la création. Si le code est pris, le serveur retire un code au hasard, jusqu’à 16 essais, puis refuse la création au lieu de réutiliser une salle active. Le sixième caractère de chaque nouveau code détecte une substitution ou deux caractères voisins inversés entre salles depuis la V26. Les anciens codes restent acceptés tels quels. Un code expiré peut être attribué à nouveau après nettoyage (7 jours sans action). Un lien d’invitation évite de saisir le code.

## Image Docker (ghcr.io)

GitHub Actions publie l’image à chaque push sur main (`latest`) et à chaque tag `v*` (par exemple `v29.0.0` donne `29.0.0`), pour amd64 et arm64 :

    docker run -d --name loup-garou --restart unless-stopped \
      -p 3000:3000 \
      -e PUBLIC_ORIGIN=https://jeu.exemple.fr \
      -v loup-garou-data:/app/data \
      ghcr.io/labetelanimal/loup-garou:latest

PUBLIC_ORIGIN doit être l’adresse exacte ouverte par les joueurs. Le volume /app/data conserve les parties. Une seule instance par volume. Derrière un relais, vois « Relais HTTPS » pour TRUSTED_PROXY_IP : c’est l’adresse du relais vue depuis le conteneur.

## Autre possibilité : Cloudflare Workers et D1

Utilise le projet complet et une base D1 vide. Depuis la racine :

    npx wrangler login
    npx wrangler d1 create loup-garou
    node scripts/configure-cloudflare.mjs TON_UUID
    npx wrangler d1 migrations apply loup-garou --remote --config standalone/wrangler.json
    npx wrangler deploy --config standalone/wrangler.json

Remplace TON_UUID par le database_id de la nouvelle base. Le Worker utilise l’adresse transmise par la plateforme ; le paramètre de relais Node ne s’applique pas. Les deux modes ne partagent pas les données. Le fichier public/_headers généré sert aux ressources statiques. L’unique API est /api/werewolf. Pour publier des changements, reconstruis avec npm run build depuis le projet complet puis redéploie.
