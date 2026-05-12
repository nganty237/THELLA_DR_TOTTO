const mysql = require('mysql2/promise');
require('dotenv').config();

// Utilise un pool de connexions plutôt qu'une connexion unique pour gérer les requêtes 
// simultanées de manière plus performante et éviter de saturer le serveur MariaDB.
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'thella_data',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Teste la connectivité au démarrage pour s'assurer que les identifiants XAMPP 
// sont corrects avant que l'application ne commence à traiter des réservations.
pool.getConnection()
  .then((conn) => {
    console.log('✅ Connexion à MariaDB réussie (thella_data)');
    conn.release();
  })
  .catch((err) => {
    console.error('❌ Erreur de connexion MariaDB (Véridier si XAMPP est lancé) :', err.message);
  });

module.exports = pool;
