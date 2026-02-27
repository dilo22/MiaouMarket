# Espace client – Livrable

## 1. Fichiers créés

### Backend (server/)
- `server/middleware/auth.js` – Middleware `requireAuth` pour protéger les routes
- `server/routes/addresses.js` – CRUD adresses de livraison (`/api/users/me/addresses`)
- `server/routes/cart.js` – Panier utilisateur (`/api/cart`, GET/POST/PUT/DELETE + merge)
- `server/routes/orders.js` – Commandes (`/api/orders`, GET list, GET :id, POST créer)

### Front (racine et sous-dossiers)
- `js/config.js` – URL de l’API (`MIAOU_API`)
- `js/auth.js` – `auth.getCurrentUser()`, `login()`, `register()`, `logout()`, `updateProfile()`
- `js/cart.js` – `cart.getCart()`, `addItem()`, `setQuantity()`, `removeItem()`, `mergeGuestCart()`, `getCount()`
- `js/header-account.js` – Mise à jour des liens « Compte » / « Panier » et du nombre d’articles
- `login.html` – Page de connexion (email, mot de passe)
- `register.html` – Page d’inscription (nom, email, mot de passe, confirmation)
- `panier.html` – Page panier (liste, quantités, suppression, lien checkout si connecté)
- `compte/index.html` – Tableau de bord utilisateur
- `compte/profil.html` – Modification nom, email, mot de passe
- `compte/adresses.html` – CRUD adresses de livraison
- `compte/commandes.html` – Historique des commandes
- `compte/commande.html` – Détail d’une commande
- `compte/checkout.html` – Choix de l’adresse et confirmation de commande

## 2. Fichiers modifiés

### Backend
- `server/package.json` – Dépendance `express-session`
- `server/db.js` – Nouvelles tables : `addresses`, `cart`, `orders`, `order_items`
- `server/index.js` – Session (cookie), CORS `credentials: true`, montage des routes addresses, cart, orders
- `server/routes/users.js` – Session à la connexion/inscription, `GET /me`, `POST /logout`, `PATCH /me`, validation mot de passe 6 caractères min

### Front
- `style.css` – Styles `.header-account`, `.header-cart`
- `index.html` – Liens Compte/Panier + scripts config, auth, cart, header-account
- `catalogue.html` – Idem
- `produit.html` – Liens + scripts + bouton « Ajouter au panier » relié à `cart.addItem()`
- `actualite.html` – Liens + scripts
- `article.html` – Liens + scripts
- `contact.html` – Liens + scripts
- `le_guide_miaou.html` – Liens + scripts

## 3. Migrations base de données

Les tables sont créées automatiquement au démarrage du serveur via `db.js` :

- **addresses** : `id`, `user_id`, `label`, `street`, `city`, `postal_code`, `country`, `created_at`
- **cart** : `user_id`, `product_id`, `quantity`, `updated_at` (clé primaire `(user_id, product_id)`)
- **orders** : `id` (TEXT), `user_id`, `status`, `total`, `shipping_address_id`, `created_at`
- **order_items** : `id`, `order_id`, `product_id`, `name`, `price`, `quantity`

Aucun script de migration séparé : il suffit de relancer le serveur pour que les tables soient créées si elles n’existent pas.

## 4. Fonctionnement

### Authentification
- **Inscription** : `POST /api/users/register` (nom, email, password). Création du compte + session (cookie `miaou.sid`).
- **Connexion** : `POST /api/users/login` (email, password). Session créée, cookie envoyé par le navigateur à chaque requête (`credentials: 'include'`).
- **Déconnexion** : `POST /api/users/logout`. Destruction de la session.
- **Utilisateur courant** : `GET /api/users/me` (protégé). Retourne le profil ou 401.

Les pages **compte/** et **checkout** redirigent vers `login.html?redirect=...` si l’utilisateur n’est pas connecté.

### Panier
- **Invité** : panier en `localStorage` (clé `miaou_guest_cart`). Pas d’API.
- **Connecté** : panier en base (`cart`), lu/écrit via `/api/cart`.
- **Fusion** : à la connexion (login ou register), le front envoie le panier invité à `POST /api/cart/merge` ; le serveur fusionne les quantités puis le client vide le `localStorage`.

### Commandes
- **Création** : depuis `compte/checkout.html`, l’utilisateur choisit une adresse puis clique « Confirmer la commande ». `POST /api/orders` avec `shipping_address_id` crée la commande à partir du panier, vide le panier et renvoie l’id de la commande. Redirection vers `compte/commande.html?id=...`.

### Header
- Sur chaque page, `header-account.js` appelle `auth.getCurrentUser()` et met à jour le lien « Compte » (texte : « Mon compte » ou « Connexion », href vers `compte/index.html` ou `login.html`).
- Il appelle `cart.getCount()` et met à jour le lien « Panier » (texte : « Panier » ou « Panier (n) »).

---

Pour tester : lancer le serveur (`npm run dev` dans `server/`), ouvrir le site en Live Server (port 5500), s’inscrire ou se connecter, ajouter des produits au panier, passer commande depuis le panier (bouton « Passer commande » si connecté).
