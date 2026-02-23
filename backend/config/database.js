const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const initDatabase = () => {
  const db = new Database(path.join(__dirname, '..', 'database.db'));
  
  // Créer les tables
  db.exec(`
    -- Table des utilisateurs
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      firstName TEXT,
      lastName TEXT,
      phone TEXT,
      address TEXT,
      city TEXT,
      postalCode TEXT,
      userType TEXT DEFAULT 'particulier',
      companyName TEXT,
      siret TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Table des catégories
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      imageUrl TEXT
    );

    -- Table des produits
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      categoryId INTEGER,
      quality TEXT,
      stock INTEGER DEFAULT 0,
      FOREIGN KEY (categoryId) REFERENCES categories(id)
    );

    -- Table des packs
    CREATE TABLE IF NOT EXISTS packs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      categoryId INTEGER,
      pricePerDay REAL NOT NULL,
      pricePerWeek REAL,
      pricePerMonth REAL,
      imageUrl TEXT,
      availableColors TEXT,
      availableSizes TEXT,
      isFeatured INTEGER DEFAULT 0,
      isActive INTEGER DEFAULT 1,
      FOREIGN KEY (categoryId) REFERENCES categories(id)
    );

    -- Table des items de pack
    CREATE TABLE IF NOT EXISTS pack_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      packId INTEGER,
      productId INTEGER,
      quantity INTEGER DEFAULT 1,
      FOREIGN KEY (packId) REFERENCES packs(id),
      FOREIGN KEY (productId) REFERENCES products(id)
    );

    -- Table des commandes
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderNumber TEXT UNIQUE NOT NULL,
      userId INTEGER,
      startDate DATE NOT NULL,
      endDate DATE NOT NULL,
      deliveryAddress TEXT,
      deliveryCity TEXT,
      deliveryPostalCode TEXT,
      subtotal REAL,
      deliveryFee REAL DEFAULT 0,
      totalPrice REAL,
      status TEXT DEFAULT 'en_attente',
      paymentStatus TEXT DEFAULT 'en_attente',
      orderDate DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (userId) REFERENCES users(id)
    );

    -- Table des détails de commande
    CREATE TABLE IF NOT EXISTS order_details (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      orderId INTEGER,
      packId INTEGER,
      quantity INTEGER,
      colorChoice TEXT,
      sizeChoice TEXT,
      unitPrice REAL,
      FOREIGN KEY (orderId) REFERENCES orders(id),
      FOREIGN KEY (packId) REFERENCES packs(id)
    );
  `);

  console.log('✅ Base de données initialisée');
  return db;
};

const seedDatabase = (db) => {
  // Vérifier si les données existent déjà
  const categoriesCount = db.prepare('SELECT COUNT(*) as count FROM categories').get();
  
  if (categoriesCount.count > 0) {
    console.log('📦 Données déjà présentes');
    return;
  }

  // Insérer les catégories
  db.prepare(`INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)`).run('Linge de Lit', 'linge-de-lit', 'Parures complètes, draps, housses de couette et taies d\'oreiller');
  db.prepare(`INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)`).run('Salle de Bain', 'salle-de-bain', 'Serviettes, draps de bain, tapis et peignoirs');
  db.prepare(`INSERT INTO categories (name, slug, description) VALUES (?, ?, ?)`).run('Cuisine', 'cuisine', 'Torchons, essuie-mains, tabliers et nappes');

  // Insérer les packs
  db.prepare(`
    INSERT INTO packs (name, slug, description, categoryId, pricePerDay, pricePerWeek, pricePerMonth, availableColors, availableSizes, isFeatured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run('Pack Essentiel Lit', 'pack-essentiel-lit', 'L\'indispensable pour un couchage confortable. Idéal pour les locations courtes.', 1, 8.00, 45.00, 150.00, '["Blanc","Gris Perle","Bleu Ciel"]', '["140x190","160x200","180x200"]', 1);

  db.prepare(`
    INSERT INTO packs (name, slug, description, categoryId, pricePerDay, pricePerWeek, pricePerMonth, availableColors, availableSizes, isFeatured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run('Pack Lit Double', 'pack-confort-lit', 'Le choix premium pour vos voyageurs exigeants. Linge haut de gamme en coton égyptien.', 1, 12.00, 70.00, 230.00, '["Blanc Pur","Gris Anthracite","Bleu Marine"]', '["140x190","160x200","180x200"]', 1);

  db.prepare(`
    INSERT INTO packs (name, slug, description, categoryId, pricePerDay, pricePerWeek, pricePerMonth, availableColors, availableSizes, isFeatured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run('Pack Luxe Lit', 'pack-luxe-lit', 'L\'excellence du linge de maison. Percale de coton 120 fils pour une expérience 5 étoiles.', 1, 18.00, 110.00, 380.00, '["Blanc Naturel","Taupe","Vert Sauge"]', '["160x200","180x200","200x200"]', 0);

  db.prepare(`
    INSERT INTO packs (name, slug, description, categoryId, pricePerDay, pricePerWeek, pricePerMonth, availableColors, availableSizes, isFeatured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run('Pack Essentiel Bain', 'pack-essentiel-bain', 'Serviettes douces et absorbantes pour le quotidien.', 2, 5.00, 28.00, 90.00, '["Blanc","Gris","Bleu Océan"]', null, 1);

  db.prepare(`
    INSERT INTO packs (name, slug, description, categoryId, pricePerDay, pricePerWeek, pricePerMonth, availableColors, availableSizes, isFeatured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run('Pack Spa Bain', 'pack-spa-bain', 'Transformez votre salle de bain en spa. Éponge luxueuse 600g/m².', 2, 9.00, 55.00, 180.00, '["Blanc","Beige","Gris Perle"]', null, 0);

  db.prepare(`
    INSERT INTO packs (name, slug, description, categoryId, pricePerDay, pricePerWeek, pricePerMonth, availableColors, availableSizes, isFeatured)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run('Pack Cuisine Essentiel', 'pack-cuisine-essentiel', 'Les basiques pour une cuisine fonctionnelle.', 3, 4.00, 22.00, 70.00, '["Blanc","Gris Lin"]', null, 0);

  // Insérer un utilisateur de démonstration
  const hashedPassword = bcrypt.hashSync('demo123', 10);
  db.prepare(`
    INSERT INTO users (email, password, firstName, lastName, userType) 
    VALUES (?, ?, ?, ?, ?)
  `).run('demo@example.com', hashedPassword, 'Jean', 'Demo', 'particulier');

  console.log('✅ Données de démonstration insérées');
};

module.exports = { initDatabase, seedDatabase };