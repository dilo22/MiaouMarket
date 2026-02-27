# Miaou Market – Backend API

API REST Express + SQLite pour le projet Miaou Market.

## Prérequis

- Node.js 20+

## Installation

```bash
cd server
npm install
```

## Base de données (seed)

Insère 3 produits et 2 articles de blog de démo. **Idempotent** : tu peux relancer sans dupliquer.

```bash
npm run seed
```

## Lancer le serveur

- **Production** : `npm start`
- **Développement** (rechargement auto) : `npm run dev`

Le serveur écoute sur **http://localhost:3000**.

## CORS

Autorisé pour Live Server : `http://127.0.0.1:5500` et `http://localhost:5500`.

## API

### Produits

| Méthode | Route | Description |
|--------|--------|-------------|
| GET | `/api/products` | Liste des produits |
| GET | `/api/products/:id` | Détail d’un produit |
| POST | `/api/products` | Créer (body JSON) |
| PUT | `/api/products/:id` | Modifier |
| DELETE | `/api/products/:id` | Supprimer |

### Blog

| Méthode | Route | Description |
|--------|--------|-------------|
| GET | `/api/blog` | Liste des articles |
| GET | `/api/blog/:id` | Détail d’un article |
| POST | `/api/blog` | Créer |
| PUT | `/api/blog/:id` | Modifier |
| DELETE | `/api/blog/:id` | Supprimer |

### Utilisateurs

| Méthode | Route | Description |
|--------|--------|-------------|
| GET | `/api/users` | Liste (debug) |
| POST | `/api/users/register` | Inscription `{ name, email, password }` |
| POST | `/api/users/login` | Connexion `{ email, password }` |

---

## Exemples de `fetch` côté front

Ouvre ta page en **http://127.0.0.1:5500** (Live Server) et assure-toi que le backend tourne sur **http://localhost:3000**.

### Liste des produits

```javascript
fetch('http://localhost:3000/api/products')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

### Un produit par id

```javascript
fetch('http://localhost:3000/api/products/balle-interactive')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

### Liste des articles blog

```javascript
fetch('http://localhost:3000/api/blog')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

### Un article par id

```javascript
fetch('http://localhost:3000/api/blog/chat-heureux')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

### Inscription

```javascript
fetch('http://localhost:3000/api/users/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Marie',
    email: 'marie@example.com',
    password: 'monMotDePasse123'
  })
})
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

### Connexion

```javascript
fetch('http://localhost:3000/api/users/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'marie@example.com',
    password: 'monMotDePasse123'
  })
})
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```
