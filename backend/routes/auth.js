const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();

const { generateToken, authMiddleware } = require('../middleware/auth');

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password, firstName, lastName, phone, userType, companyName, siret } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' });
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = req.db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Cet email est déjà utilisé' });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insérer l'utilisateur
    const result = req.db.prepare(`
      INSERT INTO users (email, password, firstName, lastName, phone, userType, companyName, siret)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(email, hashedPassword, firstName || null, lastName || null, phone || null, userType || 'particulier', companyName || null, siret || null);

    const user = {
      id: result.lastInsertRowid,
      email,
      firstName,
      lastName,
      phone,
      userType: userType || 'particulier',
      companyName,
      siret
    };

    const token = generateToken(user);

    res.status(201).json({
      message: 'Inscription réussie',
      token,
      user
    });
  } catch (error) {
    console.error('Erreur register:', error);
    res.status(500).json({ error: 'Erreur lors de l\'inscription' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' });
    }

    // Trouver l'utilisateur
    const user = req.db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    if (!user) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    // Vérifier le mot de passe
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    const token = generateToken(user);

    // Ne pas renvoyer le mot de passe
    const userResponse = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      phone: user.phone,
      userType: user.userType,
      companyName: user.companyName,
      siret: user.siret
    };

    res.json({
      message: 'Connexion réussie',
      token,
      user: userResponse
    });
  } catch (error) {
    console.error('Erreur login:', error);
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
});

// GET /api/auth/profile
router.get('/profile', authMiddleware, (req, res) => {
  try {
    const user = req.db.prepare('SELECT id, email, firstName, lastName, phone, address, city, postalCode, userType, companyName, siret, createdAt FROM users WHERE id = ?').get(req.userId);
    
    if (!user) {
      return res.status(404).json({ error: 'Utilisateur non trouvé' });
    }

    res.json(user);
  } catch (error) {
    console.error('Erreur profile:', error);
    res.status(500).json({ error: 'Erreur lors de la récupération du profil' });
  }
});

// PUT /api/auth/profile
router.put('/profile', authMiddleware, (req, res) => {
  try {
    const { firstName, lastName, phone, address, city, postalCode, companyName, siret } = req.body;

    req.db.prepare(`
      UPDATE users 
      SET firstName = ?, lastName = ?, phone = ?, address = ?, city = ?, postalCode = ?, companyName = ?, siret = ?, updatedAt = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(firstName, lastName, phone, address, city, postalCode, companyName, siret, req.userId);

    const user = req.db.prepare('SELECT id, email, firstName, lastName, phone, address, city, postalCode, userType, companyName, siret FROM users WHERE id = ?').get(req.userId);

    res.json({
      message: 'Profil mis à jour',
      user
    });
  } catch (error) {
    console.error('Erreur update profile:', error);
    res.status(500).json({ error: 'Erreur lors de la mise à jour' });
  }
});

// PUT /api/auth/change-password
router.put('/change-password', authMiddleware, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Mots de passe requis' });
    }

    const user = req.db.prepare('SELECT password FROM users WHERE id = ?').get(req.userId);
    
    const validPassword = await bcrypt.compare(currentPassword, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: 'Mot de passe actuel incorrect' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    req.db.prepare('UPDATE users SET password = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?').run(hashedPassword, req.userId);

    res.json({ message: 'Mot de passe modifié avec succès' });
  } catch (error) {
    console.error('Erreur change password:', error);
    res.status(500).json({ error: 'Erreur lors du changement de mot de passe' });
  }
});

module.exports = router;