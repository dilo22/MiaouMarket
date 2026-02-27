const { db } = require('./db');

const products = [
  {
    id: 'balle-interactive',
    name: 'Balle Interactive Intelligente pour Chat',
    price: 29.9,
    cover: 'img/produits/balle/cover.png',
    shortDesc: 'Offrez à votre chat des heures de jeu même quand vous n\'êtes pas à la maison.',
    longDesc: JSON.stringify([
      { title: 'Stimule l\'instinct de chasse', text: 'Appuyez sur le bouton et la balle se met à rouler, vibrer et changer de direction automatiquement.' },
      { title: 'Technologie intelligente', bullets: ['Détecte les murs et meubles', 'Change de direction toute seule', 'Ne reste jamais coincée'] },
    ]),
    images: JSON.stringify(['img/produits/balle/1.jpg', 'img/produits/balle/2.jpg', 'img/produits/balle/cover.png']),
    specs: JSON.stringify([['Nom', 'Balle interactive électrique pour chat'], ['Matériaux', 'PC + Silicone'], ['Alimentation', '5V / 1A']]),
    inBox: JSON.stringify(['1 Balle interactive', '1 Câble de recharge USB']),
  },
  {
    id: 'brosse-vapeur-3en1',
    name: 'Brosse Vapeur 3-en-1 Rechargeable pour Chat – Nettoie, Démêle & Masse',
    price: 19.99,
    cover: 'img/produits/brosse/cover.jpg',
    shortDesc: 'Une expérience de toilettage tout en douceur : nettoie, démêle et masse avec une vapeur légère.',
    longDesc: JSON.stringify([
      { title: 'Une expérience de toilettage tout en douceur', text: 'Conçue pour le confort de votre animal, cette brosse offre un moment agréable et apaisant.' },
    ]),
    images: JSON.stringify(['img/produits/brosse/1.jpeg', 'img/produits/brosse/cover.jpg']),
    specs: JSON.stringify([['Couleur', 'Blanc / Orange'], ['Matériau', 'ABS / TPR'], ['Autonomie', 'Environ 1 heure']]),
    inBox: JSON.stringify(['1 brosse (peigne vapeur)']),
  },
  {
    id: 'griffoir-mini-arbre',
    name: 'Griffoir / Mini Arbre à Chat – Bois & Lin Naturel',
    price: 39.9,
    cover: 'img/produits/mini-arbre/cover.webp',
    shortDesc: 'Un griffoir robuste et élégant pour protéger vos meubles tout en offrant à votre chat un espace pour griffer, jouer et se détendre.',
    longDesc: JSON.stringify([
      { title: 'Protège vos meubles naturellement', text: 'Offrez à votre chat un espace dédié pour faire ses griffes.' },
      { title: 'Matériaux solides & durables', text: 'Fabriqué en bois robuste avec un revêtement en lin naturel résistant.' },
    ]),
    images: JSON.stringify(['img/produits/mini-arbre/1.jpg', 'img/produits/mini-arbre/cover.webp']),
    specs: JSON.stringify([['Type', 'Griffoir / mini arbre à chat'], ['Matériaux', 'Bois robuste + lin naturel résistant']]),
    inBox: JSON.stringify(['1 griffoir pour chat']),
  },
];

const blogPosts = [
  {
    id: 'chat-heureux',
    title: 'Comment rendre son chat vraiment heureux à la maison ?',
    date: '2026-02-12',
    cover: 'img/blog/blog-1.jpg',
    excerpt: 'Un chat d\'intérieur peut vite s\'ennuyer sans stimulation adaptée. Découvrez 5 conseils simples pour le rendre plus actif, détendu et heureux au quotidien.',
    content: '<p>Un chat heureux, c\'est un chat stimulé, actif, rassuré et aimé.</p><p>Voici le guide complet Miaou Market pour offrir à votre chat une vie plus fun, plus saine et plus équilibrée.</p><h2>1. Stimuler son instinct de chasseur</h2><p>Jouets interactifs, balles roulantes, jeux de poursuite.</p><h2>2. Créer un environnement vertical</h2><p>Arbre à chat, étagères murales, zones perchées.</p>',
  },
  {
    id: 'top-10-races',
    title: 'Top 10 des races de chats préférées des Français',
    date: '2026-02-05',
    cover: 'img/blog/hero.png',
    excerpt: 'Maine Coon majestueux, Ragdoll ultra câlin, Bengal sauvage ou British Shorthair tout rond…',
    content: '<p>En France, le chat est l\'animal de compagnie numéro 1. Certaines races font craquer plus que d\'autres : caractère, beauté, douceur, facilité de vie.</p><h2>Maine Coon, Ragdoll, British Shorthair…</h2><p>Voici le classement des 10 races les plus aimées — et comment choisir celle qui te correspond.</p>',
  },
];

const insertProduct = db.prepare(`
  INSERT OR IGNORE INTO products (id, name, price, cover, shortDesc, longDesc, images, specs, inBox)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const insertBlog = db.prepare(`
  INSERT OR IGNORE INTO blog_posts (id, title, date, cover, excerpt, content)
  VALUES (?, ?, ?, ?, ?, ?)
`);

console.log('Seed Miaou Market…');

const insertMany = db.transaction((items, fn) => {
  for (const item of items) fn(item);
});

insertMany(products, (p) => {
  insertProduct.run(p.id, p.name, p.price, p.cover, p.shortDesc, p.longDesc, p.images, p.specs, p.inBox);
});
insertMany(blogPosts, (b) => {
  insertBlog.run(b.id, b.title, b.date, b.cover, b.excerpt, b.content);
});

console.log('Seed terminé : 3 produits, 2 articles blog (idempotent).');
