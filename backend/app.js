const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

// Initialise la connexion MariaDB dès le démarrage pour valider la configuration 
// et éviter des erreurs de connexion lors de la première requête utilisateur.
require('./config/db');

const app = express();

// Middleware CORS configuré pour autoriser les requêtes provenant du frontend, 
// ce qui est nécessaire car le frontend et le backend tournent sur des ports différents (5000 et 5173/3000).
app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Middlewares de parsing pour convertir les corps de requêtes entrants en objets JS utilisables, 
// facilitant le traitement des données envoyées par les formulaires.
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Sert les fichiers HTML/CSS/JS directement pour simplifier le déploiement 
// en n'ayant qu'un seul processus à gérer pour le projet complet.
app.use(express.static(path.join(__dirname, '../frontend')));

const bookingRoutes = require('./routes/bookingRoutes');
const authRoutes = require('./routes/authRoutes');

// Séparer les routes par domaine (réservations vs authentification) 
// pour maintenir une architecture modulaire et facile à faire évoluer.
app.use('/api/bookings', bookingRoutes);
app.use('/api/auth', authRoutes);

// Endpoint simple pour surveiller l'état du serveur via des outils de monitoring externe.
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Serveur THENELLA opérationnel 🎵',
    timestamp: new Date().toISOString(),
  });
});

// Capture toutes les routes non-API et renvoie l'index pour supporter 
// le routage côté client (Single Page Application).
app.get('/{*splat}', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'thella2.html'));
});

// Centralise la gestion des erreurs pour garantir que le backend renvoie toujours 
// un format JSON cohérent même en cas de plantage imprévu.
const { errorHandler, notFound } = require('./middleware/errorMiddleware');
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('🎵 Serveur THENELLA démarré sur http://localhost:' + PORT);
});

module.exports = app;
