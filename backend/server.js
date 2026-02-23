const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// === CHARGEMENT DES MODULES ===
console.log('\n=== Chargement des modules ===\n');

// Database
let db = null;
try {
  const { initDatabase, seedDatabase } = require('./config/database');
  db = initDatabase();
  seedDatabase(db);
  console.log('✓ Base de données chargée');
} catch (e) {
  console.error('✗ Erreur config/database.js:', e.message);
}

// Middleware pour passer db aux routes
app.use((req, res, next) => {
  req.db = db;
  next();
});

// Routes Auth
try {
  const authRoutes = require('./routes/auth');
  app.use('/api/auth', authRoutes);
  console.log('✓ Routes auth chargées');
} catch (e) {
  console.error('✗ Erreur routes/auth.js:', e.message);
}

// Routes Packs
try {
  const packsRoutes = require('./routes/packs');
  app.use('/api', packsRoutes);
  console.log('✓ Routes packs chargées');
} catch (e) {
  console.error('✗ Erreur routes/packs.js:', e.message);
}

// Routes Orders
try {
  const ordersRoutes = require('./routes/orders');
  app.use('/api/orders', ordersRoutes);
  console.log('✓ Routes orders chargées');
} catch (e) {
  console.error('✗ Erreur routes/orders.js:', e.message);
}

console.log('\n=== Fin du chargement ===\n');

// Route de test
app.get('/', (req, res) => {
  res.json({ 
    message: 'API LingeLocation fonctionne!',
    status: 'OK'
  });
});

// Gestion des erreurs 404
app.use((req, res) => {
  console.log('404 - Route non trouvée:', req.method, req.url);
  res.status(404).json({ error: 'Route non trouvée', path: req.url });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════╗');
  console.log('║   🏠 LingeLocation API Server              ║');
  console.log('║   http://localhost:' + PORT + '                    ║');
  console.log('╚════════════════════════════════════════════╝');
  console.log('');
});