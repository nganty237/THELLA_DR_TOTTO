const db = require('../config/db');

// L'objet User gère l'accès aux comptes administrateurs. 
// La sécurité est assurée par le hachage des mots de passe effectué dans le contrôleur 
// avant que les données n'arrivent ici.
const User = {

  // Utilisé lors du login pour vérifier l'existence de l'administrateur.
  async findByUsername(username) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await db.execute(
      'SELECT id, username, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  // Création d'un administrateur (le mot de passe doit être déjà haché avec bcrypt).
  async create({ username, password }) {
    const [result] = await db.execute(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, password]
    );
    return result;
  },
};

module.exports = User;
