# Héberger Loup-Garou

## Conseillé : tout sur Cloudflare, en temps réel

Aucun serveur ni base à gérer. Chaque salle est un objet indépendant (Durable Object) qui prévient les téléphones dès que la partie change. Le plan gratuit suffit pour commencer.

**1. Déployer.** Dans Cloudflare, Workers & Pages → créer un Worker depuis le repo GitHub, nommé `loup-garou`, branche `main`. Commande de build : `npm run build`. Commande de déploiement : `npx wrangler deploy`. Aucune variable à ajouter : wrangler.jsonc contient tout. Chaque push sur main redéploie le jeu.

**2. Nom de domaine.** Ajoute le domaine à Cloudflare (plan Free) et remplace les serveurs de noms chez ton vendeur par les deux que Cloudflare indique. Quand le domaine est actif : Worker `loup-garou` → Settings → Domains & Routes → Add → Custom domain, par exemple jeu.exemple.fr.

**3. Formulaire de contact.** Il envoie les messages à l’adresse de lib/contact.ts (info@village-garou.com), gratuitement. Quand le domaine est actif dans Cloudflare, ouvre Email Service :

- Email Sending : ajoute le domaine village-garou.com. Cloudflare crée ses enregistrements sur le sous-domaine cf-bounce ; ta boîte mail actuelle n’est pas touchée.
- Destination Addresses : ajoute info@village-garou.com, puis clique sur le lien reçu dans cette boîte.

N’active pas la réception Email Routing si ta boîte est chez un autre fournisseur : elle remplacerait ses enregistrements MX. Tant que ces étapes ne sont pas faites, le formulaire affiche une erreur et l’adresse. Limites : 5 messages par heure et par personne, 300 par jour en tout. Ce formulaire ne marche que sur cette version Cloudflare ; ailleurs, l’adresse reste affichée.

**Quotas.** Le plan gratuit compte 100 000 requêtes Workers et 100 000 requêtes Durable Objects par jour, remises à zéro à minuit UTC ; au-delà, le jeu s’arrête jusque-là. Une partie de 2 h à 10 joueurs en consomme quelques centaines. Les pages, images et vidéos ne comptent pas. Avant une grosse promotion, passe au plan Workers Paid.

**Mises à jour.** Un déploiement coupe les connexions une seconde ; les téléphones se reconnectent seuls et les parties continuent. Dans wrangler.jsonc, ne modifie jamais une étape de `migrations` déjà déployée. Une salle est effacée après 7 jours sans action. Si un réseau bloque le temps réel, l’interface actualise la salle toutes les 5 secondes.

**Essayer en local :** `npm ci`, `npm run build`, puis `npx wrangler dev`.

# Autres possibilités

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

## Interface sur Cloudflare, serveur de jeu sur Docker (sans temps réel)

Les joueurs ouvrent uniquement l’adresse Cloudflare. Cloudflare sert les pages, images et vidéos, et relaie /api/werewolf vers ton serveur. Le moteur et la base restent sur ton serveur.

**1. Secret commun.** Génère-le une fois (32 caractères minimum) et ne le mets jamais dans Git :

    openssl rand -hex 32

**2. Cloudflare.** Workers & Pages → créer un Worker depuis le repo GitHub, nommé `loup-garou-relais`. Commande de build : `npm run build`. Commande de déploiement : `npx wrangler deploy --config cloudflare/relais.wrangler.jsonc`. Puis, dans Settings → Variables and Secrets du Worker (pas dans les variables de build) :

- `BACKEND_URL` (texte) : adresse HTTPS de ton serveur, par exemple https://api-jeu.exemple.fr. Un nom de domaine, pas une adresse IP.
- `RELAY_SECRET` (secret) : la valeur de l’étape 1.
- `POLL_MS` (texte, facultatif) : délai entre deux actualisations d’un appareil, 2500 par défaut, de 700 à 10000.

**3. Serveur Docker.** Copie docker-compose.yml sur le serveur, avec un fichier .env à côté :

    PUBLIC_ORIGIN=https://loup-garou-relais.TON-COMPTE.workers.dev
    RELAY_SECRET=la-valeur-de-l-etape-1

Puis `docker compose up -d`. PUBLIC_ORIGIN est l’adresse Cloudflare ouverte par les joueurs, sans barre finale, et non celle du serveur. Avec un domaine personnalisé sur le Worker, mets ce domaine.

**4. Accès HTTPS au serveur.** Au choix :

- Ton relais HTTPS habituel, vers 127.0.0.1:3000. TRUSTED_PROXY_IP est inutile ici.
- Un tunnel Cloudflare, sans port à ouvrir (il faut un domaine géré par Cloudflare). Crée un tunnel, ajoute le nom public api-jeu.exemple.fr vers `http://jeu:3000`, mets `TUNNEL_TOKEN=...` dans .env, puis lance `docker compose --profile tunnel up -d`.

Avec RELAY_SECRET, le serveur refuse toute demande d’API qui ne vient pas du Worker : jouer directement sur l’adresse du serveur ne marche pas, c’est voulu.

**Quota.** Le plan gratuit Workers compte 100 000 requêtes par jour. Avec le réglage par défaut, 10 joueurs et un narrateur en consomment environ 15 000 par heure tant que les écrans sont allumés. Augmente POLL_MS pour tenir plus longtemps, baisse-le à 700 avec le plan payant. Les pages, images et vidéos ne comptent pas.

**Dépannage.** « Serveur de jeu non configuré » : variables du Worker absentes ou invalides. « mal relié à Cloudflare » : les deux secrets diffèrent. « Origine non autorisée » : PUBLIC_ORIGIN n’est pas l’adresse ouverte. « La connexion a été interrompue » dès la création d’une salle : BACKEND_URL ne répond pas.

## Ancienne version Cloudflare (Workers et D1, sans temps réel)

Remplacée par la version conseillée en haut de page. Elle consomme beaucoup plus de requêtes.

Utilise le projet complet et une base D1 vide. Depuis la racine :

    npx wrangler login
    npx wrangler d1 create loup-garou
    node scripts/configure-cloudflare.mjs TON_UUID
    npx wrangler d1 migrations apply loup-garou --remote --config standalone/wrangler.json
    npx wrangler deploy --config standalone/wrangler.json

Remplace TON_UUID par le database_id de la nouvelle base. Le Worker utilise l’adresse transmise par la plateforme ; le paramètre de relais Node ne s’applique pas. Les deux modes ne partagent pas les données. Le fichier public/_headers généré sert aux ressources statiques. L’unique API est /api/werewolf. Pour publier des changements, reconstruis avec npm run build depuis le projet complet puis redéploie.
