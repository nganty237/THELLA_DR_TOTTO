const Booking = require('../models/Booking');

const bookingController = {

  // Traite l'envoi du formulaire. On valide les données ici côté serveur (backend) 
  // car les validations côté navigateur (frontend) peuvent être contournées par un utilisateur malveillant.
  async createBooking(req, res) {
    try {
      const { name, email, phone, event_type, message } = req.body;

      if (!name || !email || !event_type) {
        return res.status(400).json({
          success: false,
          message: 'Les champs nom, email et type d\'événement sont obligatoires.',
        });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Adresse email invalide.',
        });
      }

      await Booking.create({ name, email, phone, event_type, message });

      res.status(201).json({
        success: true,
        message: 'Votre demande de réservation a bien été reçue. Nous vous contacterons bientôt !',
      });
    } catch (error) {
      console.error('Erreur createBooking:', error);
      res.status(500).json({
        success: false,
        message: 'Une erreur serveur est survenue. Veuillez réessayer.',
      });
    }
  },

  // Permet à l'admin de consulter toutes les demandes. 
  // L'authentification est gérée au niveau de la route pour plus de modularité.
  async getAllBookings(req, res) {
    try {
      const bookings = await Booking.findAll();
      res.status(200).json({
        success: true,
        count: bookings.length,
        data: bookings,
      });
    } catch (error) {
      console.error('Erreur getAllBookings:', error);
      res.status(500).json({
        success: false,
        message: 'Erreur lors de la récupération des réservations.',
      });
    }
  },

  async getBookingById(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Réservation introuvable.',
        });
      }
      // Marquer comme lue automatiquement lors de la consultation pour aider l'admin dans son suivi.
      await Booking.updateStatus(req.params.id, 'read');
      res.status(200).json({ success: true, data: booking });
    } catch (error) {
      console.error('Erreur getBookingById:', error);
      res.status(500).json({ success: false, message: 'Erreur serveur.' });
    }
  },

  async deleteBooking(req, res) {
    try {
      const booking = await Booking.findById(req.params.id);
      if (!booking) {
        return res.status(404).json({
          success: false,
          message: 'Réservation introuvable.',
        });
      }
      await Booking.delete(req.params.id);
      res.status(200).json({
        success: true,
        message: 'Réservation supprimée avec succès.',
      });
    } catch (error) {
      console.error('Erreur deleteBooking:', error);
      res.status(500).json({ success: false, message: 'Erreur serveur.' });
    }
  },
};

module.exports = bookingController;
