const db = require('../config/db');

// L'objet Booking centralise l'accès à la table 'bookings'.
// On utilise des requêtes préparées (placeholder ?) pour se protéger contre les injections SQL, 
// garantissant que les données saisies par l'utilisateur ne peuvent pas altérer la structure des requêtes.
const Booking = {

  // Enregistre les détails d'un événement envoyé via le formulaire de contact.
  async create({ name, email, phone, event_type, message }) {
    const sql = `
      INSERT INTO bookings (name, email, phone, event_type, message)
      VALUES (?, ?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [name, email, phone, event_type, message]);
    return result;
  },

  // Retourne la liste complète des réservations pour l'affichage dans le panneau admin.
  async findAll() {
    const [rows] = await db.execute(
      'SELECT * FROM bookings ORDER BY created_at DESC'
    );
    return rows;
  },

  async findById(id) {
    const [rows] = await db.execute(
      'SELECT * FROM bookings WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  // Permet à l'admin de gérer l'avancement du traitement des demandes (Lu / Archivé).
  async updateStatus(id, status) {
    const [result] = await db.execute(
      'UPDATE bookings SET status = ? WHERE id = ?',
      [status, id]
    );
    return result;
  },

  async delete(id) {
    const [result] = await db.execute(
      'DELETE FROM bookings WHERE id = ?',
      [id]
    );
    return result;
  },
};

module.exports = Booking;
