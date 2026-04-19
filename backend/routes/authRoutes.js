const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Gère le processus d'identification pour obtenir un token de session.
router.post('/login', authController.login);

// Permet d'enregistrer un administrateur. 
// Note : Cette route devrait être désactivée une fois le premier admin créé pour éviter toute faille.
router.post('/register', authController.register);

module.exports = router;
