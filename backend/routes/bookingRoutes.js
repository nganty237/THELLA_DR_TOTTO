const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

// Route publique : Accessible par tous les visiteurs pour envoyer une demande depuis le site.
router.post('/', bookingController.createBooking);

// Routes protégées : Nécessitent un token JWT valide pour garantir que 
// seules les personnes autorisées (admin) peuvent lire ou supprimer les réservations.
router.get('/', protect, bookingController.getAllBookings);
router.get('/:id', protect, bookingController.getBookingById);
router.delete('/:id', protect, bookingController.deleteBooking);

module.exports = router;
