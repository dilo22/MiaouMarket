const products = [
  {
    id: "balle-interactive",
    name: "Balle Interactive Intelligente pour Chat",
    price: 29.90,
    currency: "EUR",

    // image pour la carte catalogue
    cover: "img/produits/balle/cover.png",

    // images galerie pour la page produit
    images: [
      "img/produits/balle/1.jpg",
      "img/produits/balle/2.jpg",
      "img/produits/balle/3.jpg",
      "img/produits/balle/4.jpg",
      "img/produits/balle/5.jpg",
      "img/produits/balle/6.jpg",
      "img/produits/balle/7.jpg",
      "img/produits/balle/8.jpg",
      "img/produits/balle/9.png",
      "img/produits/balle/10.png",
      "img/produits/balle/11.png",
      "img/produits/balle/12.png",
      "img/produits/balle/13.png",
      "img/produits/balle/14.png"

    ],

    shortDesc: "Offrez à votre chat des heures de jeu même quand vous n’êtes pas à la maison.",

    // description longue structurée (plus facile à afficher)
    longDesc: [
      {
        title: "Stimule l’instinct de chasse",
        text: "Appuyez sur le bouton et la balle se met à rouler, vibrer et changer de direction automatiquement. Elle attire immédiatement l’attention de votre chat qui va courir, sauter et essayer de l’attraper pendant des heures."
      },
      {
        title: "Technologie intelligente",
        bullets: [
          "Détecte les murs et meubles",
          "Change de direction toute seule",
          "Ne reste jamais coincée",
          "Votre chat ne s’ennuie jamais !"
        ]
      },
      {
        title: "Matériaux résistants & sûrs",
        text: "Fabriquée en ABS écologique haute résistance et silicone doux : solide et durable, agréable au toucher, résistant aux chocs et aux morsures, sans danger pour votre animal."
      },
      {
        title: "Surface spéciale anti-dérapante",
        text: "La texture en silicone permet à la balle de rouler facilement sur carrelage, parquet, tapis. Son motif ondulé rend les mouvements imprévisibles pour encore plus de fun."
      },
      {
        title: "Facile à nettoyer",
        text: "Surface lisse et hygiénique. Un simple coup de chiffon humide suffit pour la garder propre."
      },
      {
        title: "3 modes de jeu",
        bullets: [
          "Mode rapide",
          "Mode lent",
          "Mode interactif",
          "Changez de mode en appuyant deux fois sur le bouton."
        ]
      },
      {
        title: "Recharge rapide USB",
        bullets: [
          "Charge complète en 20 minutes seulement",
          "Jusqu’à 6 heures d’autonomie",
          "Plus besoin de piles"
        ]
      }
    ],

    specs: [
      ["Nom", "Balle interactive électrique pour chat"],
      ["Matériaux", "PC + Silicone"],
      ["Alimentation", "5V / 1A"],
      ["Port de charge", "USB Type-C"],
      ["Marche/Arrêt", "Appui long"]
    ],

    inBox: [
      "1 Balle interactive",
      "1 Câble de recharge USB"
    ]
  },

{
  id: "brosse-vapeur-3en1",
  name: "Brosse Vapeur 3-en-1 Rechargeable pour Chat – Nettoie, Démêle & Masse",
  price: 19.99,
  currency: "EUR",

  // image pour la carte catalogue
  cover: "img/produits/brosse/cover.jpg",

  // images galerie pour la page produit
  images: [
    "img/produits/brosse/1.jpeg",
    "img/produits/brosse/2.jpeg",
    "img/produits/brosse/3.jpeg",
    "img/produits/brosse/4.jpeg",
    "img/produits/brosse/5.webp",
    "img/produits/brosse/6.webp",
    "img/produits/brosse/7.webp",
    "img/produits/brosse/8.webp",
    "img/produits/brosse/9.webp",
    "img/produits/brosse/10.webp",
    "img/produits/brosse/11.webp"
  ],

  shortDesc: "Une expérience de toilettage tout en douceur : nettoie, démêle et masse avec une vapeur légère, pour un moment apaisant et sans stress.",

  longDesc: [
    {
      title: "Une expérience de toilettage tout en douceur",
      text: "Conçue pour le confort de votre animal, cette brosse de toilettage offre un moment agréable et apaisant. La vapeur légère aide à éliminer la saleté et les impuretés tout en procurant une sensation relaxante, pour un toilettage efficace et sans stress."
    },
    {
      title: "Pour le bien-être de votre chat",
      text: "Un toilettage régulier est essentiel à la santé du pelage et de la peau. Cette solution polyvalente permet de garder le poil propre, doux et soigné, tout en réduisant la perte de poils au quotidien."
    },
    {
      title: "Accessoire de toilettage complet",
      text: "La brosse vapeur pour chat est fournie avec les éléments nécessaires pour un entretien optimal. Ses têtes amovibles et ses accessoires facilitent le nettoyage et garantissent une utilisation pratique et complète."
    },
    {
      title: "Recharge USB pratique",
      text: "Rechargeable par USB, la brosse s’utilise facilement sans piles. Profitez d’une solution simple et portable pour toiletter votre chat à tout moment, à la maison comme en déplacement."
    }
  ],

  // options (si tu veux les afficher plus tard avec des <select>)
  options: {
    dimension: "11.8 × 6.8 × 5.5 cm",
    color: "Blanc & Orange"
  },

  specs: [
    ["Couleur", "Blanc / Orange"],
    ["Matériau", "ABS / TPR"],
    ["Capacité batterie", "300 mAh"],
    ["Type de batterie", "Lithium polymère"],
    ["Modèle de batterie", "602030"],
    ["Courant de fonctionnement", "300 mA"],
    ["Tension de charge", "5 V"],
    ["Autonomie", "Environ 1 heure"],
    ["Temps de charge", "Environ 40 minutes"],
    ["Dimensions", "11,8 × 6,8 × 5,5 cm"]
  ],

  inBox: [
    "1 brosse (peigne vapeur)"
  ]
},
{
  id: "griffoir-mini-arbre",
  name: "Griffoir / Mini Arbre à Chat – Bois & Lin Naturel",
  price: 39.90,
  currency: "EUR",

  // image catalogue
  cover: "img/produits/mini-arbre/cover.webp",

  // galerie page produit
  images: [
    "img/produits/mini-arbre/1.jpg",
    "img/produits/mini-arbre/2.jpg",
    "img/produits/mini-arbre/3.jpg",
    "img/produits/mini-arbre/4.jpg",
    "img/produits/mini-arbre/5.jpg",
    "img/produits/mini-arbre/6.jpg"
  ],

  shortDesc: "Un griffoir robuste et élégant pour protéger vos meubles tout en offrant à votre chat un espace pour griffer, jouer et se détendre.",

  longDesc: [
    {
      title: "Protège vos meubles naturellement",
      text: "Offrez à votre chat un espace dédié pour faire ses griffes. Ce griffoir canalise son instinct naturel et évite qu’il n’abîme canapés, rideaux ou tapis."
    },
    {
      title: "Matériaux solides & durables",
      text: "Fabriqué en bois robuste avec un revêtement en lin naturel résistant, il supporte les griffades quotidiennes tout en conservant un aspect élégant et naturel dans votre intérieur."
    },
    {
      title: "Confort & jeu au quotidien",
      text: "Sa structure stable permet à votre chat de grimper, s’étirer, griffer et se reposer. Un accessoire idéal pour stimuler son activité physique et son bien-être."
    },
    {
      title: "Parfait pour l’intérieur",
      text: "Compact et design, il s’intègre facilement dans toutes les pièces : salon, chambre ou coin détente. Convient aux chats de toutes tailles."
    }
  ],

  specs: [
    ["Type", "Griffoir / mini arbre à chat"],
    ["Matériaux", "Bois robuste + lin naturel résistant"],
    ["Utilisation", "Intérieur uniquement"],
    ["Convient pour", "Chats de toutes tailles"]
  ],

  // info spéciale dimensions variables
  extraInfo: "Plusieurs modèles et tailles disponibles selon la version choisie. Veuillez consulter les photos ou les options du produit pour connaître les mesures exactes.",

  inBox: [
    "1 griffoir pour chat"
  ]
}


];
