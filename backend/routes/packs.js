const express = require('express');
const router = express.Router();

// Obtenir toutes les catégories
router.get('/categories', (req, res) => {
  try {
    const categories = req.db.prepare(`
      SELECT c.*, 
        (SELECT COUNT(*) FROM packs WHERE categoryId = c.id) as packCount
      FROM categories c
    `).all();

    res.json(categories);
  } catch (error) {
    console.error('Erreur catégories:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Obtenir tous les packs
router.get('/packs', (req, res) => {
  try {
    const { category, featured } = req.query;

    let query = `
      SELECT p.*, c.name as categoryName, c.slug as categorySlug
      FROM packs p
      LEFT JOIN categories c ON p.categoryId = c.id
      WHERE p.isActive = 1
    `;
    const params = [];

    if (category) {
      query += ' AND c.slug = ?';
      params.push(category);
    }

    if (featured === 'true') {
      query += ' AND p.isFeatured = 1';
    }

    query += ' ORDER BY p.isFeatured DESC, p.name ASC';

    const packs = req.db.prepare(query).all(...params);

    // Parser les couleurs et tailles JSON
    const formattedPacks = packs.map(pack => ({
      id: pack.id,
      name: pack.name,
      slug: pack.slug,
      description: pack.description,
      pricePerDay: pack.pricePerDay,
      pricePerWeek: pack.pricePerWeek,
      pricePerMonth: pack.pricePerMonth,
      imageUrl: pack.imageUrl,
      availableColors: pack.availableColors ? JSON.parse(pack.availableColors) : [],
      availableSizes: pack.availableSizes ? JSON.parse(pack.availableSizes) : [],
      isFeatured: pack.isFeatured === 1,
      categoryName: pack.categoryName,
      categorySlug: pack.categorySlug
    }));

    res.json(formattedPacks);
  } catch (error) {
    console.error('Erreur packs:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Obtenir un pack par son slug
router.get('/packs/:slug', (req, res) => {
  try {
    const pack = req.db.prepare(`
      SELECT p.*, c.name as categoryName, c.slug as categorySlug
      FROM packs p
      LEFT JOIN categories c ON p.categoryId = c.id
      WHERE p.slug = ?
    `).get(req.params.slug);

    if (!pack) {
      return res.status(404).json({ error: 'Pack non trouvé' });
    }

    // Obtenir les items du pack
    const items = req.db.prepare(`
      SELECT pi.quantity, pr.name, pr.quality, pr.description
      FROM pack_items pi
      JOIN products pr ON pi.productId = pr.id
      WHERE pi.packId = ?
    `).all(pack.id);

    res.json({
      id: pack.id,
      name: pack.name,
      slug: pack.slug,
      description: pack.description,
      pricePerDay: pack.pricePerDay,
      pricePerWeek: pack.pricePerWeek,
      pricePerMonth: pack.pricePerMonth,
      imageUrl: pack.imageUrl,
      availableColors: pack.availableColors ? JSON.parse(pack.availableColors) : [],
      availableSizes: pack.availableSizes ? JSON.parse(pack.availableSizes) : [],
      isFeatured: pack.isFeatured === 1,
      categoryName: pack.categoryName,
      categorySlug: pack.categorySlug,
      items
    });
  } catch (error) {
    console.error('Erreur pack:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Obtenir les packs recommandés
router.get('/packs-featured', (req, res) => {
  try {
    const packs = req.db.prepare(`
      SELECT p.*, c.name as categoryName, c.slug as categorySlug
      FROM packs p
      LEFT JOIN categories c ON p.categoryId = c.id
      WHERE p.isFeatured = 1 AND p.isActive = 1
      ORDER BY c.id, p.pricePerDay
    `).all();

    const formattedPacks = packs.map(pack => ({
      id: pack.id,
      name: pack.name,
      slug: pack.slug,
      description: pack.description,
      pricePerDay: pack.pricePerDay,
      pricePerWeek: pack.pricePerWeek,
      pricePerMonth: pack.pricePerMonth,
      imageUrl: pack.imageUrl,
      availableColors: pack.availableColors ? JSON.parse(pack.availableColors) : [],
      availableSizes: pack.availableSizes ? JSON.parse(pack.availableSizes) : [],
      isFeatured: true,
      categoryName: pack.categoryName,
      categorySlug: pack.categorySlug
    }));

    res.json(formattedPacks);
  } catch (error) {
    console.error('Erreur packs featured:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// Vérifier la disponibilité d'un pack
router.post('/packs/:id/availability', (req, res) => {
  try {
    const { startDate, endDate, quantity } = req.body;
    
    // Pour simplifier, on assume toujours disponible
    res.json({
      available: true,
      availableQuantity: 50,
      requestedQuantity: quantity || 1
    });
  } catch (error) {
    console.error('Erreur disponibilité:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

module.exports = router;