const express = require('express');
const router = express.Router();

const { authMiddleware } = require('../middleware/auth');

// Générer un numéro de commande unique
const generateOrderNumber = () => {
  const date = new Date();
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `LL${year}${month}-${random}`;
};

// GET /api/orders - Obtenir les commandes de l'utilisateur
router.get('/', authMiddleware, (req, res) => {
  try {
    const orders = req.db.prepare(`
      SELECT * FROM orders WHERE userId = ? ORDER BY orderDate DESC
    `).all(req.userId);

    // Ajouter les détails pour chaque commande
    const ordersWithDetails = orders.map(order => {
      const items = req.db.prepare(`
        SELECT od.*, p.name as packName, p.slug as packSlug
        FROM order_details od
        JOIN packs p ON od.packId = p.id
        WHERE od.orderId = ?
      `).all(order.id);

      return { ...order, items };
    });

    res.json(ordersWithDetails);
  } catch (error) {
    console.error('Erreur orders:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST /api/orders - Créer une nouvelle commande
router.post('/', authMiddleware, (req, res) => {
  try {
    const { items, startDate, endDate, deliveryAddress, deliveryCity, deliveryPostalCode } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Panier vide' });
    }

    const orderNumber = generateOrderNumber();

    // Calculer le total
    let subtotal = 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

    items.forEach(item => {
      subtotal += item.pricePerDay * item.quantity * days;
    });

    const deliveryFee = subtotal >= 100 ? 0 : 15;
    const totalPrice = subtotal + deliveryFee;

    // Créer la commande
    const result = req.db.prepare(`
      INSERT INTO orders (orderNumber, userId, startDate, endDate, deliveryAddress, deliveryCity, deliveryPostalCode, subtotal, deliveryFee, totalPrice)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(orderNumber, req.userId, startDate, endDate, deliveryAddress, deliveryCity, deliveryPostalCode, subtotal, deliveryFee, totalPrice);

    const orderId = result.lastInsertRowid;

    // Ajouter les détails de commande
    const insertDetail = req.db.prepare(`
      INSERT INTO order_details (orderId, packId, quantity, colorChoice, sizeChoice, unitPrice)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    items.forEach(item => {
      insertDetail.run(orderId, item.packId, item.quantity, item.color || null, item.size || null, item.pricePerDay);
    });

    res.status(201).json({
      message: 'Commande créée',
      orderNumber,
      orderId,
      totalPrice
    });
  } catch (error) {
    console.error('Erreur création commande:', error);
    res.status(500).json({ error: 'Erreur lors de la création de la commande' });
  }
});

// GET /api/orders/:orderNumber - Obtenir une commande par son numéro
router.get('/:orderNumber', authMiddleware, (req, res) => {
  try {
    const order = req.db.prepare(`
      SELECT * FROM orders WHERE orderNumber = ? AND userId = ?
    `).get(req.params.orderNumber, req.userId);

    if (!order) {
      return res.status(404).json({ error: 'Commande non trouvée' });
    }

    const items = req.db.prepare(`
      SELECT od.*, p.name as packName, p.slug as packSlug
      FROM order_details od
      JOIN packs p ON od.packId = p.id
      WHERE od.orderId = ?
    `).all(order.id);

    res.json({ ...order, items });
  } catch (error) {
    console.error('Erreur order:', error);
    res.status(500).json({ error: 'Erreur serveur' });
  }
});

// POST /api/orders/:orderNumber/pay - Simuler le paiement
router.post('/:orderNumber/pay', authMiddleware, (req, res) => {
  try {
    const order = req.db.prepare(`
      SELECT * FROM orders WHERE orderNumber = ? AND userId = ?
    `).get(req.params.orderNumber, req.userId);

    if (!order) {
      return res.status(404).json({ error: 'Commande non trouvée' });
    }

    req.db.prepare(`
      UPDATE orders SET paymentStatus = 'payee', status = 'confirmee' WHERE id = ?
    `).run(order.id);

    res.json({ message: 'Paiement effectué', status: 'confirmee' });
  } catch (error) {
    console.error('Erreur paiement:', error);
    res.status(500).json({ error: 'Erreur lors du paiement' });
  }
});

// POST /api/orders/:orderNumber/cancel - Annuler une commande
router.post('/:orderNumber/cancel', authMiddleware, (req, res) => {
  try {
    const order = req.db.prepare(`
      SELECT * FROM orders WHERE orderNumber = ? AND userId = ?
    `).get(req.params.orderNumber, req.userId);

    if (!order) {
      return res.status(404).json({ error: 'Commande non trouvée' });
    }

    if (!['en_attente', 'confirmee'].includes(order.status)) {
      return res.status(400).json({ error: 'Cette commande ne peut plus être annulée' });
    }

    req.db.prepare(`
      UPDATE orders SET status = 'annulee' WHERE id = ?
    `).run(order.id);

    res.json({ message: 'Commande annulée' });
  } catch (error) {
    console.error('Erreur annulation:', error);
    res.status(500).json({ error: 'Erreur lors de l\'annulation' });
  }
});

module.exports = router;