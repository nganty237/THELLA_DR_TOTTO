const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authController = {

  // Gère la connexion des administrateurs.
  // Utilise bcrypt pour comparer le mot de passe en clair avec la version hachée stockée en base, 
  // assurant qu'aucun mot de passe n'est jamais stocké en texte clair (meilleure pratique de sécurité).
  async login(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Nom d\'utilisateur et mot de passe sont requis.',
        });
      }

      const user = await User.findByUsername(username);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Identifiants incorrects.',
        });
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: 'Identifiants incorrects.',
        });
      }

      // Génère un token JWT (JSON Web Token) qui servira de "clé de session" pour le frontend. 
      // Le serveur n'a pas besoin de stocker la session en mémoire (stateless).
      const token = jwt.sign(
        { id: user.id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      res.status(200).json({
        success: true,
        message: 'Connexion réussie.',
        token,
        user: { id: user.id, username: user.username },
      });
    } catch (error) {
      console.error('Erreur login:', error);
      res.status(500).json({ success: false, message: 'Erreur serveur.' });
    }
  },

  // Utilisé pour créer un premier compte admin. 
  // Hacher le mot de passe est obligatoire pour protéger l'accès même en cas de vol de la base de données.
  async register(req, res) {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: 'Nom d\'utilisateur et mot de passe sont requis.',
        });
      }

      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Le mot de passe doit contenir au moins 6 caractères.',
        });
      }

      const existingUser = await User.findByUsername(username);
      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: 'Ce nom d\'utilisateur est déjà pris.',
        });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      await User.create({ username, password: hashedPassword });

      res.status(201).json({
        success: true,
        message: 'Compte administrateur créé avec succès.',
      });
    } catch (error) {
      console.error('Erreur register:', error);
      res.status(500).json({ success: false, message: 'Erreur serveur.' });
    }
  },
};

module.exports = authController;
